(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var zc=0,c0=1,kc=2;var jr=1,Vc=2,di=3,hn=0,qe=1,ir=2,Cr=0,fi=1,pi=2,l0=3,h0=4,Gc=5;var Tn=100,Hc=101,Wc=102,qc=103,Yc=104,jc=200,Xc=201,Zc=202,Jc=203,u0=204,d0=205,$c=206,Kc=207,Qc=208,tl=209,el=210,rl=211,nl=212,il=213,al=214,Ya=0,ja=1,Xa=2,Kn=3,Za=4,Ja=5,$a=6,Ka=7,Ms=0,sl=1,ol=2,Ye=0,f0=1,p0=2,m0=3,g0=4,_0=5,x0=6,y0=7;var b0=300,un=301,wn=302,Ss=303,Es=304,aa=306,Qn=1e3,vr=1001,Qa=1002,ye=1003,cl=1004;var sa=1005;var Pe=1006,Ts=1007;var Br=1008;var Ze=1009,v0=1010,M0=1011,mi=1012,ws=1013,tr=1014,ar=1015,je=1016,As=1017,Rs=1018,gi=1020,S0=35902,E0=35899,T0=1021,w0=1022,sr=1023,Mr=1026,dn=1027,Cs=1028,Bs=1029,fn=1030,Is=1031;var Ps=1033,oa=33776,ca=33777,la=33778,ha=33779,Ns=35840,Ls=35841,Ds=35842,Us=35843,Fs=36196,Os=37492,zs=37496,ks=37488,Vs=37489,ua=37490,Gs=37491,Hs=37808,Ws=37809,qs=37810,Ys=37811,js=37812,Xs=37813,Zs=37814,Js=37815,$s=37816,Ks=37817,Qs=37818,to=37819,eo=37820,ro=37821,no=36492,io=36494,ao=36495,so=36283,oo=36284,da=36285,co=36286;var Ui=2300,ts=2301,Wa=2302,Ko=2303,Qo=2400,t0=2401,e0=2402;var ll=3200;var lo=0,hl=1,Xr="",He="srgb",Fi="srgb-linear",Oi="linear",Kt="srgb";var qa=7680;var ul=519,dl=512,fl=513,pl=514,ho=515,ml=516,gl=517,uo=518,_l=519,A0=35044;var R0="300 es",pr=2e3,ti=2001;function _h(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function xh(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zi(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xl(){let n=zi("canvas");return n.style.display="block",n}var dc={},ei=null;function ki(...n){let t="THREE."+n.shift();ei?ei("log",t,...n):console.log(t,...n)}function yl(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Nt(...n){n=yl(n);let t="THREE."+n.shift();if(ei)ei("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Pt(...n){n=yl(n);let t="THREE."+n.shift();if(ei)ei("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Sn(...n){let t=n.join(" ");t in dc||(dc[t]=!0,Nt(...n))}function bl(n,t,e){return new Promise(function(r,i){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:r()}}setTimeout(a,e)})}var vl={[Ya]:ja,[Xa]:$a,[Za]:Ka,[Kn]:Ja,[ja]:Ya,[$a]:Xa,[Ka]:Za,[Ja]:Kn},Sr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(e)===-1&&r[t].push(e)}hasEventListener(t,e){let r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(e)!==-1}removeEventListener(t,e){let r=this._listeners;if(r===void 0)return;let i=r[t];if(i!==void 0){let a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let r=e[t.type];if(r!==void 0){t.target=this;let i=r.slice(0);for(let a=0,s=i.length;a<s;a++)i[a].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ro=Math.PI/180,Vi=180/Math.PI;function an(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[r&255]+Ue[r>>8&255]+Ue[r>>16&255]+Ue[r>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function yh(n,t){return(n%t+t)%t}function Co(n,t,e){return(1-e)*n+e*t}function br(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function re(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var N0=class N0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,r=this.y,i=t.elements;return this.x=i[0]*e+i[3]*r+i[6],this.y=i[1]*e+i[4]*r+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(jt(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(jt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y;return e*e+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let r=Math.cos(e),i=Math.sin(e),a=this.x-t.x,s=this.y-t.y;return this.x=a*r-s*i+t.x,this.y=a*i+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};N0.prototype.isVector2=!0;var Dt=N0,Re=class{constructor(t=0,e=0,r=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=i}static slerpFlat(t,e,r,i,a,s,o){let l=r[i+0],c=r[i+1],h=r[i+2],d=r[i+3],u=a[s+0],m=a[s+1],_=a[s+2],v=a[s+3];if(d!==v||l!==u||c!==m||h!==_){let p=l*u+c*m+h*_+d*v;p<0&&(u=-u,m=-m,_=-_,v=-v,p=-p);let f=1-o;if(p<.9995){let E=Math.acos(p),A=Math.sin(E);f=Math.sin(f*E)/A,o=Math.sin(o*E)/A,l=l*f+u*o,c=c*f+m*o,h=h*f+_*o,d=d*f+v*o}else{l=l*f+u*o,c=c*f+m*o,h=h*f+_*o,d=d*f+v*o;let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,r,i,a,s){let o=r[i],l=r[i+1],c=r[i+2],h=r[i+3],d=a[s],u=a[s+1],m=a[s+2],_=a[s+3];return t[e]=o*_+h*d+l*m-c*u,t[e+1]=l*_+h*u+c*d-o*m,t[e+2]=c*_+h*m+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,i){return this._x=t,this._y=e,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let r=t._x,i=t._y,a=t._z,s=t._order,o=Math.cos,l=Math.sin,c=o(r/2),h=o(i/2),d=o(a/2),u=l(r/2),m=l(i/2),_=l(a/2);switch(s){case"XYZ":this._x=u*h*d+c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d-u*m*_;break;case"YXZ":this._x=u*h*d+c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d+u*m*_;break;case"ZXY":this._x=u*h*d-c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d-u*m*_;break;case"ZYX":this._x=u*h*d-c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d+u*m*_;break;case"YZX":this._x=u*h*d+c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d-u*m*_;break;case"XZY":this._x=u*h*d-c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d+u*m*_;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let r=e/2,i=Math.sin(r);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,r=e[0],i=e[4],a=e[8],s=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=r+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(a-c)*m,this._z=(s-i)*m}else if(r>o&&r>d){let m=2*Math.sqrt(1+r-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(i+s)/m,this._z=(a+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-r-d);this._w=(a-c)/m,this._x=(i+s)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-r-o);this._w=(s-i)/m,this._x=(a+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let r=this.angleTo(t);if(r===0)return this;let i=Math.min(1,e/r);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let r=t._x,i=t._y,a=t._z,s=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=r*h+s*o+i*c-a*l,this._y=i*h+s*l+a*o-r*c,this._z=a*h+s*c+r*l-i*o,this._w=s*h-r*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){let r=t._x,i=t._y,a=t._z,s=t._w,o=this.dot(t);o<0&&(r=-r,i=-i,a=-a,s=-s,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+r*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+s*e,this._onChangeCallback()}else this._x=this._x*l+r*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+s*e,this.normalize();return this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L0=class L0{constructor(t=0,e=0,r=0){this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,r=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*r+a[6]*i,this.y=a[1]*e+a[4]*r+a[7]*i,this.z=a[2]*e+a[5]*r+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,r=this.y,i=this.z,a=t.elements,s=1/(a[3]*e+a[7]*r+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*r+a[8]*i+a[12])*s,this.y=(a[1]*e+a[5]*r+a[9]*i+a[13])*s,this.z=(a[2]*e+a[6]*r+a[10]*i+a[14])*s,this}applyQuaternion(t){let e=this.x,r=this.y,i=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*i-o*r),h=2*(o*e-a*i),d=2*(a*r-s*e);return this.x=e+l*c+s*d-o*h,this.y=r+l*h+o*c-a*d,this.z=i+l*d+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,r=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*r+a[8]*i,this.y=a[1]*e+a[5]*r+a[9]*i,this.z=a[2]*e+a[6]*r+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(jt(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let r=t.x,i=t.y,a=t.z,s=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*s-r*l,this.z=r*o-i*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(jt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y,i=this.z-t.z;return e*e+r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){let i=Math.sin(e)*t;return this.x=i*Math.sin(r),this.y=Math.cos(e)*t,this.z=i*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};L0.prototype.isVector3=!0;var F=L0,Bo=new F,fc=new Re,D0=class D0{constructor(t,e,r,i,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,i,a,s,o,l,c)}set(t,e,r,i,a,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,i=e.elements,a=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],d=r[7],u=r[2],m=r[5],_=r[8],v=i[0],p=i[3],f=i[6],E=i[1],A=i[4],b=i[7],M=i[2],S=i[5],R=i[8];return a[0]=s*v+o*E+l*M,a[3]=s*p+o*A+l*S,a[6]=s*f+o*b+l*R,a[1]=c*v+h*E+d*M,a[4]=c*p+h*A+d*S,a[7]=c*f+h*b+d*R,a[2]=u*v+m*E+_*M,a[5]=u*p+m*A+_*S,a[8]=u*f+m*b+_*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*s*h-e*o*c-r*a*h+r*o*l+i*a*c-i*s*l}invert(){let t=this.elements,e=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,u=o*l-h*a,m=c*a-s*l,_=e*d+r*u+i*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=d*v,t[1]=(i*c-h*r)*v,t[2]=(o*r-i*s)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*a-o*e)*v,t[6]=m*v,t[7]=(r*l-c*e)*v,t[8]=(s*e-r*a)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,i,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-i*c,i*l,-i*(-c*s+l*o)+o+e,0,0,1),this}scale(t,e){return Sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Io.makeScale(t,e)),this}rotate(t){return Sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Io.makeRotation(-t)),this}translate(t,e){return Sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,r=t.elements;for(let i=0;i<9;i++)if(e[i]!==r[i])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};D0.prototype.isMatrix3=!0;var Ut=D0,Io=new Ut,pc=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bh(){let n={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(i,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Kt&&(i.r=Wr(i.r),i.g=Wr(i.g),i.b=Wr(i.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Kt&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xr?Oi:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,s){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Sn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Sn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[Fi]:{primaries:t,whitePoint:r,transfer:Oi,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:r,transfer:Kt,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}var qt=bh();function Wr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $n(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Nn,es=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{Nn===void 0&&(Nn=zi("canvas")),Nn.width=t.width,Nn.height=t.height;let i=Nn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),r=Nn}return r.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zi("canvas");e.width=t.width,e.height=t.height;let r=e.getContext("2d");r.drawImage(t,0,0,t.width,t.height);let i=r.getImageData(0,0,t.width,t.height),a=i.data;for(let s=0;s<a.length;s++)a[s]=Wr(a[s]/255)*255;return r.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let r=0;r<e.length;r++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[r]=Math.floor(Wr(e[r]/255)*255):e[r]=Wr(e[r]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vh=0,ri=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=an(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?a.push(Po(i[s].image)):a.push(Po(i[s]))}else a=Po(i);r.url=a}return e||(t.images[this.uuid]=r),r}};function Po(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?es.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Mh=0,No=new F,We=class n extends Sr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,r=vr,i=vr,a=Pe,s=Br,o=sr,l=Ze,c=n.DEFAULT_ANISOTROPY,h=Xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=an(),this.name="",this.source=new ri(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(No).x}get height(){return this.source.getSize(No).y}get depth(){return this.source.getSize(No).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let r=t[e];if(r===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&r&&i.isVector2&&r.isVector2||i&&r&&i.isVector3&&r.isVector3||i&&r&&i.isMatrix3&&r.isMatrix3?i.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),e||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==b0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case vr:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case vr:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=b0;We.DEFAULT_ANISOTROPY=1;var U0=class U0{constructor(t=0,e=0,r=0,i=1){this.x=t,this.y=e,this.z=r,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,r,i){return this.x=t,this.y=e,this.z=r,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,r=this.y,i=this.z,a=this.w,s=t.elements;return this.x=s[0]*e+s[4]*r+s[8]*i+s[12]*a,this.y=s[1]*e+s[5]*r+s[9]*i+s[13]*a,this.z=s[2]*e+s[6]*r+s[10]*i+s[14]*a,this.w=s[3]*e+s[7]*r+s[11]*i+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,r,i,a,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],_=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(m+1)/2,M=(f+1)/2,S=(h+u)/4,R=(d+v)/4,x=(_+p)/4;return A>b&&A>M?A<.01?(r=0,i=.707106781,a=.707106781):(r=Math.sqrt(A),i=S/r,a=R/r):b>M?b<.01?(r=.707106781,i=0,a=.707106781):(i=Math.sqrt(b),r=S/i,a=x/i):M<.01?(r=.707106781,i=.707106781,a=0):(a=Math.sqrt(M),r=R/a,i=x/a),this.set(r,i,a,e),this}let E=Math.sqrt((p-_)*(p-_)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(p-_)/E,this.y=(d-v)/E,this.z=(u-h)/E,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(jt(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this.w=t.w+(e.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};U0.prototype.isVector4=!0;var de=U0,rs=class extends Sr{constructor(t=1,e=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=r.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:r.depth},a=new We(i),s=r.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,r=1){if(this.width!==t||this.height!==e||this.depth!==r){this.width=t,this.height=e,this.depth=r;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=r,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,r=t.textures.length;e<r;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ri(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ce=class extends rs{constructor(t=1,e=1,r={}){super(t,e,r),this.isWebGLRenderTarget=!0}},Gi=class extends We{constructor(t=null,e=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:r,depth:i},this.magFilter=ye,this.minFilter=ye,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ns=class extends We{constructor(t=null,e=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:r,depth:i},this.magFilter=ye,this.minFilter=ye,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var vs=class vs{constructor(t,e,r,i,a,s,o,l,c,h,d,u,m,_,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,r,i,a,s,o,l,c,h,d,u,m,_,v,p)}set(t,e,r,i,a,s,o,l,c,h,d,u,m,_,v,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=r,f[12]=i,f[1]=a,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=_,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vs().fromArray(this.elements)}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],e[9]=r[9],e[10]=r[10],e[11]=r[11],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],this}copyPosition(t){let e=this.elements,r=t.elements;return e[12]=r[12],e[13]=r[13],e[14]=r[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,r){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,e,r){return this.set(t.x,e.x,r.x,0,t.y,e.y,r.y,0,t.z,e.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,r=t.elements,i=1/Ln.setFromMatrixColumn(t,0).length(),a=1/Ln.setFromMatrixColumn(t,1).length(),s=1/Ln.setFromMatrixColumn(t,2).length();return e[0]=r[0]*i,e[1]=r[1]*i,e[2]=r[2]*i,e[3]=0,e[4]=r[4]*a,e[5]=r[5]*a,e[6]=r[6]*a,e[7]=0,e[8]=r[8]*s,e[9]=r[9]*s,e[10]=r[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,r=t.x,i=t.y,a=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let u=s*h,m=s*d,_=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=_+m*c,e[10]=s*l}else if(t.order==="YXZ"){let u=l*h,m=l*d,_=c*h,v=c*d;e[0]=u+v*o,e[4]=_*o-m,e[8]=s*c,e[1]=s*d,e[5]=s*h,e[9]=-o,e[2]=m*o-_,e[6]=v+u*o,e[10]=s*l}else if(t.order==="ZXY"){let u=l*h,m=l*d,_=c*h,v=c*d;e[0]=u-v*o,e[4]=-s*d,e[8]=_+m*o,e[1]=m+_*o,e[5]=s*h,e[9]=v-u*o,e[2]=-s*c,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){let u=s*h,m=s*d,_=o*h,v=o*d;e[0]=l*h,e[4]=_*c-m,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){let u=s*l,m=s*c,_=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=_*d+m,e[1]=d,e[5]=s*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+_,e[10]=u-v*d}else if(t.order==="XZY"){let u=s*l,m=s*c,_=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=s*h,e[9]=m*d-_,e[2]=_*d-m,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sh,t,Eh)}lookAt(t,e,r){let i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Qr.crossVectors(r,Je),Qr.lengthSq()===0&&(Math.abs(r.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Qr.crossVectors(r,Je)),Qr.normalize(),ya.crossVectors(Je,Qr),i[0]=Qr.x,i[4]=ya.x,i[8]=Je.x,i[1]=Qr.y,i[5]=ya.y,i[9]=Je.y,i[2]=Qr.z,i[6]=ya.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,i=e.elements,a=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],d=r[5],u=r[9],m=r[13],_=r[2],v=r[6],p=r[10],f=r[14],E=r[3],A=r[7],b=r[11],M=r[15],S=i[0],R=i[4],x=i[8],T=i[12],C=i[1],D=i[5],L=i[9],z=i[13],B=i[2],k=i[6],X=i[10],Z=i[14],et=i[3],j=i[7],O=i[11],W=i[15];return a[0]=s*S+o*C+l*B+c*et,a[4]=s*R+o*D+l*k+c*j,a[8]=s*x+o*L+l*X+c*O,a[12]=s*T+o*z+l*Z+c*W,a[1]=h*S+d*C+u*B+m*et,a[5]=h*R+d*D+u*k+m*j,a[9]=h*x+d*L+u*X+m*O,a[13]=h*T+d*z+u*Z+m*W,a[2]=_*S+v*C+p*B+f*et,a[6]=_*R+v*D+p*k+f*j,a[10]=_*x+v*L+p*X+f*O,a[14]=_*T+v*z+p*Z+f*W,a[3]=E*S+A*C+b*B+M*et,a[7]=E*R+A*D+b*k+M*j,a[11]=E*x+A*L+b*X+M*O,a[15]=E*T+A*z+b*Z+M*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[4],i=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],_=t[3],v=t[7],p=t[11],f=t[15],E=l*m-c*u,A=o*m-c*d,b=o*u-l*d,M=s*m-c*h,S=s*u-l*h,R=s*d-o*h;return e*(v*E-p*A+f*b)-r*(_*E-p*M+f*S)+i*(_*A-v*M+f*R)-a*(_*b-v*S+p*R)}determinantAffine(){let t=this.elements,e=t[0],r=t[4],i=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(s*h-o*c)-r*(a*h-o*l)+i*(a*c-s*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,r){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=r),this}invert(){let t=this.elements,e=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],_=t[12],v=t[13],p=t[14],f=t[15],E=e*o-r*s,A=e*l-i*s,b=e*c-a*s,M=r*l-i*o,S=r*c-a*o,R=i*c-a*l,x=h*v-d*_,T=h*p-u*_,C=h*f-m*_,D=d*p-u*v,L=d*f-m*v,z=u*f-m*p,B=E*z-A*L+b*D+M*C-S*T+R*x;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return t[0]=(o*z-l*L+c*D)*k,t[1]=(i*L-r*z-a*D)*k,t[2]=(v*R-p*S+f*M)*k,t[3]=(u*S-d*R-m*M)*k,t[4]=(l*C-s*z-c*T)*k,t[5]=(e*z-i*C+a*T)*k,t[6]=(p*b-_*R-f*A)*k,t[7]=(h*R-u*b+m*A)*k,t[8]=(s*L-o*C+c*x)*k,t[9]=(r*C-e*L-a*x)*k,t[10]=(_*S-v*b+f*E)*k,t[11]=(d*b-h*S-m*E)*k,t[12]=(o*T-s*D-l*x)*k,t[13]=(e*D-r*T+i*x)*k,t[14]=(v*A-_*M-p*E)*k,t[15]=(h*M-d*A+u*E)*k,this}scale(t){let e=this.elements,r=t.x,i=t.y,a=t.z;return e[0]*=r,e[4]*=i,e[8]*=a,e[1]*=r,e[5]*=i,e[9]*=a,e[2]*=r,e[6]*=i,e[10]*=a,e[3]*=r,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,r,i))}makeTranslation(t,e,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,r,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,e,-r,0,0,r,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,0,r,0,0,1,0,0,-r,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,0,r,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let r=Math.cos(e),i=Math.sin(e),a=1-r,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+r,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+r,h*l-i*s,0,c*l-i*o,h*l+i*s,a*l*l+r,0,0,0,0,1),this}makeScale(t,e,r){return this.set(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,e,r,i,a,s){return this.set(1,r,a,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,r){let i=this.elements,a=e._x,s=e._y,o=e._z,l=e._w,c=a+a,h=s+s,d=o+o,u=a*c,m=a*h,_=a*d,v=s*h,p=s*d,f=o*d,E=l*c,A=l*h,b=l*d,M=r.x,S=r.y,R=r.z;return i[0]=(1-(v+f))*M,i[1]=(m+b)*M,i[2]=(_-A)*M,i[3]=0,i[4]=(m-b)*S,i[5]=(1-(u+f))*S,i[6]=(p+E)*S,i[7]=0,i[8]=(_+A)*R,i[9]=(p-E)*R,i[10]=(1-(u+v))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,r){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let a=this.determinantAffine();if(a===0)return r.set(1,1,1),e.identity(),this;let s=Ln.set(i[0],i[1],i[2]).length(),o=Ln.set(i[4],i[5],i[6]).length(),l=Ln.set(i[8],i[9],i[10]).length();a<0&&(s=-s),hr.copy(this);let c=1/s,h=1/o,d=1/l;return hr.elements[0]*=c,hr.elements[1]*=c,hr.elements[2]*=c,hr.elements[4]*=h,hr.elements[5]*=h,hr.elements[6]*=h,hr.elements[8]*=d,hr.elements[9]*=d,hr.elements[10]*=d,e.setFromRotationMatrix(hr),r.x=s,r.y=o,r.z=l,this}makePerspective(t,e,r,i,a,s,o=pr,l=!1){let c=this.elements,h=2*a/(e-t),d=2*a/(r-i),u=(e+t)/(e-t),m=(r+i)/(r-i),_,v;if(l)_=a/(s-a),v=s*a/(s-a);else if(o===pr)_=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===ti)_=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,r,i,a,s,o=pr,l=!1){let c=this.elements,h=2/(e-t),d=2/(r-i),u=-(e+t)/(e-t),m=-(r+i)/(r-i),_,v;if(l)_=1/(s-a),v=s/(s-a);else if(o===pr)_=-2/(s-a),v=-(s+a)/(s-a);else if(o===ti)_=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,r=t.elements;for(let i=0;i<16;i++)if(e[i]!==r[i])return!1;return!0}fromArray(t,e=0){for(let r=0;r<16;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t[e+9]=r[9],t[e+10]=r[10],t[e+11]=r[11],t[e+12]=r[12],t[e+13]=r[13],t[e+14]=r[14],t[e+15]=r[15],t}};vs.prototype.isMatrix4=!0;var Yt=vs,Ln=new F,hr=new Yt,Sh=new F(0,0,0),Eh=new F(1,1,1),Qr=new F,ya=new F,Je=new F,gc=new Yt,_c=new Re,qr=class n{constructor(t=0,e=0,r=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=r,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,r,i=this._order){return this._x=t,this._y=e,this._z=r,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,r=!0){let i=t.elements,a=i[0],s=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-jt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,r){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,r)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _c.setFromEuler(this),this.setFromQuaternion(_c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qr.DEFAULT_ORDER="XYZ";var Hi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Th=0,xc=new F,Dn=new Re,Or=new Yt,ba=new F,Ai=new F,wh=new F,Ah=new Re,yc=new F(1,0,0),bc=new F(0,1,0),vc=new F(0,0,1),Mc={type:"added"},Rh={type:"removed"},Un={type:"childadded",child:null},Lo={type:"childremoved",child:null},be=class n extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=an(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new qr,r=new Re,i=new F(1,1,1);function a(){r.setFromEuler(e,!1)}function s(){e.setFromQuaternion(r,void 0,!1)}e._onChange(a),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Ut}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dn.setFromAxisAngle(t,e),this.quaternion.multiply(Dn),this}rotateOnWorldAxis(t,e){return Dn.setFromAxisAngle(t,e),this.quaternion.premultiply(Dn),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(bc,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(bc,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Or.copy(this.matrixWorld).invert())}lookAt(t,e,r){t.isVector3?ba.copy(t):ba.set(t,e,r);let i=this.parent;this.updateWorldMatrix(!0,!1),Ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Or.lookAt(Ai,ba,this.up):Or.lookAt(ba,Ai,this.up),this.quaternion.setFromRotationMatrix(Or),i&&(Or.extractRotation(i.matrixWorld),Dn.setFromRotationMatrix(Or),this.quaternion.premultiply(Dn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),Un.child=t,this.dispatchEvent(Un),Un.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rh),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Or.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Or.multiply(t.parent.matrixWorld)),t.applyMatrix4(Or),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),Un.child=t,this.dispatchEvent(Un),Un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let r=0,i=this.children.length;r<i;r++){let s=this.children[r].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,r=[]){this[t]===e&&r.push(this);let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].getObjectsByProperty(t,e,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ai,t,wh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ai,Ah,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let r=0,i=e.length;r<i;r++)e[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let r=0,i=e.length;r<i;r++)e[r].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,r=t.y,i=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*r-a[8]*i,a[13]+=r-a[1]*e-a[5]*r-a[9]*i,a[14]+=i-a[2]*e-a[6]*r-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let r=0,i=e.length;r<i;r++)e[r].updateMatrixWorld(t)}updateWorldMatrix(t,e,r=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),e===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let e=t===void 0||typeof t=="string",r={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),u=s(t.skeletons),m=s(t.animations),_=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),m.length>0&&(r.animations=m),_.length>0&&(r.nodes=_)}return r.object=i,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let r=0;r<t.children.length;r++){let i=t.children[r];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};be.DEFAULT_UP=new F(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xe=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ch={type:"move"},ni=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let r of t.hand.values())this._getHandJoint(e,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,r){let i=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){s=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,r),f=this._getHandJoint(c,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&u>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,r),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ch)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let r=new xe;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[e.jointName]=r,t.add(r)}return t.joints[e.jointName]}},Ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tn={h:0,s:0,l:0},va={h:0,s:0,l:0};function Do(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,r,i=qt.workingColorSpace){return this.r=t,this.g=e,this.b=r,qt.colorSpaceToWorking(this,i),this}setHSL(t,e,r,i=qt.workingColorSpace){if(t=yh(t,1),e=jt(e,0,1),r=jt(r,0,1),e===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+e):r+e-r*e,s=2*r-a;this.r=Do(s,a,t+1/3),this.g=Do(s,a,t),this.b=Do(s,a,t-1/3)}return qt.colorSpaceToWorking(this,i),this}setStyle(t,e=He){function r(a){a!==void 0&&parseFloat(a)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=i[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(a,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let r=Ml[t.toLowerCase()];return r!==void 0?this.setHex(r,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}copyLinearToSRGB(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return qt.workingToColorSpace(Fe.copy(this),t),Math.round(jt(Fe.r*255,0,255))*65536+Math.round(jt(Fe.g*255,0,255))*256+Math.round(jt(Fe.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Fe.copy(this),e);let r=Fe.r,i=Fe.g,a=Fe.b,s=Math.max(r,i,a),o=Math.min(r,i,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let d=s-o;switch(c=h<=.5?d/(s+o):d/(2-s-o),s){case r:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-r)/d+2;break;case a:l=(r-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=He){qt.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,r=Fe.g,i=Fe.b;return t!==He?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(t,e,r){return this.getHSL(tn),this.setHSL(tn.h+t,tn.s+e,tn.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(tn),t.getHSL(va);let r=Co(tn.h,va.h,e),i=Co(tn.s,va.s,e),a=Co(tn.l,va.l,e);return this.setHSL(r,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,r=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*r+a[6]*i,this.g=a[1]*e+a[4]*r+a[7]*i,this.b=a[2]*e+a[5]*r+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new Bt;Bt.NAMES=Ml;var Wi=class n{constructor(t,e=1,r=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=r}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Er=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qr,this.environmentIntensity=1,this.environmentRotation=new qr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ur=new F,zr=new F,Uo=new F,kr=new F,Fn=new F,On=new F,Sc=new F,Fo=new F,Oo=new F,zo=new F,ko=new de,Vo=new de,Go=new de,Hr=class n{constructor(t=new F,e=new F,r=new F){this.a=t,this.b=e,this.c=r}static getNormal(t,e,r,i){i.subVectors(r,e),ur.subVectors(t,e),i.cross(ur);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,r,i,a){ur.subVectors(i,e),zr.subVectors(r,e),Uo.subVectors(t,e);let s=ur.dot(ur),o=ur.dot(zr),l=ur.dot(Uo),c=zr.dot(zr),h=zr.dot(Uo),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;let u=1/d,m=(c*l-o*h)*u,_=(s*h-o*l)*u;return a.set(1-m-_,_,m)}static containsPoint(t,e,r,i){return this.getBarycoord(t,e,r,i,kr)===null?!1:kr.x>=0&&kr.y>=0&&kr.x+kr.y<=1}static getInterpolation(t,e,r,i,a,s,o,l){return this.getBarycoord(t,e,r,i,kr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,kr.x),l.addScaledVector(s,kr.y),l.addScaledVector(o,kr.z),l)}static getInterpolatedAttribute(t,e,r,i,a,s){return ko.setScalar(0),Vo.setScalar(0),Go.setScalar(0),ko.fromBufferAttribute(t,e),Vo.fromBufferAttribute(t,r),Go.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(ko,a.x),s.addScaledVector(Vo,a.y),s.addScaledVector(Go,a.z),s}static isFrontFacing(t,e,r,i){return ur.subVectors(r,e),zr.subVectors(t,e),ur.cross(zr).dot(i)<0}set(t,e,r){return this.a.copy(t),this.b.copy(e),this.c.copy(r),this}setFromPointsAndIndices(t,e,r,i){return this.a.copy(t[e]),this.b.copy(t[r]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,r,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ur.subVectors(this.c,this.b),zr.subVectors(this.a,this.b),ur.cross(zr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,r,i,a){return n.getInterpolation(t,this.a,this.b,this.c,e,r,i,a)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let r=this.a,i=this.b,a=this.c,s,o;Fn.subVectors(i,r),On.subVectors(a,r),Fo.subVectors(t,r);let l=Fn.dot(Fo),c=On.dot(Fo);if(l<=0&&c<=0)return e.copy(r);Oo.subVectors(t,i);let h=Fn.dot(Oo),d=On.dot(Oo);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),e.copy(r).addScaledVector(Fn,s);zo.subVectors(t,a);let m=Fn.dot(zo),_=On.dot(zo);if(_>=0&&m<=_)return e.copy(a);let v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(r).addScaledVector(On,o);let p=h*_-m*d;if(p<=0&&d-h>=0&&m-_>=0)return Sc.subVectors(a,i),o=(d-h)/(d-h+(m-_)),e.copy(i).addScaledVector(Sc,o);let f=1/(p+v+u);return s=v*f,o=u*f,e.copy(r).addScaledVector(Fn,s).addScaledVector(On,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tr=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e+=3)this.expandByPoint(dr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,r=t.count;e<r;e++)this.expandByPoint(dr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let r=dr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let r=t.geometry;if(r!==void 0){let a=r.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,dr):dr.fromBufferAttribute(a,s),dr.applyMatrix4(t.matrixWorld),this.expandByPoint(dr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ma.copy(r.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}let i=t.children;for(let a=0,s=i.length;a<s;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dr),dr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,r;return t.normal.x>0?(e=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),e<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ri),Sa.subVectors(this.max,Ri),zn.subVectors(t.a,Ri),kn.subVectors(t.b,Ri),Vn.subVectors(t.c,Ri),en.subVectors(kn,zn),rn.subVectors(Vn,kn),yn.subVectors(zn,Vn);let e=[0,-en.z,en.y,0,-rn.z,rn.y,0,-yn.z,yn.y,en.z,0,-en.x,rn.z,0,-rn.x,yn.z,0,-yn.x,-en.y,en.x,0,-rn.y,rn.x,0,-yn.y,yn.x,0];return!Ho(e,zn,kn,Vn,Sa)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,zn,kn,Vn,Sa))?!1:(Ea.crossVectors(en,rn),e=[Ea.x,Ea.y,Ea.z],Ho(e,zn,kn,Vn,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vr=[new F,new F,new F,new F,new F,new F,new F,new F],dr=new F,Ma=new Tr,zn=new F,kn=new F,Vn=new F,en=new F,rn=new F,yn=new F,Ri=new F,Sa=new F,Ea=new F,bn=new F;function Ho(n,t,e,r,i){for(let a=0,s=n.length-3;a<=s;a+=3){bn.fromArray(n,a);let o=i.x*Math.abs(bn.x)+i.y*Math.abs(bn.y)+i.z*Math.abs(bn.z),l=t.dot(bn),c=e.dot(bn),h=r.dot(bn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _e=new F,Ta=new Dt,Bh=0,Oe=class extends Sr{constructor(t,e,r=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=r,this.usage=A0,this.updateRanges=[],this.gpuType=ar,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,r){t*=this.itemSize,r*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[r+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,r=this.count;e<r;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,r=this.count;e<r;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,r=this.count;e<r;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let r=this.array[t*this.itemSize+e];return this.normalized&&(r=br(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=re(r,this.array)),this.array[t*this.itemSize+e]=r,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=br(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=br(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=br(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=br(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=r,this}setXYZ(t,e,r,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),r=re(r,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=i,this}setXYZW(t,e,r,i,a){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),r=re(r,this.array),i=re(i,this.array),a=re(a,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var qi=class extends Oe{constructor(t,e,r){super(new Uint16Array(t),e,r)}};var Yi=class extends Oe{constructor(t,e,r){super(new Uint32Array(t),e,r)}};var Ie=class extends Oe{constructor(t,e,r){super(new Float32Array(t),e,r)}},Ih=new Tr,Ci=new F,Wo=new F,Yr=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let r=this.center;e!==void 0?r.copy(e):Ih.setFromPoints(t).getCenter(r);let i=0;for(let a=0,s=t.length;a<s;a++)i=Math.max(i,r.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let r=this.center.distanceToSquared(t);return e.copy(t),r>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ci.subVectors(t,this.center);let e=Ci.lengthSq();if(e>this.radius*this.radius){let r=Math.sqrt(e),i=(r-this.radius)*.5;this.center.addScaledVector(Ci,i/r),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ci.copy(t.center).add(Wo)),this.expandByPoint(Ci.copy(t.center).sub(Wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ph=0,rr=new Yt,qo=new be,Gn=new F,$e=new Tr,Bi=new Tr,we=new F,Be=class n extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=an(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_h(t)?Yi:qi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,r=0){this.groups.push({start:t,count:e,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new Ut().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rr.makeRotationFromQuaternion(t),this.applyMatrix4(rr),this}rotateX(t){return rr.makeRotationX(t),this.applyMatrix4(rr),this}rotateY(t){return rr.makeRotationY(t),this.applyMatrix4(rr),this}rotateZ(t){return rr.makeRotationZ(t),this.applyMatrix4(rr),this}translate(t,e,r){return rr.makeTranslation(t,e,r),this.applyMatrix4(rr),this}scale(t,e,r){return rr.makeScale(t,e,r),this.applyMatrix4(rr),this}lookAt(t){return qo.lookAt(t),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gn).negate(),this.translate(Gn.x,Gn.y,Gn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let r=[];for(let i=0,a=t.length;i<a;i++){let s=t[i];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ie(r,3))}else{let r=Math.min(t.length,e.count);for(let i=0;i<r;i++){let a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let r=0,i=e.length;r<i;r++){let a=e[r];$e.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let r=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let a=0,s=e.length;a<s;a++){let o=e[a];Bi.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors($e.min,Bi.min),$e.expandByPoint(we),we.addVectors($e.max,Bi.max),$e.expandByPoint(we)):($e.expandByPoint(Bi.min),$e.expandByPoint(Bi.max))}$e.getCenter(r);let i=0;for(let a=0,s=t.count;a<s;a++)we.fromBufferAttribute(t,a),i=Math.max(i,r.distanceToSquared(we));if(e)for(let a=0,s=e.length;a<s;a++){let o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)we.fromBufferAttribute(o,c),l&&(Gn.fromBufferAttribute(t,c),we.add(Gn)),i=Math.max(i,r.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=e.position,i=e.normal,a=e.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Oe(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[];for(let x=0;x<r.count;x++)o[x]=new F,l[x]=new F;let c=new F,h=new F,d=new F,u=new Dt,m=new Dt,_=new Dt,v=new F,p=new F;function f(x,T,C){c.fromBufferAttribute(r,x),h.fromBufferAttribute(r,T),d.fromBufferAttribute(r,C),u.fromBufferAttribute(a,x),m.fromBufferAttribute(a,T),_.fromBufferAttribute(a,C),h.sub(c),d.sub(c),m.sub(u),_.sub(u);let D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(D),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(D),o[x].add(v),o[T].add(v),o[C].add(v),l[x].add(p),l[T].add(p),l[C].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let x=0,T=E.length;x<T;++x){let C=E[x],D=C.start,L=C.count;for(let z=D,B=D+L;z<B;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let A=new F,b=new F,M=new F,S=new F;function R(x){M.fromBufferAttribute(i,x),S.copy(M);let T=o[x];A.copy(T),A.sub(M.multiplyScalar(M.dot(T))).normalize(),b.crossVectors(S,T);let D=b.dot(l[x])<0?-1:1;s.setXYZW(x,A.x,A.y,A.z,D)}for(let x=0,T=E.length;x<T;++x){let C=E[x],D=C.start,L=C.count;for(let z=D,B=D+L;z<B;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==e.count)r=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",r);else for(let u=0,m=r.count;u<m;u++)r.setXYZ(u,0,0,0);let i=new F,a=new F,s=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,m=t.count;u<m;u+=3){let _=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,_),a.fromBufferAttribute(e,v),s.fromBufferAttribute(e,p),h.subVectors(s,a),d.subVectors(i,a),h.cross(d),o.fromBufferAttribute(r,_),l.fromBufferAttribute(r,v),c.fromBufferAttribute(r,p),o.add(h),l.add(h),c.add(h),r.setXYZ(_,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)i.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),s.fromBufferAttribute(e,u+2),h.subVectors(s,a),d.subVectors(i,a),h.cross(d),r.setXYZ(u+0,h.x,h.y,h.z),r.setXYZ(u+1,h.x,h.y,h.z),r.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,r=t.count;e<r;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),m=0,_=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let f=0;f<h;f++)u[_++]=c[m++]}return new Oe(u,h,d)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,r=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,r);e.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,r);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},is=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=A0,this.updateRanges=[],this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,r){t*=this.stride,r*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[r+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(e,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Ge=new F,ji=class n{constructor(t,e,r,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=r,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,r=this.data.count;e<r;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let r=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(r=br(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=re(r,this.array)),this.data.array[t*this.data.stride+this.offset+e]=r,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=br(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=br(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=br(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=br(e,this.array)),e}setXY(t,e,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=r,this}setXYZ(t,e,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),r=re(r,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=r,this.data.array[t+2]=i,this}setXYZW(t,e,r,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),r=re(r,this.array),i=re(i,this.array),a=re(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=r,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){ki("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let r=0;r<this.count;r++){let i=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ki("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let r=0;r<this.count;r++){let i=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yo=new F,Nh=new F,Lh=new Ut,fr=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,r,i){return this.normal.set(t,e,r),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,r){let i=Yo.subVectors(r,e).cross(Nh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,r=!0){let i=t.delta(Yo),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/a;return r===!0&&(s<0||s>1)?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return e<0&&r>0||r<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let r=e||Lh.getNormalMatrix(t),i=this.coplanarPoint(Yo).applyMatrix4(t),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dh=0,wr=class extends Sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=an(),this.name="",this.type="Material",this.blending=fi,this.side=hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=u0,this.blendDst=d0,this.blendEquation=Tn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Kn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let r=t[e];if(r===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector2&&r&&r.isVector2||i&&i.isEuler&&r&&r.isEuler||i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(e){let a=i(t.textures),s=i(t.images);a.length>0&&(r.textures=a),s.length>0&&(r.images=s)}return r}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(r=>new fr().fromJSON(r))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Dt().fromArray(r)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,r=null;if(e!==null){let i=e.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=e[a].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ii=class extends wr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hn,Ii=new F,Wn=new F,qn=new F,Yn=new Dt,Pi=new Dt,Sl=new Yt,wa=new F,Ni=new F,Aa=new F,Ec=new Dt,jo=new Dt,Tc=new Dt,Xi=class extends be{constructor(t=new ii){if(super(),this.isSprite=!0,this.type="Sprite",Hn===void 0){Hn=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new is(e,5);Hn.setIndex([0,1,2,0,2,3]),Hn.setAttribute("position",new ji(r,3,0,!1)),Hn.setAttribute("uv",new ji(r,2,3,!1))}this.geometry=Hn,this.material=t,this.center=new Dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wn.setFromMatrixScale(this.matrixWorld),Sl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wn.multiplyScalar(-qn.z);let r=this.material.rotation,i,a;r!==0&&(a=Math.cos(r),i=Math.sin(r));let s=this.center;Ra(wa.set(-.5,-.5,0),qn,s,Wn,i,a),Ra(Ni.set(.5,-.5,0),qn,s,Wn,i,a),Ra(Aa.set(.5,.5,0),qn,s,Wn,i,a),Ec.set(0,0),jo.set(1,0),Tc.set(1,1);let o=t.ray.intersectTriangle(wa,Ni,Aa,!1,Ii);if(o===null&&(Ra(Ni.set(-.5,.5,0),qn,s,Wn,i,a),jo.set(0,1),o=t.ray.intersectTriangle(wa,Aa,Ni,!1,Ii),o===null))return;let l=t.ray.origin.distanceTo(Ii);l<t.near||l>t.far||e.push({distance:l,point:Ii.clone(),uv:Hr.getInterpolation(Ii,wa,Ni,Aa,Ec,jo,Tc,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ra(n,t,e,r,i,a){Yn.subVectors(n,e).addScalar(.5).multiply(r),i!==void 0?(Pi.x=a*Yn.x-i*Yn.y,Pi.y=i*Yn.x+a*Yn.y):Pi.copy(Yn),n.copy(t),n.x+=Pi.x,n.y+=Pi.y,n.applyMatrix4(Sl)}var Gr=new F,Xo=new F,Ca=new F,Ba=new F,Zi=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let r=e.dot(this.direction);return r<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gr.copy(this.origin).addScaledVector(this.direction,e),Gr.distanceToSquared(t))}distanceSqToSegment(t,e,r,i){Xo.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),Ba.copy(this.origin).sub(Xo);let a=t.distanceTo(e)*.5,s=-this.direction.dot(Ca),o=Ba.dot(this.direction),l=-Ba.dot(Ca),c=Ba.lengthSq(),h=Math.abs(1-s*s),d,u,m,_;if(h>0)if(d=s*l-o,u=s*o-l,_=a*h,d>=0)if(u>=-_)if(u<=_){let v=1/h;d*=v,u*=v,m=d*(d+s*u+2*o)+u*(s*d+u+2*l)+c}else u=a,d=Math.max(0,-(s*u+o)),m=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(s*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-s*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),m=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-a,-l),a),m=u*(u+2*l)+c):(d=Math.max(0,-(s*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),m=-d*d+u*(u+2*l)+c);else u=s>0?-a:a,d=Math.max(0,-(s*u+o)),m=-d*d+u*(u+2*l)+c;return r&&r.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Xo).addScaledVector(Ca,u),m}intersectSphere(t,e){if(t.radius<0)return null;Gr.subVectors(t.center,this.origin);let r=Gr.dot(this.direction),i=Gr.dot(Gr)-r*r,a=t.radius*t.radius;if(i>a)return null;let s=Math.sqrt(a-i),o=r-s,l=r+s;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(t.normal)+t.constant)/e;return r>=0?r:null}intersectPlane(t,e){let r=this.distanceToPlane(t);return r===null?null:this.at(r,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let r,i,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(r=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(r=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,s=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,s=(t.min.y-u.y)*h),r>s||a>i||((a>r||isNaN(r))&&(r=a),(s<i||isNaN(i))&&(i=s),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),r>l||o>i)||((o>r||r!==r)&&(r=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(r>=0?r:i,e)}intersectsBox(t){return this.intersectBox(t,Gr)!==null}intersectTriangle(t,e,r,i,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-s.x,u=t.y-s.y,m=t.z-s.z,_=e.x-s.x,v=e.y-s.y,p=e.z-s.z,f=r.x-s.x,E=r.y-s.y,A=r.z-s.z,b=Math.abs(l),M=Math.abs(c),S=Math.abs(h),R,x,T,C,D,L,z,B,k,X,Z,et;if(b>=M&&b>=S?(T=l,L=d,k=_,et=f,l>=0?(R=c,x=h,C=u,D=m,z=v,B=p,X=E,Z=A):(R=h,x=c,C=m,D=u,z=p,B=v,X=A,Z=E)):M>=S?(T=c,L=u,k=v,et=E,c>=0?(R=h,x=l,C=m,D=d,z=p,B=_,X=A,Z=f):(R=l,x=h,C=d,D=m,z=_,B=p,X=f,Z=A)):(T=h,L=m,k=p,et=A,h>=0?(R=l,x=c,C=d,D=u,z=_,B=v,X=f,Z=E):(R=c,x=l,C=u,D=d,z=v,B=_,X=E,Z=f)),T===0)return null;let j=R/T,O=x/T,W=1/T,st=C-j*L,at=D-O*L,Et=z-j*k,Lt=B-O*k,It=X-j*et,Y=Z-O*et,tt=It*Lt-Y*Et,bt=st*Y-at*It,Ft=Et*at-Lt*st;if(i){if(tt<0||bt<0||Ft<0)return null}else if((tt<0||bt<0||Ft<0)&&(tt>0||bt>0||Ft>0))return null;let xt=tt+bt+Ft;if(xt===0)return null;let Vt=W*(tt*L+bt*k+Ft*et);return(xt>0?Vt<0:Vt>0)?null:this.at(Vt/xt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mr=class extends wr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qr,this.combine=Ms,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wc=new Yt,vn=new Zi,Ia=new Yr,Ac=new F,Pa=new F,Na=new F,La=new F,Zo=new F,Da=new F,Rc=new F,Ua=new F,ce=class extends be{constructor(t=new Be,e=new mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let i=e[r[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=i.length;a<s;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){let r=this.geometry,i=r.attributes.position,a=r.morphAttributes.position,s=r.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(a&&o){Da.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(Zo.fromBufferAttribute(d,t),s?Da.addScaledVector(Zo,h):Da.addScaledVector(Zo.sub(e),h))}e.add(Da)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ia.copy(r.boundingSphere),Ia.applyMatrix4(a),vn.copy(t.ray).recast(t.near),!(Ia.containsPoint(vn.origin)===!1&&(vn.intersectSphere(Ia,Ac)===null||vn.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(wc.copy(a).invert(),vn.copy(t.ray).applyMatrix4(wc),!(r.boundingBox!==null&&vn.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,e,vn)))}_computeIntersections(t,e,r){let i,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,v=u.length;_<v;_++){let p=u[_],f=s[p.materialIndex],E=Math.max(p.start,m.start),A=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let b=E,M=A;b<M;b+=3){let S=o.getX(b),R=o.getX(b+1),x=o.getX(b+2);i=Fa(this,f,t,r,c,h,d,S,R,x),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=_,f=v;p<f;p+=3){let E=o.getX(p),A=o.getX(p+1),b=o.getX(p+2);i=Fa(this,s,t,r,c,h,d,E,A,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,v=u.length;_<v;_++){let p=u[_],f=s[p.materialIndex],E=Math.max(p.start,m.start),A=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=E,M=A;b<M;b+=3){let S=b,R=b+1,x=b+2;i=Fa(this,f,t,r,c,h,d,S,R,x),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=_,f=v;p<f;p+=3){let E=p,A=p+1,b=p+2;i=Fa(this,s,t,r,c,h,d,E,A,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Uh(n,t,e,r,i,a,s,o){let l;if(t.side===qe?l=r.intersectTriangle(s,a,i,!0,o):l=r.intersectTriangle(i,a,s,t.side===hn,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:n}}function Fa(n,t,e,r,i,a,s,o,l,c){n.getVertexPosition(o,Pa),n.getVertexPosition(l,Na),n.getVertexPosition(c,La);let h=Uh(n,t,e,r,Pa,Na,La,Rc);if(h){let d=new F;Hr.getBarycoord(Rc,Pa,Na,La,d),i&&(h.uv=Hr.getInterpolatedAttribute(i,o,l,c,d,new Dt)),a&&(h.uv1=Hr.getInterpolatedAttribute(a,o,l,c,d,new Dt)),s&&(h.normal=Hr.getInterpolatedAttribute(s,o,l,c,d,new F),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Hr.getNormal(Pa,Na,La,u.normal),h.face=u,h.barycoord=d}return h}var Ji=class extends We{constructor(t=null,e=1,r=1,i,a,s,o,l,c=ye,h=ye,d,u){super(null,s,o,l,c,h,i,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=class extends Oe{constructor(t,e,r,i=1){super(t,e,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jn=new Yt,Cc=new Yt,Oa=[],Bc=new Tr,Fh=new Yt,Li=new ce,Di=new Yr,Ki=class extends ce{constructor(t,e,r){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<r;i++)this.setMatrixAt(i,Fh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<e;r++)this.getMatrixAt(r,jn),Bc.copy(t.boundingBox).applyMatrix4(jn),this.boundingBox.union(Bc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<e;r++)this.getMatrixAt(r,jn),Di.copy(t.boundingSphere).applyMatrix4(jn),this.boundingSphere.union(Di)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let r=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=r.length+1,s=t*a+1;for(let o=0;o<r.length;o++)r[o]=i[s+o]}raycast(t,e){let r=this.matrixWorld,i=this.count;if(Li.geometry=this.geometry,Li.material=this.material,Li.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Di.copy(this.boundingSphere),Di.applyMatrix4(r),t.ray.intersectsSphere(Di)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,jn),Cc.multiplyMatrices(r,jn),Li.matrixWorld=Cc,Li.raycast(t,Oa);for(let s=0,o=Oa.length;s<o;s++){let l=Oa[s];l.instanceId=a,l.object=this,e.push(l)}Oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let r=e.morphTargetInfluences,i=r.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(i*this.count),i,this.count,Cs,ar));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<r.length;c++)s+=r[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=i*t;return a[l]=o,a.set(r,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mn=new Yr,Oh=new Dt(.5,.5),za=new F,ai=class{constructor(t=new fr,e=new fr,r=new fr,i=new fr,a=new fr,s=new fr){this.planes=[t,e,r,i,a,s]}set(t,e,r,i,a,s){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(r),o[3].copy(i),o[4].copy(a),o[5].copy(s),this}copy(t){let e=this.planes;for(let r=0;r<6;r++)e[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,e=pr,r=!1){let i=this.planes,a=t.elements,s=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],m=a[7],_=a[8],v=a[9],p=a[10],f=a[11],E=a[12],A=a[13],b=a[14],M=a[15];if(i[0].setComponents(c-s,m-h,f-_,M-E).normalize(),i[1].setComponents(c+s,m+h,f+_,M+E).normalize(),i[2].setComponents(c+o,m+d,f+v,M+A).normalize(),i[3].setComponents(c-o,m-d,f-v,M-A).normalize(),r)i[4].setComponents(l,u,p,b).normalize(),i[5].setComponents(c-l,m-u,f-p,M-b).normalize();else if(i[4].setComponents(c-l,m-u,f-p,M-b).normalize(),e===pr)i[5].setComponents(c+l,m+u,f+p,M+b).normalize();else if(e===ti)i[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mn)}intersectsSprite(t){Mn.center.set(0,0,0);let e=Oh.distanceTo(t.center);return Mn.radius=.7071067811865476+e,Mn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mn)}intersectsSphere(t){let e=this.planes,r=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let r=0;r<6;r++){let i=e[r];if(za.x=i.normal.x>0?t.max.x:t.min.x,za.y=i.normal.y>0?t.max.y:t.min.y,za.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var si=class extends wr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ic=new Yt,r0=new Zi,ka=new Yr,Va=new F,Qi=class extends be{constructor(t=new Be,e=new si){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let r=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,s=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),ka.copy(r.boundingSphere),ka.applyMatrix4(i),ka.radius+=a,t.ray.intersectsSphere(ka)===!1)return;Ic.copy(i).invert(),r0.copy(t.ray).applyMatrix4(Ic);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=r.index,d=r.attributes.position;if(c!==null){let u=Math.max(0,s.start),m=Math.min(c.count,s.start+s.count);for(let _=u,v=m;_<v;_++){let p=c.getX(_);Va.fromBufferAttribute(d,p),Pc(Va,p,l,i,t,e,this)}}else{let u=Math.max(0,s.start),m=Math.min(d.count,s.start+s.count);for(let _=u,v=m;_<v;_++)Va.fromBufferAttribute(d,_),Pc(Va,_,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let i=e[r[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=i.length;a<s;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Pc(n,t,e,r,i,a,s){let o=r0.distanceSqToPoint(n);if(o<e){let l=new F;r0.closestPointToPoint(n,l),l.applyMatrix4(r);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var ta=class extends We{constructor(t=[],e=un,r,i,a,s,o,l,c,h){super(t,e,r,i,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oi=class extends We{constructor(t,e,r,i,a,s,o,l,c){super(t,e,r,i,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ar=class extends We{constructor(t,e,r=tr,i,a,s,o=ye,l=ye,c,h=Mr,d=1){if(h!==Mr&&h!==dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,a,s,o,l,h,r,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ri(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},as=class extends Ar{constructor(t,e=tr,r=un,i,a,s=ye,o=ye,l,c=Mr){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,r,i,a,s,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rr=class n extends Be{constructor(t=1,e=1,r=1,i=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:r,widthSegments:i,heightSegments:a,depthSegments:s};let o=this;i=Math.floor(i),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,m=0;_("z","y","x",-1,-1,r,e,t,s,a,0),_("z","y","x",1,-1,r,e,-t,s,a,1),_("x","z","y",1,1,t,r,e,i,s,2),_("x","z","y",1,-1,t,r,-e,i,s,3),_("x","y","z",1,-1,t,e,r,i,a,4),_("x","y","z",-1,-1,t,e,-r,i,a,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(d,2));function _(v,p,f,E,A,b,M,S,R,x,T){let C=b/R,D=M/x,L=b/2,z=M/2,B=S/2,k=R+1,X=x+1,Z=0,et=0,j=new F;for(let O=0;O<X;O++){let W=O*D-z;for(let st=0;st<k;st++){let at=st*C-L;j[v]=at*E,j[p]=W*A,j[f]=B,c.push(j.x,j.y,j.z),j[v]=0,j[p]=0,j[f]=S>0?1:-1,h.push(j.x,j.y,j.z),d.push(st/R),d.push(1-O/x),Z+=1}}for(let O=0;O<x;O++)for(let W=0;W<R;W++){let st=u+W+k*O,at=u+W+k*(O+1),Et=u+(W+1)+k*(O+1),Lt=u+(W+1)+k*O;l.push(st,at,Lt),l.push(at,Et,Lt),et+=6}o.addGroup(m,et,T),m+=et,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var nr=class n extends Be{constructor(t=1,e=1,r=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:r,heightSegments:i};let a=t/2,s=e/2,o=Math.floor(r),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,m=[],_=[],v=[],p=[];for(let f=0;f<h;f++){let E=f*u-s;for(let A=0;A<c;A++){let b=A*d-a;_.push(b,-E,0),v.push(0,0,1),p.push(A/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){let A=E+c*f,b=E+c*(f+1),M=E+1+c*(f+1),S=E+1+c*f;m.push(A,b,S),m.push(b,M,S)}this.setIndex(m),this.setAttribute("position",new Ie(_,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function An(n){let t={};for(let e in n){t[e]={};for(let r in n[e]){let i=n[e][r];if(Nc(i))i.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][r]=null):t[e][r]=i.clone();else if(Array.isArray(i))if(Nc(i[0])){let a=[];for(let s=0,o=i.length;s<o;s++)a[s]=i[s].clone();t[e][r]=a}else t[e][r]=i.slice();else t[e][r]=i}}return t}function ze(n){let t={};for(let e=0;e<n.length;e++){let r=An(n[e]);for(let i in r)t[i]=r[i]}return t}function Nc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zh(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function C0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var El={clone:An,merge:ze},kh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends wr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kh,this.fragmentShader=Vh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=An(t.uniforms),this.uniformsGroups=zh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(e.extensions=r),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let r in t.uniforms){let i=t.uniforms[r];switch(this.uniforms[r]={},i.type){case"t":this.uniforms[r].value=e[i.value]||null;break;case"c":this.uniforms[r].value=new Bt().setHex(i.value);break;case"v2":this.uniforms[r].value=new Dt().fromArray(i.value);break;case"v3":this.uniforms[r].value=new F().fromArray(i.value);break;case"v4":this.uniforms[r].value=new de().fromArray(i.value);break;case"m3":this.uniforms[r].value=new Ut().fromArray(i.value);break;case"m4":this.uniforms[r].value=new Yt().fromArray(i.value);break;default:this.uniforms[r].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)this.extensions[r]=t.extensions[r];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ss=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ke=class extends wr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qr,this.combine=Ms,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},os=class extends wr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ll,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cs=class extends wr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xn(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Jo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var sn=class{constructor(t,e,r,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(r),this.sampleValues=e,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,r=this._cachedIndex,i=e[r],a=e[r-1];r:{t:{let s;e:{n:if(!(t<i)){for(let o=r+2;;){if(i===void 0){if(t<a)break n;return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===o)break;if(a=i,i=e[++r],t<i)break t}s=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(r=2,a=o);for(let l=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===l)break;if(i=a,a=e[--r-1],t>=a)break t}s=r,r=0;break e}break r}for(;r<s;){let o=r+s>>>1;t<e[o]?s=o:r=o+1}if(i=e[r],a=e[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=t*i;for(let s=0;s!==i;++s)e[s]=r[a+s];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ls=class extends sn{constructor(t,e,r,i){super(t,e,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qo,endingEnd:Qo}}intervalChanged_(t,e,r){let i=this.parameterPositions,a=t-2,s=t+1,o=i[a],l=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case t0:a=t,o=2*e-r;break;case e0:a=i.length-2,o=e+i[a]-i[a+1];break;default:a=t,o=r}if(l===void 0)switch(this.getSettings_().endingEnd){case t0:s=t,l=2*r-e;break;case e0:s=1,l=r+i[1]-i[0];break;default:s=t-1,l=e}let c=(r-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-r),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(t,e,r,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,_=(r-e)/(i-e),v=_*_,p=v*_,f=-u*p+2*u*v-u*_,E=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*_+1,A=(-1-m)*p+(1.5+m)*v+.5*_,b=m*p-m*v;for(let M=0;M!==o;++M)a[M]=f*s[h+M]+E*s[c+M]+A*s[l+M]+b*s[d+M];return a}},hs=class extends sn{constructor(t,e,r,i){super(t,e,r,i)}interpolate_(t,e,r,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(r-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)a[u]=s[c+u]*d+s[l+u]*h;return a}},us=class extends sn{constructor(t,e,r,i){super(t,e,r,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ds=class extends sn{interpolate_(t,e,r,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(r-e)/(i-e),v=1-_;for(let p=0;p!==o;++p)a[p]=s[c+p]*v+s[l+p]*_;return a}let u=o*2,m=t-1;for(let _=0;_!==o;++_){let v=s[c+_],p=s[l+_],f=m*u+_*2,E=d[f],A=d[f+1],b=t*u+_*2,M=h[b],S=h[b+1],R=Hh(r,e,E,M,i);a[_]=Tl(R,v,A,S,p)}return a}};function Tl(n,t,e,r,i){let a=1-n;return a*a*a*t+3*a*a*n*e+3*a*n*n*r+n*n*n*i}function Gh(n,t,e,r,i){let a=1-n;return 3*a*a*(e-t)+6*a*n*(r-e)+3*n*n*(i-r)}function Hh(n,t,e,r,i){let a=(n-t)/(i-t);for(let s=0;s<8;s++){let o=Tl(a,t,e,r,i)-n;if(Math.abs(o)<1e-10)break;let l=Gh(a,t,e,r,i);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Qe=class{constructor(t,e,r,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xn(e,this.TimeBufferType),this.values=Xn(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,r;if(e.toJSON!==this.toJSON)r=e.toJSON(t);else{r={name:t.name,times:Xn(t.times,Array),values:Xn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(r.interpolation=i),Jo(t.settings)&&(r.settings={inTangents:Xn(t.settings.inTangents,Array),outTangents:Xn(t.settings.outTangents,Array)})}return r.type=t.ValueTypeName,r}InterpolantFactoryMethodDiscrete(t){return new us(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ls(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ds(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ui:e=this.InterpolantFactoryMethodDiscrete;break;case ts:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case Ko:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return Nt("KeyframeTrack:",r),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ui;case this.InterpolantFactoryMethodLinear:return ts;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let r=0,i=e.length;r!==i;++r)e[r]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let r=0,i=e.length;r!==i;++r)e[r]*=t;Jo(this.settings)&&(Lc(this.settings.inTangents,t),Lc(this.settings.outTangents,t))}return this}trim(t,e){let r=this.times,i=r.length,a=0,s=i-1;for(;a!==i&&r[a]<t;)++a;for(;s!==-1&&r[s]>e;)--s;if(++s,a!==0||s!==i){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=r.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let r=this.times,i=this.values,a=r.length;a===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==a;o++){let l=r[o];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(s!==null&&s>l){Pt("KeyframeTrack: Out of order keys.",this,o,l,s),t=!1;break}s=l}if(i!==void 0&&xh(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Pt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===Wa,a=t.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*r,u=d-r,m=d+r;for(let _=0;_!==r;++_){let v=e[d+_];if(v!==e[u+_]||v!==e[m+_]){l=!0;break}}}if(l){if(o!==s){t[s]=t[o];let d=o*r,u=s*r;for(let m=0;m!==r;++m)e[u+m]=e[d+m]}++s}}if(a>0){t[s]=t[a];for(let o=a*r,l=s*r,c=0;c!==r;++c)e[l+c]=e[o+c];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*r)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),r=this.constructor,i=new r(this.name,t,e);return i.createInterpolant=this.createInterpolant,Jo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Lc(n,t){for(let e=0,r=n.length;e!==r;e+=2)n[e]*=t}Qe.prototype.ValueTypeName="";Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=ts;var on=class extends Qe{constructor(t,e,r){super(t,e,r)}};on.prototype.ValueTypeName="bool";on.prototype.ValueBufferType=Array;on.prototype.DefaultInterpolation=Ui;on.prototype.InterpolantFactoryMethodLinear=void 0;on.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Qe{constructor(t,e,r,i){super(t,e,r,i)}};fs.prototype.ValueTypeName="color";var ps=class extends Qe{constructor(t,e,r,i){super(t,e,r,i)}};ps.prototype.ValueTypeName="number";var ms=class extends sn{constructor(t,e,r,i){super(t,e,r,i)}interpolate_(t,e,r,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(r-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Re.slerpFlat(a,0,s,c-o,s,c,l);return a}},ra=class extends Qe{constructor(t,e,r,i){super(t,e,r,i)}InterpolantFactoryMethodLinear(t){return new ms(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var cn=class extends Qe{constructor(t,e,r){super(t,e,r)}};cn.prototype.ValueTypeName="string";cn.prototype.ValueBufferType=Array;cn.prototype.DefaultInterpolation=Ui;cn.prototype.InterpolantFactoryMethodLinear=void 0;cn.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Qe{constructor(t,e,r,i){super(t,e,r,i)}};gs.prototype.ValueTypeName="vector";var _s=class{constructor(t,e,r){let i=this,a=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=r,this._abortController=null,this.itemStart=function(h){o++,a===!1&&i.onStart!==void 0&&i.onStart(h,s,o),a=!0},this.itemEnd=function(h){s++,i.onProgress!==void 0&&i.onProgress(h,s,o),s===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wl=new _s,xs=class{constructor(t){this.manager=t!==void 0?t:wl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let r=this;return new Promise(function(i,a){r.load(t,i,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ln=class extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},na=class extends ln{constructor(t,e,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$o=new Yt,Dc=new F,Uc=new F,ci=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Ze,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Dc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dc),Uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,r,i){$o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r.setFromProjectionMatrix($o,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,s=i?i.z/a.x:1,o=i?i.w/a.y:1,l=i?i.x/a.x:0,c=i?i.y/a.y:0;t.coordinateSystem===ti||t.reversedDepth?e.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply($o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ga=new F,Ha=new Re,yr=new F,ia=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=pr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ga,Ha,yr),yr.x===1&&yr.y===1&&yr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Ha,yr.set(1,1,1)).invert()}updateWorldMatrix(t,e,r=!1){super.updateWorldMatrix(t,e,r),this.matrixWorld.decompose(Ga,Ha,yr),yr.x===1&&yr.y===1&&yr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Ha,yr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},nn=new F,Fc=new Dt,Oc=new Dt,Ae=class extends ia{constructor(t=50,e=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vi*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,r){nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(nn.x,nn.y).multiplyScalar(-t/nn.z),nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(nn.x,nn.y).multiplyScalar(-t/nn.z)}getViewSize(t,e){return this.getViewBounds(t,Fc,Oc),e.subVectors(Oc,Fc)}setViewOffset(t,e,r,i,a,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ro*.5*this.fov)/this.zoom,r=2*e,i=this.aspect*r,a=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*i/l,e-=s.offsetY*r/c,i*=s.width/l,r*=s.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},n0=class extends ci{constructor(){super(new Ae(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,r=Vi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(r!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=r,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},li=class extends ln{constructor(t,e,r=0,i=Math.PI/3,a=0,s=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.distance=r,this.angle=i,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new n0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},i0=class extends ci{constructor(){super(new Ae(90,1,.5,500)),this.isPointLightShadow=!0}},hi=class extends ln{constructor(t,e,r=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new i0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},gr=class extends ia{constructor(t=-1,e=1,r=1,i=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=r,this.bottom=i,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,r,i,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-t,s=r+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},a0=class extends ci{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ui=class extends ln{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new a0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},En=class extends ln{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Zn=-90,Jn=1,ys=class extends be{constructor(t,e,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ae(Zn,Jn,t,e);i.layers=this.layers,this.add(i);let a=new Ae(Zn,Jn,t,e);a.layers=this.layers,this.add(a);let s=new Ae(Zn,Jn,t,e);s.layers=this.layers,this.add(s);let o=new Ae(Zn,Jn,t,e);o.layers=this.layers,this.add(o);let l=new Ae(Zn,Jn,t,e);l.layers=this.layers,this.add(l);let c=new Ae(Zn,Jn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[r,i,a,s,o,l]=e;for(let c of e)this.remove(c);if(t===pr)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ti)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(r,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(r,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(r,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(r,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(r,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),r.texture.generateMipmaps=v,t.setRenderTarget(r,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=_,r.texture.needsPMREMUpdate=!0}},bs=class extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var B0="\\[\\]\\.:\\/",Wh=new RegExp("["+B0+"]","g"),I0="[^"+B0+"]",qh="[^"+B0.replace("\\.","")+"]",Yh=/((?:WC+[\/:])*)/.source.replace("WC",I0),jh=/(WCOD+)?/.source.replace("WCOD",qh),Xh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",I0),Zh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",I0),Jh=new RegExp("^"+Yh+jh+Xh+Zh+"$"),$h=["material","materials","bones","map"],s0=class{constructor(t,e,r){let i=r||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(t,e)}setValue(t,e){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].unbind()}},he=class n{constructor(t,e,r){this.path=e,this.parsedPath=r||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,r):new n(t,e,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wh,"")}static parseTrackName(t){let e=Jh.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=r.nodeName&&r.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=r.nodeName.substring(i+1);$h.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,i),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(e);if(r!==void 0)return r}if(t.children){let r=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===e||o.uuid===e)return o;let l=r(o.children);if(l)return l}return null},i=r(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)t[e++]=r[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,r=e.objectName,i=e.propertyName,a=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=e.objectIndex;switch(r){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[i];if(s===void 0){let c=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=s0;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ug=new Float32Array(1);var F0=class F0{constructor(t,e,r,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,r,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let r=0;r<4;r++)this.elements[r]=t[r+e];return this}set(t,e,r,i){let a=this.elements;return a[0]=t,a[2]=e,a[1]=r,a[3]=i,this}};F0.prototype.isMatrix2=!0;var o0=F0;function P0(n,t,e,r){let i=Kh(r);switch(e){case T0:return n*t;case Cs:return n*t/i.components*i.byteLength;case Bs:return n*t/i.components*i.byteLength;case fn:return n*t*2/i.components*i.byteLength;case Is:return n*t*2/i.components*i.byteLength;case w0:return n*t*3/i.components*i.byteLength;case sr:return n*t*4/i.components*i.byteLength;case Ps:return n*t*4/i.components*i.byteLength;case oa:case ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case la:case ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ls:case Us:return Math.max(n,16)*Math.max(t,8)/4;case Ns:case Ds:return Math.max(n,8)*Math.max(t,8)/2;case Fs:case Os:case ks:case Vs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zs:case ua:case Gs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ws:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case qs:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ys:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case js:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Xs:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Zs:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Js:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case $s:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ks:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Qs:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case to:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case eo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ro:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case no:case io:case ao:return Math.ceil(n/4)*Math.ceil(t/4)*16;case so:case oo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case da:case co:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kh(n){switch(n){case Ze:case v0:return{byteLength:1,components:1};case mi:case M0:case je:return{byteLength:2,components:1};case As:case Rs:return{byteLength:2,components:4};case tr:case ws:case ar:return{byteLength:4,components:1};case S0:case E0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xl(){let n=null,t=!1,e=null,r=null;function i(a,s){r=n.requestAnimationFrame(i),e(a,s)}return{start:function(){t!==!0&&e!==null&&n!==null&&(r=n.requestAnimationFrame(i),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function tu(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((m,_)=>m.start-_.start);let u=0;for(let m=1;m<d.length;m++){let _=d[u],v=d[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++u,d[u]=v)}d.length=u+1;for(let m=0,_=d.length;m<_;m++){let v=d[m];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:s}}var eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ru=`#ifdef USE_ALPHAHASH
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
#endif`,nu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,au=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ou=`#ifdef USE_AOMAP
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
#endif`,cu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lu=`#ifdef USE_BATCHING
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
#endif`,hu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,du=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pu=`#ifdef USE_IRIDESCENCE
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
#endif`,mu=`#ifdef USE_BUMPMAP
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
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Su=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eu=`#define PI 3.141592653589793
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
} // validated`,Tu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wu=`vec3 transformedNormal = objectNormal;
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
#endif`,Au=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Du=`#ifdef USE_ENVMAP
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
#endif`,Uu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ku=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gu=`#ifdef USE_GRADIENTMAP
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
}`,Hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ju=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ju=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ku=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Qu=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,td=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ed=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,rd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nd=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,id=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,od=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ud=`#if defined( USE_POINTS_UV )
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
#endif`,dd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,md=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_d=`#ifdef USE_MORPHTARGETS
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
#endif`,xd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ed=`#ifdef USE_NORMALMAP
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
#endif`,Td=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ad=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Id=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ld=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ud=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Od=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kd=`float getShadowMask() {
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
}`,Vd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gd=`#ifdef USE_SKINNING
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
#endif`,Hd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wd=`#ifdef USE_SKINNING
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
#endif`,qd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zd=`#ifdef USE_TRANSMISSION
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
#endif`,Jd=`#ifdef USE_TRANSMISSION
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
#endif`,$d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ef=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rf=`uniform sampler2D t2D;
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
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,af=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,of=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`#include <common>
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
}`,lf=`#if DEPTH_PACKING == 3200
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
}`,hf=`#define DISTANCE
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
}`,uf=`#define DISTANCE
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
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ff=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pf=`uniform float scale;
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
}`,mf=`uniform vec3 diffuse;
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
}`,gf=`#include <common>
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
}`,_f=`uniform vec3 diffuse;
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
}`,xf=`#define LAMBERT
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
}`,yf=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,bf=`#define MATCAP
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
}`,vf=`#define MATCAP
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
}`,Mf=`#define NORMAL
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
}`,Sf=`#define NORMAL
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
}`,Ef=`#define PHONG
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
}`,Tf=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,wf=`#define STANDARD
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
}`,Af=`#define STANDARD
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
}`,Rf=`#define TOON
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
}`,Cf=`#define TOON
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
}`,Bf=`uniform float size;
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
}`,If=`uniform vec3 diffuse;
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
}`,Pf=`#include <common>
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
}`,Nf=`uniform vec3 color;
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
}`,Lf=`uniform float rotation;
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
}`,Df=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:eu,alphahash_pars_fragment:ru,alphamap_fragment:nu,alphamap_pars_fragment:iu,alphatest_fragment:au,alphatest_pars_fragment:su,aomap_fragment:ou,aomap_pars_fragment:cu,batching_pars_vertex:lu,batching_vertex:hu,begin_vertex:uu,beginnormal_vertex:du,bsdfs:fu,iridescence_fragment:pu,bumpmap_pars_fragment:mu,clipping_planes_fragment:gu,clipping_planes_pars_fragment:_u,clipping_planes_pars_vertex:xu,clipping_planes_vertex:yu,color_fragment:bu,color_pars_fragment:vu,color_pars_vertex:Mu,color_vertex:Su,common:Eu,cube_uv_reflection_fragment:Tu,defaultnormal_vertex:wu,displacementmap_pars_vertex:Au,displacementmap_vertex:Ru,emissivemap_fragment:Cu,emissivemap_pars_fragment:Bu,colorspace_fragment:Iu,colorspace_pars_fragment:Pu,envmap_fragment:Nu,envmap_common_pars_fragment:Lu,envmap_pars_fragment:Du,envmap_pars_vertex:Uu,envmap_physical_pars_fragment:ju,envmap_vertex:Fu,fog_vertex:Ou,fog_pars_vertex:zu,fog_fragment:ku,fog_pars_fragment:Vu,gradientmap_pars_fragment:Gu,lightmap_pars_fragment:Hu,lights_lambert_fragment:Wu,lights_lambert_pars_fragment:qu,lights_pars_begin:Yu,lights_toon_fragment:Xu,lights_toon_pars_fragment:Zu,lights_phong_fragment:Ju,lights_phong_pars_fragment:$u,lights_physical_fragment:Ku,lights_physical_pars_fragment:Qu,lights_fragment_begin:td,lights_fragment_maps:ed,lights_fragment_end:rd,lightprobes_pars_fragment:nd,logdepthbuf_fragment:id,logdepthbuf_pars_fragment:ad,logdepthbuf_pars_vertex:sd,logdepthbuf_vertex:od,map_fragment:cd,map_pars_fragment:ld,map_particle_fragment:hd,map_particle_pars_fragment:ud,metalnessmap_fragment:dd,metalnessmap_pars_fragment:fd,morphinstance_vertex:pd,morphcolor_vertex:md,morphnormal_vertex:gd,morphtarget_pars_vertex:_d,morphtarget_vertex:xd,normal_fragment_begin:yd,normal_fragment_maps:bd,normal_pars_fragment:vd,normal_pars_vertex:Md,normal_vertex:Sd,normalmap_pars_fragment:Ed,clearcoat_normal_fragment_begin:Td,clearcoat_normal_fragment_maps:wd,clearcoat_pars_fragment:Ad,iridescence_pars_fragment:Rd,opaque_fragment:Cd,packing:Bd,premultiplied_alpha_fragment:Id,project_vertex:Pd,dithering_fragment:Nd,dithering_pars_fragment:Ld,roughnessmap_fragment:Dd,roughnessmap_pars_fragment:Ud,shadowmap_pars_fragment:Fd,shadowmap_pars_vertex:Od,shadowmap_vertex:zd,shadowmask_pars_fragment:kd,skinbase_vertex:Vd,skinning_pars_vertex:Gd,skinning_vertex:Hd,skinnormal_vertex:Wd,specularmap_fragment:qd,specularmap_pars_fragment:Yd,tonemapping_fragment:jd,tonemapping_pars_fragment:Xd,transmission_fragment:Zd,transmission_pars_fragment:Jd,uv_pars_fragment:$d,uv_pars_vertex:Kd,uv_vertex:Qd,worldpos_vertex:tf,background_vert:ef,background_frag:rf,backgroundCube_vert:nf,backgroundCube_frag:af,cube_vert:sf,cube_frag:of,depth_vert:cf,depth_frag:lf,distance_vert:hf,distance_frag:uf,equirect_vert:df,equirect_frag:ff,linedashed_vert:pf,linedashed_frag:mf,meshbasic_vert:gf,meshbasic_frag:_f,meshlambert_vert:xf,meshlambert_frag:yf,meshmatcap_vert:bf,meshmatcap_frag:vf,meshnormal_vert:Mf,meshnormal_frag:Sf,meshphong_vert:Ef,meshphong_frag:Tf,meshphysical_vert:wf,meshphysical_frag:Af,meshtoon_vert:Rf,meshtoon_frag:Cf,points_vert:Bf,points_frag:If,shadow_vert:Pf,shadow_frag:Nf,sprite_vert:Lf,sprite_frag:Df},ft={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Pr={basic:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:ze([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:ze([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:ze([ft.points,ft.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:ze([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:ze([ft.common,ft.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:ze([ft.sprite,ft.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:ze([ft.common,ft.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:ze([ft.lights,ft.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Pr.physical={uniforms:ze([Pr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var fo={r:0,b:0,g:0},Uf=new Yt,Zl=new Ut;Zl.set(-1,0,0,0,1,0,0,0,1);function Ff(n,t,e,r,i,a){let s=new Bt(0),o=i===!0?0:1,l,c,h=null,d=0,u=null;function m(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let b=E.backgroundBlurriness>0;A=t.get(A,b)}return A}function _(E){let A=!1,b=m(E);b===null?p(s,o):b&&b.isColor&&(p(b,1),A=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,A){let b=m(A);b&&(b.isCubeTexture||b.mapping===aa)?(c===void 0&&(c=new ce(new Rr(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:An(Pr.backgroundCube.uniforms),vertexShader:Pr.backgroundCube.vertexShader,fragmentShader:Pr.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uf.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zl),c.material.toneMapped=qt.getTransfer(b.colorSpace)!==Kt,(h!==b||d!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ce(new nr(2,2),new Ne({name:"BackgroundMaterial",uniforms:An(Pr.background.uniforms),vertexShader:Pr.background.vertexShader,fragmentShader:Pr.background.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=qt.getTransfer(b.colorSpace)!==Kt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,A){E.getRGB(fo,C0(n)),e.buffers.color.setClear(fo.r,fo.g,fo.b,A,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(E,A=1){s.set(E),o=A,p(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,p(s,o)},render:_,addToRenderList:v,dispose:f}}function Of(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,s=!1;function o(D,L,z,B,k){let X=!1,Z=d(D,B,z,L);a!==Z&&(a=Z,c(a.object)),X=m(D,B,z,k),X&&_(D,B,z,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(X||s)&&(s=!1,b(D,L,z,B),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function d(D,L,z,B){let k=B.wireframe===!0,X=r[L.id];X===void 0&&(X={},r[L.id]=X);let Z=D.isInstancedMesh===!0?D.id:0,et=X[Z];et===void 0&&(et={},X[Z]=et);let j=et[z.id];j===void 0&&(j={},et[z.id]=j);let O=j[k];return O===void 0&&(O=u(l()),j[k]=O),O}function u(D){let L=[],z=[],B=[];for(let k=0;k<e;k++)L[k]=0,z[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:B,object:D,attributes:{},index:null}}function m(D,L,z,B){let k=a.attributes,X=L.attributes,Z=0,et=z.getAttributes();for(let j in et)if(et[j].location>=0){let W=k[j],st=X[j];if(st===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(st=D.instanceColor)),W===void 0||W.attribute!==st||st&&W.data!==st.data)return!0;Z++}return a.attributesNum!==Z||a.index!==B}function _(D,L,z,B){let k={},X=L.attributes,Z=0,et=z.getAttributes();for(let j in et)if(et[j].location>=0){let W=X[j];W===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(W=D.instanceColor));let st={};st.attribute=W,W&&W.data&&(st.data=W.data),k[j]=st,Z++}a.attributes=k,a.attributesNum=Z,a.index=B}function v(){let D=a.newAttributes;for(let L=0,z=D.length;L<z;L++)D[L]=0}function p(D){f(D,0)}function f(D,L){let z=a.newAttributes,B=a.enabledAttributes,k=a.attributeDivisors;z[D]=1,B[D]===0&&(n.enableVertexAttribArray(D),B[D]=1),k[D]!==L&&(n.vertexAttribDivisor(D,L),k[D]=L)}function E(){let D=a.newAttributes,L=a.enabledAttributes;for(let z=0,B=L.length;z<B;z++)L[z]!==D[z]&&(n.disableVertexAttribArray(z),L[z]=0)}function A(D,L,z,B,k,X,Z){Z===!0?n.vertexAttribIPointer(D,L,z,k,X):n.vertexAttribPointer(D,L,z,B,k,X)}function b(D,L,z,B){v();let k=B.attributes,X=z.getAttributes(),Z=L.defaultAttributeValues;for(let et in X){let j=X[et];if(j.location>=0){let O=k[et];if(O===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(O=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(O=D.instanceColor)),O!==void 0){let W=O.normalized,st=O.itemSize,at=t.get(O);if(at===void 0)continue;let Et=at.buffer,Lt=at.type,It=at.bytesPerElement,Y=Lt===n.INT||Lt===n.UNSIGNED_INT||O.gpuType===ws;if(O.isInterleavedBufferAttribute){let tt=O.data,bt=tt.stride,Ft=O.offset;if(tt.isInstancedInterleavedBuffer){for(let xt=0;xt<j.locationSize;xt++)f(j.location+xt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<j.locationSize;xt++)p(j.location+xt);n.bindBuffer(n.ARRAY_BUFFER,Et);for(let xt=0;xt<j.locationSize;xt++)A(j.location+xt,st/j.locationSize,Lt,W,bt*It,(Ft+st/j.locationSize*xt)*It,Y)}else{if(O.isInstancedBufferAttribute){for(let tt=0;tt<j.locationSize;tt++)f(j.location+tt,O.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let tt=0;tt<j.locationSize;tt++)p(j.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Et);for(let tt=0;tt<j.locationSize;tt++)A(j.location+tt,st/j.locationSize,Lt,W,st*It,st/j.locationSize*tt*It,Y)}}else if(Z!==void 0){let W=Z[et];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(j.location,W);break;case 3:n.vertexAttrib3fv(j.location,W);break;case 4:n.vertexAttrib4fv(j.location,W);break;default:n.vertexAttrib1fv(j.location,W)}}}}E()}function M(){T();for(let D in r){let L=r[D];for(let z in L){let B=L[z];for(let k in B){let X=B[k];for(let Z in X)h(X[Z].object),delete X[Z];delete B[k]}}delete r[D]}}function S(D){if(r[D.id]===void 0)return;let L=r[D.id];for(let z in L){let B=L[z];for(let k in B){let X=B[k];for(let Z in X)h(X[Z].object),delete X[Z];delete B[k]}}delete r[D.id]}function R(D){for(let L in r){let z=r[L];for(let B in z){let k=z[B];if(k[D.id]===void 0)continue;let X=k[D.id];for(let Z in X)h(X[Z].object),delete X[Z];delete k[D.id]}}}function x(D){for(let L in r){let z=r[L],B=D.isInstancedMesh===!0?D.id:0,k=z[B];if(k!==void 0){for(let X in k){let Z=k[X];for(let et in Z)h(Z[et].object),delete Z[et];delete k[X]}delete z[B],Object.keys(z).length===0&&delete r[L]}}}function T(){C(),s=!0,a!==i&&(a=i,c(a.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:E}}function zf(n,t,e){let r;function i(l){r=l}function a(l,c){n.drawArrays(r,l,c),e.update(c,r,1)}function s(l,c,h){h!==0&&(n.drawArraysInstanced(r,l,c,h),e.update(c,r,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,r,1)}this.setMode=i,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function kf(n,t,e,r){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(R){return!(R!==sr&&r.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let x=R===je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ze&&R!==ar&&!x&&r.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:E,maxVaryings:A,maxFragmentUniforms:b,maxSamples:M,samples:S}}function Vf(n){let t=this,e=null,r=0,i=!1,a=!1,s=new fr,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||r!==0||i;return i=u,r=d.length,m},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let _=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,f=n.get(d);if(!i||_===null||_.length===0||a&&!p)a?h(null):c();else{let E=a?0:r,A=E*4,b=f.clippingState||null;l.value=b,b=h(_,u,A,m);for(let M=0;M!==A;++M)b[M]=e[M];f.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(d,u,m,_){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,_!==!0||p===null){let f=m+v*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(p===null||p.length<f)&&(p=new Float32Array(f));for(let A=0,b=m;A!==v;++A,b+=4)s.copy(d[A]).applyMatrix4(E,o),s.normal.toArray(p,b),p[b+3]=s.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var xi=4,Gf=6,Hf=20,Wf=256,fa=new gr,Al=new Bt,O0=null,z0=0,k0=0,V0=!1,qf=new F,Rn=new F,mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,r=.1,i=100,a={}){let{size:s=256,position:o=qf}=a;O0=this._renderer.getRenderTarget(),z0=this._renderer.getActiveCubeFace(),k0=this._renderer.getActiveMipmapLevel(),V0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,r,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(O0,z0,k0),this._renderer.xr.enabled=V0,t.scissorTest=!1,_i(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===un||t.mapping===wn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),O0=this._renderer.getRenderTarget(),z0=this._renderer.getActiveCubeFace(),k0=this._renderer.getActiveMipmapLevel(),V0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=e||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,r={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:je,format:sr,colorSpace:Fi,depthBuffer:!1},i=Rl(t,e,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rl(t,e,r);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Yf(a)),this._blurMaterial=Xf(a,t,e),this._ggxMaterial=jf(a,t,e)}return i}_compileMaterial(t){let e=new ce(new Be,t);this._renderer.compile(e,fa)}_sceneToCubeUV(t,e,r,i,a){let l=new Ae(90,1,e,r),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,m=d.toneMapping;d.getClearColor(Al),d.toneMapping=Ye,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ce(new Rr,new mr({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,p=v.material,f=!1,E=t.background;E?E.isColor&&(p.color.copy(E),t.background=null,f=!0):(p.color.copy(Al),f=!0);for(let A=0;A<6;A++){let b=A%3;b===0?(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[A],a.y,a.z)):b===1?(l.up.set(0,0,c[A]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[A],a.z)):(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[A]));let M=this._cubeSize;_i(i,b*M,A>2?M:0,M,M),d.setRenderTarget(i),f&&d.render(v,l),d.render(t,l)}d.toneMapping=m,d.autoClear=u,t.background=E}_textureToCubeUV(t,e){let r=this._renderer,i=t.mapping===un||t.mapping===wn;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cl());let a=i?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;let o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;_i(e,0,0,3*l,2*l),r.setRenderTarget(e),r.render(s,fa)}_applyPMREM(t){let e=this._renderer,r=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=r}_applyGGXFilter(t,e,r){let i=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[r];o.material=s;let l=s.uniforms,c=r/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,m=d*u,{_lodMax:_}=this,v=this._sizeLods[r],p=3*v*(r>_-xi?r-_+xi:0),f=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=m,l.mipInt.value=_-e,_i(a,p,f,3*v,2*v),i.setRenderTarget(a),i.render(o,fa),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=_-r,_i(t,p,f,3*v,2*v),i.setRenderTarget(t),i.render(o,fa)}_blur(t,e,r,i){let a=this._pingPongRenderTarget,s=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,r,s),this._blurPass(a,t,r,r,s)}_blurPass(t,e,r,i,a){let s=this._renderer,o=this._blurMaterial,l=this._lodMeshes[i];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-r;let h=this._sizeLods[i],d=3*h*(i>this._lodMax-xi?i-this._lodMax+xi:0),u=4*(this._cubeSize-h);_i(e,d,u,3*h,2*h),s.setRenderTarget(e),s.render(l,fa)}};function Yf(n){let t=[],e=[],r=n,i=n-xi+1+Gf;for(let a=0;a<i;a++){let s=Math.pow(2,r);t.push(s);let o=1/(s-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,m=3,_=new Float32Array(m*u*d),v=new Float32Array(m*u*d);for(let f=0;f<d;f++){let E=f%3*2/3-1,A=f>2?0:-1,b=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];_.set(b,m*u*f);for(let M=0;M<u;M++){let S=h[M*2]*2-1,R=h[M*2+1]*2-1;f===0?Rn.set(1,R,S):f===1?Rn.set(-S,1,-R):f===2?Rn.set(-S,R,1):f===3?Rn.set(-1,R,-S):f===4?Rn.set(-S,-1,R):Rn.set(S,R,-1),Rn.toArray(v,(f*u+M)*m)}}let p=new Be;p.setAttribute("position",new Oe(_,m)),p.setAttribute("outputDirection",new Oe(v,m)),e.push(new ce(p,null)),r>xi&&r--}return{lodMeshes:e,sizeLods:t}}function Rl(n,t,e){let r=new Ce(n,t,e);return r.texture.mapping=aa,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function _i(n,t,e,r,i){n.viewport.set(t,e,r,i),n.scissor.set(t,e,r,i)}function jf(n,t,e){return new Ne({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Wf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_o(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function Xf(n,t,e){return new Ne({name:"SphericalGaussianBlur",defines:{SAMPLES:Hf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:_o(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function Cl(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_o(),fragmentShader:`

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
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function Bl(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function _o(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var go=class extends Ce{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let r={width:t,height:t,depth:1},i=[r,r,r,r,r,r];this.texture=new ta(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Rr(5,5,5),a=new Ne({name:"CubemapFromEquirect",uniforms:An(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:qe,blending:Cr});a.uniforms.tEquirect.value=e;let s=new ce(i,a),o=e.minFilter;return e.minFilter===Br&&(e.minFilter=Pe),new ys(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e=!0,r=!0,i=!0){let a=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,r,i);t.setRenderTarget(a)}};function Zf(n){let t=new WeakMap,e=new WeakMap,r=null;function i(u,m=!1){return u==null?null:m?s(u):a(u)}function a(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ss||m===Es)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let v=new go(_.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){let m=u.mapping,_=m===Ss||m===Es,v=m===un||m===wn;if(_||v){let p=e.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return r===null&&(r=new mo(n)),p=_?r.fromEquirectangular(u,p):r.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let E=u.image;return _&&E&&E.height>0||v&&E&&l(E)?(r===null&&(r=new mo(n)),p=_?r.fromEquirectangular(u):r.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===Ss?u.mapping=un:m===Es&&(u.mapping=wn),u}function l(u){let m=0,_=6;for(let v=0;v<_;v++)u[v]!==void 0&&m++;return m===_}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Jf(n){let t={};function e(r){if(t[r]!==void 0)return t[r];let i=n.getExtension(r);return t[r]=i,i}return{has:function(r){return e(r)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(r){let i=e(r);return i===null&&Sn("WebGLRenderer: "+r+" extension not supported."),i}}}function $f(n,t,e,r){let i={},a=new WeakMap;function s(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let _ in u.attributes)t.remove(u.attributes[_]);u.removeEventListener("dispose",s),delete i[u.id];let m=a.get(u);m&&(t.remove(m),a.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",s),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],n.ARRAY_BUFFER)}function c(d){let u=[],m=d.index,_=d.attributes.position,v=0;if(_===void 0)return;if(m!==null){let E=m.array;v=m.version;for(let A=0,b=E.length;A<b;A+=3){let M=E[A+0],S=E[A+1],R=E[A+2];u.push(M,S,S,R,R,M)}}else{let E=_.array;v=_.version;for(let A=0,b=E.length/3-1;A<b;A+=3){let M=A+0,S=A+1,R=A+2;u.push(M,S,S,R,R,M)}}let p=new(_.count>=65535?Yi:qi)(u,1);p.version=v;let f=a.get(d);f&&t.remove(f),a.set(d,p)}function h(d){let u=a.get(d);if(u){let m=d.index;m!==null&&u.version<m.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Kf(n,t,e){let r;function i(d){r=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function l(d,u){n.drawElements(r,u,a,d*s),e.update(u,r,1)}function c(d,u,m){m!==0&&(n.drawElementsInstanced(r,u,a,d*s,m),e.update(u,r,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,a,d,0,m);let v=0;for(let p=0;p<m;p++)v+=u[p];e.update(v,r,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qf(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,s,o){switch(e.calls++,s){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:Pt("WebGLInfo: Unknown draw mode:",s);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:r}}function tp(n,t,e){let r=new WeakMap,i=new de;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=r.get(o);if(u===void 0||u.count!==d){let T=function(){R.dispose(),r.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],A=0;m===!0&&(A=1),_===!0&&(A=2),v===!0&&(A=3);let b=o.attributes.position.count*A,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*M*4*d),R=new Gi(S,b,M,d);R.type=ar,R.needsUpdate=!0;let x=A*4;for(let C=0;C<d;C++){let D=p[C],L=f[C],z=E[C],B=b*M*4*C;for(let k=0;k<D.count;k++){let X=k*x;m===!0&&(i.fromBufferAttribute(D,k),S[B+X+0]=i.x,S[B+X+1]=i.y,S[B+X+2]=i.z,S[B+X+3]=0),_===!0&&(i.fromBufferAttribute(L,k),S[B+X+4]=i.x,S[B+X+5]=i.y,S[B+X+6]=i.z,S[B+X+7]=0),v===!0&&(i.fromBufferAttribute(z,k),S[B+X+8]=i.x,S[B+X+9]=i.y,S[B+X+10]=i.z,S[B+X+11]=z.itemSize===4?i.w:1)}}u={count:d,texture:R,size:new Dt(b,M)},r.set(o,u),o.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function ep(n,t,e,r,i){let a=new WeakMap;function s(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;a.get(m)!==h&&(m.update(),a.set(m,h))}return u}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:o}}var rp={[f0]:"LINEAR_TONE_MAPPING",[p0]:"REINHARD_TONE_MAPPING",[m0]:"CINEON_TONE_MAPPING",[g0]:"ACES_FILMIC_TONE_MAPPING",[x0]:"AGX_TONE_MAPPING",[y0]:"NEUTRAL_TONE_MAPPING",[_0]:"CUSTOM_TONE_MAPPING"};function np(n,t,e,r,i,a){let s=new Ce(t,e,{type:n,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Be;c.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let h=new ss({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ce(c,h),u=new gr(-1,1,1,-1,0,1),m=null,_=null,v=!1,p,f=null,E=[],A=!1;this.setSize=function(b,M){s.setSize(b,M),o!==null&&o.setSize(b,M),l!==null&&l.setSize(b,M);for(let S=0;S<E.length;S++){let R=E[S];R.setSize&&R.setSize(b,M)}},this.setEffects=function(b){E=b,A=E.length>0&&E[0].isRenderPass===!0;let M=s.width,S=s.height;E.length>0&&o===null&&(o=new Ce(M,S,{type:je,depthBuffer:!1,stencilBuffer:!1}),l=new Ce(M,S,{type:je,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<E.length;R++){let x=E[R];x.setSize&&x.setSize(M,S)}},this.begin=function(b,M){if(v||b.toneMapping===Ye&&E.length===0)return!1;if(f=M,M!==null){let S=M.width,R=M.height;(s.width!==S||s.height!==R)&&this.setSize(S,R)}return A===!1&&b.setRenderTarget(s),p=b.toneMapping,b.toneMapping=Ye,!0},this.hasRenderPass=function(){return A},this.end=function(b,M){b.toneMapping=p,v=!0;let S=s,R=o;for(let x=0;x<E.length;x++){let T=E[x];T.enabled!==!1&&(T.render(b,R,S,M),T.needsSwap!==!1&&(S=R,R=R===o?l:o))}if(m!==b.outputColorSpace||_!==b.toneMapping){m=b.outputColorSpace,_=b.toneMapping,h.defines={},qt.getTransfer(m)===Kt&&(h.defines.SRGB_TRANSFER="");let x=rp[_];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,b.setRenderTarget(f),b.render(d,u),f=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Jl=new We,W0=new Ar(1,1),$l=new Gi,Kl=new ns,Ql=new ta,Il=[],Pl=[],Nl=new Float32Array(16),Ll=new Float32Array(9),Dl=new Float32Array(4);function vi(n,t,e){let r=n[0];if(r<=0||r>0)return n;let i=t*e,a=Il[i];if(a===void 0&&(a=new Float32Array(i),Il[i]=a),t!==0){r.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=e,n[s].toArray(a,o)}return a}function Me(n,t){if(n.length!==t.length)return!1;for(let e=0,r=n.length;e<r;e++)if(n[e]!==t[e])return!1;return!0}function Se(n,t){for(let e=0,r=t.length;e<r;e++)n[e]=t[e]}function xo(n,t){let e=Pl[t];e===void 0&&(e=new Int32Array(t),Pl[t]=e);for(let r=0;r!==t;++r)e[r]=n.allocateTextureUnit();return e}function ip(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ap(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;n.uniform2fv(this.addr,t),Se(e,t)}}function sp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;n.uniform3fv(this.addr,t),Se(e,t)}}function op(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;n.uniform4fv(this.addr,t),Se(e,t)}}function cp(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(Me(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,r))return;Dl.set(r),n.uniformMatrix2fv(this.addr,!1,Dl),Se(e,r)}}function lp(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(Me(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,r))return;Ll.set(r),n.uniformMatrix3fv(this.addr,!1,Ll),Se(e,r)}}function hp(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(Me(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,r))return;Nl.set(r),n.uniformMatrix4fv(this.addr,!1,Nl),Se(e,r)}}function up(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function dp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;n.uniform2iv(this.addr,t),Se(e,t)}}function fp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;n.uniform3iv(this.addr,t),Se(e,t)}}function pp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;n.uniform4iv(this.addr,t),Se(e,t)}}function mp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function gp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;n.uniform2uiv(this.addr,t),Se(e,t)}}function _p(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;n.uniform3uiv(this.addr,t),Se(e,t)}}function xp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;n.uniform4uiv(this.addr,t),Se(e,t)}}function yp(n,t,e){let r=this.cache,i=e.allocateTextureUnit();r[0]!==i&&(n.uniform1i(this.addr,i),r[0]=i);let a;this.type===n.SAMPLER_2D_SHADOW?(W0.compareFunction=e.isReversedDepthBuffer()?uo:ho,a=W0):a=Jl,e.setTexture2D(t||a,i)}function bp(n,t,e){let r=this.cache,i=e.allocateTextureUnit();r[0]!==i&&(n.uniform1i(this.addr,i),r[0]=i),e.setTexture3D(t||Kl,i)}function vp(n,t,e){let r=this.cache,i=e.allocateTextureUnit();r[0]!==i&&(n.uniform1i(this.addr,i),r[0]=i),e.setTextureCube(t||Ql,i)}function Mp(n,t,e){let r=this.cache,i=e.allocateTextureUnit();r[0]!==i&&(n.uniform1i(this.addr,i),r[0]=i),e.setTexture2DArray(t||$l,i)}function Sp(n){switch(n){case 5126:return ip;case 35664:return ap;case 35665:return sp;case 35666:return op;case 35674:return cp;case 35675:return lp;case 35676:return hp;case 5124:case 35670:return up;case 35667:case 35671:return dp;case 35668:case 35672:return fp;case 35669:case 35673:return pp;case 5125:return mp;case 36294:return gp;case 36295:return _p;case 36296:return xp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return bp;case 35680:case 36300:case 36308:case 36293:return vp;case 36289:case 36303:case 36311:case 36292:return Mp}}function Ep(n,t){n.uniform1fv(this.addr,t)}function Tp(n,t){let e=vi(t,this.size,2);n.uniform2fv(this.addr,e)}function wp(n,t){let e=vi(t,this.size,3);n.uniform3fv(this.addr,e)}function Ap(n,t){let e=vi(t,this.size,4);n.uniform4fv(this.addr,e)}function Rp(n,t){let e=vi(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Cp(n,t){let e=vi(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Bp(n,t){let e=vi(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ip(n,t){n.uniform1iv(this.addr,t)}function Pp(n,t){n.uniform2iv(this.addr,t)}function Np(n,t){n.uniform3iv(this.addr,t)}function Lp(n,t){n.uniform4iv(this.addr,t)}function Dp(n,t){n.uniform1uiv(this.addr,t)}function Up(n,t){n.uniform2uiv(this.addr,t)}function Fp(n,t){n.uniform3uiv(this.addr,t)}function Op(n,t){n.uniform4uiv(this.addr,t)}function zp(n,t,e){let r=this.cache,i=t.length,a=xo(e,i);Me(r,a)||(n.uniform1iv(this.addr,a),Se(r,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=W0:s=Jl;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||s,a[o])}function kp(n,t,e){let r=this.cache,i=t.length,a=xo(e,i);Me(r,a)||(n.uniform1iv(this.addr,a),Se(r,a));for(let s=0;s!==i;++s)e.setTexture3D(t[s]||Kl,a[s])}function Vp(n,t,e){let r=this.cache,i=t.length,a=xo(e,i);Me(r,a)||(n.uniform1iv(this.addr,a),Se(r,a));for(let s=0;s!==i;++s)e.setTextureCube(t[s]||Ql,a[s])}function Gp(n,t,e){let r=this.cache,i=t.length,a=xo(e,i);Me(r,a)||(n.uniform1iv(this.addr,a),Se(r,a));for(let s=0;s!==i;++s)e.setTexture2DArray(t[s]||$l,a[s])}function Hp(n){switch(n){case 5126:return Ep;case 35664:return Tp;case 35665:return wp;case 35666:return Ap;case 35674:return Rp;case 35675:return Cp;case 35676:return Bp;case 5124:case 35670:return Ip;case 35667:case 35671:return Pp;case 35668:case 35672:return Np;case 35669:case 35673:return Lp;case 5125:return Dp;case 36294:return Up;case 36295:return Fp;case 36296:return Op;case 35678:case 36198:case 36298:case 36306:case 35682:return zp;case 35679:case 36299:case 36307:return kp;case 35680:case 36300:case 36308:case 36293:return Vp;case 36289:case 36303:case 36311:case 36292:return Gp}}var q0=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.setValue=Sp(e.type)}},Y0=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hp(e.type)}},j0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,r){let i=this.seq;for(let a=0,s=i.length;a!==s;++a){let o=i[a];o.setValue(t,e[o.id],r)}}},G0=/(\w+)(\])?(\[|\.)?/g;function Ul(n,t){n.seq.push(t),n.map[t.id]=t}function Wp(n,t,e){let r=n.name,i=r.length;for(G0.lastIndex=0;;){let a=G0.exec(r),s=G0.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===i){Ul(e,c===void 0?new q0(o,n,t):new Y0(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new j0(o),Ul(e,d)),e=d}}}var yi=class{constructor(t,e){this.seq=[],this.map={};let r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){let o=t.getActiveUniform(e,s),l=t.getUniformLocation(e,o.name);Wp(o,l,this)}let i=[],a=[];for(let s of this.seq)s.type===t.SAMPLER_2D_SHADOW||s.type===t.SAMPLER_CUBE_SHADOW||s.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(s):a.push(s);i.length>0&&(this.seq=i.concat(a))}setValue(t,e,r,i){let a=this.map[e];a!==void 0&&a.setValue(t,r,i)}setOptional(t,e,r){let i=e[r];i!==void 0&&this.setValue(t,r,i)}static upload(t,e,r,i){for(let a=0,s=e.length;a!==s;++a){let o=e[a],l=r[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let r=[];for(let i=0,a=t.length;i!==a;++i){let s=t[i];s.id in e&&r.push(s)}return r}};function Fl(n,t,e){let r=n.createShader(t);return n.shaderSource(r,e),n.compileShader(r),r}var qp=37297,Yp=0;function jp(n,t){let e=n.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let s=i;s<a;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${e[s]}`)}return r.join(`
`)}var Ol=new Ut;function Xp(n){qt._getMatrix(Ol,qt.workingColorSpace,n);let t=`mat3( ${Ol.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(n)){case Oi:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zl(n,t,e){let r=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+jp(n.getShaderSource(t),o)}else return a}function Zp(n,t){let e=Xp(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Jp={[f0]:"Linear",[p0]:"Reinhard",[m0]:"Cineon",[g0]:"ACESFilmic",[x0]:"AgX",[y0]:"Neutral",[_0]:"Custom"};function $p(n,t){let e=Jp[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var po=new F;function Kp(){qt.getLuminanceCoefficients(po);let n=po.x.toFixed(4),t=po.y.toFixed(4),e=po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function tm(n){let t=[];for(let e in n){let r=n[e];r!==!1&&t.push("#define "+e+" "+r)}return t.join(`
`)}function em(n,t){let e={},r=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let a=n.getActiveAttrib(t,i),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[s]={type:a.type,location:n.getAttribLocation(t,s),locationSize:o}}return e}function ma(n){return n!==""}function kl(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function X0(n){return n.replace(rm,im)}var nm=new Map;function im(n,t){let e=kt[t];if(e===void 0){let r=nm.get(t);if(r!==void 0)e=kt[r],Nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return X0(e)}var am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gl(n){return n.replace(am,sm)}function sm(n,t,e,r){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Hl(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var om={[jr]:"SHADOWMAP_TYPE_PCF",[di]:"SHADOWMAP_TYPE_VSM"};function cm(n){return om[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lm={[un]:"ENVMAP_TYPE_CUBE",[wn]:"ENVMAP_TYPE_CUBE",[aa]:"ENVMAP_TYPE_CUBE_UV"};function hm(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":lm[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var um={[wn]:"ENVMAP_MODE_REFRACTION"};function dm(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":um[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fm={[Ms]:"ENVMAP_BLENDING_MULTIPLY",[sl]:"ENVMAP_BLENDING_MIX",[ol]:"ENVMAP_BLENDING_ADD"};function pm(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fm[n.combine]||"ENVMAP_BLENDING_NONE"}function mm(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:r,maxMip:e}}function gm(n,t,e,r){let i=n.getContext(),a=e.defines,s=e.vertexShader,o=e.fragmentShader,l=cm(e),c=hm(e),h=dm(e),d=pm(e),u=mm(e),m=Qp(e),_=tm(a),v=i.createProgram(),p,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ma).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ma).join(`
`),f.length>0&&(f+=`
`)):(p=[Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),f=[Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ye?"#define TONE_MAPPING":"",e.toneMapping!==Ye?kt.tonemapping_pars_fragment:"",e.toneMapping!==Ye?$p("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Zp("linearToOutputTexel",e.outputColorSpace),Kp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),s=X0(s),s=kl(s,e),s=Vl(s,e),o=X0(o),o=kl(o,e),o=Vl(o,e),s=Gl(s),o=Gl(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===R0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===R0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let A=E+p+s,b=E+f+o,M=Fl(i,i.VERTEX_SHADER,A),S=Fl(i,i.FRAGMENT_SHADER,b);i.attachShader(v,M),i.attachShader(v,S),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(D){if(n.debug.checkShaderErrors){let L=i.getProgramInfoLog(v)||"",z=i.getShaderInfoLog(M)||"",B=i.getShaderInfoLog(S)||"",k=L.trim(),X=z.trim(),Z=B.trim(),et=!0,j=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(et=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,v,M,S);else{let O=zl(i,M,"vertex"),W=zl(i,S,"fragment");Pt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+O+`
`+W)}else k!==""?Nt("WebGLProgram: Program Info Log:",k):(X===""||Z==="")&&(j=!1);j&&(D.diagnostics={runnable:et,programLog:k,vertexShader:{log:X,prefix:p},fragmentShader:{log:Z,prefix:f}})}i.deleteShader(M),i.deleteShader(S),x=new yi(i,v),T=em(i,v)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(v,qp)),C},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=S,this}var _m=0,Z0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,r){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(r)===!1&&(i.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let r of e)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,r=e.get(t);return r===void 0&&(r=new Set,e.set(t,r)),r}_getShaderStage(t){let e=this.shaderCache,r=e.get(t);return r===void 0&&(r=new J0(t),e.set(t,r)),r}},J0=class{constructor(t){this.id=_m++,this.code=t,this.usedTimes=0}};function xm(n){return n===fn||n===ua||n===da}function ym(n,t,e,r,i,a){let s=new Hi,o=new Z0,l=new Set,c=[],h=new Map,d=r.logarithmicDepthBuffer,u=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,T,C,D,L,z){let B=D.fog,k=L.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,et=t.get(x.envMap||X,Z),j=et&&et.mapping===aa?et.image.height:null,O=m[x.type];x.precision!==null&&(u=r.getMaxPrecision(x.precision),u!==x.precision&&Nt("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let W=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,st=W!==void 0?W.length:0,at=0;k.morphAttributes.position!==void 0&&(at=1),k.morphAttributes.normal!==void 0&&(at=2),k.morphAttributes.color!==void 0&&(at=3);let Et,Lt,It,Y;if(O){let se=Pr[O];Et=se.vertexShader,Lt=se.fragmentShader}else{Et=x.vertexShader,Lt=x.fragmentShader;let se=o.getVertexShaderStage(x),Jt=o.getFragmentShaderStage(x);o.update(x,se,Jt),It=se.id,Y=Jt.id}let tt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),Ft=L.isInstancedMesh===!0,xt=L.isBatchedMesh===!0,Vt=!!x.map,ve=!!x.matcap,Gt=!!et,Zt=!!x.aoMap,ae=!!x.lightMap,Wt=!!x.bumpMap&&x.wireframe===!1,ue=!!x.normalMap,Te=!!x.displacementMap,Xe=!!x.emissiveMap,fe=!!x.metalnessMap,me=!!x.roughnessMap,N=x.anisotropy>0,Le=x.clearcoat>0,Qt=x.dispersion>0,w=x.retroreflectivity>0,g=x.iridescence>0,U=x.sheen>0,H=x.transmission>0,J=N&&!!x.anisotropyMap,it=Le&&!!x.clearcoatMap,ot=Le&&!!x.clearcoatNormalMap,$=Le&&!!x.clearcoatRoughnessMap,Q=g&&!!x.iridescenceMap,ct=g&&!!x.iridescenceThicknessMap,wt=U&&!!x.sheenColorMap,dt=U&&!!x.sheenRoughnessMap,lt=!!x.specularMap,At=!!x.specularColorMap,Ct=!!x.specularIntensityMap,Ot=H&&!!x.transmissionMap,P=H&&!!x.thicknessMap,ht=!!x.gradientMap,K=!!x.alphaMap,ut=x.alphaTest>0,gt=!!x.alphaHash,rt=!!x.extensions,Rt=Ye;x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Rt=n.toneMapping);let St={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:Et,fragmentShader:Lt,defines:x.defines,customVertexShaderID:It,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:xt,batchingColor:xt&&L._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&L.instanceColor!==null,instancingMorph:Ft&&L.morphTexture!==null,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Vt,matcap:ve,envMap:Gt,envMapMode:Gt&&et.mapping,envMapCubeUVHeight:j,aoMap:Zt,lightMap:ae,bumpMap:Wt,normalMap:ue,displacementMap:Te,emissiveMap:Xe,normalMapObjectSpace:ue&&x.normalMapType===hl,normalMapTangentSpace:ue&&x.normalMapType===lo,packedNormalMap:ue&&x.normalMapType===lo&&xm(x.normalMap.format),metalnessMap:fe,roughnessMap:me,anisotropy:N,anisotropyMap:J,clearcoat:Le,clearcoatMap:it,clearcoatNormalMap:ot,clearcoatRoughnessMap:$,dispersion:Qt,retroreflection:w,iridescence:g,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:U,sheenColorMap:wt,sheenRoughnessMap:dt,specularMap:lt,specularColorMap:At,specularIntensityMap:Ct,transmission:H,transmissionMap:Ot,thicknessMap:P,gradientMap:ht,opaque:x.transparent===!1&&x.blending===fi&&x.alphaToCoverage===!1,alphaMap:K,alphaTest:ut,alphaHash:gt,combine:x.combine,mapUv:Vt&&_(x.map.channel),aoMapUv:Zt&&_(x.aoMap.channel),lightMapUv:ae&&_(x.lightMap.channel),bumpMapUv:Wt&&_(x.bumpMap.channel),normalMapUv:ue&&_(x.normalMap.channel),displacementMapUv:Te&&_(x.displacementMap.channel),emissiveMapUv:Xe&&_(x.emissiveMap.channel),metalnessMapUv:fe&&_(x.metalnessMap.channel),roughnessMapUv:me&&_(x.roughnessMap.channel),anisotropyMapUv:J&&_(x.anisotropyMap.channel),clearcoatMapUv:it&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:ot&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:dt&&_(x.sheenRoughnessMap.channel),specularMapUv:lt&&_(x.specularMap.channel),specularColorMapUv:At&&_(x.specularColorMap.channel),specularIntensityMapUv:Ct&&_(x.specularIntensityMap.channel),transmissionMapUv:Ot&&_(x.transmissionMap.channel),thicknessMapUv:P&&_(x.thicknessMap.channel),alphaMapUv:K&&_(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ue||N),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Vt||K),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:at,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Vt&&x.map.isVideoTexture===!0&&qt.getTransfer(x.map.colorSpace)===Kt,decodeVideoTextureEmissive:Xe&&x.emissiveMap.isVideoTexture===!0&&qt.getTransfer(x.emissiveMap.colorSpace)===Kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ir,flipSided:x.side===qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:rt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&x.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function p(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)T.push(C),T.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(f(T,x),E(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function f(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function E(x,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function A(x){let T=m[x.type],C;if(T){let D=Pr[T];C=El.clone(D.uniforms)}else C=x.uniforms;return C}function b(x,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new gm(n,T,x,i),c.push(C),h.set(T,C)),C}function M(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function R(){o.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:A,acquireProgram:b,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:R}}function bm(){let n=new WeakMap;function t(s){return n.has(s)}function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function r(s){n.delete(s)}function i(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:r,update:i,dispose:a}}function vm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Wl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ql(){let n=[],t=0,e=[],r=[],i=[];function a(){t=0,e.length=0,r.length=0,i.length=0}function s(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,_,v,p,f){let E=n[t];return E===void 0?(E={id:u.id,object:u,geometry:m,material:_,materialVariant:s(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:f},n[t]=E):(E.id=u.id,E.object=u,E.geometry=m,E.material=_,E.materialVariant=s(u),E.groupOrder=v,E.renderOrder=u.renderOrder,E.z=p,E.group=f),t++,E}function l(u,m,_,v,p,f,E){E.reversedDepth===!0&&(p=-p);let A=o(u,m,_,v,p,f);_.transmission>0?r.push(A):_.transparent===!0?i.push(A):e.push(A)}function c(u,m,_,v,p,f){let E=o(u,m,_,v,p,f);_.transmission>0?r.unshift(E):_.transparent===!0?i.unshift(E):e.unshift(E)}function h(u,m){e.length>1&&e.sort(u||vm),r.length>1&&r.sort(m||Wl),i.length>1&&i.sort(m||Wl)}function d(){for(let u=t,m=n.length;u<m;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:r,transparent:i,init:a,push:l,unshift:c,finish:d,sort:h}}function Mm(){let n=new WeakMap;function t(r,i){let a=n.get(r),s;return a===void 0?(s=new ql,n.set(r,[s])):i>=a.length?(s=new ql,a.push(s)):s=a[i],s}function e(){n=new WeakMap}return{get:t,dispose:e}}function Sm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Bt};break;case"SpotLight":e={position:new F,direction:new F,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Em(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Tm=0;function wm(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Am(n){let t=new Sm,e=Em(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new F);let i=new F,a=new Yt,s=new Yt;function o(c){let h=0,d=0,u=0;for(let L=0;L<9;L++)r.probe[L].set(0,0,0);let m=0,_=0,v=0,p=0,f=0,E=0,A=0,b=0,M=0,S=0,R=0,x=0,T=0,C=0;c.sort(wm);for(let L=0,z=c.length;L<z;L++){let B=c[L],k=B.color,X=B.intensity,Z=B.distance,et=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===fn?et=B.shadow.map.texture:et=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=k.r*X,d+=k.g*X,u+=k.b*X;else if(B.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(B.sh.coefficients[j],X);C++}else if(B.isSunLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let O=B.shadow,W=e.get(B);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),r.sunShadow[_]=W,r.sunShadowMap[_]=et;let st=O.getViewportCount();for(let at=0;at<st;at++)r.sunShadowMatrix[v+at]=O.getMatrix(at),r.sunShadowCascade[v+at]=O._cascadeData[at];v+=st,_++}r.sun[m]=j,m++}else if(B.isDirectionalLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let O=B.shadow,W=e.get(B);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,r.directionalShadow[p]=W,r.directionalShadowMap[p]=et,r.directionalShadowMatrix[p]=B.shadow.matrix,M++}r.directional[p]=j,p++}else if(B.isSpotLight){let j=t.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy(k).multiplyScalar(X),j.distance=Z,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,r.spot[E]=j;let O=B.shadow;if(B.map&&(r.spotLightMap[x]=B.map,x++,O.updateMatrices(B),B.castShadow&&T++),r.spotLightMatrix[E]=O.matrix,B.castShadow){let W=e.get(B);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,r.spotShadow[E]=W,r.spotShadowMap[E]=et,R++}E++}else if(B.isRectAreaLight){let j=t.get(B);j.color.copy(k).multiplyScalar(X),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),r.rectArea[A]=j,A++}else if(B.isPointLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){let O=B.shadow,W=e.get(B);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,W.shadowCameraNear=O.camera.near,W.shadowCameraFar=O.camera.far,r.pointShadow[f]=W,r.pointShadowMap[f]=et,r.pointShadowMatrix[f]=B.shadow.matrix,S++}r.point[f]=j,f++}else if(B.isHemisphereLight){let j=t.get(B);j.skyColor.copy(B.color).multiplyScalar(X),j.groundColor.copy(B.groundColor).multiplyScalar(X),r.hemi[b]=j,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ft.LTC_FLOAT_1,r.rectAreaLTC2=ft.LTC_FLOAT_2):(r.rectAreaLTC1=ft.LTC_HALF_1,r.rectAreaLTC2=ft.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let D=r.hash;(D.sunLength!==m||D.directionalLength!==p||D.pointLength!==f||D.spotLength!==E||D.rectAreaLength!==A||D.hemiLength!==b||D.numSunShadows!==_||D.numDirectionalShadows!==M||D.numPointShadows!==S||D.numSpotShadows!==R||D.numSpotMaps!==x||D.numLightProbes!==C)&&(r.sun.length=m,r.directional.length=p,r.spot.length=E,r.rectArea.length=A,r.point.length=f,r.hemi.length=b,r.sunShadow.length=_,r.sunShadowMap.length=_,r.sunShadowMatrix.length=v,r.sunShadowCascade.length=v,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.directionalShadowMatrix.length=M,r.pointShadow.length=S,r.pointShadowMap.length=S,r.pointShadowMatrix.length=S,r.spotShadow.length=R,r.spotShadowMap.length=R,r.spotLightMatrix.length=R+x-T,r.spotLightMap.length=x,r.numSpotLightShadowsWithMaps=T,r.numLightProbes=C,D.sunLength=m,D.directionalLength=p,D.pointLength=f,D.spotLength=E,D.rectAreaLength=A,D.hemiLength=b,D.numSunShadows=_,D.numDirectionalShadows=M,D.numPointShadows=S,D.numSpotShadows=R,D.numSpotMaps=x,D.numLightProbes=C,r.version=Tm++)}function l(c,h){let d=0,u=0,m=0,_=0,v=0,p=0,f=h.matrixWorldInverse;for(let E=0,A=c.length;E<A;E++){let b=c[E];if(b.isSunLight){let M=r.sun[d];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(f),d++}else if(b.isDirectionalLight){let M=r.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(f),u++}else if(b.isSpotLight){let M=r.spot[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(f),_++}else if(b.isRectAreaLight){let M=r.rectArea[v];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(f),s.identity(),a.copy(b.matrixWorld),a.premultiply(f),s.extractRotation(a),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),v++}else if(b.isPointLight){let M=r.point[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(f),m++}else if(b.isHemisphereLight){let M=r.hemi[p];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:r}}function Yl(n){let t=new Am(n),e=[],r=[],i=[];function a(u){d.camera=u,e.length=0,r.length=0,i.length=0}function s(u){e.push(u)}function o(u){r.push(u)}function l(u){i.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:h,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function Rm(n){let t=new WeakMap;function e(i,a=0){let s=t.get(i),o;return s===void 0?(o=new Yl(n),t.set(i,[o])):a>=s.length?(o=new Yl(n),s.push(o)):o=s[a],o}function r(){t=new WeakMap}return{get:e,dispose:r}}var Cm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bm=`uniform sampler2D shadow_pass;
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
}`,Im=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Pm=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],jl=new Yt,pa=new F,H0=new F;function Nm(n,t,e){let r=new ai,i=new Dt,a=new Dt,s=new de,o=new os,l=new cs,c={},h=e.maxTextureSize,d={[hn]:qe,[qe]:hn,[ir]:ir},u=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Cm,fragmentShader:Bm}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new Be;_.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ce(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let f=this.type;this.render=function(S,R,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Vc&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);let T=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Cr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let z=f!==this.type;z&&R.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(k=>k.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,k=S.length;B<k;B++){let X=S[B],Z=X.shadow;if(Z===void 0){Nt("WebGLShadowMap:",X,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let et=Z.getFrameExtents();i.multiply(et),a.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/et.x),i.x=a.x*et.x,Z.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/et.y),i.y=a.y*et.y,Z.mapSize.y=a.y));let j=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=j,Z.map===null||z===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===di){if(X.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Ce(i.x,i.y,{format:fn,type:je,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),Z.map.texture.name=X.name+".shadowMap",Z.map.depthTexture=new Ar(i.x,i.y,ar),Z.map.depthTexture.name=X.name+".shadowMapDepth",Z.map.depthTexture.format=Mr,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ye,Z.map.depthTexture.magFilter=ye}else X.isPointLight?(Z.map=new go(i.x),Z.map.depthTexture=new as(i.x,tr)):(Z.map=new Ce(i.x,i.y),Z.map.depthTexture=new Ar(i.x,i.y,tr)),Z.map.depthTexture.name=X.name+".shadowMap",Z.map.depthTexture.format=Mr,this.type===jr?(Z.map.depthTexture.compareFunction=j?uo:ho,Z.map.depthTexture.minFilter=Pe,Z.map.depthTexture.magFilter=Pe):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ye,Z.map.depthTexture.magFilter=ye);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==i.x||Z.map.height!==i.y)&&Z.map.setSize(i.x,i.y);let O=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();X.isPointLight!==!0&&Z.updateMatrices(X,x);for(let W=0;W<O;W++){let st=Z.getCamera(W);if(X.isPointLight){let at=Z.camera,Et=Z.matrix,Lt=X.distance||at.far;Lt!==at.far&&(at.far=Lt,at.updateProjectionMatrix()),pa.setFromMatrixPosition(X.matrixWorld),at.position.copy(pa),H0.copy(at.position),H0.add(Im[W]),at.up.copy(Pm[W]),at.lookAt(H0),at.updateMatrixWorld(),Et.makeTranslation(-pa.x,-pa.y,-pa.z),jl.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(jl,at.coordinateSystem,at.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,W),n.clear();else{W===0&&(n.setRenderTarget(Z.map),n.clear());let at=Z.getViewport(W);s.set(a.x*at.x,a.y*at.y,a.x*at.z,a.y*at.w),L.viewport(s)}r=Z.getFrustum(W),b(R,x,st,X,this.type)}Z.isPointLightShadow!==!0&&this.type===di&&E(Z,x),Z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(T,C,D)};function E(S,R){let x=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ce(i.x,i.y,{format:fn,type:je}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,x,u,v,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,x,m,v,null)}function A(S,R,x,T){let C=null,D=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)C=D;else if(C=x.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let L=C.uuid,z=R.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let k=B[z];k===void 0&&(k=C.clone(),B[z]=k,R.addEventListener("dispose",M)),C=k}if(C.visible=R.visible,C.wireframe=R.wireframe,T===di?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:d[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=n.properties.get(C);L.light=x}return C}function b(S,R,x,T,C){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===di)&&(!S.frustumCulled||S.intersectsFrustum(r))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let z=t.update(S),B=S.material;if(Array.isArray(B)){let k=z.groups;for(let X=0,Z=k.length;X<Z;X++){let et=k[X],j=B[et.materialIndex];if(j&&j.visible){let O=A(S,j,T,C);S.onBeforeShadow(n,S,R,x,z,O,et),n.renderBufferDirect(x,null,z,O,S,et),S.onAfterShadow(n,S,R,x,z,O,et)}}}else if(B.visible){let k=A(S,B,T,C);S.onBeforeShadow(n,S,R,x,z,k,null),n.renderBufferDirect(x,null,z,k,S,null),S.onAfterShadow(n,S,R,x,z,k,null)}}let L=S.children;for(let z=0,B=L.length;z<B;z++)b(L[z],R,x,T,C)}function M(S){S.target.removeEventListener("dispose",M);for(let x in c){let T=c[x],C=S.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function Lm(n,t){function e(){let P=!1,ht=new de,K=null,ut=new de(0,0,0,0);return{setMask:function(gt){K!==gt&&!P&&(n.colorMask(gt,gt,gt,gt),K=gt)},setLocked:function(gt){P=gt},setClear:function(gt,rt,Rt,St,se){se===!0&&(gt*=St,rt*=St,Rt*=St),ht.set(gt,rt,Rt,St),ut.equals(ht)===!1&&(n.clearColor(gt,rt,Rt,St),ut.copy(ht))},reset:function(){P=!1,K=null,ut.set(-1,0,0,0)}}}function r(){let P=!1,ht=!1,K=null,ut=null,gt=null;return{setReversed:function(rt){if(ht!==rt){let Rt=t.get("EXT_clip_control");rt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ht=rt;let St=gt;gt=null,this.setClear(St)}},getReversed:function(){return ht},setTest:function(rt){rt?tt(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(rt){K!==rt&&!P&&(n.depthMask(rt),K=rt)},setFunc:function(rt){if(ht&&(rt=vl[rt]),ut!==rt){switch(rt){case Ya:n.depthFunc(n.NEVER);break;case ja:n.depthFunc(n.ALWAYS);break;case Xa:n.depthFunc(n.LESS);break;case Kn:n.depthFunc(n.LEQUAL);break;case Za:n.depthFunc(n.EQUAL);break;case Ja:n.depthFunc(n.GEQUAL);break;case $a:n.depthFunc(n.GREATER);break;case Ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=rt}},setLocked:function(rt){P=rt},setClear:function(rt){gt!==rt&&(gt=rt,ht&&(rt=1-rt),n.clearDepth(rt))},reset:function(){P=!1,K=null,ut=null,gt=null,ht=!1}}}function i(){let P=!1,ht=null,K=null,ut=null,gt=null,rt=null,Rt=null,St=null,se=null;return{setTest:function(Jt){P||(Jt?tt(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(Jt){ht!==Jt&&!P&&(n.stencilMask(Jt),ht=Jt)},setFunc:function(Jt,lr,_r){(K!==Jt||ut!==lr||gt!==_r)&&(n.stencilFunc(Jt,lr,_r),K=Jt,ut=lr,gt=_r)},setOp:function(Jt,lr,_r){(rt!==Jt||Rt!==lr||St!==_r)&&(n.stencilOp(Jt,lr,_r),rt=Jt,Rt=lr,St=_r)},setLocked:function(Jt){P=Jt},setClear:function(Jt){se!==Jt&&(n.clearStencil(Jt),se=Jt)},reset:function(){P=!1,ht=null,K=null,ut=null,gt=null,rt=null,Rt=null,St=null,se=null}}}let a=new e,s=new r,o=new i,l=new WeakMap,c=new WeakMap,h={},d={},u={},m=new WeakMap,_=[],v=null,p=!1,f=null,E=null,A=null,b=null,M=null,S=null,R=null,x=new Bt(0,0,0),T=0,C=!1,D=null,L=null,z=null,B=null,k=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,et=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=et>=1):j.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=et>=2);let O=null,W={},st=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),Et=new de().fromArray(st),Lt=new de().fromArray(at);function It(P,ht,K,ut){let gt=new Uint8Array(4),rt=n.createTexture();n.bindTexture(P,rt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<K;Rt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(ht+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return rt}let Y={};Y[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),tt(n.DEPTH_TEST),s.setFunc(Kn),Wt(!1),ue(c0),tt(n.CULL_FACE),Zt(Cr);function tt(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function bt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Ft(P,ht){return u[P]!==ht?(n.bindFramebuffer(P,ht),u[P]=ht,P===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ht),P===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function xt(P,ht){let K=_,ut=!1;if(P){K=m.get(ht),K===void 0&&(K=[],m.set(ht,K));let gt=P.textures;if(K.length!==gt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,Rt=gt.length;rt<Rt;rt++)K[rt]=n.COLOR_ATTACHMENT0+rt;K.length=gt.length,ut=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ut=!0);ut&&n.drawBuffers(K)}function Vt(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let ve={[Tn]:n.FUNC_ADD,[Hc]:n.FUNC_SUBTRACT,[Wc]:n.FUNC_REVERSE_SUBTRACT};ve[qc]=n.MIN,ve[Yc]=n.MAX;let Gt={[jc]:n.ZERO,[Xc]:n.ONE,[Zc]:n.SRC_COLOR,[u0]:n.SRC_ALPHA,[el]:n.SRC_ALPHA_SATURATE,[Qc]:n.DST_COLOR,[$c]:n.DST_ALPHA,[Jc]:n.ONE_MINUS_SRC_COLOR,[d0]:n.ONE_MINUS_SRC_ALPHA,[tl]:n.ONE_MINUS_DST_COLOR,[Kc]:n.ONE_MINUS_DST_ALPHA,[rl]:n.CONSTANT_COLOR,[nl]:n.ONE_MINUS_CONSTANT_COLOR,[il]:n.CONSTANT_ALPHA,[al]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(P,ht,K,ut,gt,rt,Rt,St,se,Jt){if(P===Cr){p===!0&&(bt(n.BLEND),p=!1);return}if(p===!1&&(tt(n.BLEND),p=!0),P!==Gc){if(P!==f||Jt!==C){if((E!==Tn||M!==Tn)&&(n.blendEquation(n.FUNC_ADD),E=Tn,M=Tn),Jt)switch(P){case fi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pi:n.blendFunc(n.ONE,n.ONE);break;case l0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case h0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Pt("WebGLState: Invalid blending: ",P);break}else switch(P){case fi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case l0:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case h0:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",P);break}A=null,b=null,S=null,R=null,x.set(0,0,0),T=0,f=P,C=Jt}return}gt=gt||ht,rt=rt||K,Rt=Rt||ut,(ht!==E||gt!==M)&&(n.blendEquationSeparate(ve[ht],ve[gt]),E=ht,M=gt),(K!==A||ut!==b||rt!==S||Rt!==R)&&(n.blendFuncSeparate(Gt[K],Gt[ut],Gt[rt],Gt[Rt]),A=K,b=ut,S=rt,R=Rt),(St.equals(x)===!1||se!==T)&&(n.blendColor(St.r,St.g,St.b,se),x.copy(St),T=se),f=P,C=!1}function ae(P,ht){P.side===ir?bt(n.CULL_FACE):tt(n.CULL_FACE);let K=P.side===qe;ht&&(K=!K),Wt(K),P.blending===fi&&P.transparent===!1?Zt(Cr):Zt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),s.setFunc(P.depthFunc),s.setTest(P.depthTest),s.setMask(P.depthWrite),a.setMask(P.colorWrite);let ut=P.stencilWrite;o.setTest(ut),ut&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Xe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(P){D!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),D=P)}function ue(P){P!==zc?(tt(n.CULL_FACE),P!==L&&(P===c0?n.cullFace(n.BACK):P===kc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),L=P}function Te(P){P!==z&&(Z&&n.lineWidth(P),z=P)}function Xe(P,ht,K){P?(tt(n.POLYGON_OFFSET_FILL),(B!==ht||k!==K)&&(B=ht,k=K,s.getReversed()&&(ht=-ht),n.polygonOffset(ht,K))):bt(n.POLYGON_OFFSET_FILL)}function fe(P){P?tt(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function me(P){P===void 0&&(P=n.TEXTURE0+X-1),O!==P&&(n.activeTexture(P),O=P)}function N(P,ht,K){K===void 0&&(O===null?K=n.TEXTURE0+X-1:K=O);let ut=W[K];ut===void 0&&(ut={type:void 0,texture:void 0},W[K]=ut),(ut.type!==P||ut.texture!==ht)&&(O!==K&&(n.activeTexture(K),O=K),n.bindTexture(P,ht||Y[P]),ut.type=P,ut.texture=ht)}function Le(){let P=W[O];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Qt(){try{n.compressedTexImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function w(){try{n.compressedTexImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function g(){try{n.texSubImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function U(){try{n.texSubImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function J(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function it(){try{n.texStorage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function ot(){try{n.texStorage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function $(){try{n.texImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function Q(){try{n.texImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function ct(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function wt(P,ht){d[P]!==ht&&(n.pixelStorei(P,ht),d[P]=ht)}function dt(P){Et.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Et.copy(P))}function lt(P){Lt.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Lt.copy(P))}function At(P,ht){let K=c.get(ht);K===void 0&&(K=new WeakMap,c.set(ht,K));let ut=K.get(P);ut===void 0&&(ut=n.getUniformBlockIndex(ht,P.name),K.set(P,ut))}function Ct(P,ht){let ut=c.get(ht).get(P);l.get(ht)!==ut&&(n.uniformBlockBinding(ht,ut,P.__bindingPointIndex),l.set(ht,ut))}function Ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},O=null,W={},u={},m=new WeakMap,_=[],v=null,p=!1,f=null,E=null,A=null,b=null,M=null,S=null,R=null,x=new Bt(0,0,0),T=0,C=!1,D=null,L=null,z=null,B=null,k=null,Et.set(0,0,n.canvas.width,n.canvas.height),Lt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:tt,disable:bt,bindFramebuffer:Ft,drawBuffers:xt,useProgram:Vt,setBlending:Zt,setMaterial:ae,setFlipSided:Wt,setCullFace:ue,setLineWidth:Te,setPolygonOffset:Xe,setScissorTest:fe,activeTexture:me,bindTexture:N,unbindTexture:Le,compressedTexImage2D:Qt,compressedTexImage3D:w,texImage2D:$,texImage3D:Q,pixelStorei:wt,getParameter:ct,updateUBOMapping:At,uniformBlockBinding:Ct,texStorage2D:it,texStorage3D:ot,texSubImage2D:g,texSubImage3D:U,compressedTexSubImage2D:H,compressedTexSubImage3D:J,scissor:dt,viewport:lt,reset:Ot}}function Dm(n,t,e,r,i,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,d=new Set,u,m=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,g){return _?new OffscreenCanvas(w,g):zi("canvas")}function p(w,g,U){let H=1,J=Qt(w);if((J.width>U||J.height>U)&&(H=U/Math.max(J.width,J.height)),H<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let it=Math.floor(H*J.width),ot=Math.floor(H*J.height);u===void 0&&(u=v(it,ot));let $=g?v(it,ot):u;return $.width=it,$.height=ot,$.getContext("2d").drawImage(w,0,0,it,ot),Nt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+it+"x"+ot+")."),$}else return"data"in w&&Nt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function f(w){return w.generateMipmaps}function E(w){n.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,g,U,H,J,it=!1){if(w!==null){if(n[w]!==void 0)return n[w];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ot;H&&(ot=t.get("EXT_texture_norm16"),ot||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=g;if(g===n.RED&&(U===n.FLOAT&&($=n.R32F),U===n.HALF_FLOAT&&($=n.R16F),U===n.UNSIGNED_BYTE&&($=n.R8),U===n.UNSIGNED_SHORT&&ot&&($=ot.R16_EXT),U===n.SHORT&&ot&&($=ot.R16_SNORM_EXT)),g===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&($=n.R8UI),U===n.UNSIGNED_SHORT&&($=n.R16UI),U===n.UNSIGNED_INT&&($=n.R32UI),U===n.BYTE&&($=n.R8I),U===n.SHORT&&($=n.R16I),U===n.INT&&($=n.R32I)),g===n.RG&&(U===n.FLOAT&&($=n.RG32F),U===n.HALF_FLOAT&&($=n.RG16F),U===n.UNSIGNED_BYTE&&($=n.RG8),U===n.UNSIGNED_SHORT&&ot&&($=ot.RG16_EXT),U===n.SHORT&&ot&&($=ot.RG16_SNORM_EXT)),g===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&($=n.RG8UI),U===n.UNSIGNED_SHORT&&($=n.RG16UI),U===n.UNSIGNED_INT&&($=n.RG32UI),U===n.BYTE&&($=n.RG8I),U===n.SHORT&&($=n.RG16I),U===n.INT&&($=n.RG32I)),g===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&($=n.RGB8UI),U===n.UNSIGNED_SHORT&&($=n.RGB16UI),U===n.UNSIGNED_INT&&($=n.RGB32UI),U===n.BYTE&&($=n.RGB8I),U===n.SHORT&&($=n.RGB16I),U===n.INT&&($=n.RGB32I)),g===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&($=n.RGBA8UI),U===n.UNSIGNED_SHORT&&($=n.RGBA16UI),U===n.UNSIGNED_INT&&($=n.RGBA32UI),U===n.BYTE&&($=n.RGBA8I),U===n.SHORT&&($=n.RGBA16I),U===n.INT&&($=n.RGBA32I)),g===n.RGB&&(U===n.UNSIGNED_SHORT&&ot&&($=ot.RGB16_EXT),U===n.SHORT&&ot&&($=ot.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),g===n.RGBA){let Q=it?Oi:qt.getTransfer(J);U===n.FLOAT&&($=n.RGBA32F),U===n.HALF_FLOAT&&($=n.RGBA16F),U===n.UNSIGNED_BYTE&&($=Q===Kt?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&ot&&($=ot.RGBA16_EXT),U===n.SHORT&&ot&&($=ot.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function M(w,g){let U;return w?g===null||g===tr||g===gi?U=n.DEPTH24_STENCIL8:g===ar?U=n.DEPTH32F_STENCIL8:g===mi&&(U=n.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===tr||g===gi?U=n.DEPTH_COMPONENT24:g===ar?U=n.DEPTH_COMPONENT32F:g===mi&&(U=n.DEPTH_COMPONENT16),U}function S(w,g){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==ye&&w.minFilter!==Pe?Math.log2(Math.max(g.width,g.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?g.mipmaps.length:1}function R(w){let g=w.target;g.removeEventListener("dispose",R),T(g),g.isVideoTexture&&h.delete(g),g.isHTMLTexture&&d.delete(g)}function x(w){let g=w.target;g.removeEventListener("dispose",x),D(g)}function T(w){let g=r.get(w);if(g.__webglInit===void 0)return;let U=w.source,H=m.get(U);if(H){let J=H[g.__cacheKey];J.usedTimes--,J.usedTimes===0&&C(w),Object.keys(H).length===0&&m.delete(U)}r.remove(w)}function C(w){let g=r.get(w);n.deleteTexture(g.__webglTexture);let U=w.source,H=m.get(U);delete H[g.__cacheKey],s.memory.textures--}function D(w){let g=r.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),r.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(g.__webglFramebuffer[H]))for(let J=0;J<g.__webglFramebuffer[H].length;J++)n.deleteFramebuffer(g.__webglFramebuffer[H][J]);else n.deleteFramebuffer(g.__webglFramebuffer[H]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[H])}else{if(Array.isArray(g.__webglFramebuffer))for(let H=0;H<g.__webglFramebuffer.length;H++)n.deleteFramebuffer(g.__webglFramebuffer[H]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let H=0;H<g.__webglColorRenderbuffer.length;H++)g.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[H]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=w.textures;for(let H=0,J=U.length;H<J;H++){let it=r.get(U[H]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),s.memory.textures--),r.remove(U[H])}r.remove(w)}let L=0;function z(){L=0}function B(){return L}function k(w){L=w}function X(){let w=L;return w>=i.maxTextures&&Nt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+i.maxTextures),L+=1,w}function Z(w){let g=[];return g.push(w.wrapS),g.push(w.wrapT),g.push(w.wrapR||0),g.push(w.magFilter),g.push(w.minFilter),g.push(w.anisotropy),g.push(w.internalFormat),g.push(w.format),g.push(w.type),g.push(w.generateMipmaps),g.push(w.premultiplyAlpha),g.push(w.flipY),g.push(w.unpackAlignment),g.push(w.colorSpace),g.join()}function et(w,g){let U=r.get(w);if(w.isVideoTexture&&N(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){let H=w.image;if(H===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(U,w,g);return}}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+g)}function j(w,g){let U=r.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){bt(U,w,g);return}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+g)}function O(w,g){let U=r.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){bt(U,w,g);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+g)}function W(w,g){let U=r.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&U.__version!==w.version){Ft(U,w,g);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+g)}let st={[Qn]:n.REPEAT,[vr]:n.CLAMP_TO_EDGE,[Qa]:n.MIRRORED_REPEAT},at={[ye]:n.NEAREST,[cl]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[Pe]:n.LINEAR,[Ts]:n.LINEAR_MIPMAP_NEAREST,[Br]:n.LINEAR_MIPMAP_LINEAR},Et={[dl]:n.NEVER,[_l]:n.ALWAYS,[fl]:n.LESS,[ho]:n.LEQUAL,[pl]:n.EQUAL,[uo]:n.GEQUAL,[ml]:n.GREATER,[gl]:n.NOTEQUAL};function Lt(w,g){if(g.type===ar&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Pe||g.magFilter===Ts||g.magFilter===sa||g.magFilter===Br||g.minFilter===Pe||g.minFilter===Ts||g.minFilter===sa||g.minFilter===Br)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,st[g.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,st[g.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,st[g.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,at[g.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,at[g.minFilter]),g.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Et[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===ye||g.minFilter!==sa&&g.minFilter!==Br||g.type===ar&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||r.get(g).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,i.getMaxAnisotropy())),r.get(g).__currentAnisotropy=g.anisotropy}}}function It(w,g){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,g.addEventListener("dispose",R));let H=g.source,J=m.get(H);J===void 0&&(J={},m.set(H,J));let it=Z(g);if(it!==w.__cacheKey){J[it]===void 0&&(J[it]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,U=!0),J[it].usedTimes++;let ot=J[w.__cacheKey];ot!==void 0&&(J[w.__cacheKey].usedTimes--,ot.usedTimes===0&&C(g)),w.__cacheKey=it,w.__webglTexture=J[it].texture}return U}function Y(w,g,U){return Math.floor(Math.floor(w/U)/g)}function tt(w,g,U,H){let it=w.updateRanges;if(it.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,g.width,g.height,U,H,g.data);else{it.sort((wt,dt)=>wt.start-dt.start);let ot=0;for(let wt=1;wt<it.length;wt++){let dt=it[ot],lt=it[wt],At=dt.start+dt.count,Ct=Y(lt.start,g.width,4),Ot=Y(dt.start,g.width,4);lt.start<=At+1&&Ct===Ot&&Y(lt.start+lt.count-1,g.width,4)===Ct?dt.count=Math.max(dt.count,lt.start+lt.count-dt.start):(++ot,it[ot]=lt)}it.length=ot+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,g.width);for(let wt=0,dt=it.length;wt<dt;wt++){let lt=it[wt],At=Math.floor(lt.start/4),Ct=Math.ceil(lt.count/4),Ot=At%g.width,P=Math.floor(At/g.width),ht=Ct,K=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,P),e.texSubImage2D(n.TEXTURE_2D,0,Ot,P,ht,K,U,H,g.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,ct)}}function bt(w,g,U){let H=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(H=n.TEXTURE_3D);let J=It(w,g),it=g.source;e.bindTexture(H,w.__webglTexture,n.TEXTURE0+U);let ot=r.get(it);if(it.version!==ot.__version||J===!0){if(e.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let K=qt.getPrimaries(qt.workingColorSpace),ut=g.colorSpace===Xr?null:qt.getPrimaries(g.colorSpace),gt=g.colorSpace===Xr||K===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment);let Q=p(g.image,!1,i.maxTextureSize);Q=Le(g,Q);let ct=a.convert(g.format,g.colorSpace),wt=a.convert(g.type),dt=b(g.internalFormat,ct,wt,g.normalized,g.colorSpace,g.isVideoTexture);Lt(H,g);let lt,At=g.mipmaps,Ct=g.isVideoTexture!==!0,Ot=ot.__version===void 0||J===!0,P=it.dataReady,ht=S(g,Q);if(g.isDepthTexture)dt=M(g.format===dn,g.type),Ot&&(Ct?e.texStorage2D(n.TEXTURE_2D,1,dt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,dt,Q.width,Q.height,0,ct,wt,null));else if(g.isDataTexture)if(At.length>0){Ct&&Ot&&e.texStorage2D(n.TEXTURE_2D,ht,dt,At[0].width,At[0].height);for(let K=0,ut=At.length;K<ut;K++)lt=At[K],Ct?P&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,lt.width,lt.height,ct,wt,lt.data):e.texImage2D(n.TEXTURE_2D,K,dt,lt.width,lt.height,0,ct,wt,lt.data);g.generateMipmaps=!1}else Ct?(Ot&&e.texStorage2D(n.TEXTURE_2D,ht,dt,Q.width,Q.height),P&&tt(g,Q,ct,wt)):e.texImage2D(n.TEXTURE_2D,0,dt,Q.width,Q.height,0,ct,wt,Q.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Ct&&Ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,dt,At[0].width,At[0].height,Q.depth);for(let K=0,ut=At.length;K<ut;K++)if(lt=At[K],g.format!==sr)if(ct!==null)if(Ct){if(P)if(g.layerUpdates.size>0){let gt=P0(lt.width,lt.height,g.format,g.type);for(let rt of g.layerUpdates){let Rt=lt.data.subarray(rt*gt/lt.data.BYTES_PER_ELEMENT,(rt+1)*gt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,rt,lt.width,lt.height,1,ct,Rt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,lt.width,lt.height,Q.depth,ct,lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,dt,lt.width,lt.height,Q.depth,0,lt.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?P&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,lt.width,lt.height,Q.depth,ct,wt,lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,dt,lt.width,lt.height,Q.depth,0,ct,wt,lt.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{Ct&&Ot&&e.texStorage2D(n.TEXTURE_2D,ht,dt,At[0].width,At[0].height);for(let K=0,ut=At.length;K<ut;K++)lt=At[K],g.format!==sr?ct!==null?Ct?P&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,lt.width,lt.height,ct,lt.data):e.compressedTexImage2D(n.TEXTURE_2D,K,dt,lt.width,lt.height,0,lt.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?P&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,lt.width,lt.height,ct,wt,lt.data):e.texImage2D(n.TEXTURE_2D,K,dt,lt.width,lt.height,0,ct,wt,lt.data)}else if(g.isDataArrayTexture)if(Ct){if(Ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,dt,Q.width,Q.height,Q.depth),P)if(g.layerUpdates.size>0){let K=P0(Q.width,Q.height,g.format,g.type);for(let ut of g.layerUpdates){let gt=Q.data.subarray(ut*K/Q.data.BYTES_PER_ELEMENT,(ut+1)*K/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,Q.width,Q.height,1,ct,wt,gt)}g.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ct,wt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,dt,Q.width,Q.height,Q.depth,0,ct,wt,Q.data);else if(g.isData3DTexture)Ct?(Ot&&e.texStorage3D(n.TEXTURE_3D,ht,dt,Q.width,Q.height,Q.depth),P&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ct,wt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,dt,Q.width,Q.height,Q.depth,0,ct,wt,Q.data);else if(g.isFramebufferTexture){if(Ot)if(Ct)e.texStorage2D(n.TEXTURE_2D,ht,dt,Q.width,Q.height);else{let K=Q.width,ut=Q.height;for(let gt=0;gt<ht;gt++)e.texImage2D(n.TEXTURE_2D,gt,dt,K,ut,0,ct,wt,null),K>>=1,ut>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in n){let K=n.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),Q.parentNode!==K){K.appendChild(Q),d.add(g),K.onpaint=ut=>{let gt=ut.changedElements;for(let rt of d)gt.includes(rt.image)&&(rt.needsUpdate=!0)},K.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let gt=n.RGBA,rt=n.RGBA,Rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,gt,rt,Rt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(At.length>0){if(Ct&&Ot){let K=Qt(At[0]);e.texStorage2D(n.TEXTURE_2D,ht,dt,K.width,K.height)}for(let K=0,ut=At.length;K<ut;K++)lt=At[K],Ct?P&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,ct,wt,lt):e.texImage2D(n.TEXTURE_2D,K,dt,ct,wt,lt);g.generateMipmaps=!1}else if(Ct){if(Ot){let K=Qt(Q);e.texStorage2D(n.TEXTURE_2D,ht,dt,K.width,K.height)}P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,wt,Q)}else e.texImage2D(n.TEXTURE_2D,0,dt,ct,wt,Q);f(g)&&E(H),ot.__version=it.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function Ft(w,g,U){if(g.image.length!==6)return;let H=It(w,g),J=g.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+U);let it=r.get(J);if(J.version!==it.__version||H===!0){e.activeTexture(n.TEXTURE0+U);let ot=qt.getPrimaries(qt.workingColorSpace),$=g.colorSpace===Xr?null:qt.getPrimaries(g.colorSpace),Q=g.colorSpace===Xr||ot===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ct=g.isCompressedTexture||g.image[0].isCompressedTexture,wt=g.image[0]&&g.image[0].isDataTexture,dt=[];for(let rt=0;rt<6;rt++)!ct&&!wt?dt[rt]=p(g.image[rt],!0,i.maxCubemapSize):dt[rt]=wt?g.image[rt].image:g.image[rt],dt[rt]=Le(g,dt[rt]);let lt=dt[0],At=a.convert(g.format,g.colorSpace),Ct=a.convert(g.type),Ot=b(g.internalFormat,At,Ct,g.normalized,g.colorSpace),P=g.isVideoTexture!==!0,ht=it.__version===void 0||H===!0,K=J.dataReady,ut=S(g,lt);Lt(n.TEXTURE_CUBE_MAP,g);let gt;if(ct){P&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ot,lt.width,lt.height);for(let rt=0;rt<6;rt++){gt=dt[rt].mipmaps;for(let Rt=0;Rt<gt.length;Rt++){let St=gt[Rt];g.format!==sr?At!==null?P?K&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt,0,0,St.width,St.height,At,St.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt,Ot,St.width,St.height,0,St.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt,0,0,St.width,St.height,At,Ct,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt,Ot,St.width,St.height,0,At,Ct,St.data)}}}else{if(gt=g.mipmaps,P&&ht){gt.length>0&&ut++;let rt=Qt(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ot,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(wt){P?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,dt[rt].width,dt[rt].height,At,Ct,dt[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Ot,dt[rt].width,dt[rt].height,0,At,Ct,dt[rt].data);for(let Rt=0;Rt<gt.length;Rt++){let se=gt[Rt].image[rt].image;P?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt+1,0,0,se.width,se.height,At,Ct,se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt+1,Ot,se.width,se.height,0,At,Ct,se.data)}}else{P?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,At,Ct,dt[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Ot,At,Ct,dt[rt]);for(let Rt=0;Rt<gt.length;Rt++){let St=gt[Rt];P?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt+1,0,0,At,Ct,St.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt+1,Ot,At,Ct,St.image[rt])}}}f(g)&&E(n.TEXTURE_CUBE_MAP),it.__version=J.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function xt(w,g,U,H,J,it){let ot=a.convert(U.format,U.colorSpace),$=a.convert(U.type),Q=b(U.internalFormat,ot,$,U.normalized,U.colorSpace),ct=r.get(g),wt=r.get(U);if(wt.__renderTarget=g,!ct.__hasExternalTextures){let dt=Math.max(1,g.width>>it),lt=Math.max(1,g.height>>it);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,it,Q,dt,lt,g.depth,0,ot,$,null):e.texImage2D(J,it,Q,dt,lt,0,ot,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),me(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,J,wt.__webglTexture,0,fe(g)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,J,wt.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(w,g,U){if(n.bindRenderbuffer(n.RENDERBUFFER,w),g.depthBuffer){let H=g.depthTexture,J=H&&H.isDepthTexture?H.type:null,it=M(g.stencilBuffer,J),ot=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe(g),it,g.width,g.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe(g),it,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,it,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,w)}else{let H=g.textures;for(let J=0;J<H.length;J++){let it=H[J],ot=a.convert(it.format,it.colorSpace),$=a.convert(it.type),Q=b(it.internalFormat,ot,$,it.normalized,it.colorSpace);me(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe(g),Q,g.width,g.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe(g),Q,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,Q,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(w,g,U){let H=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=r.get(g.depthTexture);if(J.__renderTarget=g,(!J.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),H){if(J.__webglInit===void 0&&(J.__webglInit=!0,g.depthTexture.addEventListener("dispose",R)),J.__webglTexture===void 0){J.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,g.depthTexture);let ct=a.convert(g.depthTexture.format),wt=a.convert(g.depthTexture.type),dt;g.depthTexture.format===Mr?dt=n.DEPTH_COMPONENT24:g.depthTexture.format===dn&&(dt=n.DEPTH24_STENCIL8);for(let lt=0;lt<6;lt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,dt,g.width,g.height,0,ct,wt,null)}}else et(g.depthTexture,0);let it=J.__webglTexture,ot=fe(g),$=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,Q=g.depthTexture.format===dn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(g.depthTexture.format===Mr)me(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,$,it,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,Q,$,it,0);else if(g.depthTexture.format===dn)me(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,$,it,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,Q,$,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(w){let g=r.get(w),U=w.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==w.depthTexture){let H=w.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),H){let J=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,H.removeEventListener("dispose",J)};H.addEventListener("dispose",J),g.__depthDisposeCallback=J}g.__boundDepthTexture=H}if(w.depthTexture&&!g.__autoAllocateDepthBuffer)if(U)for(let H=0;H<6;H++)ve(g.__webglFramebuffer[H],w,H);else{let H=w.texture.mipmaps;H&&H.length>0?ve(g.__webglFramebuffer[0],w,0):ve(g.__webglFramebuffer,w,0)}else if(U){g.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[H]),g.__webglDepthbuffer[H]===void 0)g.__webglDepthbuffer[H]=n.createRenderbuffer(),Vt(g.__webglDepthbuffer[H],w,!1);else{let J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=g.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,it)}}else{let H=w.texture.mipmaps;if(H&&H.length>0?e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=n.createRenderbuffer(),Vt(g.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=g.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,it)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(w,g,U){let H=r.get(w);g!==void 0&&xt(H.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&Gt(w)}function ae(w){let g=w.texture,U=r.get(w),H=r.get(g);w.addEventListener("dispose",x);let J=w.textures,it=w.isWebGLCubeRenderTarget===!0,ot=J.length>1;if(ot||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=g.version,s.memory.textures++),it){U.__webglFramebuffer=[];for(let $=0;$<6;$++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[$]=[];for(let Q=0;Q<g.mipmaps.length;Q++)U.__webglFramebuffer[$][Q]=n.createFramebuffer()}else U.__webglFramebuffer[$]=n.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let $=0;$<g.mipmaps.length;$++)U.__webglFramebuffer[$]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(ot)for(let $=0,Q=J.length;$<Q;$++){let ct=r.get(J[$]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),s.memory.textures++)}if(w.samples>0&&me(w)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let Q=J[$];U.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[$]);let ct=a.convert(Q.format,Q.colorSpace),wt=a.convert(Q.type),dt=b(Q.internalFormat,ct,wt,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),lt=fe(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,dt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,U.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Vt(U.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,g);for(let $=0;$<6;$++)if(g.mipmaps&&g.mipmaps.length>0)for(let Q=0;Q<g.mipmaps.length;Q++)xt(U.__webglFramebuffer[$][Q],w,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else xt(U.__webglFramebuffer[$],w,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);f(g)&&E(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let $=0,Q=J.length;$<Q;$++){let ct=J[$],wt=r.get(ct),dt=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(dt=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,wt.__webglTexture),Lt(dt,ct),xt(U.__webglFramebuffer,w,ct,n.COLOR_ATTACHMENT0+$,dt,0),f(ct)&&E(dt)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,H.__webglTexture),Lt($,g),g.mipmaps&&g.mipmaps.length>0)for(let Q=0;Q<g.mipmaps.length;Q++)xt(U.__webglFramebuffer[Q],w,g,n.COLOR_ATTACHMENT0,$,Q);else xt(U.__webglFramebuffer,w,g,n.COLOR_ATTACHMENT0,$,0);f(g)&&E($),e.unbindTexture()}w.depthBuffer&&Gt(w)}function Wt(w){let g=w.textures;for(let U=0,H=g.length;U<H;U++){let J=g[U];if(f(J)){let it=A(w),ot=r.get(J).__webglTexture;e.bindTexture(it,ot),E(it),e.unbindTexture()}}}let ue=[],Te=[];function Xe(w){if(w.samples>0){if(me(w)===!1){let g=w.textures,U=w.width,H=w.height,J=n.COLOR_BUFFER_BIT,it=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=r.get(w),$=g.length>1;if($)for(let ct=0;ct<g.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer);let Q=w.texture.mipmaps;Q&&Q.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let ct=0;ct<g.length;ct++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ot.__webglColorRenderbuffer[ct]);let wt=r.get(g[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,U,H,0,0,U,H,J,n.NEAREST),l===!0&&(ue.length=0,Te.length=0,ue.push(n.COLOR_ATTACHMENT0+ct),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&(ue.push(it),Te.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Te)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ct=0;ct<g.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,ot.__webglColorRenderbuffer[ct]);let wt=r.get(g[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let g=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[g])}}}function fe(w){return Math.min(i.maxSamples,w.samples)}function me(w){let g=r.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function N(w){let g=s.render.frame;h.get(w)!==g&&(h.set(w,g),w.update())}function Le(w,g){let U=w.colorSpace,H=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==Fi&&U!==Xr&&(qt.getTransfer(U)===Kt?(H!==sr||J!==Ze)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",U)),g}function Qt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=z,this.getTextureUnits=B,this.setTextureUnits=k,this.setTexture2D=et,this.setTexture2DArray=j,this.setTexture3D=O,this.setTextureCube=W,this.rebindTextures=Zt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=me,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Um(n,t){function e(r,i=Xr){let a,s=qt.getTransfer(i);if(r===Ze)return n.UNSIGNED_BYTE;if(r===As)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Rs)return n.UNSIGNED_SHORT_5_5_5_1;if(r===S0)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===E0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(r===v0)return n.BYTE;if(r===M0)return n.SHORT;if(r===mi)return n.UNSIGNED_SHORT;if(r===ws)return n.INT;if(r===tr)return n.UNSIGNED_INT;if(r===ar)return n.FLOAT;if(r===je)return n.HALF_FLOAT;if(r===T0)return n.ALPHA;if(r===w0)return n.RGB;if(r===sr)return n.RGBA;if(r===Mr)return n.DEPTH_COMPONENT;if(r===dn)return n.DEPTH_STENCIL;if(r===Cs)return n.RED;if(r===Bs)return n.RED_INTEGER;if(r===fn)return n.RG;if(r===Is)return n.RG_INTEGER;if(r===Ps)return n.RGBA_INTEGER;if(r===oa||r===ca||r===la||r===ha)if(s===Kt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===oa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===la)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===oa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ca)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===la)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ha)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ns||r===Ls||r===Ds||r===Us)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ns)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ls)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ds)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Us)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fs||r===Os||r===zs||r===ks||r===Vs||r===ua||r===Gs)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Fs||r===Os)return s===Kt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===zs)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===ks)return a.COMPRESSED_R11_EAC;if(r===Vs)return a.COMPRESSED_SIGNED_R11_EAC;if(r===ua)return a.COMPRESSED_RG11_EAC;if(r===Gs)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Hs||r===Ws||r===qs||r===Ys||r===js||r===Xs||r===Zs||r===Js||r===$s||r===Ks||r===Qs||r===to||r===eo||r===ro)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Hs)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ws)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qs)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ys)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===js)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Xs)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Zs)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Js)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===$s)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ks)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Qs)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===to)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===eo)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ro)return s===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===no||r===io||r===ao)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===no)return s===Kt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===io)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ao)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===so||r===oo||r===da||r===co)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===so)return a.COMPRESSED_RED_RGTC1_EXT;if(r===oo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===da)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===co)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===gi?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:e}}var Fm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Om=`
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

}`,$0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let r=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,r=new Ne({vertexShader:Fm,fragmentShader:Om,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new nr(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},K0=class extends Sr{constructor(t,e){super();let r=this,i=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,_=null,v=typeof XRWebGLBinding<"u",p=new $0,f={},E=e.getContextAttributes(),A=null,b=null,M=[],S=[],R=new Dt,x=null,T=null,C=new Ae;C.viewport=new de;let D=new Ae;D.viewport=new de;let L=[C,D],z=new bs,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=M[Y];return tt===void 0&&(tt=new ni,M[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=M[Y];return tt===void 0&&(tt=new ni,M[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=M[Y];return tt===void 0&&(tt=new ni,M[Y]=tt),tt.getHandSpace()};function X(Y){let tt=S.indexOf(Y.inputSource);if(tt===-1)return;let bt=M[tt];bt!==void 0&&(bt.update(Y.inputSource,Y.frame,c||s),bt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Z(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",et);for(let Y=0;Y<M.length;Y++){let tt=S[Y];tt!==null&&(S[Y]=null,M[Y].disconnect(tt))}B=null,k=null,p.reset();for(let Y in f)delete f[Y];if(t.setRenderTarget(A),m=null,u=null,d=null,i=null,b=null,It.stop(),r.isPresenting=!1,t.setPixelRatio(x),t.setSize(R.width,R.height,!1),T!==null){let Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,r.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,r.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(A=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",et),E.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ft=null,xt=null;E.depth&&(xt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=E.stencil?dn:Mr,Ft=E.stencil?gi:tr);let Vt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Vt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Ce(u.textureWidth,u.textureHeight,{format:sr,type:Ze,depthTexture:new Ar(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Ce(m.framebufferWidth,m.framebufferHeight,{format:sr,type:Ze,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await i.requestReferenceSpace(o),It.setContext(i),It.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function et(Y){for(let tt=0;tt<Y.removed.length;tt++){let bt=Y.removed[tt],Ft=S.indexOf(bt);Ft>=0&&(S[Ft]=null,M[Ft].disconnect(bt))}for(let tt=0;tt<Y.added.length;tt++){let bt=Y.added[tt],Ft=S.indexOf(bt);if(Ft===-1){for(let Vt=0;Vt<M.length;Vt++)if(Vt>=S.length){S.push(bt),Ft=Vt;break}else if(S[Vt]===null){S[Vt]=bt,Ft=Vt;break}if(Ft===-1)break}let xt=M[Ft];xt&&xt.connect(bt)}}let j=new F,O=new F;function W(Y,tt,bt){j.setFromMatrixPosition(tt.matrixWorld),O.setFromMatrixPosition(bt.matrixWorld);let Ft=j.distanceTo(O),xt=tt.projectionMatrix.elements,Vt=bt.projectionMatrix.elements,ve=xt[14]/(xt[10]-1),Gt=xt[14]/(xt[10]+1),Zt=(xt[9]+1)/xt[5],ae=(xt[9]-1)/xt[5],Wt=(xt[8]-1)/xt[0],ue=(Vt[8]+1)/Vt[0],Te=ve*Wt,Xe=ve*ue,fe=Ft/(-Wt+ue),me=fe*-Wt;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(me),Y.translateZ(fe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),xt[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let N=ve+fe,Le=Gt+fe,Qt=Te-me,w=Xe+(Ft-me),g=Zt*Gt/Le*N,U=ae*Gt/Le*N;Y.projectionMatrix.makePerspective(Qt,w,g,U,N,Le),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function st(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let tt=Y.near,bt=Y.far;p.texture!==null&&(p.depthNear>0&&(tt=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),z.near=D.near=C.near=tt,z.far=D.far=C.far=bt,(B!==z.near||k!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),B=z.near,k=z.far),z.layers.mask=Y.layers.mask|6,C.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;let Ft=Y.parent,xt=z.cameras;st(z,Ft);for(let Vt=0;Vt<xt.length;Vt++)st(xt[Vt],Ft);xt.length===2?W(z,C,D):z.projectionMatrix.copy(C.projectionMatrix),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),at(Y,z,Ft)};function at(Y,tt,bt){bt===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(bt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(Y){return f[Y]};let Et=null;function Lt(Y,tt){if(h=tt.getViewerPose(c||s),_=tt,h!==null){let bt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Ft=!1;bt.length!==z.cameras.length&&(z.cameras.length=0,Ft=!0);for(let Gt=0;Gt<bt.length;Gt++){let Zt=bt[Gt],ae=null;if(m!==null)ae=m.getViewport(Zt);else{let ue=d.getViewSubImage(u,Zt);ae=ue.viewport,Gt===0&&(t.setRenderTargetTextures(b,ue.colorTexture,ue.depthStencilTexture),t.setRenderTarget(b))}let Wt=L[Gt];Wt===void 0&&(Wt=new Ae,Wt.layers.enable(Gt),Wt.viewport=new de,L[Gt]=Wt),Wt.matrix.fromArray(Zt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Zt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ae.x,ae.y,ae.width,ae.height),Gt===0&&(z.matrix.copy(Wt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ft===!0&&z.cameras.push(Wt)}let xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=r.getBinding();let Gt=d.getDepthInformation(bt[0]);Gt&&Gt.isValid&&Gt.texture&&p.init(Gt,i.renderState)}if(xt&&xt.includes("camera-access")&&v){t.state.unbindTexture(),d=r.getBinding();for(let Gt=0;Gt<bt.length;Gt++){let Zt=bt[Gt].camera;if(Zt){let ae=f[Zt];ae||(ae=new ea,f[Zt]=ae);let Wt=d.getCameraImage(Zt);ae.sourceTexture=Wt}}}}for(let bt=0;bt<M.length;bt++){let Ft=S[bt],xt=M[bt];Ft!==null&&xt!==void 0&&xt.update(Ft,tt,c||s)}Et&&Et(Y,tt),tt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:tt}),_=null}let It=new Xl;It.setAnimationLoop(Lt),this.setAnimationLoop=function(Y){Et=Y},this.dispose=function(){}}},zm=new Yt,th=new Ut;th.set(-1,0,0,0,1,0,0,0,1);function km(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function r(p,f){f.color.getRGB(p.fogColor.value,C0(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function i(p,f,E,A,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(p,f):f.isMeshLambertMaterial?(a(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(p,f),d(p,f)):f.isMeshPhongMaterial?(a(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,b)):f.isMeshMatcapMaterial?(a(p,f),_(p,f)):f.isMeshDepthMaterial?a(p,f):f.isMeshDistanceMaterial?(a(p,f),v(p,f)):f.isMeshNormalMaterial?a(p,f):f.isLineBasicMaterial?(s(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,E,A):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===qe&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===qe&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let E=t.get(f),A=E.envMap,b=E.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(zm.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(th),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function s(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,E,A){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*E,p.scale.value=A*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,E){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){let E=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Vm(n,t,e,r){let i={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let S=M.program;r.uniformBlockBinding(b,S)}function c(b,M){let S=i[b.id];S===void 0&&(p(b),S=h(b),i[b.id]=S,b.addEventListener("dispose",E));let R=M.program;r.updateUBOMapping(b,R);let x=t.render.frame;a[b.id]!==x&&(u(b),a[b.id]=x)}function h(b){let M=d();b.__bindingPointIndex=M;let S=n.createBuffer(),R=b.__size,x=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,R,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,S),S}function d(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return Pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=i[b.id],S=b.uniforms,R=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let x=0,T=S.length;x<T;x++){let C=S[x];if(Array.isArray(C))for(let D=0,L=C.length;D<L;D++)m(C[D],x,D,R);else m(C,x,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(b,M,S,R){if(v(b,M,S,R)===!0){let x=b.__offset,T=b.value;if(Array.isArray(T)){let C=0;for(let D=0;D<T.length;D++){let L=T[D],z=f(L);_(L,b.__data,C),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(C+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(T,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,b.__data)}}function _(b,M,S){typeof b=="number"||typeof b=="boolean"?M[0]=b:b.isMatrix3?(M[0]=b.elements[0],M[1]=b.elements[1],M[2]=b.elements[2],M[3]=0,M[4]=b.elements[3],M[5]=b.elements[4],M[6]=b.elements[5],M[7]=0,M[8]=b.elements[6],M[9]=b.elements[7],M[10]=b.elements[8],M[11]=0):ArrayBuffer.isView(b)?M.set(new b.constructor(b.buffer,b.byteOffset,M.length)):b.toArray(M,S)}function v(b,M,S,R){let x=b.value,T=M+"_"+S;if(R[T]===void 0)return typeof x=="number"||typeof x=="boolean"?R[T]=x:ArrayBuffer.isView(x)?R[T]=x.slice():R[T]=x.clone(),!0;{let C=R[T];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return R[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function p(b){let M=b.uniforms,S=0,R=16;for(let T=0,C=M.length;T<C;T++){let D=Array.isArray(M[T])?M[T]:[M[T]];for(let L=0,z=D.length;L<z;L++){let B=D[L],k=Array.isArray(B.value)?B.value:[B.value];for(let X=0,Z=k.length;X<Z;X++){let et=k[X],j=f(et),O=S%R,W=O%j.boundary,st=O+W;S+=W,st!==0&&R-st<j.storage&&(S+=R-st),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=S,S+=j.storage}}}let x=S%R;return x>0&&(S+=R-x),b.__size=S,b.__cache={},this}function f(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",b),M}function E(b){let M=b.target;M.removeEventListener("dispose",E);let S=s.indexOf(M.__bindingPointIndex);s.splice(S,1),n.deleteBuffer(i[M.id]),delete i[M.id],delete a[M.id]}function A(){for(let b in i)n.deleteBuffer(i[b]);s=[],i={},a={}}return{bind:l,update:c,dispose:A}}var Gm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ir=null;function Hm(){return Ir===null&&(Ir=new Ji(Gm,16,16,fn,je),Ir.name="DFG_LUT",Ir.minFilter=Pe,Ir.magFilter=Pe,Ir.wrapS=vr,Ir.wrapT=vr,Ir.generateMipmaps=!1,Ir.needsUpdate=!0),Ir}var bi=class{constructor(t={}){let{canvas:e=xl(),context:r=null,depth:i=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Ze}=t;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=s;let v=m,p=new Set([Ps,Is,Bs]),f=new Set([Ze,tr,mi,gi,As,Rs]),E=new Uint32Array(4),A=new Int32Array(4),b=new F,M=null,S=null,R=[],x=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ye,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,L=null,z=null,B=null,k=null;this._outputColorSpace=He;let X=0,Z=0,et=null,j=-1,O=null,W=new de,st=new de,at=null,Et=new Bt(0),Lt=0,It=e.width,Y=e.height,tt=1,bt=null,Ft=null,xt=new de(0,0,It,Y),Vt=new de(0,0,It,Y),ve=!1,Gt=new ai,Zt=!1,ae=!1,Wt=new Yt,ue=new F,Te=new de,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function me(){return et===null?tt:1}let N=r;function Le(y,I){return e.getContext(y,I)}let Qt,w,g,U,H,J,it,ot,$,Q,ct,wt,dt,lt,At,Ct,Ot,P,ht,K,ut,gt,rt;try{let y={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",lr,!1),N===null){let I="webgl2";if(N=Le(I,y),N===null)throw Le(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(y){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",lr,!1),Pt("WebGLRenderer: "+y.message),y}function Rt(){Qt=new Jf(N),Qt.init(),ut=new Um(N,Qt),w=new kf(N,Qt,t,ut),g=new Lm(N,Qt),w.reversedDepthBuffer&&u&&g.buffers.depth.setReversed(!0),z=N.createFramebuffer(),B=N.createFramebuffer(),k=N.createFramebuffer(),U=new Qf(N),H=new bm,J=new Dm(N,Qt,g,H,w,ut,U),it=new Zf(C),ot=new tu(N),gt=new Of(N,ot),$=new $f(N,ot,U,gt),Q=new ep(N,$,ot,gt,U),P=new tp(N,w,J),At=new Vf(H),ct=new ym(C,it,Qt,w,gt,At),wt=new km(C,H),dt=new Mm,lt=new Rm(Qt),Ot=new Ff(C,it,g,Q,_,l),Ct=new Nm(C,Q,w),rt=new Vm(N,U,w,g),ht=new zf(N,Qt,U),K=new Kf(N,Qt,U),U.programs=ct.programs,C.capabilities=w,C.extensions=Qt,C.properties=H,C.renderLists=dt,C.shadowMap=Ct,C.state=g,C.info=U}v!==Ze&&(T=new np(v,e.width,e.height,o,i,a));let St=new K0(C,N);this.xr=St,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=Qt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Qt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(y){y!==void 0&&(tt=y,this.setSize(It,Y,!1))},this.getSize=function(y){return y.set(It,Y)},this.setSize=function(y,I,q=!0){if(St.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=y,Y=I,e.width=Math.floor(y*tt),e.height=Math.floor(I*tt),q===!0&&(e.style.width=y+"px",e.style.height=I+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(It*tt,Y*tt).floor()},this.setDrawingBufferSize=function(y,I,q){It=y,Y=I,tt=q,e.width=Math.floor(y*q),e.height=Math.floor(I*q),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(v===Ze){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(W)},this.getViewport=function(y){return y.copy(xt)},this.setViewport=function(y,I,q,V){y.isVector4?xt.set(y.x,y.y,y.z,y.w):xt.set(y,I,q,V),g.viewport(W.copy(xt).multiplyScalar(tt).round())},this.getScissor=function(y){return y.copy(Vt)},this.setScissor=function(y,I,q,V){y.isVector4?Vt.set(y.x,y.y,y.z,y.w):Vt.set(y,I,q,V),g.scissor(st.copy(Vt).multiplyScalar(tt).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(y){g.setScissorTest(ve=y)},this.setOpaqueSort=function(y){bt=y},this.setTransparentSort=function(y){Ft=y},this.getClearColor=function(y){return y.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,q=!0){let V=0;if(y){let G=!1;if(et!==null){let mt=et.texture.format;G=p.has(mt)}if(G){let mt=et.texture.type,yt=f.has(mt),pt=Ot.getClearColor(),vt=Ot.getClearAlpha(),Tt=pt.r,zt=pt.g,Ht=pt.b;yt?(E[0]=Tt,E[1]=zt,E[2]=Ht,E[3]=vt,N.clearBufferuiv(N.COLOR,0,E)):(A[0]=Tt,A[1]=zt,A[2]=Ht,A[3]=vt,N.clearBufferiv(N.COLOR,0,A))}else V|=N.COLOR_BUFFER_BIT}I&&(V|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),L=y},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",lr,!1),Ot.dispose(),dt.dispose(),lt.dispose(),H.dispose(),it.dispose(),Q.dispose(),gt.dispose(),rt.dispose(),ct.dispose(),St.dispose(),St.removeEventListener("sessionstart",nc),St.removeEventListener("sessionend",ic),xn.stop()};function se(y){y.preventDefault(),ki("WebGLRenderer: Context Lost."),D=!0}function Jt(){ki("WebGLRenderer: Context Restored."),D=!1;let y=U.autoReset,I=Ct.enabled,q=Ct.autoUpdate,V=Ct.needsUpdate,G=Ct.type;Rt(),U.autoReset=y,Ct.enabled=I,Ct.autoUpdate=q,Ct.needsUpdate=V,Ct.type=G}function lr(y){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function _r(y){let I=y.target;I.removeEventListener("dispose",_r),hh(I)}function hh(y){uh(y),H.remove(y)}function uh(y){let I=H.get(y).programs;I!==void 0&&(I.forEach(function(q){ct.releaseProgram(q)}),y.isShaderMaterial&&ct.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,q,V,G,mt){I===null&&(I=Xe);let yt=G.isMesh&&G.matrixWorld.determinantAffine()<0,pt=ph(y,I,q,V,G);g.setMaterial(V,yt);let vt=q.index,Tt=1;if(V.wireframe===!0){if(vt=$.getWireframeAttribute(q),vt===void 0)return;Tt=2}let zt=q.drawRange,Ht=q.attributes.position,Mt=zt.start*Tt,$t=(zt.start+zt.count)*Tt;mt!==null&&(Mt=Math.max(Mt,mt.start*Tt),$t=Math.min($t,(mt.start+mt.count)*Tt)),vt!==null?(Mt=Math.max(Mt,0),$t=Math.min($t,vt.count)):Ht!=null&&(Mt=Math.max(Mt,0),$t=Math.min($t,Ht.count));let ge=$t-Mt;if(ge<0||ge===1/0)return;gt.setup(G,V,pt,q,vt);let le,ne=ht;if(vt!==null&&(le=ot.get(vt),ne=K,ne.setIndex(le)),G.isMesh)V.wireframe===!0?(g.setLineWidth(V.wireframeLinewidth*me()),ne.setMode(N.LINES)):ne.setMode(N.TRIANGLES);else if(G.isLine){let De=V.linewidth;De===void 0&&(De=1),g.setLineWidth(De*me()),G.isLineSegments?ne.setMode(N.LINES):G.isLineLoop?ne.setMode(N.LINE_LOOP):ne.setMode(N.LINE_STRIP)}else G.isPoints?ne.setMode(N.POINTS):G.isSprite&&ne.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))ne.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let De=G._multiDrawStarts,_t=G._multiDrawCounts,Ve=G._multiDrawCount,Xt=vt?ot.get(vt).bytesPerElement:1,er=H.get(V).currentProgram.getUniforms();for(let xr=0;xr<Ve;xr++)er.setValue(N,"_gl_DrawID",xr),ne.render(De[xr]/Xt,_t[xr])}else if(G.isInstancedMesh)ne.renderInstances(Mt,ge,G.count);else if(q.isInstancedBufferGeometry){let De=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,_t=Math.min(q.instanceCount,De);ne.renderInstances(Mt,ge,_t)}else ne.render(Mt,ge)};function rc(y,I,q,V){L!==null&&y.isNodeMaterial&&L.setObject(V,y),Zt===!0&&At.setState(y,q,!1),y.transparent===!0&&y.side===ir&&y.forceSinglePass===!1?(y.side=qe,y.needsUpdate=!0,xa(y,I,V),y.side=hn,y.needsUpdate=!0,xa(y,I,V),y.side=ir):xa(y,I,V)}this.compile=function(y,I,q=null){q===null&&(q=y),L!==null&&L.renderStart(y,I,q),S=lt.get(q),S.init(I),x.push(S),q.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),y!==q&&y.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),ae=this.localClippingEnabled,Zt=At.init(this.clippingPlanes,ae),Zt===!0&&At.setGlobalState(this.clippingPlanes,I),L!==null&&Ct.render(S.state.shadowsArray,q,I);let V=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let yt=0;yt<mt.length;yt++){let pt=mt[yt];rc(pt,q,I,G),V.add(pt)}else rc(mt,q,I,G),V.add(mt)}),S=x.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(y,I,q=null){let V=this.compile(y,I,q);return new Promise(G=>{function mt(){if(V.forEach(function(yt){let vt=H.get(yt).currentProgram;(vt===void 0||vt.isReady())&&V.delete(yt)}),V.size===0){G(y);return}setTimeout(mt,10)}Qt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let wo=null;function dh(y){wo&&wo(y)}function nc(){xn.stop()}function ic(){xn.start()}let xn=new Xl;xn.setAnimationLoop(dh),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(y){wo=y,St.setAnimationLoop(y),y===null?xn.stop():xn.start()},St.addEventListener("sessionstart",nc),St.addEventListener("sessionend",ic),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(y,I);let q=St.enabled===!0&&St.isPresenting===!0,V=T!==null&&(et===null||q)&&T.begin(C,et);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(I),I=St.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,I,et),S=lt.get(y,x.length),S.init(I),S.state.textureUnits=J.getTextureUnits(),x.push(S),Wt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Gt.setFromProjectionMatrix(Wt,pr,I.reversedDepth),ae=this.localClippingEnabled,Zt=At.init(this.clippingPlanes,ae),M=dt.get(y,R.length),M.init(),R.push(M),St.enabled===!0&&St.isPresenting===!0){let yt=C.xr.getDepthSensingMesh();yt!==null&&Ao(yt,I,-1/0,C.sortObjects)}Ao(y,I,0,C.sortObjects),M.finish(),L!==null&&L.updateLights(S.state.lightsArray),C.sortObjects===!0&&M.sort(bt,Ft),fe=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,fe&&Ot.addToRenderList(M,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Zt===!0&&At.beginShadows();let G=S.state.shadowsArray;if(Ct.render(G,y,I),Zt===!0&&At.endShadows(),(V&&T.hasRenderPass())===!1){let yt=M.opaque,pt=M.transmissive;if(S.setupLights(),I.isArrayCamera){let vt=I.cameras;if(pt.length>0)for(let Tt=0,zt=vt.length;Tt<zt;Tt++){let Ht=vt[Tt];sc(yt,pt,y,Ht)}fe&&Ot.render(y);for(let Tt=0,zt=vt.length;Tt<zt;Tt++){let Ht=vt[Tt];ac(M,y,Ht,Ht.viewport)}}else pt.length>0&&sc(yt,pt,y,I),fe&&Ot.render(y),ac(M,y,I)}et!==null&&Z===0&&(J.updateMultisampleRenderTarget(et),J.updateRenderTargetMipmap(et)),V&&T.end(C),y.isScene===!0&&y.onAfterRender(C,y,I),gt.resetDefaultState(),j=-1,O=null,x.pop(),x.length>0?(S=x[x.length-1],J.setTextureUnits(S.state.textureUnits),Zt===!0&&At.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,R.pop(),R.length>0?M=R[R.length-1]:M=null,L!==null&&L.renderEnd()};function Ao(y,I,q,V){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLightProbeGrid)S.pushLightProbeGrid(y);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(Gt)){V&&Te.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Wt);let yt=Q.update(y),pt=y.material;pt.visible&&M.push(y,yt,pt,q,Te.z,null,I)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(Gt))){let yt=Q.update(y),pt=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Te.copy(y.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Te.copy(yt.boundingSphere.center)),Te.applyMatrix4(y.matrixWorld).applyMatrix4(Wt)),Array.isArray(pt)){let vt=yt.groups;for(let Tt=0,zt=vt.length;Tt<zt;Tt++){let Ht=vt[Tt],Mt=pt[Ht.materialIndex];Mt&&Mt.visible&&M.push(y,yt,Mt,q,Te.z,Ht,I)}}else pt.visible&&M.push(y,yt,pt,q,Te.z,null,I)}}let mt=y.children;for(let yt=0,pt=mt.length;yt<pt;yt++)Ao(mt[yt],I,q,V)}function ac(y,I,q,V){let{opaque:G,transmissive:mt,transparent:yt}=y;S.setupLightsView(q),Zt===!0&&At.setGlobalState(C.clippingPlanes,q),V&&g.viewport(W.copy(V)),G.length>0&&_a(G,I,q),mt.length>0&&_a(mt,I,q),yt.length>0&&_a(yt,I,q),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function sc(y,I,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Mt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Ce(1,1,{generateMipmaps:!0,type:Mt?je:Ze,minFilter:Br,samples:Math.max(4,w.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let mt=S.state.transmissionRenderTarget[V.id],yt=V.viewport||W;mt.setSize(yt.z*C.transmissionResolutionScale,yt.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),vt=C.getActiveCubeFace(),Tt=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(Et),Lt=C.getClearAlpha(),Lt<1&&C.setClearColor(16777215,.5),C.clear(),fe&&Ot.render(q);let zt=C.toneMapping;C.toneMapping=Ye;let Ht=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),Zt===!0&&At.setGlobalState(C.clippingPlanes,V),_a(y,q,V),J.updateMultisampleRenderTarget(mt),J.updateRenderTargetMipmap(mt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let $t=0,ge=I.length;$t<ge;$t++){let le=I[$t],{object:ne,geometry:De,material:_t,group:Ve}=le;if(_t.side===ir&&ne.layers.test(V.layers)){let Xt=_t.side;_t.side=qe,_t.needsUpdate=!0,oc(ne,q,V,De,_t,Ve),_t.side=Xt,_t.needsUpdate=!0,Mt=!0}}Mt===!0&&(J.updateMultisampleRenderTarget(mt),J.updateRenderTargetMipmap(mt))}C.setRenderTarget(pt,vt,Tt),C.setClearColor(Et,Lt),Ht!==void 0&&(V.viewport=Ht),C.toneMapping=zt}function _a(y,I,q){let V=I.isScene===!0?I.overrideMaterial:null;for(let G=0,mt=y.length;G<mt;G++){let yt=y[G],{object:pt,geometry:vt,group:Tt}=yt,zt=yt.material;zt.allowOverride===!0&&V!==null&&(zt=V),pt.layers.test(q.layers)&&oc(pt,I,q,vt,zt,Tt)}}function oc(y,I,q,V,G,mt){L!==null&&G.isNodeMaterial&&L.setObject(y,G),y.onBeforeRender(C,I,q,V,G,mt),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(C,I,q,V,y,mt),G.transparent===!0&&G.side===ir&&G.forceSinglePass===!1?(G.side=qe,G.needsUpdate=!0,C.renderBufferDirect(q,I,V,G,y,mt),G.side=hn,G.needsUpdate=!0,C.renderBufferDirect(q,I,V,G,y,mt),G.side=ir):C.renderBufferDirect(q,I,V,G,y,mt),y.onAfterRender(C,I,q,V,G,mt)}function xa(y,I,q){I.isScene!==!0&&(I=Xe);let V=H.get(y),G=S.state.lights,mt=S.state.shadowsArray,yt=G.state.version,pt=ct.getParameters(y,G.state,mt,I,q,S.state.lightProbeGridArray),vt=ct.getProgramCacheKey(pt),Tt=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,V.fog=I.fog;let zt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=it.get(y.envMap||V.environment,zt),V.envMapRotation=V.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Tt===void 0&&(y.addEventListener("dispose",_r),Tt=new Map,V.programs=Tt);let Ht=Tt.get(vt);if(Ht!==void 0){if(V.currentProgram===Ht&&V.lightsStateVersion===yt)return lc(y,pt),Ht}else pt.uniforms=ct.getUniforms(y),L!==null&&y.isNodeMaterial&&L.build(y,q,pt),y.onBeforeCompile(pt,C),Ht=ct.acquireProgram(pt,vt),Tt.set(vt,Ht),V.uniforms=pt.uniforms;let Mt=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Mt.clippingPlanes=At.uniform),lc(y,pt),V.needsLights=gh(y),V.lightsStateVersion=yt,V.needsLights&&(Mt.ambientLightColor.value=G.state.ambient,Mt.lightProbe.value=G.state.probe,Mt.sunLights.value=G.state.sun,Mt.sunLightShadows.value=G.state.sunShadow,Mt.directionalLights.value=G.state.directional,Mt.directionalLightShadows.value=G.state.directionalShadow,Mt.spotLights.value=G.state.spot,Mt.spotLightShadows.value=G.state.spotShadow,Mt.rectAreaLights.value=G.state.rectArea,Mt.ltc_1.value=G.state.rectAreaLTC1,Mt.ltc_2.value=G.state.rectAreaLTC2,Mt.pointLights.value=G.state.point,Mt.pointLightShadows.value=G.state.pointShadow,Mt.hemisphereLights.value=G.state.hemi,Mt.sunShadowMatrix.value=G.state.sunShadowMatrix,Mt.sunShadowCascade.value=G.state.sunShadowCascade,Mt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Mt.spotLightMatrix.value=G.state.spotLightMatrix,Mt.spotLightMap.value=G.state.spotLightMap,Mt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=S.state.lightProbeGridArray.length>0,V.currentProgram=Ht,V.uniformsList=null,Ht}function cc(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=yi.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function lc(y,I){let q=H.get(y);q.outputColorSpace=I.outputColorSpace,q.batching=I.batching,q.batchingColor=I.batchingColor,q.instancing=I.instancing,q.instancingColor=I.instancingColor,q.instancingMorph=I.instancingMorph,q.skinning=I.skinning,q.morphTargets=I.morphTargets,q.morphNormals=I.morphNormals,q.morphColors=I.morphColors,q.morphTargetsCount=I.morphTargetsCount,q.numClippingPlanes=I.numClippingPlanes,q.numIntersection=I.numClipIntersection,q.vertexAlphas=I.vertexAlphas,q.vertexTangents=I.vertexTangents,q.toneMapping=I.toneMapping}function fh(y,I){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;b.setFromMatrixPosition(I.matrixWorld);for(let q=0,V=y.length;q<V;q++){let G=y[q];if(G.texture!==null&&G.boundingBox.containsPoint(b))return G}return null}function ph(y,I,q,V,G){I.isScene!==!0&&(I=Xe),J.resetTextureUnits();let mt=I.fog,yt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?I.environment:null,pt=et===null?C.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:qt.workingColorSpace,vt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Tt=it.get(V.envMap||yt,vt),zt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ht=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Mt=!!q.morphAttributes.position,$t=!!q.morphAttributes.normal,ge=!!q.morphAttributes.color,le=Ye;V.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(le=C.toneMapping);let ne=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,De=ne!==void 0?ne.length:0,_t=H.get(V),Ve=S.state.lights;if(Zt===!0&&(ae===!0||y!==O)){let oe=y===O&&V.id===j;At.setState(V,y,oe)}let Xt=!1;V.version===_t.__version?(_t.needsLights&&_t.lightsStateVersion!==Ve.state.version||_t.outputColorSpace!==pt||G.isBatchedMesh&&_t.batching===!1||!G.isBatchedMesh&&_t.batching===!0||G.isBatchedMesh&&_t.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&_t.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&_t.instancing===!1||!G.isInstancedMesh&&_t.instancing===!0||G.isSkinnedMesh&&_t.skinning===!1||!G.isSkinnedMesh&&_t.skinning===!0||G.isInstancedMesh&&_t.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&_t.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&_t.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&_t.instancingMorph===!1&&G.morphTexture!==null||_t.envMap!==Tt||V.fog===!0&&_t.fog!==mt||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==At.numPlanes||_t.numIntersection!==At.numIntersection)||_t.vertexAlphas!==zt||_t.vertexTangents!==Ht||_t.morphTargets!==Mt||_t.morphNormals!==$t||_t.morphColors!==ge||_t.toneMapping!==le||_t.morphTargetsCount!==De||!!_t.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Xt=!0):(Xt=!0,_t.__version=V.version);let er=_t.currentProgram;Xt===!0&&(er=xa(V,I,G),L&&V.isNodeMaterial&&L.onUpdateProgram(V,er,_t));let xr=!1,Jr=!1,In=!1,ee=er.getUniforms(),pe=_t.uniforms;if(g.useProgram(er.program)&&(xr=!0,Jr=!0,In=!0),V.id!==j&&(j=V.id,Jr=!0),_t.needsLights){let oe=fh(S.state.lightProbeGridArray,G);_t.lightProbeGrid!==oe&&(_t.lightProbeGrid=oe,Jr=!0)}if(xr||O!==y){g.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ee.setValue(N,"projectionMatrix",y.projectionMatrix),ee.setValue(N,"viewMatrix",y.matrixWorldInverse);let Kr=ee.map.cameraPosition;Kr!==void 0&&Kr.setValue(N,ue.setFromMatrixPosition(y.matrixWorld)),w.logarithmicDepthBuffer&&ee.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ee.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),O!==y&&(O=y,Jr=!0,In=!0)}if(_t.needsLights&&(Ve.state.sunShadowMap.length>0&&ee.setValue(N,"sunShadowMap",Ve.state.sunShadowMap,J),Ve.state.directionalShadowMap.length>0&&ee.setValue(N,"directionalShadowMap",Ve.state.directionalShadowMap,J),Ve.state.spotShadowMap.length>0&&ee.setValue(N,"spotShadowMap",Ve.state.spotShadowMap,J),Ve.state.pointShadowMap.length>0&&ee.setValue(N,"pointShadowMap",Ve.state.pointShadowMap,J)),G.isSkinnedMesh){ee.setOptional(N,G,"bindMatrix"),ee.setOptional(N,G,"bindMatrixInverse");let oe=G.skeleton;oe&&(oe.boneTexture===null&&oe.computeBoneTexture(),ee.setValue(N,"boneTexture",oe.boneTexture,J))}G.isBatchedMesh&&(ee.setOptional(N,G,"batchingTexture"),ee.setValue(N,"batchingTexture",G._matricesTexture,J),ee.setOptional(N,G,"batchingIdTexture"),ee.setValue(N,"batchingIdTexture",G._indirectTexture,J),ee.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&ee.setValue(N,"batchingColorTexture",G._colorsTexture,J));let $r=q.morphAttributes;if(($r.position!==void 0||$r.normal!==void 0||$r.color!==void 0)&&P.update(G,q,er),(Jr||_t.receiveShadow!==G.receiveShadow)&&(_t.receiveShadow=G.receiveShadow,ee.setValue(N,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&I.environment!==null&&(pe.envMapIntensity.value=I.environmentIntensity),pe.dfgLUT!==void 0&&(pe.dfgLUT.value=Hm()),Jr){if(ee.setValue(N,"toneMappingExposure",C.toneMappingExposure),_t.needsLights&&mh(pe,In),mt&&V.fog===!0&&wt.refreshFogUniforms(pe,mt),wt.refreshMaterialUniforms(pe,V,tt,Y,S.state.transmissionRenderTarget[y.id]),_t.needsLights&&_t.lightProbeGrid){let oe=_t.lightProbeGrid;pe.probesSH.value=oe.texture,pe.probesMin.value.copy(oe.boundingBox.min),pe.probesMax.value.copy(oe.boundingBox.max),pe.probesResolution.value.copy(oe.resolution)}yi.upload(N,cc(_t),pe,J)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(yi.upload(N,cc(_t),pe,J),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ee.setValue(N,"center",G.center),ee.setValue(N,"modelViewMatrix",G.modelViewMatrix),ee.setValue(N,"normalMatrix",G.normalMatrix),ee.setValue(N,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let oe=V.uniformsGroups;for(let Kr=0,Pn=oe.length;Kr<Pn;Kr++){let uc=oe[Kr];rt.update(uc,er),rt.bind(uc,er)}}return er}function mh(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function gh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(y,I,q){let V=H.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),H.get(y.texture).__webglTexture=I,H.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let q=H.get(y);q.__webglFramebuffer=I,q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,q=0){et=y,X=I,Z=q;let V=null,G=!1,mt=!1;if(y){let pt=H.get(y);if(pt.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(N.FRAMEBUFFER,pt.__webglFramebuffer),W.copy(y.viewport),st.copy(y.scissor),at=y.scissorTest,g.viewport(W),g.scissor(st),g.setScissorTest(at),j=-1;return}else if(pt.__webglFramebuffer===void 0)J.setupRenderTarget(y);else if(pt.__hasExternalTextures)J.rebindTextures(y,H.get(y.texture).__webglTexture,H.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let zt=y.depthTexture;if(pt.__boundDepthTexture!==zt){if(zt!==null&&H.has(zt)&&(y.width!==zt.image.width||y.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(y)}}let vt=y.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(mt=!0);let Tt=H.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Tt[I])?V=Tt[I][q]:V=Tt[I],G=!0):y.samples>0&&J.useMultisampledRTT(y)===!1?V=H.get(y).__webglMultisampledFramebuffer:Array.isArray(Tt)?V=Tt[q]:V=Tt,W.copy(y.viewport),st.copy(y.scissor),at=y.scissorTest}else W.copy(xt).multiplyScalar(tt).floor(),st.copy(Vt).multiplyScalar(tt).floor(),at=ve;if(q!==0&&(V=z),g.bindFramebuffer(N.FRAMEBUFFER,V)&&g.drawBuffers(y,V),g.viewport(W),g.scissor(st),g.setScissorTest(at),G){let pt=H.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,pt.__webglTexture,q)}else if(mt){let pt=I;for(let vt=0;vt<y.textures.length;vt++){let Tt=H.get(y.textures[vt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+vt,Tt.__webglTexture,q,pt)}}else if(y!==null&&q!==0){let pt=H.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,q)}j=-1};function hc(y){let I=H.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=w.textureFormatReadable(y.format),I.__typeReadable=w.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,q,V,G,mt,yt,pt=0){if(!(y&&y.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=H.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&yt!==void 0&&(vt=vt[yt]),vt){g.bindFramebuffer(N.FRAMEBUFFER,vt);try{let Tt=y.textures[pt],zt=Tt.format,Ht=Tt.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pt);let Mt=hc(Tt);if(Mt.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-V&&q>=0&&q<=y.height-G&&N.readPixels(I,q,V,G,ut.convert(zt),ut.convert(Ht),mt)}finally{let Tt=et!==null?H.get(et).__webglFramebuffer:null;g.bindFramebuffer(N.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(y,I,q,V,G,mt,yt,pt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=H.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&yt!==void 0&&(vt=vt[yt]),vt)if(I>=0&&I<=y.width-V&&q>=0&&q<=y.height-G){g.bindFramebuffer(N.FRAMEBUFFER,vt);let Tt=y.textures[pt],zt=Tt.format,Ht=Tt.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pt);let Mt=hc(Tt);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,$t),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(I,q,V,G,ut.convert(zt),ut.convert(Ht),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let ge=et!==null?H.get(et).__webglFramebuffer:null;g.bindFramebuffer(N.FRAMEBUFFER,ge);let le=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await bl(N,le,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,$t),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer($t),N.deleteSync(le),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,q=0){let V=Math.pow(2,-q),G=Math.floor(y.image.width*V),mt=Math.floor(y.image.height*V),yt=I!==null?I.x:0,pt=I!==null?I.y:0;J.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,yt,pt,G,mt),g.unbindTexture()},this.copyTextureToTexture=function(y,I,q=null,V=null,G=0,mt=0){let yt,pt,vt,Tt,zt,Ht,Mt,$t,ge,le=y.isCompressedTexture?y.mipmaps[mt]:y.image;if(q!==null)yt=q.max.x-q.min.x,pt=q.max.y-q.min.y,vt=q.isBox3?q.max.z-q.min.z:1,Tt=q.min.x,zt=q.min.y,Ht=q.isBox3?q.min.z:0;else{let pe=Math.pow(2,-G);yt=Math.floor(le.width*pe),pt=Math.floor(le.height*pe),y.isDataArrayTexture?vt=le.depth:y.isData3DTexture?vt=Math.floor(le.depth*pe):vt=1,Tt=0,zt=0,Ht=0}V!==null?(Mt=V.x,$t=V.y,ge=V.z):(Mt=0,$t=0,ge=0);let ne=ut.convert(I.format),De=ut.convert(I.type),_t;I.isData3DTexture?(J.setTexture3D(I,0),_t=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(J.setTexture2DArray(I,0),_t=N.TEXTURE_2D_ARRAY):(J.setTexture2D(I,0),_t=N.TEXTURE_2D),g.activeTexture(N.TEXTURE0),g.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),g.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),g.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let Ve=g.getParameter(N.UNPACK_ROW_LENGTH),Xt=g.getParameter(N.UNPACK_IMAGE_HEIGHT),er=g.getParameter(N.UNPACK_SKIP_PIXELS),xr=g.getParameter(N.UNPACK_SKIP_ROWS),Jr=g.getParameter(N.UNPACK_SKIP_IMAGES);g.pixelStorei(N.UNPACK_ROW_LENGTH,le.width),g.pixelStorei(N.UNPACK_IMAGE_HEIGHT,le.height),g.pixelStorei(N.UNPACK_SKIP_PIXELS,Tt),g.pixelStorei(N.UNPACK_SKIP_ROWS,zt),g.pixelStorei(N.UNPACK_SKIP_IMAGES,Ht);let In=y.isDataArrayTexture||y.isData3DTexture,ee=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let pe=H.get(y),$r=H.get(I),oe=H.get(pe.__renderTarget),Kr=H.get($r.__renderTarget);g.bindFramebuffer(N.READ_FRAMEBUFFER,oe.__webglFramebuffer),g.bindFramebuffer(N.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let Pn=0;Pn<vt;Pn++)In&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,H.get(y).__webglTexture,G,Ht+Pn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,H.get(I).__webglTexture,mt,ge+Pn)),N.blitFramebuffer(Tt,zt,yt,pt,Mt,$t,yt,pt,N.DEPTH_BUFFER_BIT,N.NEAREST);g.bindFramebuffer(N.READ_FRAMEBUFFER,null),g.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||H.has(y)){let pe=H.get(y),$r=H.get(I);g.bindFramebuffer(N.READ_FRAMEBUFFER,B),g.bindFramebuffer(N.DRAW_FRAMEBUFFER,k);for(let oe=0;oe<vt;oe++)In?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pe.__webglTexture,G,Ht+oe):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pe.__webglTexture,G),ee?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$r.__webglTexture,mt,ge+oe):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$r.__webglTexture,mt),G!==0?N.blitFramebuffer(Tt,zt,yt,pt,Mt,$t,yt,pt,N.COLOR_BUFFER_BIT,N.NEAREST):ee?N.copyTexSubImage3D(_t,mt,Mt,$t,ge+oe,Tt,zt,yt,pt):N.copyTexSubImage2D(_t,mt,Mt,$t,Tt,zt,yt,pt);g.bindFramebuffer(N.READ_FRAMEBUFFER,null),g.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ee?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(_t,mt,Mt,$t,ge,yt,pt,vt,ne,De,le.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(_t,mt,Mt,$t,ge,yt,pt,vt,ne,le.data):N.texSubImage3D(_t,mt,Mt,$t,ge,yt,pt,vt,ne,De,le):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,mt,Mt,$t,yt,pt,ne,De,le.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,mt,Mt,$t,le.width,le.height,ne,le.data):N.texSubImage2D(N.TEXTURE_2D,mt,Mt,$t,yt,pt,ne,De,le);g.pixelStorei(N.UNPACK_ROW_LENGTH,Ve),g.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Xt),g.pixelStorei(N.UNPACK_SKIP_PIXELS,er),g.pixelStorei(N.UNPACK_SKIP_ROWS,xr),g.pixelStorei(N.UNPACK_SKIP_IMAGES,Jr),mt===0&&I.generateMipmaps&&N.generateMipmap(_t),g.unbindTexture()},this.initRenderTarget=function(y){H.get(y).__webglFramebuffer===void 0&&J.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?J.setTextureCube(y,0):y.isData3DTexture?J.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?J.setTexture2DArray(y,0):J.setTexture2D(y,0),g.unbindTexture()},this.resetState=function(){X=0,Z=0,et=null,g.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var nt=.05,te=(n,t,e)=>new F(n,t,e),ga=te(0,1,0),Wm=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Mi=new Ke({vertexColors:!0}),qm={value:0},Zr={mix:{value:0},lo:{value:new Bt},hi:{value:new Bt}};Mi.onBeforeCompile=n=>{Object.assign(n.uniforms,{lines:qm,tintMix:Zr.mix,tintLo:Zr.lo,tintHi:Zr.hi}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 q; varying vec2 vq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vq = q;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vq; uniform float lines, tintMix; uniform vec3 tintLo, tintHi;`).replace("#include <color_fragment>",`#include <color_fragment>
if (tintMix > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, mix(tintLo, tintHi, smoothstep(0.0, 0.75, sqrt(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))))), tintMix);
{ vec2 e = min(vq, 1.0 - vq) / fwidth(vq); diffuseColor.rgb *= 1.0 - lines * 0.45 * (1.0 - smoothstep(0.4, 1.3, min(e.x, e.y))); }`)};var Ym=(n,t)=>{let e=[0,1,2].map(r=>Math.round(t[r]-n.at[r]));return e.some((r,i)=>r<0||r>=n.s[i])?-1:(e[0]*n.s[1]+e[1])*n.s[2]+e[2]},jm=(n,t)=>{let e=Ym(n,t);return e<0?".":n.v[e]};var Xm=n=>{let t=[],e=0;for(let r=0;r<n.s[0];r++)for(let i=0;i<n.s[1];i++)for(let a=0;a<n.s[2];a++,e++)n.v[e]!=="."&&t.push([[n.at[0]+r,n.at[1]+i,n.at[2]+a],n.v[e]]);return t};function Zm(n,t){let e=[],r=[],i=[],a=[],s=[],o=[],l=new Bt,c=n.n||[...n.at,n.s[0]];for(let[u,m]of Xm(n)){let _=Math.imul(Math.round(u[0]-c[0])*73+Math.round(u[1]-c[1])*179+Math.round(u[2]-c[2])*283+c[3]*31+7,374761393);_=((_^_>>>13)>>>0)%100;let v=t[m]||"#ff00ff";l.set(v).multiplyScalar(v==="#14101b"?1:.9+_*.0016);for(let p of Wm){if(jm(n,[u[0]+p[0],u[1]+p[1],u[2]+p[2]])!==".")continue;let f=p[0]?[0,1,0]:[1,0,0],E=[p[1]*f[2]-p[2]*f[1],p[2]*f[0]-p[0]*f[2],p[0]*f[1]-p[1]*f[0]],A=e.length/3;for(let[b,M]of[[-1,-1],[1,-1],[1,1],[-1,1]]){for(let S=0;S<3;S++)e.push((u[S]+(p[S]+f[S]*b+E[S]*M)/2)*nt);r.push(...p),i.push(l.r,l.g,l.b),a.push((b+1)/2,(M+1)/2)}s.push(A,A+1,A+2,A,A+2,A+3),o.push([u,p])}}let h=new Be,d=(u,m,_)=>h.setAttribute(u,new Ie(m,_));return d("position",e,3),d("normal",r,3),d("color",i,3),d("q",a,2),h.setIndex(s),h.userData.quads=o,h}var Jm={pad:"Shoulder",ua:"Upper arm",fa:"Forearm",hand:"Hand",tl:"Upper leg",sl:"Lower leg",foot:"Foot"},eh={hero:{head:"Head",crest:"Head, sways",torso:"Chest",pelvis:"Hips",clothF:"Cloth, front",clothB:"Cloth, back",skirt:"Long skirt, middle",skirtF:"Long skirt, front",skirtB:"Long skirt, back",cape:"Cloak",capeL:"Cloak, lower half",jaw:"Jaw",armour:"Bone armour (Bone armour move only)",itemR:"Held in right hand",itemL:"Held in left hand",bite:"Jaw of what the right hand holds",prop:"Item in use, in the left hand",rodR:"Scroll, right rod",rodL:"Scroll, left rod",sheet:"Scroll, its sheet",...Object.fromEntries(["R","L"].flatMap(n=>Object.entries(Jm).map(([t,e])=>[n+t,e+(n==="R"?", right":", left")])))},still:{base:"On the ground"},rig:{base:"On the ground"}};var $m=.13,pn=class{constructor(t,e,r={}){this.root=new xe,this.body=new xe,this.root.add(this.body),this.kind=t,this.dim=e,this.bone={},this.mesh={};for(let a in eh[t])this.bone[a]=new xe;let i=this.bone;for(let a in i)(a==="crest"||a==="jaw"?i.head:/^(cloth|skirt)/.test(a)?i.pelvis:a==="cape"||a==="armour"?i.torso:a==="capeL"?i.cape:a==="bite"?i.itemR:this.body).add(i[a]);if(t==="hero"){i.crest.position.y=.02,i.clothF.position.set(3.5*nt,.1,0),i.clothB.position.set(-3.5*nt,.1,0);for(let s of["skirt","skirtF","skirtB"])i[s].position.y=.1;let a=e&&e.cape||[-3.5,9,9];if(i.cape.position.set(a[0]*nt,a[1]*nt,0),i.capeL.position.y=-a[2]*nt,i.bite.position.set(-1.5*nt,4*nt,0),e&&e.k)for(let s of["crest","clothF","clothB"])i[s].position.multiplyScalar(e.k)}this.joints=r;for(let a in r)i[a]=new xe;for(let a in r)(i[r[a].up]||this.body).add(i[a]),i[a].position.set(...r[a].p).multiplyScalar(nt)}build(t,e){let r=this.mesh[t.id],i=Zm(t,t.pal||e);r?(r.userData.keep||r.geometry.dispose(),r.geometry=i):(r=this.mesh[t.id]=new ce(i,Mi),r.castShadow=r.receiveShadow=!0);let a=this.bone[t.bone]||Object.values(this.bone)[0];return r.parent!==a&&a.add(r),r.userData.id=t.id,r.position.set(...t.p).multiplyScalar(nt),r.rotation.set(...t.r.map(s=>s*Math.PI/180)),r.visible=!t.hide,r}drop(t){let e=this.mesh[t];e&&(e.removeFromParent(),e.geometry.dispose(),delete this.mesh[t])}ik(t,e,r,i,a){let s=e.clone().sub(t),o=s.length();s.normalize(),o=Math.min(o,(r+i)*.995);let l=(r*r+o*o-i*i)/(2*o),c=Math.sqrt(Math.max(0,r*r-l*l)),h=a.clone().addScaledVector(s,-a.dot(s)).normalize();return[t.clone().addScaledVector(s,l).addScaledVector(h,c),t.clone().addScaledVector(s,o)]}aimY(t,e,r,i){let a=r.clone().sub(e).normalize(),s=i.clone().addScaledVector(a,-i.dot(a)).normalize(),o=s.clone().cross(a);t.position.copy(e),t.quaternion.setFromRotationMatrix(new Yt().makeBasis(s,a,o))}pose(t){for(let e in this.joints){let r=t[e],i=this.joints[e].p,a=this.bone[e];r&&(a.position.set(i[0]+r[0],i[1]+r[1],i[2]+r[2]).multiplyScalar(nt),a.rotation.set(...[3,4,5].map(s=>r[s]*Math.PI/180)),a.scale.set(r[6],r[7],r[8]),a.visible=Math.max(r[6],r[7],r[8])>.02)}this.kind==="hero"&&this.poseBody(t)}poseBody(t){let e=this.dim,r=this.bone,i=(L,z)=>new Re().setFromAxisAngle(L,z),a=te(1,0,0),s=te(0,0,1),o=te(t.x,t.y,0),l=te(t.x+t.hx,e.hip+t.y-t.dip,0),c=i(ga,t.tw),h=i(s,-t.lean),d=i(a,t.roll);r.pelvis.position.copy(l),r.pelvis.quaternion.copy(i(s,-t.lean*.35).multiply(i(ga,t.tw*.4)));let u=h.clone().multiply(d).multiply(c),m=l.clone().add(te(0,e.waist,0).applyQuaternion(r.pelvis.quaternion));r.torso.position.copy(m),r.torso.quaternion.copy(u),r.head.position.copy(m).add(te(.02,e.neck,0).applyQuaternion(u)),r.head.quaternion.copy(i(s,-t.lean*.45-t.hp).multiply(i(ga,t.hy+t.tw*.25))),r.crest.rotation.z=t.wind*7/30,r.clothF.rotation.z=t.cloth+.1+Math.max(0,t.lean*.3),r.clothB.rotation.z=t.cloth-.12;let _=te(1,0,0),v=[t.S,t.H],p=[t.fS,t.fH],f=[],E=[],A=te(...t.sd);A.lengthSq()<1e-4&&A.set(0,1,0),A.normalize(),this.body.rotation.y=t.spin||0,["R","L"].forEach((L,z)=>{let B=z?1:-1,k=m.clone().add(te(0,e.shY,B*e.shZ).applyQuaternion(u)),X=te(...v[z]).add(o);X.y-=t.dip*.85+$m,z&&t.two&&X.lerp(f[0].clone().addScaledVector(A,t.grip||.3),t.two);let[Z,et]=this.ik(k,X,e.uA,e.fA,te(-.45,-.75,B*.55).applyQuaternion(c));this.aimY(r[L+"ua"],k,Z,_),this.aimY(r[L+"fa"],Z,et,_),r[L+"hand"].position.copy(et),r[L+"hand"].quaternion.copy(r[L+"fa"].quaternion);let j=et.y>k.y+.05?Math.min(.7,(et.y-k.y)*1.6):0;r[L+"pad"].position.copy(k),r[L+"pad"].quaternion.copy(u).multiply(i(a,-B*j));let O=l.clone().add(te(0,-.02,B*(e.hz||.115)).applyQuaternion(r.pelvis.quaternion)),W=p[z],st=te(t.x+W[0],t.y+.1+W[1],W[2]),[at,Et]=this.ik(O,st,e.th,e.sh,te(1,.1,B*.22));this.aimY(r[L+"tl"],O,at,_),this.aimY(r[L+"sl"],at,Et,te(1,0,B*.15)),r[L+"foot"].position.copy(Et),r[L+"foot"].quaternion.copy(i(ga,-B*.22).multiply(i(s,t.toe[z]))),f.push(et),E.push(at,Et)});let b=te(.15,.1,1),M=A.clone().cross(b).normalize();r.itemR.position.copy(f[0]),r.itemR.quaternion.setFromRotationMatrix(new Yt().makeBasis(M,A,M.clone().cross(A)));let S=te(...t.hn);S.lengthSq()<1e-4&&S.set(0,0,1),S.normalize();let R=te(...t.hu).addScaledVector(S,-te(...t.hu).dot(S));if(R.lengthSq()<1e-4&&R.set(-1,0,0),R.normalize(),r.itemL.quaternion.setFromRotationMatrix(new Yt().makeBasis(R.clone().cross(S),R,S)),r.itemL.position.copy(f[1]).addScaledVector(S,e.off??.13),r.itemL.visible=!t.noShield,this.held(t,f,m,u),t.drop){let L=te(.62,.06,-.42).add(o);L.y-=t.y,r.itemR.position.lerp(L,t.drop),r.itemR.quaternion.slerp(new Re().setFromAxisAngle(s,-1.55),t.drop)}r.jaw.rotation.z=-.5*(t.open||0),r.jaw.position.y=-.05*(t.open||0),r.bite.rotation.z=-.75*(t.bite||0),r.armour.visible=t.bones>.5,r.cape.rotation.z=Math.min(-.1,t.lean)-(t.cape||0),r.capeL.rotation.z=-.5*(t.cape||0)+.04;let x=r.pelvis.matrix.compose(r.pelvis.position,r.pelvis.quaternion,r.pelvis.scale).clone().invert(),T=E.map(L=>L.clone().applyMatrix4(x)),C=L=>Math.max(0,...T.map(z=>Math.atan2(z.x*L-.07,.1-z.y)));r.skirtF.rotation.z=Math.min(1.1,C(1)*.85)+Math.max(0,t.cloth),r.skirtB.rotation.z=-Math.min(1.1,C(-1)*.85)+Math.min(0,t.cloth);let D=l.y+.1-t.y;for(let L of["skirt","skirtF","skirtB"])r[L].scale.y=Math.min(1,Math.max(.35,(D-.03)/.7/Math.cos(r[L].rotation.z*.8)));if(e.k)for(let L in eh.hero)r[L].parent===this.body&&r[L].position.multiplyScalar(e.k)}};pn.prototype.held=function(n,t,e,r){let i=this.bone,a=(p,f)=>{p=te(...p).normalize();let E=te(...f).addScaledVector(p,-te(...f).dot(p));return E.lengthSq()<.001&&E.set(0,1,0).addScaledVector(p,-p.y),E.normalize(),new Re().setFromRotationMatrix(new Yt().makeBasis(E,p,E.clone().cross(p)))},s=(p,f,E,A)=>{f&&(p.position.lerp(e.clone().add(te(-.34,.2,E).applyQuaternion(r)),f),p.quaternion.slerp(r.clone().multiply(A),f))};s(i.itemR,n.stow,.02,new Re().setFromAxisAngle(te(1,0,0),-.6)),s(i.itemL,n.sling,0,new Re().setFromAxisAngle(te(1,0,0),.6).multiply(new Re().setFromAxisAngle(ga,-Math.PI/2)));let o=n.ps||0,l=n.pu||[0,1,0],[c,h]=t,d=h.clone().sub(c),u=Math.max(o,.001);for(let p of["prop","rodR","rodL","sheet"])i[p].visible=o>.02;i.prop.position.copy(h),i.prop.quaternion.copy(a(l,n.pf||[1,0,0])),i.prop.scale.setScalar(u);let m=te(...l),_=d.clone().normalize();m.addScaledVector(_,-m.dot(_)).normalize();let v=new Re().setFromRotationMatrix(new Yt().makeBasis(m.clone().cross(_),m,_));i.rodR.position.copy(c),i.rodL.position.copy(h),i.sheet.position.copy(c).lerp(h,.5);for(let p of["rodR","rodL","sheet"])i[p].quaternion.copy(v),i[p].scale.setScalar(u);i.sheet.scale.z=Math.max(.05,d.length()/(11*nt))};var Km={l:n=>n,i:n=>n*n,o:n=>1-(1-n)**2,io:n=>n*n*(3-2*n)},Qm={noShield:1,bones:1};function mn(n,t,e){let r=t.keys,i=h=>({...n,...h[1]});t.loop&&(e=(e%t.len+t.len)%t.len);let a=r.findIndex(h=>h[0]>=e);if(a<0)return i(r.at(-1));if(!a)return i(r[0]);let s=i(r[a-1]),o=i(r[a]),l=Km[r[a][2]]((e-r[a-1][0])/(r[a][0]-r[a-1][0])),c={};for(let h in n)c[h]=Qm[h]?(l<.5?s:o)[h]:Array.isArray(n[h])?s[h].map((d,u)=>d+(o[h][u]-d)*l):s[h]+(o[h]-s[h])*l;return c}function rh(n,t={}){let e=n.bone,r={},i=(a,s,o,l)=>te(s,o,l).applyQuaternion(e[a].quaternion).add(e[a].position).applyQuaternion(n.body.quaternion);for(let a of["R","L"]){let[s,o]=t[a]||(a==="R"?[.3,.86]:[0,.1]);r[a]=i("item"+a,0,0,0),r["mid"+a]=i("item"+a,0,s,0),r["tip"+a]=i("item"+a,0,o,0)}return r.mouth=i("head",.26,-.14,0),r.head=i("head",0,0,0),e.sheet&&(r.prop=e.sheet.parent&&n.scroll?i("sheet",0,0,0):i("prop",0,.35,0)),r.chest=i("torso",0,.28,0),r.out=i("itemL",0,.35,.05),r.in=i("itemL",0,-.35,.05),r}var Si={k:"#14101b",w:"#ffffff",W:"#c9cfe0",g:"#87899f",G:"#66537a",y:"#fcce56",Y:"#fdd433",a:"#e39b2d",o:"#ff7a2a",O:"#c8431a",r:"#b93c4e",R:"#862435",q:"#fb384b",Q:"#b10233",l:"#d3f7a6",L:"#4fd64a",m:"#0b7a1f",p:"#b765ad",v:"#dcb0ff",x:"#7f6bf0",V:"#a03bea",c:"#8fd8f0",u:"#0a97e3",U:"#0161b8",A:"#f5fcff",b:"#655446",B:"#936151",S:"#c79a59",d:"#552d34",s:"#e7e0dd",f:"#ff8db1",F:"#d8386f"},nh=5e3,gn=Math.PI*2,Cn=n=>Math.max(0,Math.min(1,n)),ie=(n,t,e)=>new F(n,t,e),Nr=(n,t=0)=>{let e=Math.imul(n*127+t*911+17,374761393);return e^=e>>>13,(Math.imul(e,1274126177)>>>0)%1e4/1e4},bo={};for(let n in Si)bo[n]=new Bt(Si[n]);var tg=["..ccccccc..",".ccccccccc.","ccccccccccc","ceeecccceee","ceeecccceee","ccccceccccc",".cccceecccc","..ccccccccc","..c.c.c.c.."],ih=["..c.c.c.c..","..cccccccc.","...cccccc.."],eg=[".x.x.","xxxxx","xxxxx",".xxx.","..x.."],vo=class{constructor(){this.root=new xe;let t=new Rr(nt,nt,nt),e=(r,i)=>{let a=new Ki(t,r,nh);return a.count=0,a.frustumCulled=!1,a.setColorAt(0,bo.w),a.layers.set(i),this.root.add(a),a};this.litMat=new Ke,this.solid=e(this.litMat,0),this.solid.castShadow=!0,this.glow=e(new mr,3),this.ghosts=[],this.ghostMats={},this.look={tint:null,rim:null},this.busy=!1}ghostMat(t){return this.ghostMats[t]||=Object.assign(new mr({color:Si[t]}),{onBeforeCompile:e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
gl_Position.z = gl_Position.w * 0.9999;`),e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{ vec2 g = floor(gl_FragCoord.xy / 4.0); if (mod(g.x + g.y, 2.0) > 0.5) discard; }`)}})}clear(){this.begin(),this.end(),this.look={tint:null,rim:null}}begin(){this.cells=[new Map,new Map];for(let t of this.ghosts)t.visible=!1;this.used=0,this.look={tint:null,rim:null}}put(t,e,r=0,i=1){let a=Math.round(t.x/nt),s=Math.round(t.y/nt),o=Math.round(t.z/nt),l=this.cells[r?1:0];s<0||l.size>=nh||l.set(a+","+s+","+o,[a,s,o,e,i])}end(){let t=new Yt;[this.glow,this.solid].forEach((e,r)=>{let i=0;for(let[a,s,o,l,c]of this.cells[r].values())t.makeScale(c,c,c).setPosition(a*nt,s*nt,o*nt),e.setMatrixAt(i,t),e.setColorAt(i++,bo[l]||bo.w);e.count=i,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}),this.busy=this.glow.count>0||this.used>0}draw(t,e,r,i,a){if(this.begin(),!t||!t.length){this.end();return}let s=new Map,o=c=>{let h=Math.round(c*2);return s.has(h)||(i(c),s.set(h,a())),s.get(h)},l=(c,h=e)=>{if(typeof c[0]=="number")return ie(...c);let[d,u]=typeof c=="string"?[c]:c,m=o(h)[d].clone();return u?m.add(ie(...u)):m};for(let[c,h]of t.entries()){let[d,u]=h.t;e<d||e>=u||rg[h.k]?.(this,h,{ms:e,q:(e-d)/(u-d),age:e-d,left:u-e,at:o,place:l,seed:h.seed??c,fig:r,pose:i})}i(e),this.end()}ball(t,e,r,i,a=0,s=0){let o=Math.ceil(e+1);for(let l=-o;l<=o;l++)for(let c=-o;c<=o;c++)for(let h=-o;h<=o;h++){let d=Math.hypot(l,c,h)+a*(Nr(l*7+c*31+h*57,s)-.5);if(d>e+.2||d<e-2.4)continue;let u=Nr(l*5+c*3+h*11,s+3);this.put(ie(t.x+l*nt,t.y+c*nt,t.z+h*nt),r[Math.min(r.length-1,Math.floor(Cn(Math.hypot(l-e*.25,c-e*.2,h-e*.45)/(e*1.45)+(u-.5)*.12)*r.length))],i)}}star(t,e,r,i){for(let a=-e;a<=e;a++){let s=Math.abs(a)<=e/2?r:i,o=a*nt;this.put(ie(t.x+o,t.y,t.z),s),this.put(ie(t.x,t.y+o,t.z),s),this.put(ie(t.x,t.y,t.z+o),s)}if(e>2)for(let a of[-1,1])for(let s of[-1,1])for(let o of[-1,1])this.put(ie(t.x+a*nt,t.y+s*nt,t.z+o*nt),i)}circle(t,e,r,i,a,s,o=0){let l=Math.max(8,Math.round(gn*e/nt));for(let c=0;c<l;c++){if(a&&Math.floor((c/l+o)%1*a*2)%2)continue;let h=c/l*gn,d=Math.cos(h)*e,u=Math.sin(h)*e;this.put(r==="x"?ie(t.x,t.y+u,t.z+d):ie(t.x+d,t.y,t.z+u),typeof i=="string"?i[c%i.length]:i,s)}}drawing(t,e,r,i=1,a=1){let s=t[0].length,o=t.length;t.forEach((l,c)=>{for(let h=0;h<s;h++){let d=r[l[h]];if(d)for(let u=0;u<i;u++)this.put(ie(e.x-u*nt,e.y+(o/2-c)*nt,e.z+(h-(s-1)/2)*nt*a),d)}})}},ah=(n,t,e)=>{let r=n.findIndex(o=>o[0]>=t);if(r<0&&(r=n.length-1),!r)return[e.place(n[0][1]),n[0][2]];let[i,a]=[n[r-1],n[r]],s=Cn((t-i[0])/(a[0]-i[0]));return[e.place(i[1]).lerp(e.place(a[1]),s),i[2]+(a[2]-i[2])*s]},rg={arc(n,t,{ms:e,at:r,left:i}){let a=Math.min(e,t.end??t.t[1]),s=Math.max(t.t[0],e-t.long),o=Math.max(s,t.t[0]);if(a<=o)return;let l=36,c=t.cols||"wWg",[h,d]=t.of==="out"?["out","in"]:["tip"+t.of,(t.deep?"":"mid")+t.of],u=null;for(let m=0;m<=l;m++){let _=m/l,v=r(o+(a-o)*_),p=v[h],f=v[d],E=(t.wide||.75)*(.15+.85*_)*Math.min(1,i/60),A=Math.max(1,Math.ceil(p.distanceTo(f)*E/(nt*.8))),b=u?Math.min(6,Math.ceil(p.distanceTo(u[0])/(nt*.9))):1;for(let M=0;M<b;M++){let S=(M+1)/b,R=u?u[0].clone().lerp(p,S):p,x=u?u[1].clone().lerp(f,S):f;for(let T=0;T<=A;T++){let C=T/A;n.put(R.clone().lerp(x,C*E),_>.55&&C<.65?c[0]:_>.25?c[1]:c[2])}}u=[p,f]}},star(n,t,{q:e,place:r}){n.star(r(t.at),Math.round(t.n*Math.sin(Math.PI*(.25+.7*e))**.8),(t.cols||"wy")[0],(t.cols||"wy")[1])},puff(n,t,e){let r=e.place(t.at,t.stick?e.ms:t.t[0]),i=t.cols;for(let a=0;a<t.n;a++){let s=E=>Nr(a*5+E,e.seed),o=(t.spread||0)*s(4),l=Cn((e.q-o)/(1-(t.spread||0)+1e-6));if(e.q<o||l>=1)continue;t.back&&(l=1-l);let c=s(0)*gn,h=t.flat?0:(s(1)-.5)*2,d=Math.sqrt(1-h*h*.8),u=1-(1-l)**2,m=t.r*(.45+.55*s(2))*u,_=t.wide||0,v=ie(r.x+Math.cos(c)*d*m+(s(5)-.5)*_+(t.go?t.go[0]*u:0),r.y+h*m+(t.up||0)*u*(.5+s(6)*.5)-(t.grav||0)*l*l+(t.go?t.go[1]*u:0)+(s(8)-.5)*(t.tall??_),r.z+Math.sin(c)*d*m+(s(7)-.5)*_);t.floor&&v.y<0&&(v.y=0);let p=i[Math.min(i.length-1,Math.floor((t.back?1-l:l)*i.length*.7+s(3)*i.length*.35))],f=t.size||1;for(let E=0;E<f;E++)for(let A=0;A<(t.long||f);A++)for(let b=0;b<f;b++)(l<.75||(E+A+b)%2===0)&&n.put(ie(v.x+E*nt,v.y+A*nt,v.z+b*nt),p,t.solid)}},ring(n,t,{q:e,place:r,ms:i,t:a}){let s=r(t.at),o=1-(1-e)**2,l=t.r[0]+(t.r[1]-t.r[0])*o;for(let c=0;c<(t.w||1);c++)n.circle(s,l-c*nt,t.axis||"y",t.cols[Math.min(t.cols.length-1,t.fade?Math.floor(e*t.cols.length):c)],e>.6&&!t.solid?t.gap||9:t.gap,t.solid,i*(t.spin||0)/1e3)},aim(n,t,{q:e,place:r,ms:i}){let a=r(t.at),s=Cn(e*2.2),o=t.r[0]+(t.r[1]-t.r[0])*(1-(1-s)**3),l=t.cols;if(!(e>.75&&Math.floor(i/25)%2)){n.circle(a,o,"x",l[0],0),n.circle(a,o-nt,"x",l[0],0);for(let c of[0,1,2,3])for(let h=0;h<4;h++){let d=o+(h-1)*nt,u=[[0,d],[0,-d],[d,0],[-d,0]][c];n.put(ie(a.x,a.y+u[0],a.z+u[1]),l[1]||l[0])}t.skull?n.drawing([".ccc.","ccccc","c.c.c","ccccc",".c.c."],a,{c:l[1]}):n.put(a,"w")}},orb(n,t,e){let[r,i]=ah(t.path,e.ms,e);if(i<.3)return;if(t.tail)for(let s=9;s>0;s--){let o=e.ms-s*(t.lag||9);if(o<Math.max(t.t[0],t.from??0))continue;let[l,c]=ah(t.path,o,e);n.ball(l,c*(1-s/10),t.tail[Math.min(t.tail.length-1,Math.floor(s/10*t.tail.length))])}let a=Math.floor(e.ms/45);if(t.fire)for(let s=0;s<i*9;s++){let o=Nr(s,a)*gn,l=Math.sqrt(Nr(s,a+50))*i,c=Math.sqrt(Math.max(0,i*i-l*l)),h=Math.round((1-l/i)*i*.9*Nr(s,a+9)+1);for(let d=0;d<h;d++)n.put(ie(r.x+Math.cos(o)*l*nt,r.y+(c+d)*nt,r.z+Math.sin(o)*l*nt),(t.lick||"oO")[d>h*.6?1:0])}n.ball(r,i,t.cols,t.solid,t.fire?.9:0,a),t.cork&&(n.put(ie(r.x,r.y+(i+1)*nt,r.z),"s",1),n.put(ie(r.x,r.y+(i+2)*nt,r.z),"B",1))},ghosts(n,t,e){let r=Object.values(e.fig.mesh);for(let[i,a]of[70,35].entries()){let s=e.ms-a;if(s<0)continue;e.pose(s),e.fig.root.updateMatrixWorld(!0);let o=e.fig.root.matrixWorld.clone().invert();for(let l of r){let c=l.visible;for(let d=l.parent;d&&c;d=d.parent)c=d.visible;if(!c)continue;let h=n.ghosts[n.used];h||(h=n.ghosts[n.used]=new ce(l.geometry,n.ghostMat("g")),h.matrixAutoUpdate=!1,h.layers.set(3),h.frustumCulled=!1,n.root.add(h)),n.used++,h.geometry=l.geometry,h.material=n.ghostMat(t.cols[i]||t.cols[0]),h.matrix.multiplyMatrices(o,l.matrixWorld),h.visible=!0}}},tint(n,t,{age:e,left:r}){n.look.tint={mix:(t.mix??1)*Math.min(1,t.in?e/t.in:1,t.out?r/t.out:1),lo:Si[t.cols[0]],hi:t.hi||Si[t.cols[1]]}},rim(n,t,{age:e,left:r,ms:i}){n.look.rim={col:Si[t.cols[Math.floor(i/60)%t.cols.length]],a:Math.min(1,e/40,r/90)}},spikes(n,t,e){let r=e.place(t.at),i=e.ms<t.peak?(e.ms-t.t[0])/(t.peak-t.t[0]):1-((e.ms-t.peak)/(t.t[1]-t.peak))**1.6;for(let a=0;a<t.n;a++){let s=(a+Nr(a,2)*.5)/t.n*gn,o=t.r*(.85+.35*Nr(a,4)),l=Math.round(t.h*(.5+.5*Nr(a,6))*i),c=2.3*(.6+.4*Nr(a,8));for(let h=0;h<l;h++){let d=c*(1-h/l)+.35,u=h/t.h*7;for(let m=-3;m<=3;m++)for(let _=-3;_<=3;_++)Math.abs(m)+Math.abs(_)<=d&&n.put(ie(r.x+Math.cos(s)*(o+u*nt)+m*nt,h*nt,r.z+Math.sin(s)*(o+u*nt)+_*nt),t.cols[_>0||h>l-3?0:m+_>=0?1:2],1)}}},wave(n,t,{age:e,place:r}){let i=r(t.at);for(let a=0;a<t.n;a++){let s=(e-a*t.gap)/t.life;if(s<=0||s>=1)continue;let o=1-(1-s)**1.6,l=.1+t.r*o,c=.08+t.r*.46*o,h=Math.ceil(gn*c/nt)*2;for(let d=0;d<h;d++){let u=d/h;if(!((u*6+a*.5)%1>.72-s*.25))for(let m=0;m<(s<.6?3:2);m++)n.put(ie(i.x+l-m*nt*.6,i.y+Math.sin(u*gn)*(c-m*nt),i.z+Math.cos(u*gn)*(c-m*nt)),m||s>.6?"W":"w")}}},lines(n,t,{q:e,place:r}){let i=r(t.at);t.rows.forEach(([a,s,o,l],c)=>{let h=Math.round(o*(1-e*.8)),d=Math.round(e*6*(t.back??1));for(let u=0;u<h;u++)n.put(ie(i.x-(u+d)*nt,i.y+a,i.z+s),l||t.cols[Math.min(t.cols.length-1,Math.floor(u/o*t.cols.length))])})},heart(n,t,{q:e,place:r,ms:i}){let a=r(t.at),s=Math.sin(i/60)*.03;if(a.y+=t.up*(1-(1-e)**2),a.z+=s,e>.8&&Math.floor(i/25)%2)return;let o=t.big?[".xx.xx.","xwwxxxx","xwxxxxx","xxxxxxx",".xxxxx.","..xxx..","...x..."]:eg;n.cells&&o.forEach((l,c)=>{for(let h=0;h<l.length;h++)if(l[h]!==".")for(let d of[0,1])n.put(ie(a.x-d*nt,a.y-c*nt,a.z+(h-(l.length-1)/2)*nt),l[h]==="w"&&!d?"w":d?"Q":"q",1)})},skull(n,t,{ms:e,q:r,place:i}){let a=i(t.at),s=e>t.bite,o=t.cols,l=r>.7,c={c:o[0],e:o[1]},h=6;if(l&&Math.floor(e/22)%2)return;let d=s?0:5*nt,u=(m,_)=>m.forEach((v,p)=>{for(let f=0;f<11;f++)if(v[f]!=="."){let E=Math.min(f,10-f),A=p===0||E===0?h-1:h;for(let b=0;b<=A;b++)(b===0||E<2||p<2||b===A||m===ih)&&n.put(ie(a.x-(b+(E===0?1:0))*nt,_-p*nt,a.z+(f-5)*nt),b===0?c[v[f]]:b>3?o[2]:o[0])}});u(tg,a.y+7*nt),u(ih,a.y-2*nt-d)},claw(n,t,{ms:e,place:r}){let i=r(t.at),a=e<t.peak?Cn((e-t.t[0])/(t.peak-t.t[0])):1,s=Math.round((1-(1-a)**2)*15)-13,o=e>t.peak?Cn((e-t.peak)/90):0,l=(c,h,d,u="s")=>n.put(ie(i.x+c*nt,(h+s)*nt,i.z+d*nt),u,1);for(let c=0;c<7;c++)l(0,c,-1,c%3?"s":"W"),l(0,c,1);for(let c=-2;c<=2;c++)for(let h=7;h<10;h++)h===8&&c%2||l(0,h,c,h===9?"W":"s");for(let c=0;c<4;c++)for(let h=0;h<4;h++)l(Math.round(o*h*h*.35),10+h-Math.round(o*(h>2?1:0)),c*1.5-2.25,h===3?"W":"s");for(let c=0;c<3;c++)l(c+1,8+c,-3)},chain(n,t,{ms:e,q:r,place:i}){let a=i(t.at),s=Math.sin(Math.PI*Cn(r*1.05))*t.r,o=Math.round(s/nt);for(let c=1;c<=o;c++)n.put(ie(a.x+c*nt,a.y,a.z),c%3?"W":"g",1),c%3===0&&(n.put(ie(a.x+c*nt,a.y+nt,a.z),"g",1),n.put(ie(a.x+c*nt,a.y-nt,a.z),"g",1));let l=[[1,0],[2,1],[3,2],[4,2],[5,1],[5,0],[5,-1],[4,-2]];for(let[c,h]of l)for(let d of[0,1])n.put(ie(a.x+(o+c)*nt,a.y+h*nt,a.z+d*nt),"s",1)},guard(n,t,{q:e,place:r}){let i=r(t.at),a=.62+.12*e;for(let s=-.9;s<=.9;s+=.06)for(let o=-.75;o<=.95;o+=.06){let l=Math.max(Math.abs(s)/.9,Math.abs(o-.1)/.85);l<.93&&Math.abs(s+o*.6+1.1-e*2.4)>.05||n.put(ie(i.x+Math.cos(s)*Math.cos(o)*a,i.y+Math.sin(o)*a*1.35,i.z+Math.sin(s)*a),l>.93?"c":"A")}}};var Lr={pal:{0:"#544246",1:"#35613a",2:"#4f8244",3:"#6d9c50",4:"#e6dfc8",5:"#7a5236",6:"#946845",7:"#5e3d29",8:"#2e1d16",9:"#3b2d31",k:"#14101b",a:"#574b64",b:"#534861",c:"#5c4f6a",d:"#4b4058",j:"#362e43",J:"#2d263a",f:"#ffb04a",F:"#d9622a",e:"#8a3a1e",p:"#6f5950",r:"#7d2434",R:"#983246",q:"#5f1a29",y:"#d8ab45",Y:"#a87b30",w:"#7f7285",W:"#7b6f81",v:"#9887ad",n:"#382f45",N:"#3e364c",m:"#3c3349",o:"#c9a27e",A:"#7a6c8e",B:"#736586",C:"#847497",D:"#6a5d7c",E:"#8a7a9e",t:"#5b4f6d",u:"#564b68",U:"#605371",L:"#9483a9",i:"#5b5766",I:"#8f8b9c",S:"#dcd8e2",x:"#0d0a11",X:"#17111c","!":"#170f12","#":"#8a2a14",$:"#b93c18","%":"#e2641e","&":"#f79a34","*":"#ffd56a","(":"#173c5c",")":"#1f5377","+":"#2d6f97","=":"#4b9abd","~":"#c9efff",P:"#8d9a94",Q:"#667570",M:"#544865"},floor:[{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaaaaaaccccaaaaabbbbjcaaaaaaaaaaaaaaaaccccaaaaaabbbbjcaaEbbbbbbbaaaaaccccbbbaaaaEaaajcaabbbbbbbbaaaaccccbbbbaaaaaaaajcaabbbbbbbbaaaccccabbbbaaaaaaaajcaabbbbbbbbaaccccaabbbbaaaaaaaajcbbaaaaaaaaaccccaaaaaaaaaaabbbbjcbbaaaaaaaaccccaaaaaaaaaaaabbbbjcbbaaaaaaaccccaaaaaaaaaaaaabbbbjcbbaaaaaaccccaaaaaaaaaaaaaabbbbjcaaaaaaaccccaaaaaaabbbbaaaaaaaajcaaaaaaccccaaaaaaaabbbbaaaaaaaajcaaaaaccccaaaaaaaaabbbbaaaaaaaajcaaaaccccaaaaaaaaaabbbbaaaaaaaajcaaaccccaaabbbbaaaaaaaaaaaaaaaajcaaccccaaaabbbbaaaaaaaaaaaaaaaajcaccccaaaaabbbbaaaaaaaaaaaaaaaajcccccaaaaaabbbbaaaaaaaaaaaaaaaajccccaaaaaaaaaaabbbbaaaaaaaaaaaajcccaaaaaaaaaaaabbbbaaaaaaaaaaaajccaaaaaaaaaaaaabbbbaaaaaaaaaaacjcaaaaaaaaaaaaaabbbbaaaaaaaaaaccjcbbaaaaaaaaaaaaaaaabbbbaaaaacccjcbbaaaaaaaaaaaaaaaabbbbaaaaccccjcbbaaaaaaaaaaaaaaaabbbbaaaccccajcbbaaaaaaaaaaaaaaaabbbbaaccccaajcaaEaaaaaaaaaaabbbbaaaabcccEaaajcaaaaaaaaaaaaaabbbbaaaaccccaaaajcaaaaaaaaaaaaaabbbbaaaccccbaaaajcaaaaaaaaaaaaaabbbbaaccccbbaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaccccaaaaaaaaaaaaaajcaaaaaaaaaaaccccaaaaaaaaaaaaaaajcbbEbbbaaaaccccaaaaaaaaaaaaEaaajcbbbbbbaaaccccaaaaaaaaaaaaaaaaajcbbbbbbaaccccaaaaaaaaaaaaaaaaaajcbbbbbbaccccaaajaaaaaaaaaaaaaaajcaaaaaaccccaaajcjaabbbbbbbbaaaajcaaaaaccccaaajcccjabbbbbbbbaaaajcaaaaccccaaajcccccjbbbbbbbbaaaajcaaaccccaaajcccccccjbbbbbbbaaaajcaaccccaaajcccccccccjaaaaaaaaaajcaccccaaajcccccccccccjaaaaaaaaajcccccaaajccccccYccccccjaaaaaaaajccccaaajccccccYYYccccccjaaaaaaajcccaaajccccccYYYYYccccccjaaaaaajccbaaaajccccccYYYccccccjaaaaaacjcbbaaaaajccccccYccccccjaaaaaaccjcbbaaaaaajcccccccccccjbaaaaacccjcaabbbbbbbjcccccccccjaaaaaaccccjcaabbbbbbbbjcccccccjaaaaaaccccajcaabbbbbbbbajcccccjaaaaaaccccaajcaabbbbbbbbaajcccjaaaaaaccccaaajcaabbbbaaaabbbjcjaaaaaaccccaaaajcaabbbbaaaabbbbjaaaaaaccccaaaaajcaabbbbaaaabbbbaaaaaaccccaaaaaajcaabbbbaaaabbbbaaaaaccccaaaaaaajcaaEaaaaaaaaaaaaaaaccccaaaaEaaajcaaaaaaaaaaaaaaaaaccccaaaaaaaaajcaaaaaaaaaaaaaaaaccccaaaaaaaaaajcaaaaaaaaaaaaaaaccccaaaaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000001000000000000000200000000000000101000000000000002000000000000010001000000000000020000000000001000001000000000000200000000000100000001000000000002000000000010000000001000000000020000000001000000000001000000000200000000100000000000001000000002000000010000000000000001000000020000001000000000000000001000000200000001000000000000000100000002000000001000000000000010000000020000000001000000000001000000000200000000001000000000100000000002000000000001000000010000000000020000000000001000001000000000000200000000000001000100000000000002000000000000001010000000000000020000000000000001000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcbbaaaaaccccbbbaaaaaaaaaaaaaaaajcbbaaaaccccbbbbaaaaaaaaaaaaaaaajcbbEaaccccaaaaaaaaaaaaaaaaaEaaajcbbaaccccaaaaaaaaaaaaaaaaaaaaaajcbbaccccaaaaaaaaaaaaaaaaaaaaaaajcbbccccaaaaaaaaaaaaaaaaaaaaaaaajcaccccabbbbaaaaaaaabbbbaaaaaaaajcccccaabbbbaaaaaaaabbbbaaaaaaaajccccaaabbbbaaaaaaaabbbbaaaaaaaajcccaaaabbbbaaaaaaaabbbbaaaaaaaajccaaaaabbbbaaaaaaaaaaaabbbbaaacjcaaaaaabbbbaaaaaaaaaaaabbbbaaccjcaaaaaabbbbaaaaaaaaaaaabbbbacccjcaaaaaabbbbaaaaaaaaaaaabbbbccccjcbbaaaabbbbaaaabbbbaaaabbbccccbjcbbaaaabbbbaaaabbbbaaaabbccccbbjcbbaaaabbbbaaaabbbbaaaabccccbbbjcbbaaaabbbbaaaabbbbaaaaccccbbbbjcaaaaaaaaaaaaaaaaaaaaaccccabbbbjcaaaaaaaaaaaaaaaaaaaaccccaabbbbjcaaaaaaaaaaaaaaaaaaaccccaaabbbbjcaaaaaaaaaaaaaaaaaaccccaaaabbbbjcaaaaaaaaaaaaaaaaaccccabbbbaaaajcaaaaaaaaaaaaaaaaccccaabbbbaaaajcaaaaaaaaaaaaaaaccccaaabbbbaaaajcaaaaaaaaaaaaaaccccaaaabbbbaaaajcaaEaaaaaaaaaaccccabbbbaaaaEaaajcaaaaaaaaaaaaccccaabbbbaaaaaaaajcaaaaaaaaaaaccccaaabbbbaaaaaaaajcaaaaaaaaaaccccaaaabbbbaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaccccaaaaaaaaaaaaaaaaaaaaaaaajcaccccaaaaaaaaaaaaaaaaaaaaaaaaajcccEcbbaaaabbbbaaaaaaaaaaaaEaaajccccbbbaaaabbbbaaaaaaaaaaaaaaaajcccbbbbaaaabbbbaaaaaaaaaaaaaaaajccabbbbaaaabbbbaaaaaaaaaaaaaaacjcaaaaaaaaaaaaaaaaaabbbbaaaaaaccjcaaaaaaaaaaaaaaaaaabbbbaaaaacccjcaaaaaaaaaaaaaaaaaabbbbaaaaccccjcaaaaaaaaaaaaaaaaaabbbbaaaccccajcaaaaaaaaaabbbbaaaaaaaaaaccccaajcaaaaaaaaaabbbbaaaaaaaaaccccaaajcaaaaaaaaaabbbbaaaaaaaaccccaaaajcaaaaaaaaaabbbbaaaaaaaccccaaaaajcaaaaaaaaaaaaaaaaaabbccccbbaaaajcaaaaaaaaaaaaaaaaaabccccbbbaaaajcaaaaaaaaaaaaaaaaaaccccbbbbaaaajcaaaaaaaaaaaaaaaaaccccbbbbbaaaajcaaaaaaaaaaaaaaaaccccaabbbbaaaajcaaaaaaaaaaaaaaaccccaaabbbbaaaajcaaaaaaaaaaaaaaccccaaaabbbbaaaajcaaaaaaaaaaaaaccccaaaaabbbbaaaajcaaaaaaaaaaaaccccbbbbbbaaaaaaaajcaaaaaaaaaaaccccbbbbbbbaaaaaaaajcaaaaaaaaaaccccbbbbbbbbaaaaaaaajcaaaaaaaaaccccabbbbbbbbaaaaaaaajcaaEaaaaaccccaaaaaaaaaaaaaaEaaajcaaaaaaaccccaaaaaaaaaaaaaaaaaaajcaaaaaaccccaaaaaaaaaaaaaaaaaaaajcaaaaaccccaaaaaaaaaaaaaaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjccbaaaaaaaaaaaaaaaabbbbbbbbaaacjcbbaaaaaaaaaaaaaaaabbbbbbbbaaccjcaaEaaaaaaaaaaaaaaabbbbaaaaEcccjcaaaaaaaaaaaaaaaaaabbbbaaaaccccjcaaaaaaaaaaaaaaaaaabbbbaaaccccajcaaaaaaaaaaaaaaaaaabbbbaaccccaajcaaaaaabbbbaaaaaaaabbbbaccccaaajcaaaaaabbbbaaaaaaaabbbbccccaaaajcaaaaaabbbbaaaaaaaabbbccccaaaaajcaaaaaabbbbaaaaaaaabbccccaaaaaajcaaaaaaaaaabbbbbbbbaccccaaabbbbjcaaaaaaaaaabbbbbbbbccccaaaabbbbjcaaaaaaaaaabbbbbbbccccaaaaabbbbjcaaaaaaaaaabbbbbbccccaaaaaabbbbjcaaaaaaaaaaaaaaaccccaaaaaaaaaaajcaaaaaaaaaaaaaaccccaaaaaaaaaaaajcaaaaaaaaaaaaaccccaaaaaaaaaaaaajcaaaaaaaaaaaaccccaaaaaaaaaaaaaajcbbbbbbaaaaaccccaaaaaaaaaaaaaaajcbbbbbbaaaaccccaaaaaaaaaaaaaaaajcbbbbbbaaaccccaaaaaaaaaaaaaaaaajcbbbbbbaaccccaaaaaaaaaaaaaaaaaajcaaaaaaaccccaaaaaaaaaaabbbbaaaajcaaaaaaccccaaaaaaaaaaaabbbbaaaajcaaaaaccccaaaaaaaaaaaaabbbbaaaajcaaaaccccaaaaaaaaaaaaaabbbbaaaajcaaEccccaaaaaaabbbbaaaabbbbEaaajcaaccccaaaaaaaabbbbaaaabbbbaaaajcaccccbaaaaaaaabbbbaaaabbbbaaaajcccccbbaaaaaaaabbbbaaaabbbbaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaabbbbaaaaaaaaaaaaaaccccbbjcaaaaaabbbbaaaaaaaaaaaaaccccbbbjcaaEbbbaaaaaaaaaaaaaaaaccccEaaajcaabbbbaaaaaaaaaaaaaaaccccbaaaajcaabbbbaaaaaaaaaaaaaaccccbbaaaajcaabbbbaaaaaaaajaaaaccccbbbaaaajcaaaaaabbbbbbbjcjaaccccaaaaaaaajcaaaaaabbbbbbjcccjccccaaaaaaaaajcaaaaaabbbbbjcccccjccaaaaaaaaaajcaaaaaabbbbjcccccccjaaaaaaaaaaajcaaaaaabbbjcccccccccjaaaaaabbbbjcaaaaaabbjcccccccccccjaaaaabbbbjcaaaaaabjccccccYccccccjaaaabbbbjcaaaaaajccccccYYYccccccjaaabbbbjcaaaaajccccccYYYYYccccccjaaaaaajcaaaaaajccccccYYYccccccjaaaaaaajcaaaaaaajccccccYccccccjaaaaaaaajcaaaaaaacjcccccccccccjaaaaaaaaajcbbaaaacccjcccccccccjaaaaaaaaaajcbbaaaccccajcccccccjaaaaaaaaaaajcbbaaccccaaajcccccjaaaaaaaaaaaajcbbaccccaaaaajcccjaaaaaaaaaaaaajcaaccccaaaabbbjcjaabbbbaaaaaaaajcaccccaaaaabbbbjaaabbbbaaaaaaaajcccccaaaaaabbbbaaaabbbbaaaaaaaajccccaaaaaaabbbbaaaabbbbaaaaaaaajcccEaaabbbbaaaaaaaabbbbaaaaEaaajccaaaaabbbbaaaaaaaabbbbaaaaaaacjcaaaaaabbbbaaaaaaaabbbbaaaaaaccjcaaaaaabbbbaaaaaaaabbbbaaaaaccc",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000001000000000000000200000000000000101000000000000002000000000000010001000000000000020000000000001000001000000000000200000000000100000001000000000002000000000010000000001000000000020000000001000000000001000000000200000000100000000000001000000002000000010000000000000001000000020000001000000000000000001000000200000001000000000000000100000002000000001000000000000010000000020000000001000000000001000000000200000000001000000000100000000002000000000001000000010000000000020000000000001000001000000000000200000000000001000100000000000002000000000000001010000000000000020000000000000001000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaaaaaaaaccccaaaaaaajcaaaaaaaaaaaaaaaaaaccccaaaaaaaajcaaEaaaaaaaaaaaaaaccccaaaaaEaaajcaaaaaaaaaaaaaaaaccccaaaaaaaaaajcaaaaaaaaaaaaaaaccccaaaaaaaaaaajcaaaaaaaaaaaaaaccccaaaaaaaaaaaajcaaaaaaaaaaaaaccccaaaaaaaaabbbbjcaaaaaaaaaaaaccccaaaaaaaaaabbbbjcaaaaaaaaaaaccccaaaaaaaaaaabbbbjcaaaaaaaaaaccccaaaaaaaaaaaabbbbjcaaaaaabbbccccabbbbaaaaaaaaaaaajcaaaaaabbccccaabbbbaaaaaaaaaaaajcaaaaaabccccaaabbbbaaaaaaaaaaaajcaaaaaaccccaaaabbbbaaaaaaaaaaaajcaabbbccccaaaaaaaaaaaaaaaaaaaaajcaabbccccaaaaaaaaaaaaaaaaaaaaaajcaabccccaaaaaaaaaaaaaaaaaaaaaaajcaaccccaaaaaaaaaaaaaaaaaaaaaaaajcbccccabbbbbbbbaaaaaaaaaaaabbbbjcccccaabbbbbbbbaaaaaaaaaaaabbbbjccccaaabbbbbbbbaaaaaaaaaaaabbbbjcccaaaabbbbbbbbaaaaaaaaaaaabbbbjccabbbbaaaabbbbaaaaaaaaaaaaaaacjcaabbbbaaaabbbbaaaaaaaaaaaaaaccjcaabbbbaaaabbbbaaaaaaaaaaaaacccjcaabbbbaaaabbbbaaaaaaaaaaaaccccjcbbEbbbaaaaaaaaaaaaaaaabbbcEccbjcbbbbbbaaaaaaaaaaaaaaaabbccccbbjcbbbbbbaaaaaaaaaaaaaaaabccccbbbjcbbbbbbaaaaaaaaaaaaaaaaccccbbbb",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaaaccccaaaabbbbbbbbjcaaaaaaaaaaaaaccccaaaaabbbbbbbbjcaaEaaaaaaaaaccccaabbbbbbbbEaaajcaaaaaaaaaaaccccaaabbbbbbbbaaaajcaaaaaaaaaaccccaaaabbbbbbbbaaaajcaaaaaaaaaccccaaaaabbbbbbbbaaaajcbbaaaaaaccccaaaaaaaaaaaaaaaaaajcbbaaaaaccccaaaaaaaaaaaaaaaaaaajcbbaaaaccccaaaaaaaaaaaaaaaaaaaajcbbaaaccccaaaaaaaaaaaaaaaaaaaaajcaaaaccccaaaaaaaaaaaaaabbbbaaaajcaaaccccaaaaaaaaaaaaaaabbbbaaaajcaaccccaaaaaaaaaaaaaaaabbbbaaaajcaccccaaaaaaaaaaaaaaaaabbbbaaaajcccccaabbbbaaaaaaaaaaaabbbbaaaajccccaaabbbbaaaaaaaaaaaabbbbaaaajcccaaaabbbbaaaaaaaaaaaabbbbaaaajccaaaaabbbbaaaaaaaaaaaabbbbaaacjcaabbbbaaaaaaaabbbbaaaaaaaaaaccjcaabbbbaaaaaaaabbbbaaaaaaaaacccjcaabbbbaaaaaaaabbbbaaaaaaaaccccjcaabbbbaaaaaaaabbbbaaaaaaaccccajcaabbbbaaaaaaaaaaaaaaaaaaccccaajcaabbbbaaaaaaaaaaaaaaaaaccccaaajcaabbbbaaaaaaaaaaaaaaaaccccaaaajcaabbbbaaaaaaaaaaaaaaaccccaaaaajcaaEaaaaaaaaaaaaaaaaaccccaaEaaajcaaaaaaaaaaaaaaaaaaaccccaaaaaaajcaaaaaaaaaaaaaaaaaaccccaaaaaaaajcaaaaaaaaaaaaaaaaaccccaaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"}],carpet:{0:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"0000000000000000000000000000000000001010001010101010101010101000000000000000000000000000000000000010100010101010101010101010101000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000001010101010101010101010001010000000000000000000000000000000000000001010101010101010100010100000"},1:{c:"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"1111111111111111111111111111111100001010001010101010101010101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000001010101010101010101010001010000000000000000000000000000000000000001010101010101010100010100000"},2:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrryyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrrYyRqRRrrrrrRrrrrrrrrrrrrrrrrRrrryyRqRrrrrrRrrrrrrrrrrrrrrrrrrRrrYyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRryyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRYyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrryyrqrrRrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrryyRqRrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqRrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrrYyRqrrRrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRyyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRrYyrqRrrrrrRrrrrrrrrrrrrrrrrrrRrryyrqRRrrrrrRrrrrrrrrrrrrrrrrRrrrYyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrryyRqRRRRrrrrrRrrrrrrrrrrrrRrrrrrYyRq",d:"0000000000000000000000000000000100001010001010101010101010100001000000000000000000000000000000010010100010101010101010101010001100000000000000000000000000000001101000101010101010101010101000110000000000000000000000000000000110001010101010101010101010100011000000000000000000000000000000010010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000010000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101000001100000000000000000000000000000001001010101010101010101010001000010000000000000000000000000000000100001010101010101010100010100001"},4:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrryYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"0000000000000000000000000000000000001010001010101010101010101000000000000000000000000000000000000010100010101010101010101010101000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111"},5:{c:"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrryYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"1111111111111111111111111111111100001010001010101010101010101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111"},6:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrryyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrrYyRqRRrrrrrRrrrrrrrrrrrrrrrrRrrryyRqRrrrrrRrrrrrrrrrrrrrrrrrrRrrYyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRryyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRYyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrryyrqrrRrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrryyRqRrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqRrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrrYyRqrrRrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRyyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRrYyrqyYyYyYyYyYyYyYyYyYyYyYyYyYyYyyrqyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"0000000000000000000000000000000100001010001010101010101010100001000000000000000000000000000000010010100010101010101010101010001100000000000000000000000000000001101000101010101010101010101000110000000000000000000000000000000110001010101010101010101010100011000000000000000000000000000000010010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000010000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101000001100000000000000000000000000000001000000000000000000000000000000010000000000000000000000000000000111111111111111111111111111111111"},8:{c:"qRyYrrrrrRrrrrrrrrrrrrRrrrrrRRRRqRyyrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyYrrrRrrrrrrrrrrrrrrrrRrrrrrRRqryyrrRrrrrrrrrrrrrrrrrrrRrrrrrRqryYrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryyRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrRrrqRyYrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrRqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrRqRyyrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryYrrrrrrrrrrrrrrrrrrrrrrrrrRrrqryyrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryYRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryyrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryYrrRrrrrrrrrrrrrrrrrrrRrrrrrRqRyyrrrRrrrrrrrrrrrrrrrrRrrrrrRRqRyYrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyyrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"1000000000000000000000000000000010001010001010101010101010101000100000000000000000000000000000001000100010101010101010101010101010000000000000000000000000000000100000101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010001000000000000000000000000000000010001010101010101010101010100010100000000000000000000000000000001000101010101010101010101000101010000000000000000000000000000000100010101010101010101010001010001000000000000000000000000000000010001010101010101010100010100000"},9:{c:"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyqryyYyYyYyYyYyYyYyYyYyYyYyYyYyYyqryYrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryyRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrRrrqRyYrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrRqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrRqRyyrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryYrrrrrrrrrrrrrrrrrrrrrrrrrRrrqryyrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryYRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryyrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryYrrRrrrrrrrrrrrrrrrrrrRrrrrrRqRyyrrrRrrrrrrrrrrrrrrrrRrrrrrRRqRyYrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyyrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"1111111111111111111111111111111110001010001010101010101010101000100000000000000000000000000000001000000000000000000000000000000010000000000000000000000000000000100000101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010001000000000000000000000000000000010001010101010101010101010100010100000000000000000000000000000001000101010101010101010101000101010000000000000000000000000000000100010101010101010101010001010001000000000000000000000000000000010001010101010101010100010100000"},10:{c:"qRyYrrrrrRrrrrrrrrrrrrRrrrrryyRqqRyyrrrrRrrrrrrrrrrrrrrRrrrrYyRqqRyYrrrRrrrrrrrrrrrrrrrrRrrryyRqqryyrrRrrrrrrrrrrrrrrrrrrRrrYyrqqryYrRrrrrrrrrrrrrrrrrrrrrRryyrqqryyRrrrrrrrrrrrrrrrrrrrrrrRYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqRyYrrrrrrrrrrrrrrrrrrrrrrrryyRqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqRyyrrrrrrrrrrrrrrrrrrrrrrrrYyRqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYRrrrrrrrrrrrrrrrrrrrrrrRyyrqqryyrRrrrrrrrrrrrrrrrrrrrrRrYyrqqryYrrRrrrrrrrrrrrrrrrrrrRrryyrqqRyyrrrRrrrrrrrrrrrrrrrrRrrrYyRqqRyYrrrrRrrrrrrrrrrrrrrRrrrryyRqqRyyrrrrrRrrrrrrrrrrrrRrrrrrYyRq",d:"1000000000000000000000000000000110001010001010101010101010100001100000000000000000000000000000011000100010101010101010101010001110000000000000000000000000000001100000101010101010101010101000111000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101010001110000000000000000000000000000001100010101010101010101010101000111000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101010001110000000000000000000000000000001100010101010101010101010101000111000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101010001110000000000000000000000000000001100010101010101010101010101000011000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101000001110000000000000000000000000000001100010101010101010101010001000011000000000000000000000000000000110001010101010101010100010100001"},12:{c:"qRyYrrrrrRrrrrrrrrrrrrRrrrrrRRRRqRyyrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyYrrrRrrrrrrrrrrrrrrrrRrrrrrRRqryyrrRrrrrrrrrrrrrrrrrrrRrrrrrRqryYrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryyRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrRrrqRyYrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrRqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrRqRyyrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryYrrrrrrrrrrrrrrrrrrrrrrrrrRrrqryyrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryYRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryyrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryYyYyYyYyYyYyYyYyYyYyYyYyYyYyYqRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyqRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"1000000000000000000000000000000010001010001010101010101010101000100000000000000000000000000000001000100010101010101010101010101010000000000000000000000000000000100000101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010001000000000000000000000000000000010001010101010101010101010100010100000000000000000000000000000001000101010101010101010101000101010000000000000000000000000000000100000000000000000000000000000001000000000000000000000000000000011111111111111111111111111111111"}},high:21,wall:[{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNBDDBBBBBBBBBBBBBBCBBBNECAADNBBBNBDDBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBDDDDBBBBBBBBBBCBBBNECAADNBBBNBBBDDDDBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBDDCBBBNECAADNBBBNBBBBBBBBBBBBBBBDDCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBDDCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNDBBBBBBBBBBBBBBBBCBBBNECAADNBBBNDBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBDDBBBBBBBBBBBBCBBBNECAADNBBBNBBBDDBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNDDDBBBBDDBBBBBBBBCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNBDDBBDDBBBBBBBBBBCBBBNECAADNBBBNBDDBBDDBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBDDBBBBCBBBNECAADNBBBNBBBBBBBBBBBDDBBBBCBBBNECAADNBBBNBBBBBBBDDBBBBBBBBCBBBNECAADNBBBNBBBBBBBDDBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBDDBBCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBYBBBBBBBBCBBBNECAADNBBBNBBBBBBBYyYBDDBBBBCBBBNECAADNBBBNBBBBBBYyyyYDDBBBBCBBBNECAADNBBBNBBBBBYyyqyyYBBBBBCBBBNECAADNBBBNBBBBBBYyyyYBBBBBBCBBBNECAADNBBBNBDDBBBBYyYBBBBBBBCBBBNECAADNBBBNBDDBBBBDYBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBDDBBBBBBCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111110111111111000000000000011111111000111111110000000000000111111100000111111100000000000001111110000000111111000000000000011111110000011111110000000000000111111110001111111100000000000001111111110111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"}]};var or=(n,t,e)=>new F(n,t,e),Dr=32*nt,Ur=.4,Ei=3*Ur,Ee=(n,t,e)=>n+(t-n)*e,ng=n=>n*n*(3-2*n),ke=(n,t,e)=>ng(Math.min(1,Math.max(0,(n-t)/(e-t)))),Fr=(n,t=0,e=0,r=1)=>{let i=Math.imul(n*73+t*179+e*283+r*977+11,374761393);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},sh={pan:4e3,hero:6e3,back:7500,bones:9e3,line:9500,rise:10300,end:12600},Bn=10.4,So={...Lr.pal,k:"#14101b",1:"#2b2438",2:"#3b3250",3:"#4d4266",4:"#655885",5:"#1c1627",g:"#c98a2e",G:"#f0bd45",H:"#ffe08a",h:"#7a4a22",c:"#7a2338",C:"#9a3147",w:"#e4dac6",s:"#b8ab97",e:"#8f6bd8",6:"#6b6f7d",7:"#9aa0ad",8:"#474a56",9:"#fff0a8","!":"#ffc23f","?":"#ff7a2a","/":"#c8431a"},Ti=(n,t,e)=>{let r=Fr(n>>1,t>>1,e>>1,5);return r<.14?"1":r>.88?"3":"2"};function cr(n,t,e,r,i,a=[0,0,0]){let s="";for(let o=0;o<t;o++)for(let l=0;l<e;l++)for(let c=0;c<r;c++)s+=i(o,l,c)||".";return{id:n,bone:"base",p:a,r:[0,0,0],s:[t,e,r],at:[-(t-1)/2,.5,-(r-1)/2],v:s}}var wi=(n,t=So)=>{let e=new pn("still");for(let r of n)e.build(r,t);return e.root},ig=()=>wi([cr("back",7,48,34,(n,t,e)=>{let r=Math.abs(e-16.5),i=47-r*.5-(r>6&&r<11?5:0);return t>i?0:r>14.5||t>i-2?t%8===3?"H":n>5?"G":"g":n===6?r<12&&t>14?0:Ti(n,t,e):n===5&&r<12&&t>14?(t+(r|0))%8===0&&e%4===1?"g":(e+(t>>2))%5?"c":"C":Ti(n,t,e)},[-15,0,0]),cr("backTop",7,24,30,(n,t,e)=>{let r=Math.abs(e-14.5),i=r<2?23:Math.abs(r-7.5)<1.6?15:Math.abs(r-13)<1.4?7:5-r*.3;if(t>i)return 0;let a=t>i-3;return n<1||n>5||a&&(n<2||n>4)?0:a?"H":n===5?"G":"g"},[-15,38,0]),cr("seat",26,11,34,(n,t,e)=>{let r=Math.min(e,33-e);return t>8?r>4&&n>1&&n<25?t===10&&(r===5||n===24)?0:(n+e)%6?"c":"C":0:n===25&&t>5?e%6===2?"H":"G":t===8&&r<1?"g":Ti(n,t,e+9)},[0,0,0]),...[-15.5,15.5].map((n,t)=>cr("arm"+t,24,23,5,(e,r,i)=>{let a=i===0||i===4;return r>18?e>16&&!(a&&(r===22||e===23||e===17))?e===23&&r>19&&r<22&&(i===1||i===3)?"k":(e+r+i)%5?"w":"s":r<21?r===20?"G":"g":0:e>19||e<3||r<11?a||e===23?Ti(e,r,i):"1":r>16?"g":0},[1,0,n]))]),ag=[0,1,2].map(n=>({x1:2.5+(2-n)*1,z:4+(2-n)*.7,y:n*Ur})),sg=()=>{let n=(r,i)=>(a,s,o)=>{let l=Math.hypot(a-11.5,o-11.5);return l>r(s)||l<r(s)-2.5?0:i(a,s,o,l)},t=(r,i)=>Math.floor((Math.atan2(i-11.5,r-11.5)/6.2832+1)%1*14),e=cr("shaft",24,48,24,n(()=>8.4,(r,i,a,s)=>s<7.6?"1":t(r,a)%2?Ti(r,i,a):"3"));return wi([cr("foot",24,12,24,n(r=>r<4?11.8:r<6?10.6:r<9?9.8:9,(r,i,a)=>i===5?"G":i<4?Ti(r,i,a):"3")),{...e,p:[0,12,0]},{...e,id:"s2",p:[0,60,0]},{...e,id:"s3",p:[0,108,0]}])},og=()=>wi([cr("cloth",2,46,22,(n,t,e)=>{let r=Math.abs(e-10.5),i=r<4?8-r*2:r*.4;if(t<i||n&&(e>>2)%2)return 0;let a=Math.hypot((t-28)*.9,e-10.5);return t>43||r>9.5?"g":t>25&&t<28&&r<5||t>27&&t<33&&[0,1,4,5].includes(r|0)&&t<30+(r<1?3:2)?"G":a<9&&a>8?"g":(e+(t>>3))%6===0?"1":"e"})],{...So,e:"#3a2670",1:"#2b1b57"}),cg=()=>wi([cr("bowl",16,26,16,(n,t,e)=>{let r=Math.hypot(n-7.5,e-7.5);return t<2?r<5.5?"8":0:t<17?r<1.8?"6":r<3&&t%6===2?"g":0:r<4+(t-17)*.55&&(r>2.6+(t-17)*.55||t<19)?t===25?"7":t===22?"g":"8":t>21&&t<24&&r<6?Fr(n,t,e)<.5?"?":"/":0})]),lg=n=>wi([cr("fire",11,18,11,(t,e,r)=>{let i=e/18,a=Math.hypot(t-5,r-5)/5.5,s=(i<.25?.8+i*.7:1.05*(1-i)**.8)+(Fr(t,e>>1,r,n)-.5)*.3;return a>s?0:i+a*.55<.4?"9":i+a*.5<.62?"!":i<.72?"?":"/"})]),hg=n=>{let t=a=>a===1||a===2,e=(a,s)=>(Math.atan2(s-10,a-10)/6.2832+1)%1*8,r=cr("bars",21,48,21,(a,s,o)=>{let l=Math.hypot(a-10,o-10),c=e(a,o),h=n&&c>.6&&c<2.4;if(l>10.4)return 0;if(s<2||s===33||s===34)return l>8.4?s===1||s===34?"7":"6":s===0?"5":0;if(s>34){let u=10-(s-34)*1.2;return l<Math.max(1.2,u)&&l>u-2?"8":0}if(h)return 0;let d=(Math.floor(c)+.5)/8*6.2832;return Math.hypot(a-10-9.4*Math.cos(d),o-10-9.4*Math.sin(d))<.8?"6":0}),i=cr("chain",3,48,3,(a,s,o)=>(s%4<3?(s%8<4?a===1:o===1)&&(s%4!==1||a!==1||o!==1):a===1&&o===1)?"8":0,[0,47,0]);return wi([r,i,{...i,id:"c2",p:[0,95,0]},...n?[cr("door",2,32,14,(a,s,o)=>a===0&&(o%4===1||s===0||s===31)?"7":0,[13,1,15])]:[]])};function Q0(n,t,e,r=32){let i=document.createElement("canvas"),a=i.getContext("2d"),s=a.createImageData(i.width=n*32,i.height=t*r),o={},l=h=>o[h]=o[h]||[1,3,5].map(d=>parseInt((Lr.pal[h]||"#ff00ff").slice(d,d+2),16));for(let h=0;h<i.height;h++)for(let d=0;d<i.width;d++){let[u,m]=e(d/32|0,h/r|0,d%32,h%r),_=+u.d[m],v=(.94+Fr(d,h)*.12)*(1-Math.min(_,4)*.12),p=l(u.c[m]),f=(h*i.width+d)*4;for(let E=0;E<3;E++)s.data[f+E]=p[E]*v;s.data[f+3]=255}a.putImageData(s,0,0);let c=new oi(i);return c.colorSpace=He,c.magFilter=ye,c.minFilter=Br,c.anisotropy=8,c.wrapS=c.wrapT=Qn,c}var Mo=(n,t,e)=>{let r=new ce(new nr(t,e),new Ke({map:n}));return r.receiveShadow=!0,r},oh=(()=>{let n;return()=>{if(n)return n;let t=document.createElement("canvas");t.width=t.height=32;let e=t.getContext("2d"),r=e.createRadialGradient(16,16,0,16,16,16);return r.addColorStop(0,"#fff"),r.addColorStop(.35,"rgba(255,255,255,.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,32,32),n=new oi(t)}})();window.cubeThrone=(n,t)=>new tc(n,t);var tc=class{constructor(t,{look:e,hero:r,caged:i,cages:a,talk:s=1e3,hold:o=1800}){let l=this.gl=new bi({canvas:t,antialias:!1,powerPreference:"high-performance"}),c=this.scene=new Er,h=sh.line,d=h+Math.max(800,s*.6);this.talk=s,this.beats={...sh,rise:d,end:Math.max(d+2300,h+s+o)},l.shadowMap.enabled=!0,l.shadowMap.type=jr,l.toneMapping=Ye,c.background=new Bt("#07050d"),c.fog=new Wi("#07050d",11,27),this.cam=new Ae(34,1,.3,60);let u=20,m=11,_=(m-1)/2,v=-3,p=Q0(u,m,(O,W,st,at)=>{let Et=W-_,Lt=31-at,It=st*32+Lt;return Math.abs(Et)<2?[Lr.carpet[Et===1?8:Et===-1?2:0],It]:[Lr.floor[Fr(O,W,0,3)*8|0],It]}),f=Mo(p,u*Dr,m*Dr);f.rotation.x=-Math.PI/2,f.position.set((v+u/2)*Dr,0,0),c.add(f);let E=Q0(u,1,(O,W,st,at)=>[Lr.wall[Fr(O,5)*4|0],at*32+st],Lr.high),A=Lr.high*nt,b=new Ke({color:"#2a2338"}),M=(O,W,st,at)=>{let Et=new xe,Lt=Mo(E,O,A*1.6),It=new ce(new nr(O,9),b);Lt.position.y=A*.8,It.position.y=A*1.6+4.5,Et.add(Lt,It),Et.position.set(W,0,st),Et.rotation.y=at,c.add(Et)},S=m/2*Dr-.6;M(u*Dr,(v+u/2)*Dr,-S,0),M(u*Dr,-2.6,0,Math.PI/2);let R=new Ke({color:So[3]}),x=new Ke({color:So.G}),T=Q0(1,3,(O,W,st,at)=>[Lr.carpet[[2,0,8][W]],st*32+31-at]),C=(O,W,st,at,Et,Lt,It)=>{let Y=new ce(new Rr(O,W,st),at);return Y.position.set(Et,Lt,It),Y.castShadow=Y.receiveShadow=!0,c.add(Y),Y};for(let O of ag){let st=O.x1- -2.6;C(st,Ur,O.z*2,R,-2.6+st/2,O.y+Ur/2,0),C(.05,.05,O.z*2+.02,x,O.x1,O.y+Ur-.025,0),C(st,.05,.05,x,-2.6+st/2,O.y+Ur-.025,-O.z);let at=Mo(T,1,3*Dr);at.rotation.x=-Math.PI/2,at.position.set(O.x1-.52,O.y+Ur+.004,0),c.add(at);let Et=Mo(T,Ur,3*Dr);Et.rotation.set(-Math.PI/2,Math.PI/2,0,"YXZ"),Et.rotation.set(0,Math.PI/2,0),Et.geometry=new nr(3*Dr,Ur),Et.material=new Ke({color:Lr.pal.r}),Et.position.set(O.x1+.004,O.y+Ur/2,0),c.add(Et)}let D=ig();D.position.set(0,Ei,0),c.add(D);let L=sg();for(let O of[2.6,7.4,12.2,17])for(let W of[-5.6,...O>15?[5.6]:[]]){let st=L.clone();st.position.set(O,0,W),c.add(st)}let z=og();for(let O of[.2,5,9.8,14.6]){let W=z.clone();W.rotation.y=-Math.PI/2,W.position.set(O,3,-S+.12),c.add(W)}for(let O of[-3.4,3.4]){let W=z.clone();W.position.set(-2.5,3.2,O),c.add(W)}this.fires=[];for(let[O,W,st]of[[2,-3.1,Ei],[2,3.1,Ei],[8.4,-3.6,0],[13,-3.6,0]]){let at=cg(),Et=lg(O*7+W),Lt=new hi("#ff9a4a",13,9,1.6);at.position.set(O,st,W),Et.position.set(O,st+1.05,W),Et.traverse(It=>It.isMesh&&(It.castShadow=!1)),Lt.position.set(O+.2,st+1.9,W*.93),c.add(at,Et,Lt),this.fires.push({f:Et,l:Lt,s:O+W})}this.sway=[],[[4.6,2.2],[6.2,1.5],[8.7,2.1],[10.6,1.4],[13.6,1.9],[15.2,1.4]].slice(0,a).forEach(([O,W],st)=>{let at=i[st],Et=new xe,Lt=hg(!at);if(Et.add(Lt),Lt.position.y=-7,Et.position.set(O,W+7,-4.55),c.add(Et),this.sway.push(Et),at){let It=this.figure(at);It.root.position.y=-6.9,It.root.rotation.y=-Math.PI/2+(st%2?.5:-.4),Et.add(It.root),It.pose(this.still(at,{hp:.35,lean:.12,noShield:1})),It.bone.itemR.visible=It.bone.itemL.visible=!1}});let k=this.key=new li("#e6dcff",125,26,.42,.7,1.7);k.position.set(6.5,10.5,4.5),k.target.position.set(0,2.2,0),k.castShadow=!0;let X=this.low=new li("#ffe2bd",120,20,.5,.8,1.7);X.position.set(Bn-5,7.5,5),X.target.position.set(Bn,.6,0),X.castShadow=!0;for(let O of[k,X])O.shadow.mapSize.set(1024,1024),O.shadow.bias=-8e-4,O.shadow.normalBias=.03,O.shadow.camera.near=2;c.add(k,k.target,X,X.target,new En("#8d80c8",1.05),new na("#a99cff","#3a2030",.45)),this.man=this.figure("king_sit"+e),this.bones=e?this.figure("king_sit0"):this.man,this.hero=this.figure(r),this.heroId=r,this.look=e;for(let O of[this.man,this.bones])O.root.position.set(.05,Ei,0),c.add(O.root);this.hero.root.rotation.y=Math.PI,c.add(this.hero.root);let Z=O=>new Xi(new ii({map:oh(),color:O,blending:pi,depthWrite:!1,transparent:!0}));this.eyes=[-1,1].map(O=>{let W=Z("#b58cff");return W.position.set(8.6*nt,.9*nt,O*3.2*nt),W.scale.setScalar(.3),this.bones.bone.head.add(W),W}),this.eyeLight=new hi("#a070ff",0,7,1.5),this.eyeLight.position.set(1.4,Ei+2.9,0),c.add(this.eyeLight);let et=160,j=new Float32Array(et*3);this.dust=[...Array(et)].map((O,W)=>[Fr(W,1)*17-1,Fr(W,2)*5,Fr(W,3)*8-4,Fr(W,4)*6.28]),this.motes=new Qi(new Be().setAttribute("position",new Oe(j,3)),new si({map:oh(),color:"#cbb6ff",size:.06,transparent:!0,opacity:.55,blending:pi,depthWrite:!1})),this.motes.frustumCulled=!1,c.add(this.motes),this.rt=new Ce(4,4,{type:je,samples:4,depthTexture:new Ar(4,4,tr)}),this.quad=new ce(new nr(2,2),new Ne({depthTest:!1,depthWrite:!1,uniforms:{t:{value:this.rt.texture},d:{value:this.rt.depthTexture},px:{value:new Dt},w:{value:2},fade:{value:1},nf:{value:new Dt(this.cam.near,this.cam.far)},tear:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 u; uniform sampler2D t, d; uniform vec2 px, nf; uniform float w, fade;
        float far(vec2 p){ float z = texture2D(d, p).x * 2.0 - 1.0; return 2.0 * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); }
        void main(){
          vec3 c = texture2D(t, u).rgb; float z = far(u), e = 0.0;
          for (int i = 0; i < 12; i++) { float a = float(i) * 0.5236; float q = far(u + vec2(cos(a), sin(a)) * px * w * (6.0 / z + 0.45)); e = max(e, smoothstep(0.22, 0.4, z - q)); }
          c = mix(c, vec3(0.0065, 0.005, 0.011), e * 0.92 * (1.0 - smoothstep(14.0, 24.0, z)));
          vec2 v = u - 0.5; c *= 1.0 - dot(v, v) * 1.05;
          gl_FragColor = vec4(c * fade, 1.0);
          #include <colorspace_fragment>
        }`})),this.quad.frustumCulled=!1,this.flat=new Er,this.flat.add(this.quad),this.flatCam=new gr(-1,1,1,-1,0,1)}figure(t){let e=window.CUBE_MODELS[t],r=new pn(e.kind,e.dim,e.joints);r.model=e;for(let i of e.parts)!i.use&&!i.mail&&r.build(i,e.pal);return r}still(t,e){return{...window.CUBE_MODELS[t].rest,...e}}size(t,e){this.gl.setSize(t,e,!1),this.rt.setSize(t,e),this.cam.aspect=t/e;let r=this.quad.material.uniforms;r.px.value.set(1/t,1/e),r.w.value=Math.max(1,e/520)}king(t){let e=this.beats,r=t>(e.hero+e.back)/2,i=this.man.model.rest,a=Math.sin(t/620),s=d=>[d.x||0,d.y||0,0,0,0,d.rz||0,d.sx??1,d.sy??1,d.sz??1],o=ke(t,e.rise,e.rise+1100),l=r?ke(t,e.back+300,e.bones):ke(t,1700,2900)*.72,c=t>e.line&&t<e.line+this.talk?Math.abs(Math.sin((t-e.line)/95))*15+4:2,h=r?0:ke(t,2200,3200)*.25;return{...i,x:.02+o*.42,y:Ee(-.075,0,o),hx:0,dip:0,lean:Ee(Ee(.34,.06,l),.1-o*.08,o)+a*.008,tw:Ee(.05,0,l),hp:Ee(.36,-.02,l)+a*.012,hy:h,S:[Ee(.44,.52,o),Ee(.8,.92,o)+a*.004,-.46],sd:[.02,1,-.03],H:[Ee(.42,.3,o),Ee(.72,.84,o),Ee(.36,.5,o)],fS:[Ee(.5,.05,o),0,-.12],fH:[Ee(.5,-.05,o),0,.12],lap:s({sx:Ee(1,.05,ke(o,.1,.8)),sy:Ee(1,.8,o),sz:Ee(1,.9,o)}),fall:o>.75?s({sx:0,sy:0,sz:0}):s({sy:Ee(.8,.9,o),sz:1}),hem:o>.02?s({sy:Math.max(.05,ke(o,.05,.7)),sx:Ee(.7,1,o),rz:-7*Math.sin(o*3.1)}):s({sx:0,sy:0,sz:0}),mCape:s({rz:o*-14*Math.sin(o*3.1)-3,sy:Ee(.62,1,o)}),jaw2:[0,-(r?c:2)/14,0,0,0,-(r?c:2),1,1,1],orb:s({sx:1+(r?l:0)*.25,sy:1+(r?l:0)*.25,sz:1})}}camera(t){let e=this.beats,r=Math.min(1,this.cam.aspect/1.5),i=Ei,a=[or(5.6,i+2,3.6),or(.1,i+1.55,0)],s=[or(4.9,i+2.05,2.8),or(.1,i+2.2,0)],o=[or(Bn-4,2,3),or(Bn,.95,0)],l=[or(Bn-3.5,1.75,2.6),or(Bn,1,0)],c=[or(6.2,i+1,2.9),or(.1,i+1.85,0)],h=[or(6.7,i+.5,2.6),or(.45,i+1.95,0)],d,u,m;t<e.pan?[d,u,m]=[a,s,ke(t,0,e.pan+300)]:t<e.hero?[d,u,m]=[s,o,ke(t,e.pan,e.hero)]:t<e.back?[d,u,m]=[o,l,ke(t,e.hero,e.back)]:t<e.bones?[d,u,m]=[l,c,ke(t,e.back,e.bones)]:[d,u,m]=[c,h,ke(t,e.bones,e.end)];let _=d[0].clone().lerp(u[0],m),v=d[1].clone().lerp(u[1],m);r<1&&_.sub(v).multiplyScalar(1/r).add(v),this.cam.position.copy(_),this.cam.lookAt(v),this.cam.updateProjectionMatrix()}draw(t){let e=this.beats,r=t>(e.hero+e.back)/2,i=this.hero,a=i.model.moves,s=this.king(t);this.man.root.visible=!r,(r||this.bones!==this.man)&&(this.bones.root.visible=r),(r?this.bones:this.man).pose(s);let o=e.hero+150,l=t<o,c=Bn+Math.max(0,o-t)*.0021;i.root.position.set(c,0,0);let h=mn(i.model.rest,l?a.walk:a.idle,t),d=mn(i.model.rest,a.idle,t),u=ke(t,o,o+220);for(let p in d)!l&&u<1&&typeof d[p]=="number"&&(d[p]=Ee(mn(i.model.rest,a.walk,o)[p],d[p],u));let m=l?h:d;typeof m.hp=="number"&&(m.hp-=.32*ke(t,o+100,o+700)),i.pose(m);for(let{f:p,l:f,s:E}of this.fires){let A=1+.09*Math.sin(t/70+E)+.06*Math.sin(t/31+E*3);p.scale.set(2-A,A,2-A),p.rotation.y=Math.floor(t/110+E)*1.57,f.intensity=13*A}this.sway.forEach((p,f)=>(p.rotation.x=.022*Math.sin(t/900+f*1.7),p.rotation.z=.03*Math.sin(t/1100+f)));let _=r?ke(t,e.back+700,e.bones+200)*(.85+.15*Math.sin(t/90)):0;for(let p of this.eyes)p.material.opacity=_,p.visible=_>0;this.eyeLight.intensity=_*2.2;let v=this.motes.geometry.attributes.position;this.dust.forEach(([p,f,E,A],b)=>v.setXYZ(b,p+.3*Math.sin(t/2600+A),(f+t*12e-5)%5,E+.3*Math.cos(t/3100+A))),v.needsUpdate=!0,this.camera(t),Zr.mix.value=0,this.quad.material.uniforms.fade.value=ke(t,0,900)*(1-ke(t,e.end-700,e.end)),this.gl.setRenderTarget(this.rt),this.gl.render(this.scene,this.cam),this.gl.setRenderTarget(null),this.gl.render(this.flat,this.flatCam)}free(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material!==Mi&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),this.rt.dispose(),this.gl.dispose(),this.gl.forceContextLoss()}};var Eo=.38,_n=60,ch=2,lh="#14101b",To=(n,t,e)=>new F(n,t,e);window.cubeCamera=n=>{let t=typeof OffscreenCanvas<"u",e=t?new OffscreenCanvas(4,4):document.createElement("canvas"),r=e.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!n});return r&&new ec(e,r,t)};var ec=class{constructor(t,e,r){let i=this.gl=new bi({canvas:t,context:e,alpha:!0,antialias:!1});this.canvas=t,this.off=r,i.shadowMap.enabled=!0,i.shadowMap.type=jr,i.toneMapping=Ye,i.autoClear=!1,this.scene=new Er,this.turn=new xe,this.fx=new vo,this.turn.add(this.fx.root),this.key=new ui("#fff6e6",2.4),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.bias=-.001,this.key.shadow.normalBias=.02;let a=new ui("#ffd9b0",.7),s=new En("#c8c4ff",1.35);a.position.set(4,1,2);for(let l of[this.key,a,s])l.layers.enable(3);this.scene.add(this.turn,this.key,a,s),this.cam=new gr(-1,1,1,-1,.1,40);let o=l=>new Ce(4,4,{type:je,samples:l});this.rt=o(4),this.small=o(4),this.quad=new ce(new nr(2,2),new Ne({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},r:{value:new Dt},edge:{value:new Bt(lh)},mode:{value:0},n:{value:new Dt},rim:{value:new Bt},rimA:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec2 r, n; uniform vec3 edge, rim; uniform float rimA; uniform int mode;
        void main(){
          if (mode == 2) {
            vec4 c = texture2D(t, (floor(u * n) + 0.5) / n); if (c.a < 0.275) discard;
            gl_FragColor = vec4(c.rgb / c.a, 1.0);
            #include <colorspace_fragment>
            gl_FragColor.rgb = min(vec3(1.0), floor(gl_FragColor.rgb * 7.97 + 0.5) / 7.97);
            return;
          }
          vec4 c = texture2D(t, u); float o = c.a, far = 0.0;
          if (mode == 1) {
            if (c.a < 0.01) discard;
            gl_FragColor = vec4(c.rgb / c.a, c.a);
            #include <colorspace_fragment>
            return;
          }
          for (int i = 0; i < 20; i++) {
            float a = float(i) * 0.3141593; vec2 d = vec2(cos(a), sin(a)) * r;
            o = max(o, max(texture2D(t, u + d).a, texture2D(t, u + d * 0.55).a));
            if (rimA > 0.0) far = max(far, max(texture2D(t, u + d * 2.0).a, texture2D(t, u + d * 2.9).a * 0.55));
          }
          gl_FragColor = vec4(mix(mix(rim, edge, o), c.rgb / max(c.a, 0.001), c.a), max(o, far * rimA));
          #include <colorspace_fragment>
        }`})),this.quad.frustumCulled=!1,this.flat=new Er,this.flat.add(this.quad),this.flatCam=new gr(-1,1,1,-1,0,1),this.mask=new mr({colorWrite:!1}),this.ribbon=new mr({vertexColors:!0,transparent:!0,side:ir,depthWrite:!1}),this.figs={}}fig(t){if(this.figs[t])return this.figs[t];let e=window.CUBE_MODELS[t],r=new pn(e.kind,e.dim,e.joints);for(let i of e.parts)r.build(i,e.pal);return this.figs[t]=r}put(t,e,r){let i=this.quad.material.uniforms;i.t.value=t.texture,i.mode.value=e,r&&i.n.value.set(...r),this.gl.setRenderTarget(null),this.gl.render(this.flat,this.flatCam)}shoot(t,e,r,i,a,s,o,l,c,h){let{gl:d,turn:u,cam:m}=this,_=window.CUBE_MODELS[t],v=this.fig(t),p=_.moves&&_.moves[e],[f,E,A,b]=o;this.shown!==v&&(this.shown&&u.remove(this.shown.root),u.add(v.root),this.shown=v);let M=Math.max(1,a/_n/3.2);this.size!==M&&(this.size=M,this.key.position.set(-1.6,5,4).multiplyScalar(M),Object.assign(this.key.shadow.camera,{left:-2*M,right:2*M,top:2.4*M,bottom:-2*M,far:20*M}),this.key.shadow.camera.updateProjectionMatrix()),Object.assign(m,{left:(f-a/2)/_n,right:(f+A-a/2)/_n,top:(a/2-E)/_n,bottom:(a/2-E-b)/_n}),m.updateProjectionMatrix();let S=To(0,Math.cos(Eo),-Math.sin(Eo)),R=S.clone().multiplyScalar((a/2-s)/_n);m.up.copy(S),m.position.copy(R).add(To(0,Math.sin(Eo),Math.cos(Eo)).multiplyScalar(14)),m.lookAt(R),m.updateMatrixWorld(),v.root.rotation.z=h?Math.PI/2:0,v.root.position.set(h?.8:0,h?.2:0,0),u.rotation.y=-i,u.updateMatrixWorld(!0);let x=L=>{let z=p?mn(_.rest,p,L):_.rest;v.pose(z),v.scroll=/^use_(map|flame|blink)$/.test(e);for(let B of _.parts)B.use&&(v.mesh[B.id].visible=B.use.includes(e));for(let B of _.parts)B.mail&&(v.mesh[B.id].visible=e!=="bonearm"||z.bones>.5)};_.rest&&x(r),this.fx.draw(p&&p.fx,r,v,x,()=>rh(v,_.reach));let T=this.fx.look,C=this.quad.material.uniforms;if(Zr.mix.value=T.tint?T.tint.mix:0,T.tint&&(Zr.lo.value.set(T.tint.lo),Zr.hi.value.set(T.tint.hi)),C.rimA.value=T.rim?T.rim.a:0,C.rim.value.set(T.rim?T.rim.col:lh),C.r.value.set(.95*nt*_n/A,.95*nt*_n/b),(this.W!==l||this.H!==c)&&(d.setSize(this.W=l,this.H=c,!1),this.rt.setSize(l*ch,c*ch)),d.setRenderTarget(null),d.setClearColor(0,0),d.clear(),m.layers.set(0),d.shadowMap.autoUpdate=!0,this.pass(this.rt,this.scene),this.put(this.rt,0),d.shadowMap.autoUpdate=!1,this.fx.busy){let L=[Mi,this.fx.litMat];L.forEach(z=>z.colorWrite=!1),m.layers.enable(3),this.pass(this.rt,this.scene),L.forEach(z=>z.colorWrite=!0),this.put(this.rt,1)}if(p&&p.trail&&this.trail(_,v,p,r,A,b),this.off)return this.canvas.transferToImageBitmap();let D=document.createElement("canvas");return D.width=l,D.height=c,D.getContext("2d").drawImage(this.canvas,0,0),D}pass(t,e){this.gl.setRenderTarget(t),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(e,this.cam)}trail(t,e,r,i,a,s){let{joint:o,a:l,b:c,t:[h,d]}=r.trail;if(i<=h||i>=d)return;let u=60,m=40,_=[],v=[],p=[],f=Math.min(1,(d-i)/(d-h-40))**1.3,E=Math.max(h,Math.max(h,Math.min(i,h+60)-u)+(i-h)*.15),A=e.bone[o],b=this.turn.matrixWorld.clone().invert();for(let C=0;C<=m;C++){let D=C/m;e.pose(mn(t.rest,r,E+(Math.min(i,E+u*1.4)-E)*D)),e.root.updateMatrixWorld(!0);let L=A.localToWorld(To(0,l*nt,0)).applyMatrix4(b),z=A.localToWorld(To(0,c*nt,0)).applyMatrix4(b),B=L.clone().lerp(z,(.25+.75*D)*.8),k=Math.min(1,f*1.7)*Math.min(1,D*2.2);_.push(L.x,L.y,L.z,B.x,B.y,B.z),v.push(1,1,1,k,.6,.78,1,k*.85),C<m&&p.push(C*2,C*2+1,C*2+2,C*2+1,C*2+3,C*2+2)}let M=new Be;M.setAttribute("position",new Ie(_,3)),M.setAttribute("color",new Ie(v,4)),M.setIndex(p);let S=new ce(M,this.ribbon),R=new xe,x=new Er;R.rotation.copy(this.turn.rotation),R.add(S),x.add(R),e.pose(mn(t.rest,r,i));let T=[Math.round(a/3),Math.round(s/3)];this.small.setSize(...T),this.scene.overrideMaterial=this.mask,this.cam.layers.set(0),this.pass(this.small,this.scene),this.scene.overrideMaterial=null,this.gl.render(x,this.cam),this.put(this.small,2,T),M.dispose()}time(t){let e=this.gl.getContext(),r=()=>{let i=performance.now();return this.shoot(t,"idle",0,.74,240,36,[40,30,170,200],170,200),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),performance.now()-i};return r(),r(),Math.min(r(),r(),r())}};})();
