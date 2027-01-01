(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Zh=0,Kc=1,Jh=2;var ti=1,$h=2,Ia=3,xi=0,ke=1,jr=2,Rn=0,Pa=1,Je=2,Qc=3,tl=4,Kh=5;var zi=100,Qh=101,tu=102,eu=103,ru=104,nu=200,iu=201,au=202,su=203,el=204,rl=205,ou=206,cu=207,lu=208,hu=209,uu=210,du=211,fu=212,pu=213,mu=214,go=0,_o=1,yo=2,wa=3,bo=4,xo=5,vo=6,Mo=7,jo=0,gu=1,_u=2,vr=0,nl=1,il=2,al=3,sl=4,ol=5,cl=6,ll=7;var hl=300,vi=301,Vi=302,Yo=303,Xo=304,vs=306,pi=1e3,vn=1001,So=1002,Re=1003,yu=1004;var Ms=1005;var or=1006,Zo=1007;var Yr=1008;var Ar=1009,ul=1010,dl=1011,La=1012,Jo=1013,Vr=1014,Xr=1015,lr=1016,$o=1017,Ko=1018,Na=1020,fl=35902,pl=35899,ml=1021,gl=1022,Zr=1023,Mn=1026,Mi=1027,Qo=1028,t0=1029,Si=1030,e0=1031;var r0=1033,Ss=33776,ws=33777,Ts=33778,Es=33779,n0=35840,i0=35841,a0=35842,s0=35843,o0=36196,c0=37492,l0=37496,h0=37488,u0=37489,As=37490,d0=37491,f0=37808,p0=37809,m0=37810,g0=37811,_0=37812,y0=37813,b0=37814,x0=37815,v0=37816,M0=37817,S0=37818,w0=37819,T0=37820,E0=37821,A0=36492,R0=36494,C0=36495,B0=36283,I0=36284,Rs=36285,P0=36286;var is=2300,wo=2301,po=2302,Gc=2303,Hc=2400,Wc=2401,qc=2402;var bu=3200;var L0=0,xu=1,ei="",ze="srgb",as="srgb-linear",ss="linear",fe="srgb";var mo=7680;var vu=519,Mu=512,Su=513,wu=514,N0=515,Tu=516,Eu=517,D0=518,Au=519,_l=35044;var yl="300 es",ln=2e3,Ta=2001;function Gd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ru(){let i=os("canvas");return i.style.display="block",i}var Mh={},Ea=null;function cs(...i){let t="THREE."+i.shift();Ea?Ea("log",t,...i):console.log(t,...i)}function Cu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function kt(...i){i=Cu(i);let t="THREE."+i.shift();if(Ea)Ea("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=Cu(i);let t="THREE."+i.shift();if(Ea)Ea("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Oi(...i){let t=i.join(" ");t in Mh||(Mh[t]=!0,kt(...i))}function Bu(i,t,e){return new Promise(function(r,n){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:n();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:r()}}setTimeout(a,e)})}var Iu={[go]:_o,[yo]:vo,[bo]:Mo,[wa]:xo,[_o]:go,[vo]:yo,[Mo]:bo,[xo]:wa},Sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(e)===-1&&r[t].push(e)}hasEventListener(t,e){let r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(e)!==-1}removeEventListener(t,e){let r=this._listeners;if(r===void 0)return;let n=r[t];if(n!==void 0){let a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let r=e[t.type];if(r!==void 0){t.target=this;let n=r.slice(0);for(let a=0,s=n.length;a<s;a++)n[a].call(this,t);t.target=null}}},mr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,ls=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(mr[i&255]+mr[i>>8&255]+mr[i>>16&255]+mr[i>>24&255]+"-"+mr[t&255]+mr[t>>8&255]+"-"+mr[t>>16&15|64]+mr[t>>24&255]+"-"+mr[e&63|128]+mr[e>>8&255]+"-"+mr[e>>16&255]+mr[e>>24&255]+mr[r&255]+mr[r>>8&255]+mr[r>>16&255]+mr[r>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Wd(i,t){return(i%t+t)%t}function bc(i,t,e){return(1-e)*i+e*t}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Sl=class Sl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,r=this.y,n=t.elements;return this.x=n[0]*e+n[3]*r+n[6],this.y=n[1]*e+n[4]*r+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(se(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(se(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y;return e*e+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let r=Math.cos(e),n=Math.sin(e),a=this.x-t.x,s=this.y-t.y;return this.x=a*r-s*n+t.x,this.y=a*n+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sl.prototype.isVector2=!0;var zt=Sl,Oe=class{constructor(t=0,e=0,r=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=n}static slerpFlat(t,e,r,n,a,s,o){let l=r[n+0],c=r[n+1],h=r[n+2],d=r[n+3],u=a[s+0],f=a[s+1],g=a[s+2],_=a[s+3];if(d!==_||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*_;m<0&&(u=-u,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let w=Math.acos(m),R=Math.sin(w);p=Math.sin(p*w)/R,o=Math.sin(o*w)/R,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+_*o;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,r,n,a,s){let o=r[n],l=r[n+1],c=r[n+2],h=r[n+3],d=a[s],u=a[s+1],f=a[s+2],g=a[s+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,n){return this._x=t,this._y=e,this._z=r,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let r=t._x,n=t._y,a=t._z,s=t._order,o=Math.cos,l=Math.sin,c=o(r/2),h=o(n/2),d=o(a/2),u=l(r/2),f=l(n/2),g=l(a/2);switch(s){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let r=e/2,n=Math.sin(r);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,r=e[0],n=e[4],a=e[8],s=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=r+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-n)*f}else if(r>o&&r>d){let f=2*Math.sqrt(1+r-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+s)/f,this._z=(a+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-r-d);this._w=(a-c)/f,this._x=(n+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-r-o);this._w=(s-n)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let r=this.angleTo(t);if(r===0)return this;let n=Math.min(1,e/r);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let r=t._x,n=t._y,a=t._z,s=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=r*h+s*o+n*c-a*l,this._y=n*h+s*l+a*o-r*c,this._z=a*h+s*c+r*l-n*o,this._w=s*h-r*o-n*l-a*c,this._onChangeCallback(),this}slerp(t,e){let r=t._x,n=t._y,a=t._z,s=t._w,o=this.dot(t);o<0&&(r=-r,n=-n,a=-a,s=-s,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+r*e,this._y=this._y*l+n*e,this._z=this._z*l+a*e,this._w=this._w*l+s*e,this._onChangeCallback()}else this._x=this._x*l+r*e,this._y=this._y*l+n*e,this._z=this._z*l+a*e,this._w=this._w*l+s*e,this.normalize();return this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),n=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wl=class wl{constructor(t=0,e=0,r=0){this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*r+a[6]*n,this.y=a[1]*e+a[4]*r+a[7]*n,this.z=a[2]*e+a[5]*r+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,r=this.y,n=this.z,a=t.elements,s=1/(a[3]*e+a[7]*r+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*r+a[8]*n+a[12])*s,this.y=(a[1]*e+a[5]*r+a[9]*n+a[13])*s,this.z=(a[2]*e+a[6]*r+a[10]*n+a[14])*s,this}applyQuaternion(t){let e=this.x,r=this.y,n=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*n-o*r),h=2*(o*e-a*n),d=2*(a*r-s*e);return this.x=e+l*c+s*d-o*h,this.y=r+l*h+o*c-a*d,this.z=n+l*d+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*r+a[8]*n,this.y=a[1]*e+a[5]*r+a[9]*n,this.z=a[2]*e+a[6]*r+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(se(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let r=t.x,n=t.y,a=t.z,s=e.x,o=e.y,l=e.z;return this.x=n*l-a*o,this.y=a*s-r*l,this.z=r*o-n*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(se(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y,n=this.z-t.z;return e*e+r*r+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){let n=Math.sin(e)*t;return this.x=n*Math.sin(r),this.y=Math.cos(e)*t,this.z=n*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wl.prototype.isVector3=!0;var W=wl,xc=new W,Sh=new Oe,Tl=class Tl{constructor(t,e,r,n,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,n,a,s,o,l,c)}set(t,e,r,n,a,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,n=e.elements,a=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],d=r[7],u=r[2],f=r[5],g=r[8],_=n[0],m=n[3],p=n[6],w=n[1],R=n[4],b=n[7],S=n[2],v=n[5],E=n[8];return a[0]=s*_+o*w+l*S,a[3]=s*m+o*R+l*v,a[6]=s*p+o*b+l*E,a[1]=c*_+h*w+d*S,a[4]=c*m+h*R+d*v,a[7]=c*p+h*b+d*E,a[2]=u*_+f*w+g*S,a[5]=u*m+f*R+g*v,a[8]=u*p+f*b+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*s*h-e*o*c-r*a*h+r*o*l+n*a*c-n*s*l}invert(){let t=this.elements,e=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,u=o*l-h*a,f=c*a-s*l,g=e*d+r*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(n*c-h*r)*_,t[2]=(o*r-n*s)*_,t[3]=u*_,t[4]=(h*e-n*l)*_,t[5]=(n*a-o*e)*_,t[6]=f*_,t[7]=(r*l-c*e)*_,t[8]=(s*e-r*a)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,n,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-n*c,n*l,-n*(-c*s+l*o)+o+e,0,0,1),this}scale(t,e){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,r=t.elements;for(let n=0;n<9;n++)if(e[n]!==r[n])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Tl.prototype.isMatrix3=!0;var Gt=Tl,vc=new Gt,wh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===fe&&(n.r=Xn(n.r),n.g=Xn(n.g),n.b=Xn(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===fe&&(n.r=Sa(n.r),n.g=Sa(n.g),n.b=Sa(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ei?ss:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return Oi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return Oi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(n,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[as]:{primaries:t,whitePoint:r,transfer:ss,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:fe,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var ae=qd();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var aa,To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{aa===void 0&&(aa=os("canvas")),aa.width=t.width,aa.height=t.height;let n=aa.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),r=aa}return r.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=os("canvas");e.width=t.width,e.height=t.height;let r=e.getContext("2d");r.drawImage(t,0,0,t.width,t.height);let n=r.getImageData(0,0,t.width,t.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=Xn(a[s]/255)*255;return r.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let r=0;r<e.length;r++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[r]=Math.floor(Xn(e[r]/255)*255):e[r]=Xn(e[r]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jd=0,Aa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let r={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(Mc(n[s].image)):a.push(Mc(n[s]))}else a=Mc(n);r.url=a}return e||(t.images[this.uuid]=r),r}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var Yd=0,Sc=new W,xr=class i extends Sn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,r=vn,n=vn,a=or,s=Yr,o=Zr,l=Ar,c=i.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=fi(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let r=t[e];if(r===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),e||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pi:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pi:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xr.DEFAULT_IMAGE=null;xr.DEFAULT_MAPPING=hl;xr.DEFAULT_ANISOTROPY=1;var El=class El{constructor(t=0,e=0,r=0,n=1){this.x=t,this.y=e,this.z=r,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,r,n){return this.x=t,this.y=e,this.z=r,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,r=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*e+s[4]*r+s[8]*n+s[12]*a,this.y=s[1]*e+s[5]*r+s[9]*n+s[13]*a,this.z=s[2]*e+s[6]*r+s[10]*n+s[14]*a,this.w=s[3]*e+s[7]*r+s[11]*n+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,r,n,a,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,b=(f+1)/2,S=(p+1)/2,v=(h+u)/4,E=(d+_)/4,y=(g+m)/4;return R>b&&R>S?R<.01?(r=0,n=.707106781,a=.707106781):(r=Math.sqrt(R),n=v/r,a=E/r):b>S?b<.01?(r=.707106781,n=0,a=.707106781):(n=Math.sqrt(b),r=v/n,a=y/n):S<.01?(r=.707106781,n=.707106781,a=0):(a=Math.sqrt(S),r=E/a,n=y/a),this.set(r,n,a,e),this}let w=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-_)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(se(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this.w=t.w+(e.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};El.prototype.isVector4=!0;var De=El,Eo=class extends Sn{constructor(t=1,e=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:or,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=r.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let n={width:t,height:e,depth:r.depth},a=new xr(n),s=r.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:or,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,r=1){if(this.width!==t||this.height!==e||this.depth!==r){this.width=t,this.height=e,this.depth=r;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=r,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,r=t.textures.length;e<r;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Aa(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Eo{constructor(t=1,e=1,r={}){super(t,e,r),this.isWebGLRenderTarget=!0}},hs=class extends xr{constructor(t=null,e=1,r=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:r,depth:n},this.magFilter=Re,this.minFilter=Re,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends xr{constructor(t=null,e=1,r=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:r,depth:n},this.magFilter=Re,this.minFilter=Re,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qo=class qo{constructor(t,e,r,n,a,s,o,l,c,h,d,u,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,r,n,a,s,o,l,c,h,d,u,f,g,_,m)}set(t,e,r,n,a,s,o,l,c,h,d,u,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=r,p[12]=n,p[1]=a,p[5]=s,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qo().fromArray(this.elements)}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],e[9]=r[9],e[10]=r[10],e[11]=r[11],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],this}copyPosition(t){let e=this.elements,r=t.elements;return e[12]=r[12],e[13]=r[13],e[14]=r[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,r){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,e,r){return this.set(t.x,e.x,r.x,0,t.y,e.y,r.y,0,t.z,e.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,r=t.elements,n=1/sa.setFromMatrixColumn(t,0).length(),a=1/sa.setFromMatrixColumn(t,1).length(),s=1/sa.setFromMatrixColumn(t,2).length();return e[0]=r[0]*n,e[1]=r[1]*n,e[2]=r[2]*n,e[3]=0,e[4]=r[4]*a,e[5]=r[5]*a,e[6]=r[6]*a,e[7]=0,e[8]=r[8]*s,e[9]=r[9]*s,e[10]=r[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,r=t.x,n=t.y,a=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let u=s*h,f=s*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=s*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=s*c,e[1]=s*d,e[5]=s*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=s*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-s*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=s*h,e[9]=_-u*o,e[2]=-s*c,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){let u=s*h,f=s*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){let u=s*l,f=s*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=s*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=s*l,f=s*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=s*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xd,t,Zd)}lookAt(t,e,r){let n=this.elements;return Nr.subVectors(t,e),Nr.lengthSq()===0&&(Nr.z=1),Nr.normalize(),ci.crossVectors(r,Nr),ci.lengthSq()===0&&(Math.abs(r.z)===1?Nr.x+=1e-4:Nr.z+=1e-4,Nr.normalize(),ci.crossVectors(r,Nr)),ci.normalize(),Gs.crossVectors(Nr,ci),n[0]=ci.x,n[4]=Gs.x,n[8]=Nr.x,n[1]=ci.y,n[5]=Gs.y,n[9]=Nr.y,n[2]=ci.z,n[6]=Gs.z,n[10]=Nr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,n=e.elements,a=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],d=r[5],u=r[9],f=r[13],g=r[2],_=r[6],m=r[10],p=r[14],w=r[3],R=r[7],b=r[11],S=r[15],v=n[0],E=n[4],y=n[8],A=n[12],I=n[1],D=n[5],P=n[9],U=n[13],C=n[2],N=n[6],V=n[10],G=n[14],K=n[3],z=n[7],j=n[11],$=n[15];return a[0]=s*v+o*I+l*C+c*K,a[4]=s*E+o*D+l*N+c*z,a[8]=s*y+o*P+l*V+c*j,a[12]=s*A+o*U+l*G+c*$,a[1]=h*v+d*I+u*C+f*K,a[5]=h*E+d*D+u*N+f*z,a[9]=h*y+d*P+u*V+f*j,a[13]=h*A+d*U+u*G+f*$,a[2]=g*v+_*I+m*C+p*K,a[6]=g*E+_*D+m*N+p*z,a[10]=g*y+_*P+m*V+p*j,a[14]=g*A+_*U+m*G+p*$,a[3]=w*v+R*I+b*C+S*K,a[7]=w*E+R*D+b*N+S*z,a[11]=w*y+R*P+b*V+S*j,a[15]=w*A+R*U+b*G+S*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[4],n=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15],w=l*f-c*u,R=o*f-c*d,b=o*u-l*d,S=s*f-c*h,v=s*u-l*h,E=s*d-o*h;return e*(_*w-m*R+p*b)-r*(g*w-m*S+p*v)+n*(g*R-_*S+p*E)-a*(g*b-_*v+m*E)}determinantAffine(){let t=this.elements,e=t[0],r=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(s*h-o*c)-r*(a*h-o*l)+n*(a*c-s*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,r){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=r),this}invert(){let t=this.elements,e=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=e*o-r*s,R=e*l-n*s,b=e*c-a*s,S=r*l-n*o,v=r*c-a*o,E=n*c-a*l,y=h*_-d*g,A=h*m-u*g,I=h*p-f*g,D=d*m-u*_,P=d*p-f*_,U=u*p-f*m,C=w*U-R*P+b*D+S*I-v*A+E*y;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return t[0]=(o*U-l*P+c*D)*N,t[1]=(n*P-r*U-a*D)*N,t[2]=(_*E-m*v+p*S)*N,t[3]=(u*v-d*E-f*S)*N,t[4]=(l*I-s*U-c*A)*N,t[5]=(e*U-n*I+a*A)*N,t[6]=(m*b-g*E-p*R)*N,t[7]=(h*E-u*b+f*R)*N,t[8]=(s*P-o*I+c*y)*N,t[9]=(r*I-e*P-a*y)*N,t[10]=(g*v-_*b+p*w)*N,t[11]=(d*b-h*v-f*w)*N,t[12]=(o*A-s*D-l*y)*N,t[13]=(e*D-r*A+n*y)*N,t[14]=(_*R-g*S-m*w)*N,t[15]=(h*S-d*R+u*w)*N,this}scale(t){let e=this.elements,r=t.x,n=t.y,a=t.z;return e[0]*=r,e[4]*=n,e[8]*=a,e[1]*=r,e[5]*=n,e[9]*=a,e[2]*=r,e[6]*=n,e[10]*=a,e[3]*=r,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,r,n))}makeTranslation(t,e,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,r,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,e,-r,0,0,r,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,0,r,0,0,1,0,0,-r,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,0,r,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let r=Math.cos(e),n=Math.sin(e),a=1-r,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+r,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+r,h*l-n*s,0,c*l-n*o,h*l+n*s,a*l*l+r,0,0,0,0,1),this}makeScale(t,e,r){return this.set(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,e,r,n,a,s){return this.set(1,r,a,0,t,1,s,0,e,n,1,0,0,0,0,1),this}compose(t,e,r){let n=this.elements,a=e._x,s=e._y,o=e._z,l=e._w,c=a+a,h=s+s,d=o+o,u=a*c,f=a*h,g=a*d,_=s*h,m=s*d,p=o*d,w=l*c,R=l*h,b=l*d,S=r.x,v=r.y,E=r.z;return n[0]=(1-(_+p))*S,n[1]=(f+b)*S,n[2]=(g-R)*S,n[3]=0,n[4]=(f-b)*v,n[5]=(1-(u+p))*v,n[6]=(m+w)*v,n[7]=0,n[8]=(g+R)*E,n[9]=(m-w)*E,n[10]=(1-(u+_))*E,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,r){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let a=this.determinantAffine();if(a===0)return r.set(1,1,1),e.identity(),this;let s=sa.set(n[0],n[1],n[2]).length(),o=sa.set(n[4],n[5],n[6]).length(),l=sa.set(n[8],n[9],n[10]).length();a<0&&(s=-s),an.copy(this);let c=1/s,h=1/o,d=1/l;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=d,an.elements[9]*=d,an.elements[10]*=d,e.setFromRotationMatrix(an),r.x=s,r.y=o,r.z=l,this}makePerspective(t,e,r,n,a,s,o=ln,l=!1){let c=this.elements,h=2*a/(e-t),d=2*a/(r-n),u=(e+t)/(e-t),f=(r+n)/(r-n),g,_;if(l)g=a/(s-a),_=s*a/(s-a);else if(o===ln)g=-(s+a)/(s-a),_=-2*s*a/(s-a);else if(o===Ta)g=-s/(s-a),_=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,r,n,a,s,o=ln,l=!1){let c=this.elements,h=2/(e-t),d=2/(r-n),u=-(e+t)/(e-t),f=-(r+n)/(r-n),g,_;if(l)g=1/(s-a),_=s/(s-a);else if(o===ln)g=-2/(s-a),_=-(s+a)/(s-a);else if(o===Ta)g=-1/(s-a),_=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,r=t.elements;for(let n=0;n<16;n++)if(e[n]!==r[n])return!1;return!0}fromArray(t,e=0){for(let r=0;r<16;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t[e+9]=r[9],t[e+10]=r[10],t[e+11]=r[11],t[e+12]=r[12],t[e+13]=r[13],t[e+14]=r[14],t[e+15]=r[15],t}};qo.prototype.isMatrix4=!0;var Yt=qo,sa=new W,an=new Yt,Xd=new W(0,0,0),Zd=new W(1,1,1),ci=new W,Gs=new W,Nr=new W,Eh=new Yt,Ah=new Oe,Ur=class i{constructor(t=0,e=0,r=0,n=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=r,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,r,n=this._order){return this._x=t,this._y=e,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,r=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,r){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,e,r)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ur.DEFAULT_ORDER="XYZ";var us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jd=0,Rh=new W,oa=new Oe,Gn=new Yt,Hs=new W,Za=new W,$d=new W,Kd=new Oe,Ch=new W(1,0,0),Bh=new W(0,1,0),Ih=new W(0,0,1),Ph={type:"added"},Qd={type:"removed"},ca={type:"childadded",child:null},wc={type:"childremoved",child:null},Ze=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Ur,r=new Oe,n=new W(1,1,1);function a(){r.setFromEuler(e,!1)}function s(){e.setFromQuaternion(r,void 0,!1)}e._onChange(a),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Gt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.multiply(oa),this}rotateOnWorldAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.premultiply(oa),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Bh,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,e){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Bh,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,r){t.isVector3?Hs.copy(t):Hs.set(t,e,r);let n=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Za,Hs,this.up):Gn.lookAt(Hs,Za,this.up),this.quaternion.setFromRotationMatrix(Gn),n&&(Gn.extractRotation(n.matrixWorld),oa.setFromRotationMatrix(Gn),this.quaternion.premultiply(oa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),ca.child=t,this.dispatchEvent(ca),ca.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),wc.child=t,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),ca.child=t,this.dispatchEvent(ca),ca.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let r=0,n=this.children.length;r<n;r++){let s=this.children[r].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,r=[]){this[t]===e&&r.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,e,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let r=0,n=e.length;r<n;r++)e[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let r=0,n=e.length;r<n;r++)e[r].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,r=t.y,n=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*r-a[8]*n,a[13]+=r-a[1]*e-a[5]*r-a[9]*n,a[14]+=n-a[2]*e-a[6]*r-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let r=0,n=e.length;r<n;r++)e[r].updateMatrixWorld(t)}updateWorldMatrix(t,e,r=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),e===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let e=t===void 0||typeof t=="string",r={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(e){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),u=s(t.skeletons),f=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),f.length>0&&(r.animations=f),g.length>0&&(r.nodes=g)}return r.object=n,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let r=0;r<t.children.length;r++){let n=t.children[r];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new W(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},tf={type:"move"},Ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let r of t.hand.values())this._getHandJoint(e,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,r){let n=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){s=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,r),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,r),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,r),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let r=new jt;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[e.jointName]=r,t.add(r)}return t.joints[e.jointName]}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var St=class{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,r,n=ae.workingColorSpace){return this.r=t,this.g=e,this.b=r,ae.colorSpaceToWorking(this,n),this}setHSL(t,e,r,n=ae.workingColorSpace){if(t=Wd(t,1),e=se(e,0,1),r=se(r,0,1),e===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+e):r+e-r*e,s=2*r-a;this.r=Tc(s,a,t+1/3),this.g=Tc(s,a,t),this.b=Tc(s,a,t-1/3)}return ae.colorSpaceToWorking(this,n),this}setStyle(t,e=ze){function r(a){a!==void 0&&parseFloat(a)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(a,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let r=Pu[t.toLowerCase()];return r!==void 0?this.setHex(r,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=Sa(t.r),this.g=Sa(t.g),this.b=Sa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ae.workingToColorSpace(gr.copy(this),t),Math.round(se(gr.r*255,0,255))*65536+Math.round(se(gr.g*255,0,255))*256+Math.round(se(gr.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(gr.copy(this),e);let r=gr.r,n=gr.g,a=gr.b,s=Math.max(r,n,a),o=Math.min(r,n,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let d=s-o;switch(c=h<=.5?d/(s+o):d/(2-s-o),s){case r:l=(n-a)/d+(n<a?6:0);break;case n:l=(a-r)/d+2;break;case a:l=(r-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(gr.copy(this),e),t.r=gr.r,t.g=gr.g,t.b=gr.b,t}getStyle(t=ze){ae.workingToColorSpace(gr.copy(this),t);let e=gr.r,r=gr.g,n=gr.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(n*255)})`}offsetHSL(t,e,r){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Ws);let r=bc(li.h,Ws.h,e),n=bc(li.s,Ws.s,e),a=bc(li.l,Ws.l,e);return this.setHSL(r,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,r=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*r+a[6]*n,this.g=a[1]*e+a[4]*r+a[7]*n,this.b=a[2]*e+a[5]*r+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gr=new St;St.NAMES=Pu;var Zn=class i{constructor(t,e=1,r=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=r}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hn=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ur,this.environmentIntensity=1,this.environmentRotation=new Ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},sn=new W,Hn=new W,Ec=new W,Wn=new W,la=new W,ha=new W,Lh=new W,Ac=new W,Rc=new W,Cc=new W,Bc=new De,Ic=new De,Pc=new De,Yn=class i{constructor(t=new W,e=new W,r=new W){this.a=t,this.b=e,this.c=r}static getNormal(t,e,r,n){n.subVectors(r,e),sn.subVectors(t,e),n.cross(sn);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,r,n,a){sn.subVectors(n,e),Hn.subVectors(r,e),Ec.subVectors(t,e);let s=sn.dot(sn),o=sn.dot(Hn),l=sn.dot(Ec),c=Hn.dot(Hn),h=Hn.dot(Ec),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(s*h-o*l)*u;return a.set(1-f-g,g,f)}static containsPoint(t,e,r,n){return this.getBarycoord(t,e,r,n,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,r,n,a,s,o,l){return this.getBarycoord(t,e,r,n,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Wn.x),l.addScaledVector(s,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(t,e,r,n,a,s){return Bc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Bc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,r),Pc.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(Bc,a.x),s.addScaledVector(Ic,a.y),s.addScaledVector(Pc,a.z),s}static isFrontFacing(t,e,r,n){return sn.subVectors(r,e),Hn.subVectors(t,e),sn.cross(Hn).dot(n)<0}set(t,e,r){return this.a.copy(t),this.b.copy(e),this.c.copy(r),this}setFromPointsAndIndices(t,e,r,n){return this.a.copy(t[e]),this.b.copy(t[r]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,r,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),sn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,r,n,a){return i.getInterpolation(t,this.a,this.b,this.c,e,r,n,a)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let r=this.a,n=this.b,a=this.c,s,o;la.subVectors(n,r),ha.subVectors(a,r),Ac.subVectors(t,r);let l=la.dot(Ac),c=ha.dot(Ac);if(l<=0&&c<=0)return e.copy(r);Rc.subVectors(t,n);let h=la.dot(Rc),d=ha.dot(Rc);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),e.copy(r).addScaledVector(la,s);Cc.subVectors(t,a);let f=la.dot(Cc),g=ha.dot(Cc);if(g>=0&&f<=g)return e.copy(a);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(r).addScaledVector(ha,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Lh.subVectors(a,n),o=(d-h)/(d-h+(f-g)),e.copy(n).addScaledVector(Lh,o);let p=1/(m+_+u);return s=_*p,o=u*p,e.copy(r).addScaledVector(la,s).addScaledVector(ha,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,r=t.count;e<r;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let r=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let r=t.geometry;if(r!==void 0){let a=r.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,on):on.fromBufferAttribute(a,s),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qs.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),qs.copy(r.boundingBox)),qs.applyMatrix4(t.matrixWorld),this.union(qs)}let n=t.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,r;return t.normal.x>0?(e=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),e<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ja),js.subVectors(this.max,Ja),ua.subVectors(t.a,Ja),da.subVectors(t.b,Ja),fa.subVectors(t.c,Ja),hi.subVectors(da,ua),ui.subVectors(fa,da),Ni.subVectors(ua,fa);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ni.z,Ni.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ni.z,0,-Ni.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ni.y,Ni.x,0];return!Lc(e,ua,da,fa,js)||(e=[1,0,0,0,1,0,0,0,1],!Lc(e,ua,da,fa,js))?!1:(Ys.crossVectors(hi,ui),e=[Ys.x,Ys.y,Ys.z],Lc(e,ua,da,fa,js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qn=[new W,new W,new W,new W,new W,new W,new W,new W],on=new W,qs=new wn,ua=new W,da=new W,fa=new W,hi=new W,ui=new W,Ni=new W,Ja=new W,js=new W,Ys=new W,Di=new W;function Lc(i,t,e,r,n){for(let a=0,s=i.length-3;a<=s;a+=3){Di.fromArray(i,a);let o=n.x*Math.abs(Di.x)+n.y*Math.abs(Di.y)+n.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=r.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var je=new W,Xs=new zt,ef=0,ge=class extends Sn{constructor(t,e,r=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ef++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=r,this.usage=_l,this.updateRanges=[],this.gpuType=Xr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,r){t*=this.itemSize,r*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[r+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,r=this.count;e<r;e++)Xs.fromBufferAttribute(this,e),Xs.applyMatrix3(t),this.setXY(e,Xs.x,Xs.y);else if(this.itemSize===3)for(let e=0,r=this.count;e<r;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,r=this.count;e<r;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let r=this.array[t*this.itemSize+e];return this.normalized&&(r=xn(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=ve(r,this.array)),this.array[t*this.itemSize+e]=r,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=r,this}setXYZ(t,e,r,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),r=ve(r,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=n,this}setXYZW(t,e,r,n,a){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),r=ve(r,this.array),n=ve(n,this.array),a=ve(a,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ds=class extends ge{constructor(t,e,r){super(new Uint16Array(t),e,r)}};var fs=class extends ge{constructor(t,e,r){super(new Uint32Array(t),e,r)}};var Ye=class extends ge{constructor(t,e,r){super(new Float32Array(t),e,r)}},rf=new wn,$a=new W,Nc=new W,Jn=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let r=this.center;e!==void 0?r.copy(e):rf.setFromPoints(t).getCenter(r);let n=0;for(let a=0,s=t.length;a<s;a++)n=Math.max(n,r.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let r=this.center.distanceToSquared(t);return e.copy(t),r>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$a.subVectors(t,this.center);let e=$a.lengthSq();if(e>this.radius*this.radius){let r=Math.sqrt(e),n=(r-this.radius)*.5;this.center.addScaledVector($a,n/r),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($a.copy(t.center).add(Nc)),this.expandByPoint($a.copy(t.center).sub(Nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nf=0,qr=new Yt,Dc=new Ze,pa=new W,Dr=new wn,Ka=new wn,nr=new W,_e=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gd(t)?fs:ds)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,r=0){this.groups.push({start:t,count:e,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new Gt().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qr.makeRotationFromQuaternion(t),this.applyMatrix4(qr),this}rotateX(t){return qr.makeRotationX(t),this.applyMatrix4(qr),this}rotateY(t){return qr.makeRotationY(t),this.applyMatrix4(qr),this}rotateZ(t){return qr.makeRotationZ(t),this.applyMatrix4(qr),this}translate(t,e,r){return qr.makeTranslation(t,e,r),this.applyMatrix4(qr),this}scale(t,e,r){return qr.makeScale(t,e,r),this.applyMatrix4(qr),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let r=[];for(let n=0,a=t.length;n<a;n++){let s=t[n];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ye(r,3))}else{let r=Math.min(t.length,e.count);for(let n=0;n<r;n++){let a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let r=0,n=e.length;r<n;r++){let a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(nr.addVectors(this.boundingBox.min,Dr.min),this.boundingBox.expandByPoint(nr),nr.addVectors(this.boundingBox.max,Dr.max),this.boundingBox.expandByPoint(nr)):(this.boundingBox.expandByPoint(Dr.min),this.boundingBox.expandByPoint(Dr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let r=this.boundingSphere.center;if(Dr.setFromBufferAttribute(t),e)for(let a=0,s=e.length;a<s;a++){let o=e[a];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(nr.addVectors(Dr.min,Ka.min),Dr.expandByPoint(nr),nr.addVectors(Dr.max,Ka.max),Dr.expandByPoint(nr)):(Dr.expandByPoint(Ka.min),Dr.expandByPoint(Ka.max))}Dr.getCenter(r);let n=0;for(let a=0,s=t.count;a<s;a++)nr.fromBufferAttribute(t,a),n=Math.max(n,r.distanceToSquared(nr));if(e)for(let a=0,s=e.length;a<s;a++){let o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nr.fromBufferAttribute(o,c),l&&(pa.fromBufferAttribute(t,c),nr.add(pa)),n=Math.max(n,r.distanceToSquared(nr))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=e.position,n=e.normal,a=e.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new ge(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[];for(let y=0;y<r.count;y++)o[y]=new W,l[y]=new W;let c=new W,h=new W,d=new W,u=new zt,f=new zt,g=new zt,_=new W,m=new W;function p(y,A,I){c.fromBufferAttribute(r,y),h.fromBufferAttribute(r,A),d.fromBufferAttribute(r,I),u.fromBufferAttribute(a,y),f.fromBufferAttribute(a,A),g.fromBufferAttribute(a,I),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),o[y].add(_),o[A].add(_),o[I].add(_),l[y].add(m),l[A].add(m),l[I].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let y=0,A=w.length;y<A;++y){let I=w[y],D=I.start,P=I.count;for(let U=D,C=D+P;U<C;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let R=new W,b=new W,S=new W,v=new W;function E(y){S.fromBufferAttribute(n,y),v.copy(S);let A=o[y];R.copy(A),R.sub(S.multiplyScalar(S.dot(A))).normalize(),b.crossVectors(v,A);let D=b.dot(l[y])<0?-1:1;s.setXYZW(y,R.x,R.y,R.z,D)}for(let y=0,A=w.length;y<A;++y){let I=w[y],D=I.start,P=I.count;for(let U=D,C=D+P;U<C;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==e.count)r=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",r);else for(let u=0,f=r.count;u<f;u++)r.setXYZ(u,0,0,0);let n=new W,a=new W,s=new W,o=new W,l=new W,c=new W,h=new W,d=new W;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),a.fromBufferAttribute(e,_),s.fromBufferAttribute(e,m),h.subVectors(s,a),d.subVectors(n,a),h.cross(d),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,_),c.fromBufferAttribute(r,m),o.add(h),l.add(h),c.add(h),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),s.fromBufferAttribute(e,u+2),h.subVectors(s,a),d.subVectors(n,a),h.cross(d),r.setXYZ(u+0,h.x,h.y,h.z),r.setXYZ(u+1,h.x,h.y,h.z),r.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,r=t.count;e<r;e++)nr.fromBufferAttribute(t,e),nr.normalize(),t.setXYZ(e,nr.x,nr.y,nr.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new ge(u,h,d)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,r=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,r);e.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,r);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ro=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,r){t*=this.stride,r*=e.stride;for(let n=0,a=this.stride;n<a;n++)this.array[t+n]=e.array[r+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(e,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},br=new W,ps=class i{constructor(t,e,r,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=r,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,r=this.data.count;e<r;e++)br.fromBufferAttribute(this,e),br.applyMatrix4(t),this.setXYZ(e,br.x,br.y,br.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)br.fromBufferAttribute(this,e),br.applyNormalMatrix(t),this.setXYZ(e,br.x,br.y,br.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)br.fromBufferAttribute(this,e),br.transformDirection(t),this.setXYZ(e,br.x,br.y,br.z);return this}getComponent(t,e){let r=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(r=xn(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=ve(r,this.array)),this.data.array[t*this.data.stride+this.offset+e]=r,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xn(e,this.array)),e}setXY(t,e,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=r,this}setXYZ(t,e,r,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),r=ve(r,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=r,this.data.array[t+2]=n,this}setXYZW(t,e,r,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),r=ve(r,this.array),n=ve(n,this.array),a=ve(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=r,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){cs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){cs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Uc=new W,af=new W,sf=new Gt,cn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,r,n){return this.normal.set(t,e,r),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,r){let n=Uc.subVectors(r,e).cross(af.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,r=!0){let n=t.delta(Uc),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/a;return r===!0&&(s<0||s>1)?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return e<0&&r>0||r<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let r=e||sf.getNormalMatrix(t),n=this.coplanarPoint(Uc).applyMatrix4(t),a=this.normal.applyMatrix3(r).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},of=0,Tn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Pa,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=rl,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let r=t[e];if(r===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(r):n&&n.isVector2&&r&&r.isVector2||n&&n.isEuler&&r&&r.isEuler||n&&n.isVector3&&r&&r.isVector3?n.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function n(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(e){let a=n(t.textures),s=n(t.images);a.length>0&&(r.textures=a),s.length>0&&(r.images=s)}return r}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(r=>new cn().fromJSON(r))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new zt().fromArray(r)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,r=null;if(e!==null){let n=e.length;r=new Array(n);for(let a=0;a!==n;++a)r[a]=e[a].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Tr=class extends Tn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ma,Qa=new W,ga=new W,_a=new W,ya=new zt,ts=new zt,Lu=new Yt,Zs=new W,es=new W,Js=new W,Nh=new zt,Fc=new zt,Dh=new zt,Fr=class extends Ze{constructor(t=new Tr){if(super(),this.isSprite=!0,this.type="Sprite",ma===void 0){ma=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Ro(e,5);ma.setIndex([0,1,2,0,2,3]),ma.setAttribute("position",new ps(r,3,0,!1)),ma.setAttribute("uv",new ps(r,2,3,!1))}this.geometry=ma,this.material=t,this.center=new zt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ga.setFromMatrixScale(this.matrixWorld),Lu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_a.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ga.multiplyScalar(-_a.z);let r=this.material.rotation,n,a;r!==0&&(a=Math.cos(r),n=Math.sin(r));let s=this.center;$s(Zs.set(-.5,-.5,0),_a,s,ga,n,a),$s(es.set(.5,-.5,0),_a,s,ga,n,a),$s(Js.set(.5,.5,0),_a,s,ga,n,a),Nh.set(0,0),Fc.set(1,0),Dh.set(1,1);let o=t.ray.intersectTriangle(Zs,es,Js,!1,Qa);if(o===null&&($s(es.set(-.5,.5,0),_a,s,ga,n,a),Fc.set(0,1),o=t.ray.intersectTriangle(Zs,Js,es,!1,Qa),o===null))return;let l=t.ray.origin.distanceTo(Qa);l<t.near||l>t.far||e.push({distance:l,point:Qa.clone(),uv:Yn.getInterpolation(Qa,Zs,es,Js,Nh,Fc,Dh,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function $s(i,t,e,r,n,a){ya.subVectors(i,e).addScalar(.5).multiply(r),n!==void 0?(ts.x=a*ya.x-n*ya.y,ts.y=n*ya.x+a*ya.y):ts.copy(ya),i.copy(t),i.x+=ts.x,i.y+=ts.y,i.applyMatrix4(Lu)}var jn=new W,Oc=new W,Ks=new W,Qs=new W,ms=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let r=e.dot(this.direction);return r<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,r,n){Oc.copy(t).add(e).multiplyScalar(.5),Ks.copy(e).sub(t).normalize(),Qs.copy(this.origin).sub(Oc);let a=t.distanceTo(e)*.5,s=-this.direction.dot(Ks),o=Qs.dot(this.direction),l=-Qs.dot(Ks),c=Qs.lengthSq(),h=Math.abs(1-s*s),d,u,f,g;if(h>0)if(d=s*l-o,u=s*o-l,g=a*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+s*u+2*o)+u*(s*d+u+2*l)+c}else u=a,d=Math.max(0,-(s*u+o)),f=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(s*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-s*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(d=Math.max(0,-(s*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c);else u=s>0?-a:a,d=Math.max(0,-(s*u+o)),f=-d*d+u*(u+2*l)+c;return r&&r.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Oc).addScaledVector(Ks,u),f}intersectSphere(t,e){if(t.radius<0)return null;jn.subVectors(t.center,this.origin);let r=jn.dot(this.direction),n=jn.dot(jn)-r*r,a=t.radius*t.radius;if(n>a)return null;let s=Math.sqrt(a-n),o=r-s,l=r+s;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(t.normal)+t.constant)/e;return r>=0?r:null}intersectPlane(t,e){let r=this.distanceToPlane(t);return r===null?null:this.at(r,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let r,n,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(r=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(r=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,s=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,s=(t.min.y-u.y)*h),r>s||a>n||((a>r||isNaN(r))&&(r=a),(s<n||isNaN(n))&&(n=s),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),r>l||o>n)||((o>r||r!==r)&&(r=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(r>=0?r:n,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,r,n,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-s.x,u=t.y-s.y,f=t.z-s.z,g=e.x-s.x,_=e.y-s.y,m=e.z-s.z,p=r.x-s.x,w=r.y-s.y,R=r.z-s.z,b=Math.abs(l),S=Math.abs(c),v=Math.abs(h),E,y,A,I,D,P,U,C,N,V,G,K;if(b>=S&&b>=v?(A=l,P=d,N=g,K=p,l>=0?(E=c,y=h,I=u,D=f,U=_,C=m,V=w,G=R):(E=h,y=c,I=f,D=u,U=m,C=_,V=R,G=w)):S>=v?(A=c,P=u,N=_,K=w,c>=0?(E=h,y=l,I=f,D=d,U=m,C=g,V=R,G=p):(E=l,y=h,I=d,D=f,U=g,C=m,V=p,G=R)):(A=h,P=f,N=m,K=R,h>=0?(E=l,y=c,I=d,D=u,U=g,C=_,V=p,G=w):(E=c,y=l,I=u,D=d,U=_,C=g,V=w,G=p)),A===0)return null;let z=E/A,j=y/A,$=1/A,ut=I-z*P,ct=D-j*P,Ht=U-z*N,Ut=C-j*N,ee=V-z*K,tt=G-j*K,at=ee*Ut-tt*Ht,Et=ut*tt-ct*ee,Wt=Ht*ct-Ut*ut;if(n){if(at<0||Et<0||Wt<0)return null}else if((at<0||Et<0||Wt<0)&&(at>0||Et>0||Wt>0))return null;let wt=at+Et+Wt;if(wt===0)return null;let Kt=$*(at*P+Et*N+Wt*K);return(wt>0?Kt<0:Kt>0)?null:this.at(Kt/wt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class extends Tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uh=new Yt,Ui=new ms,to=new Jn,Fh=new W,eo=new W,ro=new W,no=new W,kc=new W,io=new W,Oh=new W,ao=new W,Dt=class extends Ze{constructor(t=new _e,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let n=e[r[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=n.length;a<s;a++){let o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){let r=this.geometry,n=r.attributes.position,a=r.morphAttributes.position,s=r.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(a&&o){io.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(kc.fromBufferAttribute(d,t),s?io.addScaledVector(kc,h):io.addScaledVector(kc.sub(e),h))}e.add(io)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let r=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),to.copy(r.boundingSphere),to.applyMatrix4(a),Ui.copy(t.ray).recast(t.near),!(to.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(to,Fh)===null||Ui.origin.distanceToSquared(Fh)>(t.far-t.near)**2))&&(Uh.copy(a).invert(),Ui.copy(t.ray).applyMatrix4(Uh),!(r.boundingBox!==null&&Ui.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,r){let n,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=s[m.materialIndex],w=Math.max(m.start,f.start),R=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,S=R;b<S;b+=3){let v=o.getX(b),E=o.getX(b+1),y=o.getX(b+2);n=so(this,p,t,r,c,h,d,v,E,y),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let w=o.getX(m),R=o.getX(m+1),b=o.getX(m+2);n=so(this,s,t,r,c,h,d,w,R,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=s[m.materialIndex],w=Math.max(m.start,f.start),R=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,S=R;b<S;b+=3){let v=b,E=b+1,y=b+2;n=so(this,p,t,r,c,h,d,v,E,y),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let w=m,R=m+1,b=m+2;n=so(this,s,t,r,c,h,d,w,R,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function cf(i,t,e,r,n,a,s,o){let l;if(t.side===ke?l=r.intersectTriangle(s,a,n,!0,o):l=r.intersectTriangle(n,a,s,t.side===xi,o),l===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ao);return c<e.near||c>e.far?null:{distance:c,point:ao.clone(),object:i}}function so(i,t,e,r,n,a,s,o,l,c){i.getVertexPosition(o,eo),i.getVertexPosition(l,ro),i.getVertexPosition(c,no);let h=cf(i,t,e,r,eo,ro,no,Oh);if(h){let d=new W;Yn.getBarycoord(Oh,eo,ro,no,d),n&&(h.uv=Yn.getInterpolatedAttribute(n,o,l,c,d,new zt)),a&&(h.uv1=Yn.getInterpolatedAttribute(a,o,l,c,d,new zt)),s&&(h.normal=Yn.getInterpolatedAttribute(s,o,l,c,d,new W),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};Yn.getNormal(eo,ro,no,u.normal),h.face=u,h.barycoord=d}return h}var gs=class extends xr{constructor(t=null,e=1,r=1,n,a,s,o,l,c=Re,h=Re,d,u){super(null,s,o,l,c,h,n,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=class extends ge{constructor(t,e,r,n=1){super(t,e,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ba=new Yt,kh=new Yt,oo=[],zh=new wn,lf=new Yt,rs=new Dt,ns=new Jn,$n=class extends Dt{constructor(t,e,r){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<r;n++)this.setMatrixAt(n,lf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<e;r++)this.getMatrixAt(r,ba),zh.copy(t.boundingBox).applyMatrix4(ba),this.boundingBox.union(zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<e;r++)this.getMatrixAt(r,ba),ns.copy(t.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let r=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=r.length+1,s=t*a+1;for(let o=0;o<r.length;o++)r[o]=n[s+o]}raycast(t,e){let r=this.matrixWorld,n=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ns.copy(this.boundingSphere),ns.applyMatrix4(r),t.ray.intersectsSphere(ns)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,ba),kh.multiplyMatrices(r,ba),rs.matrixWorld=kh,rs.raycast(t,oo);for(let s=0,o=oo.length;s<o;s++){let l=oo[s];l.instanceId=a,l.object=this,e.push(l)}oo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let r=e.morphTargetInfluences,n=r.length+1;this.morphTexture===null&&(this.morphTexture=new gs(new Float32Array(n*this.count),n,this.count,Qo,Xr));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<r.length;c++)s+=r[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=n*t;return a[l]=o,a.set(r,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fi=new Jn,hf=new zt(.5,.5),co=new W,Ca=class{constructor(t=new cn,e=new cn,r=new cn,n=new cn,a=new cn,s=new cn){this.planes=[t,e,r,n,a,s]}set(t,e,r,n,a,s){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(r),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(t){let e=this.planes;for(let r=0;r<6;r++)e[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,e=ln,r=!1){let n=this.planes,a=t.elements,s=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],f=a[7],g=a[8],_=a[9],m=a[10],p=a[11],w=a[12],R=a[13],b=a[14],S=a[15];if(n[0].setComponents(c-s,f-h,p-g,S-w).normalize(),n[1].setComponents(c+s,f+h,p+g,S+w).normalize(),n[2].setComponents(c+o,f+d,p+_,S+R).normalize(),n[3].setComponents(c-o,f-d,p-_,S-R).normalize(),r)n[4].setComponents(l,u,m,b).normalize(),n[5].setComponents(c-l,f-u,p-m,S-b).normalize();else if(n[4].setComponents(c-l,f-u,p-m,S-b).normalize(),e===ln)n[5].setComponents(c+l,f+u,p+m,S+b).normalize();else if(e===Ta)n[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){Fi.center.set(0,0,0);let e=hf.distanceTo(t.center);return Fi.radius=.7071067811865476+e,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,r=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(r)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let r=0;r<6;r++){let n=e[r];if(co.x=n.normal.x>0?t.max.x:t.min.x,co.y=n.normal.y>0?t.max.y:t.min.y,co.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Er=class extends Tn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vh=new Yt,jc=new ms,lo=new Jn,ho=new W,Or=class extends Ze{constructor(t=new _e,e=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let r=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,s=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),lo.copy(r.boundingSphere),lo.applyMatrix4(n),lo.radius+=a,t.ray.intersectsSphere(lo)===!1)return;Vh.copy(n).invert(),jc.copy(t.ray).applyMatrix4(Vh);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=r.index,d=r.attributes.position;if(c!==null){let u=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);for(let g=u,_=f;g<_;g++){let m=c.getX(g);ho.fromBufferAttribute(d,m),Gh(ho,m,l,n,t,e,this)}}else{let u=Math.max(0,s.start),f=Math.min(d.count,s.start+s.count);for(let g=u,_=f;g<_;g++)ho.fromBufferAttribute(d,g),Gh(ho,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let n=e[r[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=n.length;a<s;a++){let o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Gh(i,t,e,r,n,a,s){let o=jc.distanceSqToPoint(i);if(o<e){let l=new W;jc.closestPointToPoint(i,l),l.applyMatrix4(r);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var _s=class extends xr{constructor(t=[],e=vi,r,n,a,s,o,l,c,h){super(t,e,r,n,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kr=class extends xr{constructor(t,e,r,n,a,s,o,l,c){super(t,e,r,n,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var En=class extends xr{constructor(t,e,r=Vr,n,a,s,o=Re,l=Re,c,h=Mn,d=1){if(h!==Mn&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,a,s,o,l,h,r,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Aa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Co=class extends En{constructor(t,e=Vr,r=vi,n,a,s=Re,o=Re,l,c=Mn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,r,n,a,s,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ys=class extends xr{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ir=class i extends _e{constructor(t=1,e=1,r=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:r,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,r,e,t,s,a,0),g("z","y","x",1,-1,r,e,-t,s,a,1),g("x","z","y",1,1,t,r,e,n,s,2),g("x","z","y",1,-1,t,r,-e,n,s,3),g("x","y","z",1,-1,t,e,r,n,a,4),g("x","y","z",-1,-1,t,e,-r,n,a,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function g(_,m,p,w,R,b,S,v,E,y,A){let I=b/E,D=S/y,P=b/2,U=S/2,C=v/2,N=E+1,V=y+1,G=0,K=0,z=new W;for(let j=0;j<V;j++){let $=j*D-U;for(let ut=0;ut<N;ut++){let ct=ut*I-P;z[_]=ct*w,z[m]=$*R,z[p]=C,c.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[p]=v>0?1:-1,h.push(z.x,z.y,z.z),d.push(ut/E),d.push(1-j/y),G+=1}}for(let j=0;j<y;j++)for(let $=0;$<E;$++){let ut=u+$+N*j,ct=u+$+N*(j+1),Ht=u+($+1)+N*(j+1),Ut=u+($+1)+N*j;l.push(ut,ct,Ut),l.push(ct,Ht,Ut),K+=6}o.addGroup(f,K,A),f+=K,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pe=class i extends _e{constructor(t=1,e=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:r,heightSegments:n};let a=t/2,s=e/2,o=Math.floor(r),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let w=p*u-s;for(let R=0;R<c;R++){let b=R*d-a;g.push(b,-w,0),_.push(0,0,1),m.push(R/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let R=w+c*p,b=w+c*(p+1),S=w+1+c*(p+1),v=w+1+c*p;f.push(R,b,v),f.push(b,S,v)}this.setIndex(f),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Kn=class i extends _e{constructor(t=1,e=32,r=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:r,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},e=Math.max(3,Math.floor(e)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new W,u=new W,f=[],g=[],_=[],m=[];for(let p=0;p<=r;p++){let w=[],R=p/r,b=s+R*o,S=t*Math.cos(b),v=Math.sqrt(t*t-S*S),E=0;p===0&&s===0?E=.5/e:p===r&&l===Math.PI&&(E=-.5/e);for(let y=0;y<=e;y++){let A=y/e,I=n+A*a;d.x=-v*Math.cos(I),d.y=S,d.z=v*Math.sin(I),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(A+E,1-R),w.push(c++)}h.push(w)}for(let p=0;p<r;p++)for(let w=0;w<e;w++){let R=h[p][w+1],b=h[p][w],S=h[p+1][w],v=h[p+1][w+1];(p!==0||s>0)&&f.push(R,b,v),(p!==r-1||l<Math.PI)&&f.push(b,S,v)}this.setIndex(f),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Gi(i){let t={};for(let e in i){t[e]={};for(let r in i[e]){let n=i[e][r];if(Hh(n))n.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][r]=null):t[e][r]=n.clone();else if(Array.isArray(n))if(Hh(n[0])){let a=[];for(let s=0,o=n.length;s<o;s++)a[s]=n[s].clone();t[e][r]=a}else t[e][r]=n.slice();else t[e][r]=n}}return t}function _r(i){let t={};for(let e=0;e<i.length;e++){let r=Gi(i[e]);for(let n in r)t[n]=r[n]}return t}function Hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function uf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Nu={clone:Gi,merge:_r},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cr=class extends Tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?e.uniforms[n]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[n]={type:"m4",value:s.toArray()}:e.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let r={};for(let n in this.extensions)this.extensions[n]===!0&&(r[n]=!0);return Object.keys(r).length>0&&(e.extensions=r),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let r in t.uniforms){let n=t.uniforms[r];switch(this.uniforms[r]={},n.type){case"t":this.uniforms[r].value=e[n.value]||null;break;case"c":this.uniforms[r].value=new St().setHex(n.value);break;case"v2":this.uniforms[r].value=new zt().fromArray(n.value);break;case"v3":this.uniforms[r].value=new W().fromArray(n.value);break;case"v4":this.uniforms[r].value=new De().fromArray(n.value);break;case"m3":this.uniforms[r].value=new Gt().fromArray(n.value);break;case"m4":this.uniforms[r].value=new Yt().fromArray(n.value);break;default:this.uniforms[r].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)this.extensions[r]=t.extensions[r];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bo=class extends cr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var oe=class extends Tn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=L0,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.combine=jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Io=class extends Tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Po=class extends Tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var mi=class{constructor(t,e,r,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(r),this.sampleValues=e,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,r=this._cachedIndex,n=e[r],a=e[r-1];r:{t:{let s;e:{n:if(!(t<n)){for(let o=r+2;;){if(n===void 0){if(t<a)break n;return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===o)break;if(a=n,n=e[++r],t<n)break t}s=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(r=2,a=o);for(let l=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===l)break;if(n=a,a=e[--r-1],t>=a)break t}s=r,r=0;break e}break r}for(;r<s;){let o=r+s>>>1;t<e[o]?s=o:r=o+1}if(n=e[r],a=e[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,n)}return this.interpolate_(r,a,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,r=this.sampleValues,n=this.valueSize,a=t*n;for(let s=0;s!==n;++s)e[s]=r[a+s];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lo=class extends mi{constructor(t,e,r,n){super(t,e,r,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,r){let n=this.parameterPositions,a=t-2,s=t+1,o=n[a],l=n[s];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:a=t,o=2*e-r;break;case qc:a=n.length-2,o=e+n[a]-n[a+1];break;default:a=t,o=r}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:s=t,l=2*r-e;break;case qc:s=1,l=r+n[1]-n[0];break;default:s=t-1,l=e}let c=(r-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-r),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(t,e,r,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(r-e)/(n-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,w=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,R=(-1-f)*m+(1.5+f)*_+.5*g,b=f*m-f*_;for(let S=0;S!==o;++S)a[S]=p*s[h+S]+w*s[c+S]+R*s[l+S]+b*s[d+S];return a}},No=class extends mi{constructor(t,e,r,n){super(t,e,r,n)}interpolate_(t,e,r,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(r-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)a[u]=s[c+u]*d+s[l+u]*h;return a}},Do=class extends mi{constructor(t,e,r,n){super(t,e,r,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Uo=class extends mi{interpolate_(t,e,r,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(r-e)/(n-e),_=1-g;for(let m=0;m!==o;++m)a[m]=s[c+m]*_+s[l+m]*g;return a}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let _=s[c+g],m=s[l+g],p=f*u+g*2,w=d[p],R=d[p+1],b=t*u+g*2,S=h[b],v=h[b+1],E=mf(r,e,w,S,n);a[g]=Du(E,_,R,v,m)}return a}};function Du(i,t,e,r,n){let a=1-i;return a*a*a*t+3*a*a*i*e+3*a*i*i*r+i*i*i*n}function pf(i,t,e,r,n){let a=1-i;return 3*a*a*(e-t)+6*a*i*(r-e)+3*i*i*(n-r)}function mf(i,t,e,r,n){let a=(i-t)/(n-t);for(let s=0;s<8;s++){let o=Du(a,t,e,r,n)-i;if(Math.abs(o)<1e-10)break;let l=pf(a,t,e,r,n);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var zr=class{constructor(t,e,r,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xa(e,this.TimeBufferType),this.values=xa(r,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,r;if(e.toJSON!==this.toJSON)r=e.toJSON(t);else{r={name:t.name,times:xa(t.times,Array),values:xa(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(r.interpolation=n),zc(t.settings)&&(r.settings={inTangents:xa(t.settings.inTangents,Array),outTangents:xa(t.settings.outTangents,Array)})}return r.type=t.ValueTypeName,r}InterpolantFactoryMethodDiscrete(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Uo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case is:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break;case Gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return kt("KeyframeTrack:",r),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return is;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let r=0,n=e.length;r!==n;++r)e[r]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let r=0,n=e.length;r!==n;++r)e[r]*=t;zc(this.settings)&&(Wh(this.settings.inTangents,t),Wh(this.settings.outTangents,t))}return this}trim(t,e){let r=this.times,n=r.length,a=0,s=n-1;for(;a!==n&&r[a]<t;)++a;for(;s!==-1&&r[s]>e;)--s;if(++s,a!==0||s!==n){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=r.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let r=this.times,n=this.values,a=r.length;a===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==a;o++){let l=r[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(s!==null&&s>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,s),t=!1;break}s=l}if(n!==void 0&&Hd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),r=this.getValueSize(),n=this.getInterpolation()===po,a=t.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*r,u=d-r,f=d+r;for(let g=0;g!==r;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==s){t[s]=t[o];let d=o*r,u=s*r;for(let f=0;f!==r;++f)e[u+f]=e[d+f]}++s}}if(a>0){t[s]=t[a];for(let o=a*r,l=s*r,c=0;c!==r;++c)e[l+c]=e[o+c];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*r)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),r=this.constructor,n=new r(this.name,t,e);return n.createInterpolant=this.createInterpolant,zc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Wh(i,t){for(let e=0,r=i.length;e!==r;e+=2)i[e]*=t}zr.prototype.ValueTypeName="";zr.prototype.TimeBufferType=Float32Array;zr.prototype.ValueBufferType=Float32Array;zr.prototype.DefaultInterpolation=wo;var gi=class extends zr{constructor(t,e,r){super(t,e,r)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=is;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends zr{constructor(t,e,r,n){super(t,e,r,n)}};Fo.prototype.ValueTypeName="color";var Oo=class extends zr{constructor(t,e,r,n){super(t,e,r,n)}};Oo.prototype.ValueTypeName="number";var ko=class extends mi{constructor(t,e,r,n){super(t,e,r,n)}interpolate_(t,e,r,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(r-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Oe.slerpFlat(a,0,s,c-o,s,c,l);return a}},bs=class extends zr{constructor(t,e,r,n){super(t,e,r,n)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};bs.prototype.ValueTypeName="quaternion";bs.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends zr{constructor(t,e,r){super(t,e,r)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=is;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends zr{constructor(t,e,r,n){super(t,e,r,n)}};zo.prototype.ValueTypeName="vector";var Vo=class{constructor(t,e,r){let n=this,a=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=r,this._abortController=null,this.itemStart=function(h){o++,a===!1&&n.onStart!==void 0&&n.onStart(h,s,o),a=!0},this.itemEnd=function(h){s++,n.onProgress!==void 0&&n.onProgress(h,s,o),s===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uu=new Vo,Go=class{constructor(t){this.manager=t!==void 0?t:Uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let r=this;return new Promise(function(n,a){r.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qn=class extends yi{constructor(t,e,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vc=new Yt,qh=new W,jh=new W,Ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Ar,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,r,n){Vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r.setFromProjectionMatrix(Vc,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,s=n?n.z/a.x:1,o=n?n.w/a.y:1,l=n?n.x/a.x:0,c=n?n.y/a.y:0;t.coordinateSystem===Ta||t.reversedDepth?e.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uo=new W,fo=new Oe,bn=new W,xs=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uo,fo,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,r=!1){super.updateWorldMatrix(t,e,r),this.matrixWorld.decompose(uo,fo,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},di=new W,Yh=new zt,Xh=new zt,Ke=class extends xs{constructor(t=50,e=1,r=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,r){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,Yh,Xh),e.subVectors(Xh,Yh)}setViewOffset(t,e,r,n,a,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yc*.5*this.fov)/this.zoom,r=2*e,n=this.aspect*r,a=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*n/l,e-=s.offsetY*r/c,n*=s.width/l,r*=s.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Yc=class extends Ba{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,r=ls*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(r!==e.fov||n!==e.aspect||a!==e.far)&&(e.fov=r,e.aspect=n,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},bi=class extends yi{constructor(t,e,r=0,n=Math.PI/3,a=0,s=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=r,this.angle=n,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Yc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Xc=class extends Ba{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0}},Ve=class extends yi{constructor(t,e,r=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=n,this.shadow=new Xc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},un=class extends xs{constructor(t=-1,e=1,r=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=r,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,r,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,n=(this.top+this.bottom)/2,a=r-t,s=r+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends Ba{constructor(){super(new un(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},An=class extends yi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},dn=class extends yi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var va=-90,Ma=1,Ho=class extends Ze{constructor(t,e,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ke(va,Ma,t,e);n.layers=this.layers,this.add(n);let a=new Ke(va,Ma,t,e);a.layers=this.layers,this.add(a);let s=new Ke(va,Ma,t,e);s.layers=this.layers,this.add(s);let o=new Ke(va,Ma,t,e);o.layers=this.layers,this.add(o);let l=new Ke(va,Ma,t,e);l.layers=this.layers,this.add(l);let c=new Ke(va,Ma,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[r,n,a,s,o,l]=e;for(let c of e)this.remove(c);if(t===ln)r.up.set(0,1,0),r.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ta)r.up.set(0,-1,0),r.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(r,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(r,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(r,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(r,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(r,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),r.texture.generateMipmaps=_,t.setRenderTarget(r,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,r.texture.needsPMREMUpdate=!0}},Wo=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xl="\\[\\]\\.:\\/",gf=new RegExp("["+xl+"]","g"),vl="[^"+xl+"]",_f="[^"+xl.replace("\\.","")+"]",yf=/((?:WC+[\/:])*)/.source.replace("WC",vl),bf=/(WCOD+)?/.source.replace("WCOD",_f),xf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),vf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),Mf=new RegExp("^"+yf+bf+xf+vf+"$"),Sf=["material","materials","bones","map"],Jc=class{constructor(t,e,r){let n=r||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let r=this._targetGroup.nCachedObjects_,n=this._bindings[r];n!==void 0&&n.getValue(t,e)}setValue(t,e){let r=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=r.length;n!==a;++n)r[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].unbind()}},Pe=class i{constructor(t,e,r){this.path=e,this.parsedPath=r||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,r){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,r):new i(t,e,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gf,"")}static parseTrackName(t){let e=Mf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=r.nodeName&&r.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=r.nodeName.substring(n+1);Sf.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,n),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(e);if(r!==void 0)return r}if(t.children){let r=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===e||o.uuid===e)return o;let l=r(o.children);if(l)return l}return null},n=r(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)t[e++]=r[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,r=e.objectName,n=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=e.objectIndex;switch(r){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[n];if(s===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Jc;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ly=new Float32Array(1);var Al=class Al{constructor(t,e,r,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,r,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let r=0;r<4;r++)this.elements[r]=t[r+e];return this}set(t,e,r,n){let a=this.elements;return a[0]=t,a[2]=e,a[1]=r,a[3]=n,this}};Al.prototype.isMatrix2=!0;var $c=Al;function Ml(i,t,e,r){let n=wf(r);switch(e){case ml:return i*t;case Qo:return i*t/n.components*n.byteLength;case t0:return i*t/n.components*n.byteLength;case Si:return i*t*2/n.components*n.byteLength;case e0:return i*t*2/n.components*n.byteLength;case gl:return i*t*3/n.components*n.byteLength;case Zr:return i*t*4/n.components*n.byteLength;case r0:return i*t*4/n.components*n.byteLength;case Ss:case ws:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ts:case Es:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case i0:case s0:return Math.max(i,16)*Math.max(t,8)/4;case n0:case a0:return Math.max(i,8)*Math.max(t,8)/2;case o0:case c0:case h0:case u0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case l0:case As:case d0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case f0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case p0:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case m0:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case g0:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _0:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case y0:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case b0:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case x0:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case v0:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case M0:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case S0:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case w0:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case T0:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case E0:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case A0:case R0:case C0:return Math.ceil(i/4)*Math.ceil(t/4)*16;case B0:case I0:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rs:case P0:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wf(i){switch(i){case Ar:case ul:return{byteLength:1,components:1};case La:case dl:case lr:return{byteLength:2,components:1};case $o:case Ko:return{byteLength:2,components:4};case Vr:case Jo:case Xr:return{byteLength:4,components:1};case fl:case pl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function id(){let i=null,t=!1,e=null,r=null;function n(a,s){r=i.requestAnimationFrame(n),e(a,s)}return{start:function(){t!==!0&&e!==null&&i!==null&&(r=i.requestAnimationFrame(n),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Ef(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:s}}var Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rf=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,If=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`#ifdef USE_BATCHING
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
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Vf=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jf=`#define PI 3.141592653589793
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
} // validated`,$f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kf=`vec3 transformedNormal = objectNormal;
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
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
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
}`,mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bp=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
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
#endif`,Tp=`uniform sampler2D dfgLUT;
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
}`,Ep=`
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fp=`#if defined( USE_POINTS_UV )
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
#endif`,Op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`#ifdef USE_MORPHTARGETS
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
#endif`,Wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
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
#endif`,$p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d1=`float getShadowMask() {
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
}`,f1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p1=`#ifdef USE_SKINNING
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
#endif`,m1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v1=`#ifdef USE_TRANSMISSION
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
#endif`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R1=`uniform sampler2D t2D;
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`#include <common>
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
}`,N1=`#if DEPTH_PACKING == 3200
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
}`,D1=`#define DISTANCE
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
}`,U1=`#define DISTANCE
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`uniform float scale;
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
}`,z1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,G1=`uniform vec3 diffuse;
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
}`,H1=`#define LAMBERT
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
}`,W1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,j1=`#define MATCAP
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
}`,Y1=`#define NORMAL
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
}`,X1=`#define NORMAL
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
}`,Z1=`#define PHONG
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
}`,J1=`#define PHONG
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
}`,$1=`#define STANDARD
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
}`,K1=`#define STANDARD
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
}`,Q1=`#define TOON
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
}`,tm=`#define TOON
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
}`,em=`uniform float size;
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Af,alphahash_pars_fragment:Rf,alphamap_fragment:Cf,alphamap_pars_fragment:Bf,alphatest_fragment:If,alphatest_pars_fragment:Pf,aomap_fragment:Lf,aomap_pars_fragment:Nf,batching_pars_vertex:Df,batching_vertex:Uf,begin_vertex:Ff,beginnormal_vertex:Of,bsdfs:kf,iridescence_fragment:zf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Hf,clipping_planes_pars_vertex:Wf,clipping_planes_vertex:qf,color_fragment:jf,color_pars_fragment:Yf,color_pars_vertex:Xf,color_vertex:Zf,common:Jf,cube_uv_reflection_fragment:$f,defaultnormal_vertex:Kf,displacementmap_pars_vertex:Qf,displacementmap_vertex:tp,emissivemap_fragment:ep,emissivemap_pars_fragment:rp,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:ap,envmap_common_pars_fragment:sp,envmap_pars_fragment:op,envmap_pars_vertex:cp,envmap_physical_pars_fragment:bp,envmap_vertex:lp,fog_vertex:hp,fog_pars_vertex:up,fog_fragment:dp,fog_pars_fragment:fp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:gp,lights_lambert_pars_fragment:_p,lights_pars_begin:yp,lights_toon_fragment:xp,lights_toon_pars_fragment:vp,lights_phong_fragment:Mp,lights_phong_pars_fragment:Sp,lights_physical_fragment:wp,lights_physical_pars_fragment:Tp,lights_fragment_begin:Ep,lights_fragment_maps:Ap,lights_fragment_end:Rp,lightprobes_pars_fragment:Cp,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Np,map_pars_fragment:Dp,map_particle_fragment:Up,map_particle_pars_fragment:Fp,metalnessmap_fragment:Op,metalnessmap_pars_fragment:kp,morphinstance_vertex:zp,morphcolor_vertex:Vp,morphnormal_vertex:Gp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Wp,normal_fragment_begin:qp,normal_fragment_maps:jp,normal_pars_fragment:Yp,normal_pars_vertex:Xp,normal_vertex:Zp,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:$p,clearcoat_normal_fragment_maps:Kp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:t1,opaque_fragment:e1,packing:r1,premultiplied_alpha_fragment:n1,project_vertex:i1,dithering_fragment:a1,dithering_pars_fragment:s1,roughnessmap_fragment:o1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:l1,shadowmap_pars_vertex:h1,shadowmap_vertex:u1,shadowmask_pars_fragment:d1,skinbase_vertex:f1,skinning_pars_vertex:p1,skinning_vertex:m1,skinnormal_vertex:g1,specularmap_fragment:_1,specularmap_pars_fragment:y1,tonemapping_fragment:b1,tonemapping_pars_fragment:x1,transmission_fragment:v1,transmission_pars_fragment:M1,uv_pars_fragment:S1,uv_pars_vertex:w1,uv_vertex:T1,worldpos_vertex:E1,background_vert:A1,background_frag:R1,backgroundCube_vert:C1,backgroundCube_frag:B1,cube_vert:I1,cube_frag:P1,depth_vert:L1,depth_frag:N1,distance_vert:D1,distance_frag:U1,equirect_vert:F1,equirect_frag:O1,linedashed_vert:k1,linedashed_frag:z1,meshbasic_vert:V1,meshbasic_frag:G1,meshlambert_vert:H1,meshlambert_frag:W1,meshmatcap_vert:q1,meshmatcap_frag:j1,meshnormal_vert:Y1,meshnormal_frag:X1,meshphong_vert:Z1,meshphong_frag:J1,meshphysical_vert:$1,meshphysical_frag:K1,meshtoon_vert:Q1,meshtoon_frag:tm,points_vert:em,points_frag:rm,shadow_vert:nm,shadow_frag:im,sprite_vert:am,sprite_frag:sm},yt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Bn={basic:{uniforms:_r([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:_r([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:_r([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:_r([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:_r([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new St(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:_r([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:_r([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:_r([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:_r([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:_r([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:_r([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:_r([yt.common,yt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:_r([yt.lights,yt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Bn.physical={uniforms:_r([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var U0={r:0,b:0,g:0},om=new Yt,ad=new Gt;ad.set(-1,0,0,0,1,0,0,0,1);function cm(i,t,e,r,n,a){let s=new St(0),o=n===!0?0:1,l,c,h=null,d=0,u=null;function f(w){let R=w.isScene===!0?w.background:null;if(R&&R.isTexture){let b=w.backgroundBlurriness>0;R=t.get(R,b)}return R}function g(w){let R=!1,b=f(w);b===null?m(s,o):b&&b.isColor&&(m(b,1),R=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,R){let b=f(R);b&&(b.isCubeTexture||b.mapping===vs)?(c===void 0&&(c=new Dt(new ir(1,1,1),new cr({name:"BackgroundCubeMaterial",uniforms:Gi(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,v,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(R.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ad),c.material.toneMapped=ae.getTransfer(b.colorSpace)!==fe,(h!==b||d!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Dt(new pe(2,2),new cr({name:"BackgroundMaterial",uniforms:Gi(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=ae.getTransfer(b.colorSpace)!==fe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,R){w.getRGB(U0,bl(i)),e.buffers.color.setClear(U0.r,U0.g,U0.b,R,a)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(w,R=1){s.set(w),o=R,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,m(s,o)},render:g,addToRenderList:_,dispose:p}}function lm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},n=u(null),a=n,s=!1;function o(D,P,U,C,N){let V=!1,G=d(D,C,U,P);a!==G&&(a=G,c(a.object)),V=f(D,C,U,N),V&&g(D,C,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(V||s)&&(s=!1,b(D,P,U,C),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,P,U,C){let N=C.wireframe===!0,V=r[P.id];V===void 0&&(V={},r[P.id]=V);let G=D.isInstancedMesh===!0?D.id:0,K=V[G];K===void 0&&(K={},V[G]=K);let z=K[U.id];z===void 0&&(z={},K[U.id]=z);let j=z[N];return j===void 0&&(j=u(l()),z[N]=j),j}function u(D){let P=[],U=[],C=[];for(let N=0;N<e;N++)P[N]=0,U[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,P,U,C){let N=a.attributes,V=P.attributes,G=0,K=U.getAttributes();for(let z in K)if(K[z].location>=0){let $=N[z],ut=V[z];if(ut===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(ut=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(ut=D.instanceColor)),$===void 0||$.attribute!==ut||ut&&$.data!==ut.data)return!0;G++}return a.attributesNum!==G||a.index!==C}function g(D,P,U,C){let N={},V=P.attributes,G=0,K=U.getAttributes();for(let z in K)if(K[z].location>=0){let $=V[z];$===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let ut={};ut.attribute=$,$&&$.data&&(ut.data=$.data),N[z]=ut,G++}a.attributes=N,a.attributesNum=G,a.index=C}function _(){let D=a.newAttributes;for(let P=0,U=D.length;P<U;P++)D[P]=0}function m(D){p(D,0)}function p(D,P){let U=a.newAttributes,C=a.enabledAttributes,N=a.attributeDivisors;U[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),N[D]!==P&&(i.vertexAttribDivisor(D,P),N[D]=P)}function w(){let D=a.newAttributes,P=a.enabledAttributes;for(let U=0,C=P.length;U<C;U++)P[U]!==D[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function R(D,P,U,C,N,V,G){G===!0?i.vertexAttribIPointer(D,P,U,N,V):i.vertexAttribPointer(D,P,U,C,N,V)}function b(D,P,U,C){_();let N=C.attributes,V=U.getAttributes(),G=P.defaultAttributeValues;for(let K in V){let z=V[K];if(z.location>=0){let j=N[K];if(j===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let $=j.normalized,ut=j.itemSize,ct=t.get(j);if(ct===void 0)continue;let Ht=ct.buffer,Ut=ct.type,ee=ct.bytesPerElement,tt=Ut===i.INT||Ut===i.UNSIGNED_INT||j.gpuType===Jo;if(j.isInterleavedBufferAttribute){let at=j.data,Et=at.stride,Wt=j.offset;if(at.isInstancedInterleavedBuffer){for(let wt=0;wt<z.locationSize;wt++)p(z.location+wt,at.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let wt=0;wt<z.locationSize;wt++)m(z.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let wt=0;wt<z.locationSize;wt++)R(z.location+wt,ut/z.locationSize,Ut,$,Et*ee,(Wt+ut/z.locationSize*wt)*ee,tt)}else{if(j.isInstancedBufferAttribute){for(let at=0;at<z.locationSize;at++)p(z.location+at,j.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let at=0;at<z.locationSize;at++)m(z.location+at);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let at=0;at<z.locationSize;at++)R(z.location+at,ut/z.locationSize,Ut,$,ut*ee,ut/z.locationSize*at*ee,tt)}}else if(G!==void 0){let $=G[K];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(z.location,$);break;case 3:i.vertexAttrib3fv(z.location,$);break;case 4:i.vertexAttrib4fv(z.location,$);break;default:i.vertexAttrib1fv(z.location,$)}}}}w()}function S(){A();for(let D in r){let P=r[D];for(let U in P){let C=P[U];for(let N in C){let V=C[N];for(let G in V)h(V[G].object),delete V[G];delete C[N]}}delete r[D]}}function v(D){if(r[D.id]===void 0)return;let P=r[D.id];for(let U in P){let C=P[U];for(let N in C){let V=C[N];for(let G in V)h(V[G].object),delete V[G];delete C[N]}}delete r[D.id]}function E(D){for(let P in r){let U=r[P];for(let C in U){let N=U[C];if(N[D.id]===void 0)continue;let V=N[D.id];for(let G in V)h(V[G].object),delete V[G];delete N[D.id]}}}function y(D){for(let P in r){let U=r[P],C=D.isInstancedMesh===!0?D.id:0,N=U[C];if(N!==void 0){for(let V in N){let G=N[V];for(let K in G)h(G[K].object),delete G[K];delete N[V]}delete U[C],Object.keys(U).length===0&&delete r[P]}}}function A(){I(),s=!0,a!==n&&(a=n,c(a.object))}function I(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:v,releaseStatesOfObject:y,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function hm(i,t,e){let r;function n(l){r=l}function a(l,c){i.drawArrays(r,l,c),e.update(c,r,1)}function s(l,c,h){h!==0&&(i.drawArraysInstanced(r,l,c,h),e.update(c,r,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,r,1)}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function um(i,t,e,r){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(E){return!(E!==Zr&&r.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let y=E===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Ar&&E!==Xr&&!y&&r.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:R,maxFragmentUniforms:b,maxSamples:S,samples:v}}function dm(i){let t=this,e=null,r=0,n=!1,a=!1,s=new cn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||r!==0||n;return n=u,r=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!n||g===null||g.length===0||a&&!m)a?h(null):c();else{let w=a?0:r,R=w*4,b=p.clippingState||null;l.value=b,b=h(g,u,R,f);for(let S=0;S!==R;++S)b[S]=e[S];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let R=0,b=f;R!==_;++R,b+=4)s.copy(d[R]).applyMatrix4(w,o),s.normal.toArray(m,b),m[b+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Ua=4,fm=6,pm=20,mm=256,Cs=new un,Fu=new St,Rl=null,Cl=0,Bl=0,Il=!1,gm=new W,Hi=new W,O0=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,r=.1,n=100,a={}){let{size:s=256,position:o=gm}=a;Rl=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,r,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Rl,Cl,Bl),this._renderer.xr.enabled=Il,t.scissorTest=!1,Da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vi||t.mapping===Vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rl=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=e||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,r={magFilter:or,minFilter:or,generateMipmaps:!1,type:lr,format:Zr,colorSpace:as,depthBuffer:!1},n=Ou(t,e,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(t,e,r);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=_m(a)),this._blurMaterial=bm(a,t,e),this._ggxMaterial=ym(a,t,e)}return n}_compileMaterial(t){let e=new Dt(new _e,t);this._renderer.compile(e,Cs)}_sceneToCubeUV(t,e,r,n,a){let l=new Ke(90,1,e,r),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Fu),d.toneMapping=vr,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(n),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Dt(new ir,new he({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,w=t.background;w?w.isColor&&(m.color.copy(w),t.background=null,p=!0):(m.color.copy(Fu),p=!0);for(let R=0;R<6;R++){let b=R%3;b===0?(l.up.set(0,c[R],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[R],a.y,a.z)):b===1?(l.up.set(0,0,c[R]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[R],a.z)):(l.up.set(0,c[R],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[R]));let S=this._cubeSize;Da(n,b*S,R>2?S:0,S,S),d.setRenderTarget(n),p&&d.render(_,l),d.render(t,l)}d.toneMapping=f,d.autoClear=u,t.background=w}_textureToCubeUV(t,e){let r=this._renderer,n=t.mapping===vi||t.mapping===Vi;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let a=n?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;let o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;Da(e,0,0,3*l,2*l),r.setRenderTarget(e),r.render(s,Cs)}_applyPMREM(t){let e=this._renderer,r=e.autoClear;e.autoClear=!1;let n=this._lodMeshes.length;for(let a=1;a<n;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=r}_applyGGXFilter(t,e,r){let n=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[r];o.material=s;let l=s.uniforms,c=r/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,_=this._sizeLods[r],m=3*_*(r>g-Ua?r-g+Ua:0),p=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Da(a,m,p,3*_,2*_),n.setRenderTarget(a),n.render(o,Cs),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-r,Da(t,m,p,3*_,2*_),n.setRenderTarget(t),n.render(o,Cs)}_blur(t,e,r,n){let a=this._pingPongRenderTarget,s=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,r,s),this._blurPass(a,t,r,r,s)}_blurPass(t,e,r,n,a){let s=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-r;let h=this._sizeLods[n],d=3*h*(n>this._lodMax-Ua?n-this._lodMax+Ua:0),u=4*(this._cubeSize-h);Da(e,d,u,3*h,2*h),s.setRenderTarget(e),s.render(l,Cs)}};function _m(i){let t=[],e=[],r=i,n=i-Ua+1+fm;for(let a=0;a<n;a++){let s=Math.pow(2,r);t.push(s);let o=1/(s-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),_=new Float32Array(f*u*d);for(let p=0;p<d;p++){let w=p%3*2/3-1,R=p>2?0:-1,b=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];g.set(b,f*u*p);for(let S=0;S<u;S++){let v=h[S*2]*2-1,E=h[S*2+1]*2-1;p===0?Hi.set(1,E,v):p===1?Hi.set(-v,1,-E):p===2?Hi.set(-v,E,1):p===3?Hi.set(-1,E,-v):p===4?Hi.set(-v,-1,E):Hi.set(v,E,-1),Hi.toArray(_,(p*u+S)*f)}}let m=new _e;m.setAttribute("position",new ge(g,f)),m.setAttribute("outputDirection",new ge(_,f)),e.push(new Dt(m,null)),r>Ua&&r--}return{lodMeshes:e,sizeLods:t}}function Ou(i,t,e){let r=new Xe(i,t,e);return r.texture.mapping=vs,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Da(i,t,e,r,n){i.viewport.set(t,e,r,n),i.scissor.set(t,e,r,n)}function ym(i,t,e){return new cr({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:mm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:z0(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function bm(i,t,e){return new cr({name:"SphericalGaussianBlur",defines:{SAMPLES:pm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:z0(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function ku(){return new cr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:z0(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function zu(){return new cr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:z0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function z0(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var k0=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let r={width:t,height:t,depth:1},n=[r,r,r,r,r,r];this.texture=new _s(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ir(5,5,5),a=new cr({name:"CubemapFromEquirect",uniforms:Gi(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ke,blending:Rn});a.uniforms.tEquirect.value=e;let s=new Dt(n,a),o=e.minFilter;return e.minFilter===Yr&&(e.minFilter=or),new Ho(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e=!0,r=!0,n=!0){let a=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,r,n);t.setRenderTarget(a)}};function xm(i){let t=new WeakMap,e=new WeakMap,r=null;function n(u,f=!1){return u==null?null:f?s(u):a(u)}function a(u){if(u&&u.isTexture){let f=u.mapping;if(f===Yo||f===Xo)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new k0(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){let f=u.mapping,g=f===Yo||f===Xo,_=f===vi||f===Vi;if(g||_){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return r===null&&(r=new O0(i)),m=g?r.fromEquirectangular(u,m):r.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return g&&w&&w.height>0||_&&w&&l(w)?(r===null&&(r=new O0(i)),m=g?r.fromEquirectangular(u):r.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Yo?u.mapping=vi:f===Xo&&(u.mapping=Vi),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:n,dispose:d}}function vm(i){let t={};function e(r){if(t[r]!==void 0)return t[r];let n=i.getExtension(r);return t[r]=n,n}return{has:function(r){return e(r)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(r){let n=e(r);return n===null&&Oi("WebGLRenderer: "+r+" extension not supported."),n}}}function Mm(i,t,e,r){let n={},a=new WeakMap;function s(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",s),delete n[u.id];let f=a.get(u);f&&(t.remove(f),a.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",s),n[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],i.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(f!==null){let w=f.array;_=f.version;for(let R=0,b=w.length;R<b;R+=3){let S=w[R+0],v=w[R+1],E=w[R+2];u.push(S,v,v,E,E,S)}}else{let w=g.array;_=g.version;for(let R=0,b=w.length/3-1;R<b;R+=3){let S=R+0,v=R+1,E=R+2;u.push(S,v,v,E,E,S)}}let m=new(g.count>=65535?fs:ds)(u,1);m.version=_;let p=a.get(d);p&&t.remove(p),a.set(d,m)}function h(d){let u=a.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Sm(i,t,e){let r;function n(d){r=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function l(d,u){i.drawElements(r,u,a,d*s),e.update(u,r,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(r,u,a,d*s,f),e.update(u,r,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,a,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,r,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,s,o){switch(e.calls++,s){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:Ot("WebGLInfo: Unknown draw mode:",s);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:r}}function Tm(i,t,e){let r=new WeakMap,n=new De;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=r.get(o);if(u===void 0||u.count!==d){let A=function(){E.dispose(),r.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],R=0;f===!0&&(R=1),g===!0&&(R=2),_===!0&&(R=3);let b=o.attributes.position.count*R,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let v=new Float32Array(b*S*4*d),E=new hs(v,b,S,d);E.type=Xr,E.needsUpdate=!0;let y=R*4;for(let I=0;I<d;I++){let D=m[I],P=p[I],U=w[I],C=b*S*4*I;for(let N=0;N<D.count;N++){let V=N*y;f===!0&&(n.fromBufferAttribute(D,N),v[C+V+0]=n.x,v[C+V+1]=n.y,v[C+V+2]=n.z,v[C+V+3]=0),g===!0&&(n.fromBufferAttribute(P,N),v[C+V+4]=n.x,v[C+V+5]=n.y,v[C+V+6]=n.z,v[C+V+7]=0),_===!0&&(n.fromBufferAttribute(U,N),v[C+V+8]=n.x,v[C+V+9]=n.y,v[C+V+10]=n.z,v[C+V+11]=U.itemSize===4?n.w:1)}}u={count:d,texture:E,size:new zt(b,S)},r.set(o,u),o.addEventListener("dispose",A)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Em(i,t,e,r,n){let a=new WeakMap;function s(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return u}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:o}}var Am={[nl]:"LINEAR_TONE_MAPPING",[il]:"REINHARD_TONE_MAPPING",[al]:"CINEON_TONE_MAPPING",[sl]:"ACES_FILMIC_TONE_MAPPING",[cl]:"AGX_TONE_MAPPING",[ll]:"NEUTRAL_TONE_MAPPING",[ol]:"CUSTOM_TONE_MAPPING"};function Rm(i,t,e,r,n,a){let s=new Xe(t,e,{type:i,depthBuffer:n,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new _e;c.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let h=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Dt(c,h),u=new un(-1,1,1,-1,0,1),f=null,g=null,_=!1,m,p=null,w=[],R=!1;this.setSize=function(b,S){s.setSize(b,S),o!==null&&o.setSize(b,S),l!==null&&l.setSize(b,S);for(let v=0;v<w.length;v++){let E=w[v];E.setSize&&E.setSize(b,S)}},this.setEffects=function(b){w=b,R=w.length>0&&w[0].isRenderPass===!0;let S=s.width,v=s.height;w.length>0&&o===null&&(o=new Xe(S,v,{type:lr,depthBuffer:!1,stencilBuffer:!1}),l=new Xe(S,v,{type:lr,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<w.length;E++){let y=w[E];y.setSize&&y.setSize(S,v)}},this.begin=function(b,S){if(_||b.toneMapping===vr&&w.length===0)return!1;if(p=S,S!==null){let v=S.width,E=S.height;(s.width!==v||s.height!==E)&&this.setSize(v,E)}return R===!1&&b.setRenderTarget(s),m=b.toneMapping,b.toneMapping=vr,!0},this.hasRenderPass=function(){return R},this.end=function(b,S){b.toneMapping=m,_=!0;let v=s,E=o;for(let y=0;y<w.length;y++){let A=w[y];A.enabled!==!1&&(A.render(b,E,v,S),A.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(f!==b.outputColorSpace||g!==b.toneMapping){f=b.outputColorSpace,g=b.toneMapping,h.defines={},ae.getTransfer(f)===fe&&(h.defines.SRGB_TRANSFER="");let y=Am[g];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(p),b.render(d,u),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var sd=new xr,Nl=new En(1,1),od=new hs,cd=new Ao,ld=new _s,Vu=[],Gu=[],Hu=new Float32Array(16),Wu=new Float32Array(9),qu=new Float32Array(4);function ka(i,t,e){let r=i[0];if(r<=0||r>0)return i;let n=t*e,a=Vu[n];if(a===void 0&&(a=new Float32Array(n),Vu[n]=a),t!==0){r.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=e,i[s].toArray(a,o)}return a}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,r=i.length;e<r;e++)if(i[e]!==t[e])return!1;return!0}function tr(i,t){for(let e=0,r=t.length;e<r;e++)i[e]=t[e]}function V0(i,t){let e=Gu[t];e===void 0&&(e=new Int32Array(t),Gu[t]=e);for(let r=0;r!==t;++r)e[r]=i.allocateTextureUnit();return e}function Cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tr(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tr(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tr(e,t)}}function Lm(i,t){let e=this.cache,r=t.elements;if(r===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tr(e,t)}else{if(Qe(e,r))return;qu.set(r),i.uniformMatrix2fv(this.addr,!1,qu),tr(e,r)}}function Nm(i,t){let e=this.cache,r=t.elements;if(r===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tr(e,t)}else{if(Qe(e,r))return;Wu.set(r),i.uniformMatrix3fv(this.addr,!1,Wu),tr(e,r)}}function Dm(i,t){let e=this.cache,r=t.elements;if(r===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tr(e,t)}else{if(Qe(e,r))return;Hu.set(r),i.uniformMatrix4fv(this.addr,!1,Hu),tr(e,r)}}function Um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tr(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tr(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tr(e,t)}}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tr(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tr(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tr(e,t)}}function Wm(i,t,e){let r=this.cache,n=e.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n);let a;this.type===i.SAMPLER_2D_SHADOW?(Nl.compareFunction=e.isReversedDepthBuffer()?D0:N0,a=Nl):a=sd,e.setTexture2D(t||a,n)}function qm(i,t,e){let r=this.cache,n=e.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),e.setTexture3D(t||cd,n)}function jm(i,t,e){let r=this.cache,n=e.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),e.setTextureCube(t||ld,n)}function Ym(i,t,e){let r=this.cache,n=e.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),e.setTexture2DArray(t||od,n)}function Xm(i){switch(i){case 5126:return Cm;case 35664:return Bm;case 35665:return Im;case 35666:return Pm;case 35674:return Lm;case 35675:return Nm;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return km;case 5125:return zm;case 36294:return Vm;case 36295:return Gm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Ym}}function Zm(i,t){i.uniform1fv(this.addr,t)}function Jm(i,t){let e=ka(t,this.size,2);i.uniform2fv(this.addr,e)}function $m(i,t){let e=ka(t,this.size,3);i.uniform3fv(this.addr,e)}function Km(i,t){let e=ka(t,this.size,4);i.uniform4fv(this.addr,e)}function Qm(i,t){let e=ka(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tg(i,t){let e=ka(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function eg(i,t){let e=ka(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rg(i,t){i.uniform1iv(this.addr,t)}function ng(i,t){i.uniform2iv(this.addr,t)}function ig(i,t){i.uniform3iv(this.addr,t)}function ag(i,t){i.uniform4iv(this.addr,t)}function sg(i,t){i.uniform1uiv(this.addr,t)}function og(i,t){i.uniform2uiv(this.addr,t)}function cg(i,t){i.uniform3uiv(this.addr,t)}function lg(i,t){i.uniform4uiv(this.addr,t)}function hg(i,t,e){let r=this.cache,n=t.length,a=V0(e,n);Qe(r,a)||(i.uniform1iv(this.addr,a),tr(r,a));let s;this.type===i.SAMPLER_2D_SHADOW?s=Nl:s=sd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||s,a[o])}function ug(i,t,e){let r=this.cache,n=t.length,a=V0(e,n);Qe(r,a)||(i.uniform1iv(this.addr,a),tr(r,a));for(let s=0;s!==n;++s)e.setTexture3D(t[s]||cd,a[s])}function dg(i,t,e){let r=this.cache,n=t.length,a=V0(e,n);Qe(r,a)||(i.uniform1iv(this.addr,a),tr(r,a));for(let s=0;s!==n;++s)e.setTextureCube(t[s]||ld,a[s])}function fg(i,t,e){let r=this.cache,n=t.length,a=V0(e,n);Qe(r,a)||(i.uniform1iv(this.addr,a),tr(r,a));for(let s=0;s!==n;++s)e.setTexture2DArray(t[s]||od,a[s])}function pg(i){switch(i){case 5126:return Zm;case 35664:return Jm;case 35665:return $m;case 35666:return Km;case 35674:return Qm;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return rg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return ag;case 5125:return sg;case 36294:return og;case 36295:return cg;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}var Dl=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.setValue=Xm(e.type)}},Ul=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pg(e.type)}},Fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,r){let n=this.seq;for(let a=0,s=n.length;a!==s;++a){let o=n[a];o.setValue(t,e[o.id],r)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function ju(i,t){i.seq.push(t),i.map[t.id]=t}function mg(i,t,e){let r=i.name,n=r.length;for(Pl.lastIndex=0;;){let a=Pl.exec(r),s=Pl.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===n){ju(e,c===void 0?new Dl(o,i,t):new Ul(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Fl(o),ju(e,d)),e=d}}}var Fa=class{constructor(t,e){this.seq=[],this.map={};let r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){let o=t.getActiveUniform(e,s),l=t.getUniformLocation(e,o.name);mg(o,l,this)}let n=[],a=[];for(let s of this.seq)s.type===t.SAMPLER_2D_SHADOW||s.type===t.SAMPLER_CUBE_SHADOW||s.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(s):a.push(s);n.length>0&&(this.seq=n.concat(a))}setValue(t,e,r,n){let a=this.map[e];a!==void 0&&a.setValue(t,r,n)}setOptional(t,e,r){let n=e[r];n!==void 0&&this.setValue(t,r,n)}static upload(t,e,r,n){for(let a=0,s=e.length;a!==s;++a){let o=e[a],l=r[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let r=[];for(let n=0,a=t.length;n!==a;++n){let s=t[n];s.id in e&&r.push(s)}return r}};function Yu(i,t,e){let r=i.createShader(t);return i.shaderSource(r,e),i.compileShader(r),r}var gg=37297,_g=0;function yg(i,t){let e=i.split(`
`),r=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let s=n;s<a;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${e[s]}`)}return r.join(`
`)}var Xu=new Gt;function bg(i){ae._getMatrix(Xu,ae.workingColorSpace,i);let t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case ss:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zu(i,t,e){let r=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+yg(i.getShaderSource(t),o)}else return a}function xg(i,t){let e=bg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var vg={[nl]:"Linear",[il]:"Reinhard",[al]:"Cineon",[sl]:"ACESFilmic",[cl]:"AgX",[ll]:"Neutral",[ol]:"Custom"};function Mg(i,t){let e=vg[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var F0=new W;function Sg(){ae.getLuminanceCoefficients(F0);let i=F0.x.toFixed(4),t=F0.y.toFixed(4),e=F0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Tg(i){let t=[];for(let e in i){let r=i[e];r!==!1&&t.push("#define "+e+" "+r)}return t.join(`
`)}function Eg(i,t){let e={},r=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let a=i.getActiveAttrib(t,n),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[s]={type:a.type,location:i.getAttribLocation(t,s),locationSize:o}}return e}function Is(i){return i!==""}function Ju(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $u(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(i){return i.replace(Ag,Cg)}var Rg=new Map;function Cg(i,t){let e=Jt[t];if(e===void 0){let r=Rg.get(t);if(r!==void 0)e=Jt[r],kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Ol(e)}var Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(i){return i.replace(Bg,Ig)}function Ig(i,t,e,r){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Qu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Pg={[ti]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function Lg(i){return Pg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ng={[vi]:"ENVMAP_TYPE_CUBE",[Vi]:"ENVMAP_TYPE_CUBE",[vs]:"ENVMAP_TYPE_CUBE_UV"};function Dg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Ng[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Ug={[Vi]:"ENVMAP_MODE_REFRACTION"};function Fg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ug[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Og={[jo]:"ENVMAP_BLENDING_MULTIPLY",[gu]:"ENVMAP_BLENDING_MIX",[_u]:"ENVMAP_BLENDING_ADD"};function kg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Og[i.combine]||"ENVMAP_BLENDING_NONE"}function zg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:r,maxMip:e}}function Vg(i,t,e,r){let n=i.getContext(),a=e.defines,s=e.vertexShader,o=e.fragmentShader,l=Lg(e),c=Dg(e),h=Fg(e),d=kg(e),u=zg(e),f=wg(e),g=Tg(a),_=n.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(m=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vr?"#define TONE_MAPPING":"",e.toneMapping!==vr?Jt.tonemapping_pars_fragment:"",e.toneMapping!==vr?Mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,xg("linearToOutputTexel",e.outputColorSpace),Sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),s=Ol(s),s=Ju(s,e),s=$u(s,e),o=Ol(o),o=Ju(o,e),o=$u(o,e),s=Ku(s),o=Ku(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=w+m+s,b=w+p+o,S=Yu(n,n.VERTEX_SHADER,R),v=Yu(n,n.FRAGMENT_SHADER,b);n.attachShader(_,S),n.attachShader(_,v),e.index0AttributeName!==void 0?n.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function E(D){if(i.debug.checkShaderErrors){let P=n.getProgramInfoLog(_)||"",U=n.getShaderInfoLog(S)||"",C=n.getShaderInfoLog(v)||"",N=P.trim(),V=U.trim(),G=C.trim(),K=!0,z=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(n,_,S,v);else{let j=Zu(n,S,"vertex"),$=Zu(n,v,"fragment");Ot("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+N+`
`+j+`
`+$)}else N!==""?kt("WebGLProgram: Program Info Log:",N):(V===""||G==="")&&(z=!1);z&&(D.diagnostics={runnable:K,programLog:N,vertexShader:{log:V,prefix:m},fragmentShader:{log:G,prefix:p}})}n.deleteShader(S),n.deleteShader(v),y=new Fa(n,_),A=Eg(n,_)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(_,gg)),I},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_g++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=v,this}var Gg=0,kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,r){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(r)===!1&&(n.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let r of e)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,r=e.get(t);return r===void 0&&(r=new Set,e.set(t,r)),r}_getShaderStage(t){let e=this.shaderCache,r=e.get(t);return r===void 0&&(r=new zl(t),e.set(t,r)),r}},zl=class{constructor(t){this.id=Gg++,this.code=t,this.usedTimes=0}};function Hg(i){return i===Si||i===As||i===Rs}function Wg(i,t,e,r,n,a){let s=new us,o=new kl,l=new Set,c=[],h=new Map,d=r.logarithmicDepthBuffer,u=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,A,I,D,P,U){let C=D.fog,N=P.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,K=t.get(y.envMap||V,G),z=K&&K.mapping===vs?K.image.height:null,j=f[y.type];y.precision!==null&&(u=r.getMaxPrecision(y.precision),u!==y.precision&&kt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let $=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ut=$!==void 0?$.length:0,ct=0;N.morphAttributes.position!==void 0&&(ct=1),N.morphAttributes.normal!==void 0&&(ct=2),N.morphAttributes.color!==void 0&&(ct=3);let Ht,Ut,ee,tt;if(j){let Ee=Bn[j];Ht=Ee.vertexShader,Ut=Ee.fragmentShader}else{Ht=y.vertexShader,Ut=y.fragmentShader;let Ee=o.getVertexShaderStage(y),ue=o.getFragmentShaderStage(y);o.update(y,Ee,ue),ee=Ee.id,tt=ue.id}let at=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Wt=P.isInstancedMesh===!0,wt=P.isBatchedMesh===!0,Kt=!!y.map,$e=!!y.matcap,re=!!K,le=!!y.aoMap,Te=!!y.lightMap,ie=!!y.bumpMap&&y.wireframe===!1,Ne=!!y.normalMap,rr=!!y.displacementMap,wr=!!y.emissiveMap,Fe=!!y.metalnessMap,We=!!y.roughnessMap,k=y.anisotropy>0,fr=y.clearcoat>0,me=y.dispersion>0,B=y.retroreflectivity>0,x=y.iridescence>0,q=y.sheen>0,Z=y.transmission>0,Q=k&&!!y.anisotropyMap,ht=fr&&!!y.clearcoatMap,dt=fr&&!!y.clearcoatNormalMap,et=fr&&!!y.clearcoatRoughnessMap,it=x&&!!y.iridescenceMap,ft=x&&!!y.iridescenceThicknessMap,It=q&&!!y.sheenColorMap,_t=q&&!!y.sheenRoughnessMap,pt=!!y.specularMap,Pt=!!y.specularColorMap,Ft=!!y.specularIntensityMap,Xt=Z&&!!y.transmissionMap,O=Z&&!!y.thicknessMap,mt=!!y.gradientMap,rt=!!y.alphaMap,gt=y.alphaTest>0,vt=!!y.alphaHash,st=!!y.extensions,Nt=vr;y.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let Ct={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:Ht,fragmentShader:Ut,defines:y.defines,customVertexShaderID:ee,customFragmentShaderID:tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:wt,batchingColor:wt&&P._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&P.instanceColor!==null,instancingMorph:Wt&&P.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Kt,matcap:$e,envMap:re,envMapMode:re&&K.mapping,envMapCubeUVHeight:z,aoMap:le,lightMap:Te,bumpMap:ie,normalMap:Ne,displacementMap:rr,emissiveMap:wr,normalMapObjectSpace:Ne&&y.normalMapType===xu,normalMapTangentSpace:Ne&&y.normalMapType===L0,packedNormalMap:Ne&&y.normalMapType===L0&&Hg(y.normalMap.format),metalnessMap:Fe,roughnessMap:We,anisotropy:k,anisotropyMap:Q,clearcoat:fr,clearcoatMap:ht,clearcoatNormalMap:dt,clearcoatRoughnessMap:et,dispersion:me,retroreflection:B,iridescence:x,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:q,sheenColorMap:It,sheenRoughnessMap:_t,specularMap:pt,specularColorMap:Pt,specularIntensityMap:Ft,transmission:Z,transmissionMap:Xt,thicknessMap:O,gradientMap:mt,opaque:y.transparent===!1&&y.blending===Pa&&y.alphaToCoverage===!1,alphaMap:rt,alphaTest:gt,alphaHash:vt,combine:y.combine,mapUv:Kt&&g(y.map.channel),aoMapUv:le&&g(y.aoMap.channel),lightMapUv:Te&&g(y.lightMap.channel),bumpMapUv:ie&&g(y.bumpMap.channel),normalMapUv:Ne&&g(y.normalMap.channel),displacementMapUv:rr&&g(y.displacementMap.channel),emissiveMapUv:wr&&g(y.emissiveMap.channel),metalnessMapUv:Fe&&g(y.metalnessMap.channel),roughnessMapUv:We&&g(y.roughnessMap.channel),anisotropyMapUv:Q&&g(y.anisotropyMap.channel),clearcoatMapUv:ht&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:It&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:_t&&g(y.sheenRoughnessMap.channel),specularMapUv:pt&&g(y.specularMap.channel),specularColorMapUv:Pt&&g(y.specularColorMap.channel),specularIntensityMapUv:Ft&&g(y.specularIntensityMap.channel),transmissionMapUv:Xt&&g(y.transmissionMap.channel),thicknessMapUv:O&&g(y.thicknessMap.channel),alphaMapUv:rt&&g(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ne||k),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Kt||rt),fog:!!C,useFog:y.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&Ne===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Et,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:ct,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Kt&&y.map.isVideoTexture===!0&&ae.getTransfer(y.map.colorSpace)===fe,decodeVideoTextureEmissive:wr&&y.emissiveMap.isVideoTexture===!0&&ae.getTransfer(y.emissiveMap.colorSpace)===fe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===jr,flipSided:y.side===ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:st&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&y.extensions.multiDraw===!0||wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function m(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)A.push(I),A.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(p(A,y),w(A,y),A.push(i.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function p(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function w(y,A){s.disableAll(),A.instancing&&s.enable(0),A.instancingColor&&s.enable(1),A.instancingMorph&&s.enable(2),A.matcap&&s.enable(3),A.envMap&&s.enable(4),A.normalMapObjectSpace&&s.enable(5),A.normalMapTangentSpace&&s.enable(6),A.clearcoat&&s.enable(7),A.iridescence&&s.enable(8),A.alphaTest&&s.enable(9),A.vertexColors&&s.enable(10),A.vertexAlphas&&s.enable(11),A.vertexUv1s&&s.enable(12),A.vertexUv2s&&s.enable(13),A.vertexUv3s&&s.enable(14),A.vertexTangents&&s.enable(15),A.anisotropy&&s.enable(16),A.alphaHash&&s.enable(17),A.batching&&s.enable(18),A.dispersion&&s.enable(19),A.retroreflection&&s.enable(24),A.batchingColor&&s.enable(20),A.gradientMap&&s.enable(21),A.packedNormalMap&&s.enable(22),A.vertexNormals&&s.enable(23),y.push(s.mask),s.disableAll(),A.fog&&s.enable(0),A.useFog&&s.enable(1),A.flatShading&&s.enable(2),A.logarithmicDepthBuffer&&s.enable(3),A.reversedDepthBuffer&&s.enable(4),A.skinning&&s.enable(5),A.morphTargets&&s.enable(6),A.morphNormals&&s.enable(7),A.morphColors&&s.enable(8),A.premultipliedAlpha&&s.enable(9),A.shadowMapEnabled&&s.enable(10),A.doubleSided&&s.enable(11),A.flipSided&&s.enable(12),A.useDepthPacking&&s.enable(13),A.dithering&&s.enable(14),A.transmission&&s.enable(15),A.sheen&&s.enable(16),A.opaque&&s.enable(17),A.pointsUvs&&s.enable(18),A.decodeVideoTexture&&s.enable(19),A.decodeVideoTextureEmissive&&s.enable(20),A.alphaToCoverage&&s.enable(21),A.numLightProbeGrids>0&&s.enable(22),A.hasPositionAttribute&&s.enable(23),y.push(s.mask)}function R(y){let A=f[y.type],I;if(A){let D=Bn[A];I=Nu.clone(D.uniforms)}else I=y.uniforms;return I}function b(y,A){let I=h.get(A);return I!==void 0?++I.usedTimes:(I=new Vg(i,A,y,n),c.push(I),h.set(A,I)),I}function S(y){if(--y.usedTimes===0){let A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function v(y){o.remove(y)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:R,acquireProgram:b,releaseProgram:S,releaseShaderCache:v,programs:c,dispose:E}}function qg(){let i=new WeakMap;function t(s){return i.has(s)}function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function r(s){i.delete(s)}function n(s,o,l){i.get(s)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:r,update:n,dispose:a}}function jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function td(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ed(){let i=[],t=0,e=[],r=[],n=[];function a(){t=0,e.length=0,r.length=0,n.length=0}function s(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,m,p){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:f,material:g,materialVariant:s(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},i[t]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=g,w.materialVariant=s(u),w.groupOrder=_,w.renderOrder=u.renderOrder,w.z=m,w.group=p),t++,w}function l(u,f,g,_,m,p,w){w.reversedDepth===!0&&(m=-m);let R=o(u,f,g,_,m,p);g.transmission>0?r.push(R):g.transparent===!0?n.push(R):e.push(R)}function c(u,f,g,_,m,p){let w=o(u,f,g,_,m,p);g.transmission>0?r.unshift(w):g.transparent===!0?n.unshift(w):e.unshift(w)}function h(u,f){e.length>1&&e.sort(u||jg),r.length>1&&r.sort(f||td),n.length>1&&n.sort(f||td)}function d(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:r,transparent:n,init:a,push:l,unshift:c,finish:d,sort:h}}function Yg(){let i=new WeakMap;function t(r,n){let a=i.get(r),s;return a===void 0?(s=new ed,i.set(r,[s])):n>=a.length?(s=new ed,a.push(s)):s=a[n],s}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new St};break;case"SpotLight":e={position:new W,direction:new W,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jg=0;function $g(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kg(i){let t=new Xg,e=Zg(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new W);let n=new W,a=new Yt,s=new Yt;function o(c){let h=0,d=0,u=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,w=0,R=0,b=0,S=0,v=0,E=0,y=0,A=0,I=0;c.sort($g);for(let P=0,U=c.length;P<U;P++){let C=c[P],N=C.color,V=C.intensity,G=C.distance,K=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Si?K=C.shadow.map.texture:K=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*V,d+=N.g*V,u+=N.b*V;else if(C.isLightProbe){for(let z=0;z<9;z++)r.probe[z].addScaledVector(C.sh.coefficients[z],V);I++}else if(C.isSunLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,$=e.get(C);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),r.sunShadow[g]=$,r.sunShadowMap[g]=K;let ut=j.getViewportCount();for(let ct=0;ct<ut;ct++)r.sunShadowMatrix[_+ct]=j.getMatrix(ct),r.sunShadowCascade[_+ct]=j._cascadeData[ct];_+=ut,g++}r.sun[f]=z,f++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,$=e.get(C);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,r.directionalShadow[m]=$,r.directionalShadowMap[m]=K,r.directionalShadowMatrix[m]=C.shadow.matrix,S++}r.directional[m]=z,m++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(N).multiplyScalar(V),z.distance=G,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,r.spot[w]=z;let j=C.shadow;if(C.map&&(r.spotLightMap[y]=C.map,y++,j.updateMatrices(C),C.castShadow&&A++),r.spotLightMatrix[w]=j.matrix,C.castShadow){let $=e.get(C);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,r.spotShadow[w]=$,r.spotShadowMap[w]=K,E++}w++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(N).multiplyScalar(V),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),r.rectArea[R]=z,R++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let j=C.shadow,$=e.get(C);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,$.shadowCameraNear=j.camera.near,$.shadowCameraFar=j.camera.far,r.pointShadow[p]=$,r.pointShadowMap[p]=K,r.pointShadowMatrix[p]=C.shadow.matrix,v++}r.point[p]=z,p++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(V),z.groundColor.copy(C.groundColor).multiplyScalar(V),r.hemi[b]=z,b++}}R>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=yt.LTC_FLOAT_1,r.rectAreaLTC2=yt.LTC_FLOAT_2):(r.rectAreaLTC1=yt.LTC_HALF_1,r.rectAreaLTC2=yt.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let D=r.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==w||D.rectAreaLength!==R||D.hemiLength!==b||D.numSunShadows!==g||D.numDirectionalShadows!==S||D.numPointShadows!==v||D.numSpotShadows!==E||D.numSpotMaps!==y||D.numLightProbes!==I)&&(r.sun.length=f,r.directional.length=m,r.spot.length=w,r.rectArea.length=R,r.point.length=p,r.hemi.length=b,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.directionalShadowMatrix.length=S,r.pointShadow.length=v,r.pointShadowMap.length=v,r.pointShadowMatrix.length=v,r.spotShadow.length=E,r.spotShadowMap.length=E,r.spotLightMatrix.length=E+y-A,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=A,r.numLightProbes=I,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=w,D.rectAreaLength=R,D.hemiLength=b,D.numSunShadows=g,D.numDirectionalShadows=S,D.numPointShadows=v,D.numSpotShadows=E,D.numSpotMaps=y,D.numLightProbes=I,r.version=Jg++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let w=0,R=c.length;w<R;w++){let b=c[w];if(b.isSunLight){let S=r.sun[d];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let S=r.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(p),u++}else if(b.isSpotLight){let S=r.spot[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let S=r.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),s.identity(),a.copy(b.matrixWorld),a.premultiply(p),s.extractRotation(a),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),_++}else if(b.isPointLight){let S=r.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let S=r.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:r}}function rd(i){let t=new Kg(i),e=[],r=[],n=[];function a(u){d.camera=u,e.length=0,r.length=0,n.length=0}function s(u){e.push(u)}function o(u){r.push(u)}function l(u){n.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:r,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:h,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function Qg(i){let t=new WeakMap;function e(n,a=0){let s=t.get(n),o;return s===void 0?(o=new rd(i),t.set(n,[o])):a>=s.length?(o=new rd(i),s.push(o)):o=s[a],o}function r(){t=new WeakMap}return{get:e,dispose:r}}var t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`,r_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],n_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],nd=new Yt,Bs=new W,Ll=new W;function i_(i,t,e){let r=new Ca,n=new zt,a=new zt,s=new De,o=new Io,l=new Po,c={},h=e.maxTextureSize,d={[xi]:ke,[ke]:xi,[jr]:jr},u=new cr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:t_,fragmentShader:e_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Dt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ti;let p=this.type;this.render=function(v,E,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===$h&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ti);let A=i.getRenderTarget(),I=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Rn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=p!==this.type;U&&E.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=v.length;C<N;C++){let V=v[C],G=V.shadow;if(G===void 0){kt("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let K=G.getFrameExtents();n.multiply(K),a.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/K.x),n.x=a.x*K.x,G.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/K.y),n.y=a.y*K.y,G.mapSize.y=a.y));let z=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ia){if(V.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Xe(n.x,n.y,{format:Si,type:lr,minFilter:or,magFilter:or,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new En(n.x,n.y,Xr),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=Mn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Re,G.map.depthTexture.magFilter=Re}else V.isPointLight?(G.map=new k0(n.x),G.map.depthTexture=new Co(n.x,Vr)):(G.map=new Xe(n.x,n.y),G.map.depthTexture=new En(n.x,n.y,Vr)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=Mn,this.type===ti?(G.map.depthTexture.compareFunction=z?D0:N0,G.map.depthTexture.minFilter=or,G.map.depthTexture.magFilter=or):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Re,G.map.depthTexture.magFilter=Re);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,y);for(let $=0;$<j;$++){let ut=G.getCamera($);if(V.isPointLight){let ct=G.camera,Ht=G.matrix,Ut=V.distance||ct.far;Ut!==ct.far&&(ct.far=Ut,ct.updateProjectionMatrix()),Bs.setFromMatrixPosition(V.matrixWorld),ct.position.copy(Bs),Ll.copy(ct.position),Ll.add(r_[$]),ct.up.copy(n_[$]),ct.lookAt(Ll),ct.updateMatrixWorld(),Ht.makeTranslation(-Bs.x,-Bs.y,-Bs.z),nd.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),G._frustum.setFromProjectionMatrix(nd,ct.coordinateSystem,ct.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,$),i.clear();else{$===0&&(i.setRenderTarget(G.map),i.clear());let ct=G.getViewport($);s.set(a.x*ct.x,a.y*ct.y,a.x*ct.z,a.y*ct.w),P.viewport(s)}r=G.getFrustum($),b(E,y,ut,V,this.type)}G.isPointLightShadow!==!0&&this.type===Ia&&w(G,y),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,I,D)};function w(v,E){let y=t.update(_);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Xe(n.x,n.y,{format:Si,type:lr}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(E,null,y,u,_,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(E,null,y,f,_,null)}function R(v,E,y,A){let I=null,D=y.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)I=D;else if(I=y.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=I.uuid,U=E.uuid,C=c[P];C===void 0&&(C={},c[P]=C);let N=C[U];N===void 0&&(N=I.clone(),C[U]=N,E.addEventListener("dispose",S)),I=N}if(I.visible=E.visible,I.wireframe=E.wireframe,A===Ia?I.side=E.shadowSide!==null?E.shadowSide:E.side:I.side=E.shadowSide!==null?E.shadowSide:d[E.side],I.alphaMap=E.alphaMap,I.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,I.map=E.map,I.clipShadows=E.clipShadows,I.clippingPlanes=E.clippingPlanes,I.clipIntersection=E.clipIntersection,I.displacementMap=E.displacementMap,I.displacementScale=E.displacementScale,I.displacementBias=E.displacementBias,I.wireframeLinewidth=E.wireframeLinewidth,I.linewidth=E.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let P=i.properties.get(I);P.light=y}return I}function b(v,E,y,A,I){if(v.visible===!1)return;if(v.layers.test(E.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===Ia)&&(!v.frustumCulled||v.intersectsFrustum(r))){v.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld);let U=t.update(v),C=v.material;if(Array.isArray(C)){let N=U.groups;for(let V=0,G=N.length;V<G;V++){let K=N[V],z=C[K.materialIndex];if(z&&z.visible){let j=R(v,z,A,I);v.onBeforeShadow(i,v,E,y,U,j,K),i.renderBufferDirect(y,null,U,j,v,K),v.onAfterShadow(i,v,E,y,U,j,K)}}}else if(C.visible){let N=R(v,C,A,I);v.onBeforeShadow(i,v,E,y,U,N,null),i.renderBufferDirect(y,null,U,N,v,null),v.onAfterShadow(i,v,E,y,U,N,null)}}let P=v.children;for(let U=0,C=P.length;U<C;U++)b(P[U],E,y,A,I)}function S(v){v.target.removeEventListener("dispose",S);for(let y in c){let A=c[y],I=v.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function a_(i,t){function e(){let O=!1,mt=new De,rt=null,gt=new De(0,0,0,0);return{setMask:function(vt){rt!==vt&&!O&&(i.colorMask(vt,vt,vt,vt),rt=vt)},setLocked:function(vt){O=vt},setClear:function(vt,st,Nt,Ct,Ee){Ee===!0&&(vt*=Ct,st*=Ct,Nt*=Ct),mt.set(vt,st,Nt,Ct),gt.equals(mt)===!1&&(i.clearColor(vt,st,Nt,Ct),gt.copy(mt))},reset:function(){O=!1,rt=null,gt.set(-1,0,0,0)}}}function r(){let O=!1,mt=!1,rt=null,gt=null,vt=null;return{setReversed:function(st){if(mt!==st){let Nt=t.get("EXT_clip_control");st?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),mt=st;let Ct=vt;vt=null,this.setClear(Ct)}},getReversed:function(){return mt},setTest:function(st){st?at(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(st){rt!==st&&!O&&(i.depthMask(st),rt=st)},setFunc:function(st){if(mt&&(st=Iu[st]),gt!==st){switch(st){case go:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case wa:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case vo:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=st}},setLocked:function(st){O=st},setClear:function(st){vt!==st&&(vt=st,mt&&(st=1-st),i.clearDepth(st))},reset:function(){O=!1,rt=null,gt=null,vt=null,mt=!1}}}function n(){let O=!1,mt=null,rt=null,gt=null,vt=null,st=null,Nt=null,Ct=null,Ee=null;return{setTest:function(ue){O||(ue?at(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(ue){mt!==ue&&!O&&(i.stencilMask(ue),mt=ue)},setFunc:function(ue,nn,_n){(rt!==ue||gt!==nn||vt!==_n)&&(i.stencilFunc(ue,nn,_n),rt=ue,gt=nn,vt=_n)},setOp:function(ue,nn,_n){(st!==ue||Nt!==nn||Ct!==_n)&&(i.stencilOp(ue,nn,_n),st=ue,Nt=nn,Ct=_n)},setLocked:function(ue){O=ue},setClear:function(ue){Ee!==ue&&(i.clearStencil(ue),Ee=ue)},reset:function(){O=!1,mt=null,rt=null,gt=null,vt=null,st=null,Nt=null,Ct=null,Ee=null}}}let a=new e,s=new r,o=new n,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,m=!1,p=null,w=null,R=null,b=null,S=null,v=null,E=null,y=new St(0,0,0),A=0,I=!1,D=null,P=null,U=null,C=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=K>=2);let j=null,$={},ut=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Ht=new De().fromArray(ut),Ut=new De().fromArray(ct);function ee(O,mt,rt,gt){let vt=new Uint8Array(4),st=i.createTexture();i.bindTexture(O,st),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<rt;Nt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(mt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return st}let tt={};tt[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),at(i.DEPTH_TEST),s.setFunc(wa),ie(!1),Ne(Kc),at(i.CULL_FACE),le(Rn);function at(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Et(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Wt(O,mt){return u[O]!==mt?(i.bindFramebuffer(O,mt),u[O]=mt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function wt(O,mt){let rt=g,gt=!1;if(O){rt=f.get(mt),rt===void 0&&(rt=[],f.set(mt,rt));let vt=O.textures;if(rt.length!==vt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Nt=vt.length;st<Nt;st++)rt[st]=i.COLOR_ATTACHMENT0+st;rt.length=vt.length,gt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,gt=!0);gt&&i.drawBuffers(rt)}function Kt(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let $e={[zi]:i.FUNC_ADD,[Qh]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};$e[eu]=i.MIN,$e[ru]=i.MAX;let re={[nu]:i.ZERO,[iu]:i.ONE,[au]:i.SRC_COLOR,[el]:i.SRC_ALPHA,[uu]:i.SRC_ALPHA_SATURATE,[lu]:i.DST_COLOR,[ou]:i.DST_ALPHA,[su]:i.ONE_MINUS_SRC_COLOR,[rl]:i.ONE_MINUS_SRC_ALPHA,[hu]:i.ONE_MINUS_DST_COLOR,[cu]:i.ONE_MINUS_DST_ALPHA,[du]:i.CONSTANT_COLOR,[fu]:i.ONE_MINUS_CONSTANT_COLOR,[pu]:i.CONSTANT_ALPHA,[mu]:i.ONE_MINUS_CONSTANT_ALPHA};function le(O,mt,rt,gt,vt,st,Nt,Ct,Ee,ue){if(O===Rn){m===!0&&(Et(i.BLEND),m=!1);return}if(m===!1&&(at(i.BLEND),m=!0),O!==Kh){if(O!==p||ue!==I){if((w!==zi||S!==zi)&&(i.blendEquation(i.FUNC_ADD),w=zi,S=zi),ue)switch(O){case Pa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Je:i.blendFunc(i.ONE,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",O);break}else switch(O){case Pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Je:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tl:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",O);break}R=null,b=null,v=null,E=null,y.set(0,0,0),A=0,p=O,I=ue}return}vt=vt||mt,st=st||rt,Nt=Nt||gt,(mt!==w||vt!==S)&&(i.blendEquationSeparate($e[mt],$e[vt]),w=mt,S=vt),(rt!==R||gt!==b||st!==v||Nt!==E)&&(i.blendFuncSeparate(re[rt],re[gt],re[st],re[Nt]),R=rt,b=gt,v=st,E=Nt),(Ct.equals(y)===!1||Ee!==A)&&(i.blendColor(Ct.r,Ct.g,Ct.b,Ee),y.copy(Ct),A=Ee),p=O,I=!1}function Te(O,mt){O.side===jr?Et(i.CULL_FACE):at(i.CULL_FACE);let rt=O.side===ke;mt&&(rt=!rt),ie(rt),O.blending===Pa&&O.transparent===!1?le(Rn):le(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),a.setMask(O.colorWrite);let gt=O.stencilWrite;o.setTest(gt),gt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),wr(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(O){D!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),D=O)}function Ne(O){O!==Zh?(at(i.CULL_FACE),O!==P&&(O===Kc?i.cullFace(i.BACK):O===Jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),P=O}function rr(O){O!==U&&(G&&i.lineWidth(O),U=O)}function wr(O,mt,rt){O?(at(i.POLYGON_OFFSET_FILL),(C!==mt||N!==rt)&&(C=mt,N=rt,s.getReversed()&&(mt=-mt),i.polygonOffset(mt,rt))):Et(i.POLYGON_OFFSET_FILL)}function Fe(O){O?at(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function We(O){O===void 0&&(O=i.TEXTURE0+V-1),j!==O&&(i.activeTexture(O),j=O)}function k(O,mt,rt){rt===void 0&&(j===null?rt=i.TEXTURE0+V-1:rt=j);let gt=$[rt];gt===void 0&&(gt={type:void 0,texture:void 0},$[rt]=gt),(gt.type!==O||gt.texture!==mt)&&(j!==rt&&(i.activeTexture(rt),j=rt),i.bindTexture(O,mt||tt[O]),gt.type=O,gt.texture=mt)}function fr(){let O=$[j];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function x(){try{i.texSubImage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function q(){try{i.texSubImage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function ht(){try{i.texStorage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function dt(){try{i.texStorage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function et(){try{i.texImage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function it(){try{i.texImage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function ft(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function It(O,mt){d[O]!==mt&&(i.pixelStorei(O,mt),d[O]=mt)}function _t(O){Ht.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ht.copy(O))}function pt(O){Ut.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Ut.copy(O))}function Pt(O,mt){let rt=c.get(mt);rt===void 0&&(rt=new WeakMap,c.set(mt,rt));let gt=rt.get(O);gt===void 0&&(gt=i.getUniformBlockIndex(mt,O.name),rt.set(O,gt))}function Ft(O,mt){let gt=c.get(mt).get(O);l.get(mt)!==gt&&(i.uniformBlockBinding(mt,gt,O.__bindingPointIndex),l.set(mt,gt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,$={},u={},f=new WeakMap,g=[],_=null,m=!1,p=null,w=null,R=null,b=null,S=null,v=null,E=null,y=new St(0,0,0),A=0,I=!1,D=null,P=null,U=null,C=null,N=null,Ht.set(0,0,i.canvas.width,i.canvas.height),Ut.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:at,disable:Et,bindFramebuffer:Wt,drawBuffers:wt,useProgram:Kt,setBlending:le,setMaterial:Te,setFlipSided:ie,setCullFace:Ne,setLineWidth:rr,setPolygonOffset:wr,setScissorTest:Fe,activeTexture:We,bindTexture:k,unbindTexture:fr,compressedTexImage2D:me,compressedTexImage3D:B,texImage2D:et,texImage3D:it,pixelStorei:It,getParameter:ft,updateUBOMapping:Pt,uniformBlockBinding:Ft,texStorage2D:ht,texStorage3D:dt,texSubImage2D:x,texSubImage3D:q,compressedTexSubImage2D:Z,compressedTexSubImage3D:Q,scissor:_t,viewport:pt,reset:Xt}}function s_(i,t,e,r,n,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(B,x){return g?new OffscreenCanvas(B,x):os("canvas")}function m(B,x,q){let Z=1,Q=me(B);if((Q.width>q||Q.height>q)&&(Z=q/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ht=Math.floor(Z*Q.width),dt=Math.floor(Z*Q.height);u===void 0&&(u=_(ht,dt));let et=x?_(ht,dt):u;return et.width=ht,et.height=dt,et.getContext("2d").drawImage(B,0,0,ht,dt),kt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ht+"x"+dt+")."),et}else return"data"in B&&kt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),B;return B}function p(B){return B.generateMipmaps}function w(B){i.generateMipmap(B)}function R(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(B,x,q,Z,Q,ht=!1){if(B!==null){if(i[B]!==void 0)return i[B];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let dt;Z&&(dt=t.get("EXT_texture_norm16"),dt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=x;if(x===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8),q===i.UNSIGNED_SHORT&&dt&&(et=dt.R16_EXT),q===i.SHORT&&dt&&(et=dt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),x===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8),q===i.UNSIGNED_SHORT&&dt&&(et=dt.RG16_EXT),q===i.SHORT&&dt&&(et=dt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),x===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),x===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),x===i.RGB&&(q===i.UNSIGNED_SHORT&&dt&&(et=dt.RGB16_EXT),q===i.SHORT&&dt&&(et=dt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),x===i.RGBA){let it=ht?ss:ae.getTransfer(Q);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=it===fe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&dt&&(et=dt.RGBA16_EXT),q===i.SHORT&&dt&&(et=dt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function S(B,x){let q;return B?x===null||x===Vr||x===Na?q=i.DEPTH24_STENCIL8:x===Xr?q=i.DEPTH32F_STENCIL8:x===La&&(q=i.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Vr||x===Na?q=i.DEPTH_COMPONENT24:x===Xr?q=i.DEPTH_COMPONENT32F:x===La&&(q=i.DEPTH_COMPONENT16),q}function v(B,x){return p(B)===!0||B.isFramebufferTexture&&B.minFilter!==Re&&B.minFilter!==or?Math.log2(Math.max(x.width,x.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?x.mipmaps.length:1}function E(B){let x=B.target;x.removeEventListener("dispose",E),A(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&d.delete(x)}function y(B){let x=B.target;x.removeEventListener("dispose",y),D(x)}function A(B){let x=r.get(B);if(x.__webglInit===void 0)return;let q=B.source,Z=f.get(q);if(Z){let Q=Z[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&I(B),Object.keys(Z).length===0&&f.delete(q)}r.remove(B)}function I(B){let x=r.get(B);i.deleteTexture(x.__webglTexture);let q=B.source,Z=f.get(q);delete Z[x.__cacheKey],s.memory.textures--}function D(B){let x=r.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),r.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let Q=0;Q<x.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let q=B.textures;for(let Z=0,Q=q.length;Z<Q;Z++){let ht=r.get(q[Z]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),s.memory.textures--),r.remove(q[Z])}r.remove(B)}let P=0;function U(){P=0}function C(){return P}function N(B){P=B}function V(){let B=P;return B>=n.maxTextures&&kt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+n.maxTextures),P+=1,B}function G(B){let x=[];return x.push(B.wrapS),x.push(B.wrapT),x.push(B.wrapR||0),x.push(B.magFilter),x.push(B.minFilter),x.push(B.anisotropy),x.push(B.internalFormat),x.push(B.format),x.push(B.type),x.push(B.generateMipmaps),x.push(B.premultiplyAlpha),x.push(B.flipY),x.push(B.unpackAlignment),x.push(B.colorSpace),x.join()}function K(B,x){let q=r.get(B);if(B.isVideoTexture&&k(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&q.__version!==B.version){let Z=B.image;if(Z===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(q,B,x);return}}else B.isExternalTexture&&(q.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+x)}function z(B,x){let q=r.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&q.__version!==B.version){Et(q,B,x);return}else B.isExternalTexture&&(q.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+x)}function j(B,x){let q=r.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&q.__version!==B.version){Et(q,B,x);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+x)}function $(B,x){let q=r.get(B);if(B.isCubeDepthTexture!==!0&&B.version>0&&q.__version!==B.version){Wt(q,B,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+x)}let ut={[pi]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},ct={[Re]:i.NEAREST,[yu]:i.NEAREST_MIPMAP_NEAREST,[Ms]:i.NEAREST_MIPMAP_LINEAR,[or]:i.LINEAR,[Zo]:i.LINEAR_MIPMAP_NEAREST,[Yr]:i.LINEAR_MIPMAP_LINEAR},Ht={[Mu]:i.NEVER,[Au]:i.ALWAYS,[Su]:i.LESS,[N0]:i.LEQUAL,[wu]:i.EQUAL,[D0]:i.GEQUAL,[Tu]:i.GREATER,[Eu]:i.NOTEQUAL};function Ut(B,x){if(x.type===Xr&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===or||x.magFilter===Zo||x.magFilter===Ms||x.magFilter===Yr||x.minFilter===or||x.minFilter===Zo||x.minFilter===Ms||x.minFilter===Yr)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,ut[x.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,ut[x.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,ut[x.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,ct[x.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Ht[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Re||x.minFilter!==Ms&&x.minFilter!==Yr||x.type===Xr&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||r.get(x).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),r.get(x).__currentAnisotropy=x.anisotropy}}}function ee(B,x){let q=!1;B.__webglInit===void 0&&(B.__webglInit=!0,x.addEventListener("dispose",E));let Z=x.source,Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));let ht=G(x);if(ht!==B.__cacheKey){Q[ht]===void 0&&(Q[ht]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,q=!0),Q[ht].usedTimes++;let dt=Q[B.__cacheKey];dt!==void 0&&(Q[B.__cacheKey].usedTimes--,dt.usedTimes===0&&I(x)),B.__cacheKey=ht,B.__webglTexture=Q[ht].texture}return q}function tt(B,x,q){return Math.floor(Math.floor(B/q)/x)}function at(B,x,q,Z){let ht=B.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,q,Z,x.data);else{ht.sort((It,_t)=>It.start-_t.start);let dt=0;for(let It=1;It<ht.length;It++){let _t=ht[dt],pt=ht[It],Pt=_t.start+_t.count,Ft=tt(pt.start,x.width,4),Xt=tt(_t.start,x.width,4);pt.start<=Pt+1&&Ft===Xt&&tt(pt.start+pt.count-1,x.width,4)===Ft?_t.count=Math.max(_t.count,pt.start+pt.count-_t.start):(++dt,ht[dt]=pt)}ht.length=dt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let It=0,_t=ht.length;It<_t;It++){let pt=ht[It],Pt=Math.floor(pt.start/4),Ft=Math.ceil(pt.count/4),Xt=Pt%x.width,O=Math.floor(Pt/x.width),mt=Ft,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Xt,O,mt,rt,q,Z,x.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function Et(B,x,q){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);let Q=ee(B,x),ht=x.source;e.bindTexture(Z,B.__webglTexture,i.TEXTURE0+q);let dt=r.get(ht);if(ht.version!==dt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let rt=ae.getPrimaries(ae.workingColorSpace),gt=x.colorSpace===ei?null:ae.getPrimaries(x.colorSpace),vt=x.colorSpace===ei||rt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let it=m(x.image,!1,n.maxTextureSize);it=fr(x,it);let ft=a.convert(x.format,x.colorSpace),It=a.convert(x.type),_t=b(x.internalFormat,ft,It,x.normalized,x.colorSpace,x.isVideoTexture);Ut(Z,x);let pt,Pt=x.mipmaps,Ft=x.isVideoTexture!==!0,Xt=dt.__version===void 0||Q===!0,O=ht.dataReady,mt=v(x,it);if(x.isDepthTexture)_t=S(x.format===Mi,x.type),Xt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,_t,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,_t,it.width,it.height,0,ft,It,null));else if(x.isDataTexture)if(Pt.length>0){Ft&&Xt&&e.texStorage2D(i.TEXTURE_2D,mt,_t,Pt[0].width,Pt[0].height);for(let rt=0,gt=Pt.length;rt<gt;rt++)pt=Pt[rt],Ft?O&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt.width,pt.height,ft,It,pt.data):e.texImage2D(i.TEXTURE_2D,rt,_t,pt.width,pt.height,0,ft,It,pt.data);x.generateMipmaps=!1}else Ft?(Xt&&e.texStorage2D(i.TEXTURE_2D,mt,_t,it.width,it.height),O&&at(x,it,ft,It)):e.texImage2D(i.TEXTURE_2D,0,_t,it.width,it.height,0,ft,It,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ft&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,_t,Pt[0].width,Pt[0].height,it.depth);for(let rt=0,gt=Pt.length;rt<gt;rt++)if(pt=Pt[rt],x.format!==Zr)if(ft!==null)if(Ft){if(O)if(x.layerUpdates.size>0){let vt=Ml(pt.width,pt.height,x.format,x.type);for(let st of x.layerUpdates){let Nt=pt.data.subarray(st*vt/pt.data.BYTES_PER_ELEMENT,(st+1)*vt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,st,pt.width,pt.height,1,ft,Nt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,pt.width,pt.height,it.depth,ft,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,_t,pt.width,pt.height,it.depth,0,pt.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,pt.width,pt.height,it.depth,ft,It,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,_t,pt.width,pt.height,it.depth,0,ft,It,pt.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Ft&&Xt&&e.texStorage2D(i.TEXTURE_2D,mt,_t,Pt[0].width,Pt[0].height);for(let rt=0,gt=Pt.length;rt<gt;rt++)pt=Pt[rt],x.format!==Zr?ft!==null?Ft?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,_t,pt.width,pt.height,0,pt.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?O&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt.width,pt.height,ft,It,pt.data):e.texImage2D(i.TEXTURE_2D,rt,_t,pt.width,pt.height,0,ft,It,pt.data)}else if(x.isDataArrayTexture)if(Ft){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,_t,it.width,it.height,it.depth),O)if(x.layerUpdates.size>0){let rt=Ml(it.width,it.height,x.format,x.type);for(let gt of x.layerUpdates){let vt=it.data.subarray(gt*rt/it.data.BYTES_PER_ELEMENT,(gt+1)*rt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,it.width,it.height,1,ft,It,vt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,It,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,it.width,it.height,it.depth,0,ft,It,it.data);else if(x.isData3DTexture)Ft?(Xt&&e.texStorage3D(i.TEXTURE_3D,mt,_t,it.width,it.height,it.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,It,it.data)):e.texImage3D(i.TEXTURE_3D,0,_t,it.width,it.height,it.depth,0,ft,It,it.data);else if(x.isFramebufferTexture){if(Xt)if(Ft)e.texStorage2D(i.TEXTURE_2D,mt,_t,it.width,it.height);else{let rt=it.width,gt=it.height;for(let vt=0;vt<mt;vt++)e.texImage2D(i.TEXTURE_2D,vt,_t,rt,gt,0,ft,It,null),rt>>=1,gt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let rt=i.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),it.parentNode!==rt){rt.appendChild(it),d.add(x),rt.onpaint=gt=>{let vt=gt.changedElements;for(let st of d)vt.includes(st.image)&&(st.needsUpdate=!0)},rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let vt=i.RGBA,st=i.RGBA,Nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,vt,st,Nt,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Ft&&Xt){let rt=me(Pt[0]);e.texStorage2D(i.TEXTURE_2D,mt,_t,rt.width,rt.height)}for(let rt=0,gt=Pt.length;rt<gt;rt++)pt=Pt[rt],Ft?O&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ft,It,pt):e.texImage2D(i.TEXTURE_2D,rt,_t,ft,It,pt);x.generateMipmaps=!1}else if(Ft){if(Xt){let rt=me(it);e.texStorage2D(i.TEXTURE_2D,mt,_t,rt.width,rt.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,It,it)}else e.texImage2D(i.TEXTURE_2D,0,_t,ft,It,it);p(x)&&w(Z),dt.__version=ht.version,x.onUpdate&&x.onUpdate(x)}B.__version=x.version}function Wt(B,x,q){if(x.image.length!==6)return;let Z=ee(B,x),Q=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+q);let ht=r.get(Q);if(Q.version!==ht.__version||Z===!0){e.activeTexture(i.TEXTURE0+q);let dt=ae.getPrimaries(ae.workingColorSpace),et=x.colorSpace===ei?null:ae.getPrimaries(x.colorSpace),it=x.colorSpace===ei||dt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ft=x.isCompressedTexture||x.image[0].isCompressedTexture,It=x.image[0]&&x.image[0].isDataTexture,_t=[];for(let st=0;st<6;st++)!ft&&!It?_t[st]=m(x.image[st],!0,n.maxCubemapSize):_t[st]=It?x.image[st].image:x.image[st],_t[st]=fr(x,_t[st]);let pt=_t[0],Pt=a.convert(x.format,x.colorSpace),Ft=a.convert(x.type),Xt=b(x.internalFormat,Pt,Ft,x.normalized,x.colorSpace),O=x.isVideoTexture!==!0,mt=ht.__version===void 0||Z===!0,rt=Q.dataReady,gt=v(x,pt);Ut(i.TEXTURE_CUBE_MAP,x);let vt;if(ft){O&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Xt,pt.width,pt.height);for(let st=0;st<6;st++){vt=_t[st].mipmaps;for(let Nt=0;Nt<vt.length;Nt++){let Ct=vt[Nt];x.format!==Zr?Pt!==null?O?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt,0,0,Ct.width,Ct.height,Pt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt,Xt,Ct.width,Ct.height,0,Ct.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt,0,0,Ct.width,Ct.height,Pt,Ft,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt,Xt,Ct.width,Ct.height,0,Pt,Ft,Ct.data)}}}else{if(vt=x.mipmaps,O&&mt){vt.length>0&&gt++;let st=me(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Xt,st.width,st.height)}for(let st=0;st<6;st++)if(It){O?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,_t[st].width,_t[st].height,Pt,Ft,_t[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Xt,_t[st].width,_t[st].height,0,Pt,Ft,_t[st].data);for(let Nt=0;Nt<vt.length;Nt++){let Ee=vt[Nt].image[st].image;O?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt+1,0,0,Ee.width,Ee.height,Pt,Ft,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt+1,Xt,Ee.width,Ee.height,0,Pt,Ft,Ee.data)}}else{O?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Pt,Ft,_t[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Xt,Pt,Ft,_t[st]);for(let Nt=0;Nt<vt.length;Nt++){let Ct=vt[Nt];O?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt+1,0,0,Pt,Ft,Ct.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt+1,Xt,Pt,Ft,Ct.image[st])}}}p(x)&&w(i.TEXTURE_CUBE_MAP),ht.__version=Q.version,x.onUpdate&&x.onUpdate(x)}B.__version=x.version}function wt(B,x,q,Z,Q,ht){let dt=a.convert(q.format,q.colorSpace),et=a.convert(q.type),it=b(q.internalFormat,dt,et,q.normalized,q.colorSpace),ft=r.get(x),It=r.get(q);if(It.__renderTarget=x,!ft.__hasExternalTextures){let _t=Math.max(1,x.width>>ht),pt=Math.max(1,x.height>>ht);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ht,it,_t,pt,x.depth,0,dt,et,null):e.texImage2D(Q,ht,it,_t,pt,0,dt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),We(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,It.__webglTexture,0,Fe(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,It.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(B,x,q){if(i.bindRenderbuffer(i.RENDERBUFFER,B),x.depthBuffer){let Z=x.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,ht=S(x.stencilBuffer,Q),dt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;We(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(x),ht,x.width,x.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(x),ht,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ht,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,B)}else{let Z=x.textures;for(let Q=0;Q<Z.length;Q++){let ht=Z[Q],dt=a.convert(ht.format,ht.colorSpace),et=a.convert(ht.type),it=b(ht.internalFormat,dt,et,ht.normalized,ht.colorSpace);We(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(x),it,x.width,x.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(B,x,q){let Z=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=r.get(x.depthTexture);if(Q.__renderTarget=x,(!Q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,x.depthTexture.addEventListener("dispose",E)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,x.depthTexture);let ft=a.convert(x.depthTexture.format),It=a.convert(x.depthTexture.type),_t;x.depthTexture.format===Mn?_t=i.DEPTH_COMPONENT24:x.depthTexture.format===Mi&&(_t=i.DEPTH24_STENCIL8);for(let pt=0;pt<6;pt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,_t,x.width,x.height,0,ft,It,null)}}else K(x.depthTexture,0);let ht=Q.__webglTexture,dt=Fe(x),et=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,it=x.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Mn)We(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,et,ht,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,it,et,ht,0);else if(x.depthTexture.format===Mi)We(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,et,ht,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,it,et,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(B){let x=r.get(B),q=B.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==B.depthTexture){let Z=B.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=Z}if(B.depthTexture&&!x.__autoAllocateDepthBuffer)if(q)for(let Z=0;Z<6;Z++)$e(x.__webglFramebuffer[Z],B,Z);else{let Z=B.texture.mipmaps;Z&&Z.length>0?$e(x.__webglFramebuffer[0],B,0):$e(x.__webglFramebuffer,B,0)}else if(q){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),Kt(x.__webglDepthbuffer[Z],B,!1);else{let Q=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ht)}}else{let Z=B.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Kt(x.__webglDepthbuffer,B,!1);else{let Q=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ht)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(B,x,q){let Z=r.get(B);x!==void 0&&wt(Z.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&re(B)}function Te(B){let x=B.texture,q=r.get(B),Z=r.get(x);B.addEventListener("dispose",y);let Q=B.textures,ht=B.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,s.memory.textures++),ht){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(x.mipmaps&&x.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let it=0;it<x.mipmaps.length;it++)q.__webglFramebuffer[et][it]=i.createFramebuffer()}else q.__webglFramebuffer[et]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<x.mipmaps.length;et++)q.__webglFramebuffer[et]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(dt)for(let et=0,it=Q.length;et<it;et++){let ft=r.get(Q[et]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),s.memory.textures++)}if(B.samples>0&&We(B)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<Q.length;et++){let it=Q[et];q.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let ft=a.convert(it.format,it.colorSpace),It=a.convert(it.type),_t=b(it.internalFormat,ft,It,it.normalized,it.colorSpace,B.isXRRenderTarget===!0),pt=Fe(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,_t,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,q.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(q.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,x);for(let et=0;et<6;et++)if(x.mipmaps&&x.mipmaps.length>0)for(let it=0;it<x.mipmaps.length;it++)wt(q.__webglFramebuffer[et][it],B,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else wt(q.__webglFramebuffer[et],B,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);p(x)&&w(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let et=0,it=Q.length;et<it;et++){let ft=Q[et],It=r.get(ft),_t=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(_t=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,It.__webglTexture),Ut(_t,ft),wt(q.__webglFramebuffer,B,ft,i.COLOR_ATTACHMENT0+et,_t,0),p(ft)&&w(_t)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(et=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,Z.__webglTexture),Ut(et,x),x.mipmaps&&x.mipmaps.length>0)for(let it=0;it<x.mipmaps.length;it++)wt(q.__webglFramebuffer[it],B,x,i.COLOR_ATTACHMENT0,et,it);else wt(q.__webglFramebuffer,B,x,i.COLOR_ATTACHMENT0,et,0);p(x)&&w(et),e.unbindTexture()}B.depthBuffer&&re(B)}function ie(B){let x=B.textures;for(let q=0,Z=x.length;q<Z;q++){let Q=x[q];if(p(Q)){let ht=R(B),dt=r.get(Q).__webglTexture;e.bindTexture(ht,dt),w(ht),e.unbindTexture()}}}let Ne=[],rr=[];function wr(B){if(B.samples>0){if(We(B)===!1){let x=B.textures,q=B.width,Z=B.height,Q=i.COLOR_BUFFER_BIT,ht=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=r.get(B),et=x.length>1;if(et)for(let ft=0;ft<x.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer);let it=B.texture.mipmaps;it&&it.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);let It=r.get(x[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,q,Z,0,0,q,Z,Q,i.NEAREST),l===!0&&(Ne.length=0,rr.length=0,Ne.push(i.COLOR_ATTACHMENT0+ft),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&(Ne.push(ht),rr.push(ht),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rr)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let ft=0;ft<x.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);let It=r.get(x[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let x=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Fe(B){return Math.min(n.maxSamples,B.samples)}function We(B){let x=r.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function k(B){let x=s.render.frame;h.get(B)!==x&&(h.set(B,x),B.update())}function fr(B,x){let q=B.colorSpace,Z=B.format,Q=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||q!==as&&q!==ei&&(ae.getTransfer(q)===fe?(Z!==Zr||Q!==Ar)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",q)),x}function me(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.getTextureUnits=C,this.setTextureUnits=N,this.setTexture2D=K,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=$,this.rebindTextures=le,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=wr,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=We,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function o_(i,t){function e(r,n=ei){let a,s=ae.getTransfer(n);if(r===Ar)return i.UNSIGNED_BYTE;if(r===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(r===fl)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(r===ul)return i.BYTE;if(r===dl)return i.SHORT;if(r===La)return i.UNSIGNED_SHORT;if(r===Jo)return i.INT;if(r===Vr)return i.UNSIGNED_INT;if(r===Xr)return i.FLOAT;if(r===lr)return i.HALF_FLOAT;if(r===ml)return i.ALPHA;if(r===gl)return i.RGB;if(r===Zr)return i.RGBA;if(r===Mn)return i.DEPTH_COMPONENT;if(r===Mi)return i.DEPTH_STENCIL;if(r===Qo)return i.RED;if(r===t0)return i.RED_INTEGER;if(r===Si)return i.RG;if(r===e0)return i.RG_INTEGER;if(r===r0)return i.RGBA_INTEGER;if(r===Ss||r===ws||r===Ts||r===Es)if(s===fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ss)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ws)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ts)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Es)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ss)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ws)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ts)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Es)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===n0||r===i0||r===a0||r===s0)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===n0)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===i0)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===a0)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===s0)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===o0||r===c0||r===l0||r===h0||r===u0||r===As||r===d0)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===o0||r===c0)return s===fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===l0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===h0)return a.COMPRESSED_R11_EAC;if(r===u0)return a.COMPRESSED_SIGNED_R11_EAC;if(r===As)return a.COMPRESSED_RG11_EAC;if(r===d0)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===f0||r===p0||r===m0||r===g0||r===_0||r===y0||r===b0||r===x0||r===v0||r===M0||r===S0||r===w0||r===T0||r===E0)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===f0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===p0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===m0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===g0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===_0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===y0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===b0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===x0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===v0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===M0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===S0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===w0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===T0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===E0)return s===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===A0||r===R0||r===C0)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===A0)return s===fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===R0)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===C0)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===B0||r===I0||r===Rs||r===P0)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===B0)return a.COMPRESSED_RED_RGTC1_EXT;if(r===I0)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Rs)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===P0)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Na?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:e}}var c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let r=new ys(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,r=new cr({vertexShader:c_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new pe(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends Sn{constructor(t,e){super();let r=this,n=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Vl,p={},w=e.getContextAttributes(),R=null,b=null,S=[],v=[],E=new zt,y=null,A=null,I=new Ke;I.viewport=new De;let D=new Ke;D.viewport=new De;let P=[I,D],U=new Wo,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let at=S[tt];return at===void 0&&(at=new Ra,S[tt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(tt){let at=S[tt];return at===void 0&&(at=new Ra,S[tt]=at),at.getGripSpace()},this.getHand=function(tt){let at=S[tt];return at===void 0&&(at=new Ra,S[tt]=at),at.getHandSpace()};function V(tt){let at=v.indexOf(tt.inputSource);if(at===-1)return;let Et=S[at];Et!==void 0&&(Et.update(tt.inputSource,tt.frame,c||s),Et.dispatchEvent({type:tt.type,data:tt.inputSource}))}function G(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",K);for(let tt=0;tt<S.length;tt++){let at=v[tt];at!==null&&(v[tt]=null,S[tt].disconnect(at))}C=null,N=null,m.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(R),f=null,u=null,d=null,n=null,b=null,ee.stop(),r.isPresenting=!1,t.setPixelRatio(y),t.setSize(E.width,E.height,!1),A!==null){let tt=A.camera;tt.fov=A.fov,tt.zoom=A.zoom,tt.updateProjectionMatrix(),A=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){a=tt,r.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,r.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(tt){if(n=tt,n!==null){if(R=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",G),n.addEventListener("inputsourceschange",K),w.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Wt=null,wt=null;w.depth&&(wt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=w.stencil?Mi:Mn,Wt=w.stencil?Na:Vr);let Kt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Kt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Xe(u.textureWidth,u.textureHeight,{format:Zr,type:Ar,depthTexture:new En(u.textureWidth,u.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,e,Et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Xe(f.framebufferWidth,f.framebufferHeight,{format:Zr,type:Ar,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await n.requestReferenceSpace(o),ee.setContext(n),ee.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(tt){for(let at=0;at<tt.removed.length;at++){let Et=tt.removed[at],Wt=v.indexOf(Et);Wt>=0&&(v[Wt]=null,S[Wt].disconnect(Et))}for(let at=0;at<tt.added.length;at++){let Et=tt.added[at],Wt=v.indexOf(Et);if(Wt===-1){for(let Kt=0;Kt<S.length;Kt++)if(Kt>=v.length){v.push(Et),Wt=Kt;break}else if(v[Kt]===null){v[Kt]=Et,Wt=Kt;break}if(Wt===-1)break}let wt=S[Wt];wt&&wt.connect(Et)}}let z=new W,j=new W;function $(tt,at,Et){z.setFromMatrixPosition(at.matrixWorld),j.setFromMatrixPosition(Et.matrixWorld);let Wt=z.distanceTo(j),wt=at.projectionMatrix.elements,Kt=Et.projectionMatrix.elements,$e=wt[14]/(wt[10]-1),re=wt[14]/(wt[10]+1),le=(wt[9]+1)/wt[5],Te=(wt[9]-1)/wt[5],ie=(wt[8]-1)/wt[0],Ne=(Kt[8]+1)/Kt[0],rr=$e*ie,wr=$e*Ne,Fe=Wt/(-ie+Ne),We=Fe*-ie;if(at.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(We),tt.translateZ(Fe),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),wt[10]===-1)tt.projectionMatrix.copy(at.projectionMatrix),tt.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let k=$e+Fe,fr=re+Fe,me=rr-We,B=wr+(Wt-We),x=le*re/fr*k,q=Te*re/fr*k;tt.projectionMatrix.makePerspective(me,B,x,q,k,fr),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function ut(tt,at){at===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(at.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(n===null)return;let at=tt.near,Et=tt.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),U.near=D.near=I.near=at,U.far=D.far=I.far=Et,(C!==U.near||N!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),C=U.near,N=U.far),U.layers.mask=tt.layers.mask|6,I.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let Wt=tt.parent,wt=U.cameras;ut(U,Wt);for(let Kt=0;Kt<wt.length;Kt++)ut(wt[Kt],Wt);wt.length===2?$(U,I,D):U.projectionMatrix.copy(I.projectionMatrix),A===null&&tt.isPerspectiveCamera&&(A={camera:tt,fov:tt.fov,zoom:tt.zoom}),ct(tt,U,Wt)};function ct(tt,at,Et){Et===null?tt.matrix.copy(at.matrixWorld):(tt.matrix.copy(Et.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(at.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(at.projectionMatrix),tt.projectionMatrixInverse.copy(at.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=ls*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(tt){l=tt,u!==null&&(u.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(tt){return p[tt]};let Ht=null;function Ut(tt,at){if(h=at.getViewerPose(c||s),g=at,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Wt=!1;Et.length!==U.cameras.length&&(U.cameras.length=0,Wt=!0);for(let re=0;re<Et.length;re++){let le=Et[re],Te=null;if(f!==null)Te=f.getViewport(le);else{let Ne=d.getViewSubImage(u,le);Te=Ne.viewport,re===0&&(t.setRenderTargetTextures(b,Ne.colorTexture,Ne.depthStencilTexture),t.setRenderTarget(b))}let ie=P[re];ie===void 0&&(ie=new Ke,ie.layers.enable(re),ie.viewport=new De,P[re]=ie),ie.matrix.fromArray(le.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(le.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Te.x,Te.y,Te.width,Te.height),re===0&&(U.matrix.copy(ie.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Wt===!0&&U.cameras.push(ie)}let wt=n.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=r.getBinding();let re=d.getDepthInformation(Et[0]);re&&re.isValid&&re.texture&&m.init(re,n.renderState)}if(wt&&wt.includes("camera-access")&&_){t.state.unbindTexture(),d=r.getBinding();for(let re=0;re<Et.length;re++){let le=Et[re].camera;if(le){let Te=p[le];Te||(Te=new ys,p[le]=Te);let ie=d.getCameraImage(le);Te.sourceTexture=ie}}}}for(let Et=0;Et<S.length;Et++){let Wt=v[Et],wt=S[Et];Wt!==null&&wt!==void 0&&wt.update(Wt,at,c||s)}Ht&&Ht(tt,at),at.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:at}),g=null}let ee=new id;ee.setAnimationLoop(Ut),this.setAnimationLoop=function(tt){Ht=tt},this.dispose=function(){}}},h_=new Yt,hd=new Gt;hd.set(-1,0,0,0,1,0,0,0,1);function u_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function r(m,p){p.color.getRGB(m.fogColor.value,bl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,w,R,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),d(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),_(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,R):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),R=w.envMap,b=w.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,R){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=R*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function d_(i,t,e,r){let n={},a={},s=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let v=S.program;r.uniformBlockBinding(b,v)}function c(b,S){let v=n[b.id];v===void 0&&(m(b),v=h(b),n[b.id]=v,b.addEventListener("dispose",w));let E=S.program;r.updateUBOMapping(b,E);let y=t.render.frame;a[b.id]!==y&&(u(b),a[b.id]=y)}function h(b){let S=d();b.__bindingPointIndex=S;let v=i.createBuffer(),E=b.__size,y=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function d(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return Ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let S=n[b.id],v=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,A=v.length;y<A;y++){let I=v[y];if(Array.isArray(I))for(let D=0,P=I.length;D<P;D++)f(I[D],y,D,E);else f(I,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,S,v,E){if(_(b,S,v,E)===!0){let y=b.__offset,A=b.value;if(Array.isArray(A)){let I=0;for(let D=0;D<A.length;D++){let P=A[D],U=p(P);g(P,b.__data,I),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(I+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,b.__data)}}function g(b,S,v){typeof b=="number"||typeof b=="boolean"?S[0]=b:b.isMatrix3?(S[0]=b.elements[0],S[1]=b.elements[1],S[2]=b.elements[2],S[3]=0,S[4]=b.elements[3],S[5]=b.elements[4],S[6]=b.elements[5],S[7]=0,S[8]=b.elements[6],S[9]=b.elements[7],S[10]=b.elements[8],S[11]=0):ArrayBuffer.isView(b)?S.set(new b.constructor(b.buffer,b.byteOffset,S.length)):b.toArray(S,v)}function _(b,S,v,E){let y=b.value,A=S+"_"+v;if(E[A]===void 0)return typeof y=="number"||typeof y=="boolean"?E[A]=y:ArrayBuffer.isView(y)?E[A]=y.slice():E[A]=y.clone(),!0;{let I=E[A];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return E[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function m(b){let S=b.uniforms,v=0,E=16;for(let A=0,I=S.length;A<I;A++){let D=Array.isArray(S[A])?S[A]:[S[A]];for(let P=0,U=D.length;P<U;P++){let C=D[P],N=Array.isArray(C.value)?C.value:[C.value];for(let V=0,G=N.length;V<G;V++){let K=N[V],z=p(K),j=v%E,$=j%z.boundary,ut=j+$;v+=$,ut!==0&&E-ut<z.storage&&(v+=E-ut),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=z.storage}}}let y=v%E;return y>0&&(v+=E-y),b.__size=v,b.__cache={},this}function p(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",b),S}function w(b){let S=b.target;S.removeEventListener("dispose",w);let v=s.indexOf(S.__bindingPointIndex);s.splice(v,1),i.deleteBuffer(n[S.id]),delete n[S.id],delete a[S.id]}function R(){for(let b in n)i.deleteBuffer(n[b]);s=[],n={},a={}}return{bind:l,update:c,dispose:R}}var f_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function p_(){return Cn===null&&(Cn=new gs(f_,16,16,Si,lr),Cn.name="DFG_LUT",Cn.minFilter=or,Cn.magFilter=or,Cn.wrapS=vn,Cn.wrapT=vn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var Oa=class{constructor(t={}){let{canvas:e=Ru(),context:r=null,depth:n=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ar}=t;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=s;let _=f,m=new Set([r0,e0,t0]),p=new Set([Ar,Vr,La,Na,$o,Ko]),w=new Uint32Array(4),R=new Int32Array(4),b=new W,S=null,v=null,E=[],y=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,P=null,U=null,C=null,N=null;this._outputColorSpace=ze;let V=0,G=0,K=null,z=-1,j=null,$=new De,ut=new De,ct=null,Ht=new St(0),Ut=0,ee=e.width,tt=e.height,at=1,Et=null,Wt=null,wt=new De(0,0,ee,tt),Kt=new De(0,0,ee,tt),$e=!1,re=new Ca,le=!1,Te=!1,ie=new Yt,Ne=new W,rr=new De,wr={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function We(){return K===null?at:1}let k=r;function fr(T,F){return e.getContext(T,F)}let me,B,x,q,Z,Q,ht,dt,et,it,ft,It,_t,pt,Pt,Ft,Xt,O,mt,rt,gt,vt,st;try{let T={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Ee,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",nn,!1),k===null){let F="webgl2";if(k=fr(F,T),k===null)throw fr(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(T){throw e.removeEventListener("webglcontextlost",Ee,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",nn,!1),Ot("WebGLRenderer: "+T.message),T}function Nt(){me=new vm(k),me.init(),gt=new o_(k,me),B=new um(k,me,t,gt),x=new a_(k,me),B.reversedDepthBuffer&&u&&x.buffers.depth.setReversed(!0),U=k.createFramebuffer(),C=k.createFramebuffer(),N=k.createFramebuffer(),q=new wm(k),Z=new qg,Q=new s_(k,me,x,Z,B,gt,q),ht=new xm(I),dt=new Ef(k),vt=new lm(k,dt),et=new Mm(k,dt,q,vt),it=new Em(k,et,dt,vt,q),O=new Tm(k,B,Q),Pt=new dm(Z),ft=new Wg(I,ht,me,B,vt,Pt),It=new u_(I,Z),_t=new Yg,pt=new Qg(me),Xt=new cm(I,ht,x,it,g,l),Ft=new i_(I,it,B),st=new d_(k,q,B,x),mt=new hm(k,me,q),rt=new Sm(k,me,q),q.programs=ft.programs,I.capabilities=B,I.extensions=me,I.properties=Z,I.renderLists=_t,I.shadowMap=Ft,I.state=x,I.info=q}_!==Ar&&(A=new Rm(_,e.width,e.height,o,n,a));let Ct=new Gl(I,k);this.xr=Ct,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(T){T!==void 0&&(at=T,this.setSize(ee,tt,!1))},this.getSize=function(T){return T.set(ee,tt)},this.setSize=function(T,F,J=!0){if(Ct.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=T,tt=F,e.width=Math.floor(T*at),e.height=Math.floor(F*at),J===!0&&(e.style.width=T+"px",e.style.height=F+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(ee*at,tt*at).floor()},this.setDrawingBufferSize=function(T,F,J){ee=T,tt=F,at=J,e.width=Math.floor(T*J),e.height=Math.floor(F*J),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(_===Ar){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy($)},this.getViewport=function(T){return T.copy(wt)},this.setViewport=function(T,F,J,Y){T.isVector4?wt.set(T.x,T.y,T.z,T.w):wt.set(T,F,J,Y),x.viewport($.copy(wt).multiplyScalar(at).round())},this.getScissor=function(T){return T.copy(Kt)},this.setScissor=function(T,F,J,Y){T.isVector4?Kt.set(T.x,T.y,T.z,T.w):Kt.set(T,F,J,Y),x.scissor(ut.copy(Kt).multiplyScalar(at).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(T){x.setScissorTest($e=T)},this.setOpaqueSort=function(T){Et=T},this.setTransparentSort=function(T){Wt=T},this.getClearColor=function(T){return T.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,J=!0){let Y=0;if(T){let X=!1;if(K!==null){let xt=K.texture.format;X=m.has(xt)}if(X){let xt=K.texture.type,Tt=p.has(xt),bt=Xt.getClearColor(),At=Xt.getClearAlpha(),Bt=bt.r,Zt=bt.g,ne=bt.b;Tt?(w[0]=Bt,w[1]=Zt,w[2]=ne,w[3]=At,k.clearBufferuiv(k.COLOR,0,w)):(R[0]=Bt,R[1]=Zt,R[2]=ne,R[3]=At,k.clearBufferiv(k.COLOR,0,R))}else Y|=k.COLOR_BUFFER_BIT}F&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ee,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",nn,!1),Xt.dispose(),_t.dispose(),pt.dispose(),Z.dispose(),ht.dispose(),it.dispose(),vt.dispose(),st.dispose(),ft.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",fh),Ct.removeEventListener("sessionend",ph),Li.stop()};function Ee(T){T.preventDefault(),cs("WebGLRenderer: Context Lost."),D=!0}function ue(){cs("WebGLRenderer: Context Restored."),D=!1;let T=q.autoReset,F=Ft.enabled,J=Ft.autoUpdate,Y=Ft.needsUpdate,X=Ft.type;Nt(),q.autoReset=T,Ft.enabled=F,Ft.autoUpdate=J,Ft.needsUpdate=Y,Ft.type=X}function nn(T){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function _n(T){let F=T.target;F.removeEventListener("dispose",_n),Dd(F)}function Dd(T){Ud(T),Z.remove(T)}function Ud(T){let F=Z.get(T).programs;F!==void 0&&(F.forEach(function(J){ft.releaseProgram(J)}),T.isShaderMaterial&&ft.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,J,Y,X,xt){F===null&&(F=wr);let Tt=X.isMesh&&X.matrixWorld.determinantAffine()<0,bt=kd(T,F,J,Y,X);x.setMaterial(Y,Tt);let At=J.index,Bt=1;if(Y.wireframe===!0){if(At=et.getWireframeAttribute(J),At===void 0)return;Bt=2}let Zt=J.drawRange,ne=J.attributes.position,Rt=Zt.start*Bt,de=(Zt.start+Zt.count)*Bt;xt!==null&&(Rt=Math.max(Rt,xt.start*Bt),de=Math.min(de,(xt.start+xt.count)*Bt)),At!==null?(Rt=Math.max(Rt,0),de=Math.min(de,At.count)):ne!=null&&(Rt=Math.max(Rt,0),de=Math.min(de,ne.count));let qe=de-Rt;if(qe<0||qe===1/0)return;vt.setup(X,Y,bt,J,At);let Ie,Se=mt;if(At!==null&&(Ie=dt.get(At),Se=rt,Se.setIndex(Ie)),X.isMesh)Y.wireframe===!0?(x.setLineWidth(Y.wireframeLinewidth*We()),Se.setMode(k.LINES)):Se.setMode(k.TRIANGLES);else if(X.isLine){let pr=Y.linewidth;pr===void 0&&(pr=1),x.setLineWidth(pr*We()),X.isLineSegments?Se.setMode(k.LINES):X.isLineLoop?Se.setMode(k.LINE_LOOP):Se.setMode(k.LINE_STRIP)}else X.isPoints?Se.setMode(k.POINTS):X.isSprite&&Se.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Se.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let pr=X._multiDrawStarts,Mt=X._multiDrawCounts,yr=X._multiDrawCount,ce=At?dt.get(At).bytesPerElement:1,Wr=Z.get(Y).currentProgram.getUniforms();for(let yn=0;yn<yr;yn++)Wr.setValue(k,"_gl_DrawID",yn),Se.render(pr[yn]/ce,Mt[yn])}else if(X.isInstancedMesh)Se.renderInstances(Rt,qe,X.count);else if(J.isInstancedBufferGeometry){let pr=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Mt=Math.min(J.instanceCount,pr);Se.renderInstances(Rt,qe,Mt)}else Se.render(Rt,qe)};function dh(T,F,J,Y){P!==null&&T.isNodeMaterial&&P.setObject(Y,T),le===!0&&Pt.setState(T,J,!1),T.transparent===!0&&T.side===jr&&T.forceSinglePass===!1?(T.side=ke,T.needsUpdate=!0,Vs(T,F,Y),T.side=xi,T.needsUpdate=!0,Vs(T,F,Y),T.side=jr):Vs(T,F,Y)}this.compile=function(T,F,J=null){J===null&&(J=T),P!==null&&P.renderStart(T,F,J),v=pt.get(J),v.init(F),y.push(v),J.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),T!==J&&T.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(),P!==null&&P.updateLights(v.state.lightsArray),Te=this.localClippingEnabled,le=Pt.init(this.clippingPlanes,Te),le===!0&&Pt.setGlobalState(this.clippingPlanes,F),P!==null&&Ft.render(v.state.shadowsArray,J,F);let Y=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let Tt=0;Tt<xt.length;Tt++){let bt=xt[Tt];dh(bt,J,F,X),Y.add(bt)}else dh(xt,J,F,X),Y.add(xt)}),v=y.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(T,F,J=null){let Y=this.compile(T,F,J);return new Promise(X=>{function xt(){if(Y.forEach(function(Tt){let At=Z.get(Tt).currentProgram;(At===void 0||At.isReady())&&Y.delete(Tt)}),Y.size===0){X(T);return}setTimeout(xt,10)}me.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let gc=null;function Fd(T){gc&&gc(T)}function fh(){Li.stop()}function ph(){Li.start()}let Li=new id;Li.setAnimationLoop(Fd),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(T){gc=T,Ct.setAnimationLoop(T),T===null?Li.stop():Li.start()},Ct.addEventListener("sessionstart",fh),Ct.addEventListener("sessionend",ph),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;P!==null&&P.renderStart(T,F);let J=Ct.enabled===!0&&Ct.isPresenting===!0,Y=A!==null&&(K===null||J)&&A.begin(I,K);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(F),F=Ct.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,F,K),v=pt.get(T,y.length),v.init(F),v.state.textureUnits=Q.getTextureUnits(),y.push(v),ie.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),re.setFromProjectionMatrix(ie,ln,F.reversedDepth),Te=this.localClippingEnabled,le=Pt.init(this.clippingPlanes,Te),S=_t.get(T,E.length),S.init(),E.push(S),Ct.enabled===!0&&Ct.isPresenting===!0){let Tt=I.xr.getDepthSensingMesh();Tt!==null&&_c(Tt,F,-1/0,I.sortObjects)}_c(T,F,0,I.sortObjects),S.finish(),P!==null&&P.updateLights(v.state.lightsArray),I.sortObjects===!0&&S.sort(Et,Wt),Fe=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Fe&&Xt.addToRenderList(S,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),le===!0&&Pt.beginShadows();let X=v.state.shadowsArray;if(Ft.render(X,T,F),le===!0&&Pt.endShadows(),(Y&&A.hasRenderPass())===!1){let Tt=S.opaque,bt=S.transmissive;if(v.setupLights(),F.isArrayCamera){let At=F.cameras;if(bt.length>0)for(let Bt=0,Zt=At.length;Bt<Zt;Bt++){let ne=At[Bt];gh(Tt,bt,T,ne)}Fe&&Xt.render(T);for(let Bt=0,Zt=At.length;Bt<Zt;Bt++){let ne=At[Bt];mh(S,T,ne,ne.viewport)}}else bt.length>0&&gh(Tt,bt,T,F),Fe&&Xt.render(T),mh(S,T,F)}K!==null&&G===0&&(Q.updateMultisampleRenderTarget(K),Q.updateRenderTargetMipmap(K)),Y&&A.end(I),T.isScene===!0&&T.onAfterRender(I,T,F),vt.resetDefaultState(),z=-1,j=null,y.pop(),y.length>0?(v=y[y.length-1],Q.setTextureUnits(v.state.textureUnits),le===!0&&Pt.setGlobalState(I.clippingPlanes,v.state.camera)):v=null,E.pop(),E.length>0?S=E[E.length-1]:S=null,P!==null&&P.renderEnd()};function _c(T,F,J,Y){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLightProbeGrid)v.pushLightProbeGrid(T);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(re)){Y&&rr.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ie);let Tt=it.update(T),bt=T.material;bt.visible&&S.push(T,Tt,bt,J,rr.z,null,F)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(re))){let Tt=it.update(T),bt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),rr.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),rr.copy(Tt.boundingSphere.center)),rr.applyMatrix4(T.matrixWorld).applyMatrix4(ie)),Array.isArray(bt)){let At=Tt.groups;for(let Bt=0,Zt=At.length;Bt<Zt;Bt++){let ne=At[Bt],Rt=bt[ne.materialIndex];Rt&&Rt.visible&&S.push(T,Tt,Rt,J,rr.z,ne,F)}}else bt.visible&&S.push(T,Tt,bt,J,rr.z,null,F)}}let xt=T.children;for(let Tt=0,bt=xt.length;Tt<bt;Tt++)_c(xt[Tt],F,J,Y)}function mh(T,F,J,Y){let{opaque:X,transmissive:xt,transparent:Tt}=T;v.setupLightsView(J),le===!0&&Pt.setGlobalState(I.clippingPlanes,J),Y&&x.viewport($.copy(Y)),X.length>0&&zs(X,F,J),xt.length>0&&zs(xt,F,J),Tt.length>0&&zs(Tt,F,J),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function gh(T,F,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Y.id]===void 0){let Rt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Y.id]=new Xe(1,1,{generateMipmaps:!0,type:Rt?lr:Ar,minFilter:Yr,samples:Math.max(4,B.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let xt=v.state.transmissionRenderTarget[Y.id],Tt=Y.viewport||$;xt.setSize(Tt.z*I.transmissionResolutionScale,Tt.w*I.transmissionResolutionScale);let bt=I.getRenderTarget(),At=I.getActiveCubeFace(),Bt=I.getActiveMipmapLevel();I.setRenderTarget(xt),I.getClearColor(Ht),Ut=I.getClearAlpha(),Ut<1&&I.setClearColor(16777215,.5),I.clear(),Fe&&Xt.render(J);let Zt=I.toneMapping;I.toneMapping=vr;let ne=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),v.setupLightsView(Y),le===!0&&Pt.setGlobalState(I.clippingPlanes,Y),zs(T,J,Y),Q.updateMultisampleRenderTarget(xt),Q.updateRenderTargetMipmap(xt),me.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let de=0,qe=F.length;de<qe;de++){let Ie=F[de],{object:Se,geometry:pr,material:Mt,group:yr}=Ie;if(Mt.side===jr&&Se.layers.test(Y.layers)){let ce=Mt.side;Mt.side=ke,Mt.needsUpdate=!0,_h(Se,J,Y,pr,Mt,yr),Mt.side=ce,Mt.needsUpdate=!0,Rt=!0}}Rt===!0&&(Q.updateMultisampleRenderTarget(xt),Q.updateRenderTargetMipmap(xt))}I.setRenderTarget(bt,At,Bt),I.setClearColor(Ht,Ut),ne!==void 0&&(Y.viewport=ne),I.toneMapping=Zt}function zs(T,F,J){let Y=F.isScene===!0?F.overrideMaterial:null;for(let X=0,xt=T.length;X<xt;X++){let Tt=T[X],{object:bt,geometry:At,group:Bt}=Tt,Zt=Tt.material;Zt.allowOverride===!0&&Y!==null&&(Zt=Y),bt.layers.test(J.layers)&&_h(bt,F,J,At,Zt,Bt)}}function _h(T,F,J,Y,X,xt){P!==null&&X.isNodeMaterial&&P.setObject(T,X),T.onBeforeRender(I,F,J,Y,X,xt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(I,F,J,Y,T,xt),X.transparent===!0&&X.side===jr&&X.forceSinglePass===!1?(X.side=ke,X.needsUpdate=!0,I.renderBufferDirect(J,F,Y,X,T,xt),X.side=xi,X.needsUpdate=!0,I.renderBufferDirect(J,F,Y,X,T,xt),X.side=jr):I.renderBufferDirect(J,F,Y,X,T,xt),T.onAfterRender(I,F,J,Y,X,xt)}function Vs(T,F,J){F.isScene!==!0&&(F=wr);let Y=Z.get(T),X=v.state.lights,xt=v.state.shadowsArray,Tt=X.state.version,bt=ft.getParameters(T,X.state,xt,F,J,v.state.lightProbeGridArray),At=ft.getProgramCacheKey(bt),Bt=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,Y.fog=F.fog;let Zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=ht.get(T.envMap||Y.environment,Zt),Y.envMapRotation=Y.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",_n),Bt=new Map,Y.programs=Bt);let ne=Bt.get(At);if(ne!==void 0){if(Y.currentProgram===ne&&Y.lightsStateVersion===Tt)return bh(T,bt),ne}else bt.uniforms=ft.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,J,bt),T.onBeforeCompile(bt,I),ne=ft.acquireProgram(bt,At),Bt.set(At,ne),Y.uniforms=bt.uniforms;let Rt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=Pt.uniform),bh(T,bt),Y.needsLights=Vd(T),Y.lightsStateVersion=Tt,Y.needsLights&&(Rt.ambientLightColor.value=X.state.ambient,Rt.lightProbe.value=X.state.probe,Rt.sunLights.value=X.state.sun,Rt.sunLightShadows.value=X.state.sunShadow,Rt.directionalLights.value=X.state.directional,Rt.directionalLightShadows.value=X.state.directionalShadow,Rt.spotLights.value=X.state.spot,Rt.spotLightShadows.value=X.state.spotShadow,Rt.rectAreaLights.value=X.state.rectArea,Rt.ltc_1.value=X.state.rectAreaLTC1,Rt.ltc_2.value=X.state.rectAreaLTC2,Rt.pointLights.value=X.state.point,Rt.pointLightShadows.value=X.state.pointShadow,Rt.hemisphereLights.value=X.state.hemi,Rt.sunShadowMatrix.value=X.state.sunShadowMatrix,Rt.sunShadowCascade.value=X.state.sunShadowCascade,Rt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Rt.spotLightMatrix.value=X.state.spotLightMatrix,Rt.spotLightMap.value=X.state.spotLightMap,Rt.pointShadowMatrix.value=X.state.pointShadowMatrix),Y.lightProbeGrid=v.state.lightProbeGridArray.length>0,Y.currentProgram=ne,Y.uniformsList=null,ne}function yh(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Fa.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function bh(T,F){let J=Z.get(T);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function Od(T,F){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;b.setFromMatrixPosition(F.matrixWorld);for(let J=0,Y=T.length;J<Y;J++){let X=T[J];if(X.texture!==null&&X.boundingBox.containsPoint(b))return X}return null}function kd(T,F,J,Y,X){F.isScene!==!0&&(F=wr),Q.resetTextureUnits();let xt=F.fog,Tt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?F.environment:null,bt=K===null?I.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ae.workingColorSpace,At=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Bt=ht.get(Y.envMap||Tt,At),Zt=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ne=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!J.morphAttributes.position,de=!!J.morphAttributes.normal,qe=!!J.morphAttributes.color,Ie=vr;Y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ie=I.toneMapping);let Se=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,pr=Se!==void 0?Se.length:0,Mt=Z.get(Y),yr=v.state.lights;if(le===!0&&(Te===!0||T!==j)){let Ae=T===j&&Y.id===z;Pt.setState(Y,T,Ae)}let ce=!1;Y.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==yr.state.version||Mt.outputColorSpace!==bt||X.isBatchedMesh&&Mt.batching===!1||!X.isBatchedMesh&&Mt.batching===!0||X.isBatchedMesh&&Mt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Mt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Mt.instancing===!1||!X.isInstancedMesh&&Mt.instancing===!0||X.isSkinnedMesh&&Mt.skinning===!1||!X.isSkinnedMesh&&Mt.skinning===!0||X.isInstancedMesh&&Mt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Mt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Mt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Mt.instancingMorph===!1&&X.morphTexture!==null||Mt.envMap!==Bt||Y.fog===!0&&Mt.fog!==xt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Pt.numPlanes||Mt.numIntersection!==Pt.numIntersection)||Mt.vertexAlphas!==Zt||Mt.vertexTangents!==ne||Mt.morphTargets!==Rt||Mt.morphNormals!==de||Mt.morphColors!==qe||Mt.toneMapping!==Ie||Mt.morphTargetsCount!==pr||!!Mt.lightProbeGrid!=v.state.lightProbeGridArray.length>0)&&(ce=!0):(ce=!0,Mt.__version=Y.version);let Wr=Mt.currentProgram;ce===!0&&(Wr=Vs(Y,F,X),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,Wr,Mt));let yn=!1,ai=!1,na=!1,xe=Wr.getUniforms(),Ge=Mt.uniforms;if(x.useProgram(Wr.program)&&(yn=!0,ai=!0,na=!0),Y.id!==z&&(z=Y.id,ai=!0),Mt.needsLights){let Ae=Od(v.state.lightProbeGridArray,X);Mt.lightProbeGrid!==Ae&&(Mt.lightProbeGrid=Ae,ai=!0)}if(yn||j!==T){x.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xe.setValue(k,"projectionMatrix",T.projectionMatrix),xe.setValue(k,"viewMatrix",T.matrixWorldInverse);let oi=xe.map.cameraPosition;oi!==void 0&&oi.setValue(k,Ne.setFromMatrixPosition(T.matrixWorld)),B.logarithmicDepthBuffer&&xe.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&xe.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,ai=!0,na=!0)}if(Mt.needsLights&&(yr.state.sunShadowMap.length>0&&xe.setValue(k,"sunShadowMap",yr.state.sunShadowMap,Q),yr.state.directionalShadowMap.length>0&&xe.setValue(k,"directionalShadowMap",yr.state.directionalShadowMap,Q),yr.state.spotShadowMap.length>0&&xe.setValue(k,"spotShadowMap",yr.state.spotShadowMap,Q),yr.state.pointShadowMap.length>0&&xe.setValue(k,"pointShadowMap",yr.state.pointShadowMap,Q)),X.isSkinnedMesh){xe.setOptional(k,X,"bindMatrix"),xe.setOptional(k,X,"bindMatrixInverse");let Ae=X.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),xe.setValue(k,"boneTexture",Ae.boneTexture,Q))}X.isBatchedMesh&&(xe.setOptional(k,X,"batchingTexture"),xe.setValue(k,"batchingTexture",X._matricesTexture,Q),xe.setOptional(k,X,"batchingIdTexture"),xe.setValue(k,"batchingIdTexture",X._indirectTexture,Q),xe.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&xe.setValue(k,"batchingColorTexture",X._colorsTexture,Q));let si=J.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&O.update(X,J,Wr),(ai||Mt.receiveShadow!==X.receiveShadow)&&(Mt.receiveShadow=X.receiveShadow,xe.setValue(k,"receiveShadow",X.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&F.environment!==null&&(Ge.envMapIntensity.value=F.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=p_()),ai){if(xe.setValue(k,"toneMappingExposure",I.toneMappingExposure),Mt.needsLights&&zd(Ge,na),xt&&Y.fog===!0&&It.refreshFogUniforms(Ge,xt),It.refreshMaterialUniforms(Ge,Y,at,tt,v.state.transmissionRenderTarget[T.id]),Mt.needsLights&&Mt.lightProbeGrid){let Ae=Mt.lightProbeGrid;Ge.probesSH.value=Ae.texture,Ge.probesMin.value.copy(Ae.boundingBox.min),Ge.probesMax.value.copy(Ae.boundingBox.max),Ge.probesResolution.value.copy(Ae.resolution)}Fa.upload(k,yh(Mt),Ge,Q)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Fa.upload(k,yh(Mt),Ge,Q),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&xe.setValue(k,"center",X.center),xe.setValue(k,"modelViewMatrix",X.modelViewMatrix),xe.setValue(k,"normalMatrix",X.normalMatrix),xe.setValue(k,"modelMatrix",X.matrixWorld),Y.uniformsGroups!==void 0){let Ae=Y.uniformsGroups;for(let oi=0,ia=Ae.length;oi<ia;oi++){let vh=Ae[oi];st.update(vh,Wr),st.bind(vh,Wr)}}return Wr}function zd(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Vd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(T,F,J){let Y=Z.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Z.get(T.texture).__webglTexture=F,Z.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let J=Z.get(T);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,J=0){K=T,V=F,G=J;let Y=null,X=!1,xt=!1;if(T){let bt=Z.get(T);if(bt.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(k.FRAMEBUFFER,bt.__webglFramebuffer),$.copy(T.viewport),ut.copy(T.scissor),ct=T.scissorTest,x.viewport($),x.scissor(ut),x.setScissorTest(ct),z=-1;return}else if(bt.__webglFramebuffer===void 0)Q.setupRenderTarget(T);else if(bt.__hasExternalTextures)Q.rebindTextures(T,Z.get(T.texture).__webglTexture,Z.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Zt=T.depthTexture;if(bt.__boundDepthTexture!==Zt){if(Zt!==null&&Z.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(T)}}let At=T.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(xt=!0);let Bt=Z.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[F])?Y=Bt[F][J]:Y=Bt[F],X=!0):T.samples>0&&Q.useMultisampledRTT(T)===!1?Y=Z.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?Y=Bt[J]:Y=Bt,$.copy(T.viewport),ut.copy(T.scissor),ct=T.scissorTest}else $.copy(wt).multiplyScalar(at).floor(),ut.copy(Kt).multiplyScalar(at).floor(),ct=$e;if(J!==0&&(Y=U),x.bindFramebuffer(k.FRAMEBUFFER,Y)&&x.drawBuffers(T,Y),x.viewport($),x.scissor(ut),x.setScissorTest(ct),X){let bt=Z.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,bt.__webglTexture,J)}else if(xt){let bt=F;for(let At=0;At<T.textures.length;At++){let Bt=Z.get(T.textures[At]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+At,Bt.__webglTexture,J,bt)}}else if(T!==null&&J!==0){let bt=Z.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bt.__webglTexture,J)}z=-1};function xh(T){let F=Z.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=B.textureFormatReadable(T.format),F.__typeReadable=B.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,J,Y,X,xt,Tt,bt=0){if(!(T&&T.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(At=At[Tt]),At){x.bindFramebuffer(k.FRAMEBUFFER,At);try{let Bt=T.textures[bt],Zt=Bt.format,ne=Bt.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+bt);let Rt=xh(Bt);if(Rt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-Y&&J>=0&&J<=T.height-X&&k.readPixels(F,J,Y,X,gt.convert(Zt),gt.convert(ne),xt)}finally{let Bt=K!==null?Z.get(K).__webglFramebuffer:null;x.bindFramebuffer(k.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,F,J,Y,X,xt,Tt,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(At=At[Tt]),At)if(F>=0&&F<=T.width-Y&&J>=0&&J<=T.height-X){x.bindFramebuffer(k.FRAMEBUFFER,At);let Bt=T.textures[bt],Zt=Bt.format,ne=Bt.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+bt);let Rt=xh(Bt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,de),k.bufferData(k.PIXEL_PACK_BUFFER,xt.byteLength,k.STREAM_READ),k.readPixels(F,J,Y,X,gt.convert(Zt),gt.convert(ne),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let qe=K!==null?Z.get(K).__webglFramebuffer:null;x.bindFramebuffer(k.FRAMEBUFFER,qe);let Ie=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Bu(k,Ie,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,de),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,xt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(de),k.deleteSync(Ie),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,J=0){let Y=Math.pow(2,-J),X=Math.floor(T.image.width*Y),xt=Math.floor(T.image.height*Y),Tt=F!==null?F.x:0,bt=F!==null?F.y:0;Q.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Tt,bt,X,xt),x.unbindTexture()},this.copyTextureToTexture=function(T,F,J=null,Y=null,X=0,xt=0){let Tt,bt,At,Bt,Zt,ne,Rt,de,qe,Ie=T.isCompressedTexture?T.mipmaps[xt]:T.image;if(J!==null)Tt=J.max.x-J.min.x,bt=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,Bt=J.min.x,Zt=J.min.y,ne=J.isBox3?J.min.z:0;else{let Ge=Math.pow(2,-X);Tt=Math.floor(Ie.width*Ge),bt=Math.floor(Ie.height*Ge),T.isDataArrayTexture?At=Ie.depth:T.isData3DTexture?At=Math.floor(Ie.depth*Ge):At=1,Bt=0,Zt=0,ne=0}Y!==null?(Rt=Y.x,de=Y.y,qe=Y.z):(Rt=0,de=0,qe=0);let Se=gt.convert(F.format),pr=gt.convert(F.type),Mt;F.isData3DTexture?(Q.setTexture3D(F,0),Mt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Q.setTexture2DArray(F,0),Mt=k.TEXTURE_2D_ARRAY):(Q.setTexture2D(F,0),Mt=k.TEXTURE_2D),x.activeTexture(k.TEXTURE0),x.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),x.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),x.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let yr=x.getParameter(k.UNPACK_ROW_LENGTH),ce=x.getParameter(k.UNPACK_IMAGE_HEIGHT),Wr=x.getParameter(k.UNPACK_SKIP_PIXELS),yn=x.getParameter(k.UNPACK_SKIP_ROWS),ai=x.getParameter(k.UNPACK_SKIP_IMAGES);x.pixelStorei(k.UNPACK_ROW_LENGTH,Ie.width),x.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ie.height),x.pixelStorei(k.UNPACK_SKIP_PIXELS,Bt),x.pixelStorei(k.UNPACK_SKIP_ROWS,Zt),x.pixelStorei(k.UNPACK_SKIP_IMAGES,ne);let na=T.isDataArrayTexture||T.isData3DTexture,xe=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Ge=Z.get(T),si=Z.get(F),Ae=Z.get(Ge.__renderTarget),oi=Z.get(si.__renderTarget);x.bindFramebuffer(k.READ_FRAMEBUFFER,Ae.__webglFramebuffer),x.bindFramebuffer(k.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let ia=0;ia<At;ia++)na&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Z.get(T).__webglTexture,X,ne+ia),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Z.get(F).__webglTexture,xt,qe+ia)),k.blitFramebuffer(Bt,Zt,Tt,bt,Rt,de,Tt,bt,k.DEPTH_BUFFER_BIT,k.NEAREST);x.bindFramebuffer(k.READ_FRAMEBUFFER,null),x.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Z.has(T)){let Ge=Z.get(T),si=Z.get(F);x.bindFramebuffer(k.READ_FRAMEBUFFER,C),x.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let Ae=0;Ae<At;Ae++)na?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ge.__webglTexture,X,ne+Ae):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ge.__webglTexture,X),xe?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,si.__webglTexture,xt,qe+Ae):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,si.__webglTexture,xt),X!==0?k.blitFramebuffer(Bt,Zt,Tt,bt,Rt,de,Tt,bt,k.COLOR_BUFFER_BIT,k.NEAREST):xe?k.copyTexSubImage3D(Mt,xt,Rt,de,qe+Ae,Bt,Zt,Tt,bt):k.copyTexSubImage2D(Mt,xt,Rt,de,Bt,Zt,Tt,bt);x.bindFramebuffer(k.READ_FRAMEBUFFER,null),x.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else xe?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Mt,xt,Rt,de,qe,Tt,bt,At,Se,pr,Ie.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Mt,xt,Rt,de,qe,Tt,bt,At,Se,Ie.data):k.texSubImage3D(Mt,xt,Rt,de,qe,Tt,bt,At,Se,pr,Ie):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,xt,Rt,de,Tt,bt,Se,pr,Ie.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,xt,Rt,de,Ie.width,Ie.height,Se,Ie.data):k.texSubImage2D(k.TEXTURE_2D,xt,Rt,de,Tt,bt,Se,pr,Ie);x.pixelStorei(k.UNPACK_ROW_LENGTH,yr),x.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ce),x.pixelStorei(k.UNPACK_SKIP_PIXELS,Wr),x.pixelStorei(k.UNPACK_SKIP_ROWS,yn),x.pixelStorei(k.UNPACK_SKIP_IMAGES,ai),xt===0&&F.generateMipmaps&&k.generateMipmap(Mt),x.unbindTexture()},this.initRenderTarget=function(T){Z.get(T).__webglFramebuffer===void 0&&Q.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Q.setTextureCube(T,0):T.isData3DTexture?Q.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Q.setTexture2DArray(T,0):Q.setTexture2D(T,0),x.unbindTexture()},this.resetState=function(){V=0,G=0,K=null,x.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var ot=.05,ye=(i,t,e)=>new W(i,t,e),Ps=ye(0,1,0),m_=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],za=new oe({vertexColors:!0}),g_={value:0},hr={mix:{value:0},lo:{value:new St},hi:{value:new St}};za.onBeforeCompile=i=>{Object.assign(i.uniforms,{lines:g_,tintMix:hr.mix,tintLo:hr.lo,tintHi:hr.hi}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 q; varying vec2 vq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vq = q;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vq; uniform float lines, tintMix; uniform vec3 tintLo, tintHi;`).replace("#include <color_fragment>",`#include <color_fragment>
if (tintMix > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, mix(tintLo, tintHi, smoothstep(0.0, 0.75, sqrt(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))))), tintMix);
{ vec2 e = min(vq, 1.0 - vq) / fwidth(vq); diffuseColor.rgb *= 1.0 - lines * 0.45 * (1.0 - smoothstep(0.4, 1.3, min(e.x, e.y))); }`)};var __=(i,t)=>{let e=[0,1,2].map(r=>Math.round(t[r]-i.at[r]));return e.some((r,n)=>r<0||r>=i.s[n])?-1:(e[0]*i.s[1]+e[1])*i.s[2]+e[2]},y_=(i,t)=>{let e=__(i,t);return e<0?".":i.v[e]};var b_=i=>{let t=[],e=0;for(let r=0;r<i.s[0];r++)for(let n=0;n<i.s[1];n++)for(let a=0;a<i.s[2];a++,e++)i.v[e]!=="."&&t.push([[i.at[0]+r,i.at[1]+n,i.at[2]+a],i.v[e]]);return t};function x_(i,t){let e=[],r=[],n=[],a=[],s=[],o=[],l=new St,c=i.n||[...i.at,i.s[0]];for(let[u,f]of b_(i)){let g=Math.imul(Math.round(u[0]-c[0])*73+Math.round(u[1]-c[1])*179+Math.round(u[2]-c[2])*283+c[3]*31+7,374761393);g=((g^g>>>13)>>>0)%100;let _=t[f]||"#ff00ff";l.set(_).multiplyScalar(_==="#14101b"?1:.9+g*.0016);for(let m of m_){if(y_(i,[u[0]+m[0],u[1]+m[1],u[2]+m[2]])!==".")continue;let p=m[0]?[0,1,0]:[1,0,0],w=[m[1]*p[2]-m[2]*p[1],m[2]*p[0]-m[0]*p[2],m[0]*p[1]-m[1]*p[0]],R=e.length/3;for(let[b,S]of[[-1,-1],[1,-1],[1,1],[-1,1]]){for(let v=0;v<3;v++)e.push((u[v]+(m[v]+p[v]*b+w[v]*S)/2)*ot);r.push(...m),n.push(l.r,l.g,l.b),a.push((b+1)/2,(S+1)/2)}s.push(R,R+1,R+2,R,R+2,R+3),o.push([u,m])}}let h=new _e,d=(u,f,g)=>h.setAttribute(u,new Ye(f,g));return d("position",e,3),d("normal",r,3),d("color",n,3),d("q",a,2),h.setIndex(s),h.userData.quads=o,h}var v_={pad:"Shoulder",ua:"Upper arm",fa:"Forearm",hand:"Hand",tl:"Upper leg",sl:"Lower leg",foot:"Foot"},ud={hero:{head:"Head",crest:"Head, sways",torso:"Chest",pelvis:"Hips",clothF:"Cloth, front",clothB:"Cloth, back",skirt:"Long skirt, middle",skirtF:"Long skirt, front",skirtB:"Long skirt, back",cape:"Cloak",capeL:"Cloak, lower half",jaw:"Jaw",armour:"Bone armour (Bone armour move only)",itemR:"Held in right hand",itemL:"Held in left hand",bite:"Jaw of what the right hand holds",prop:"Item in use, in the left hand",rodR:"Scroll, right rod",rodL:"Scroll, left rod",sheet:"Scroll, its sheet",...Object.fromEntries(["R","L"].flatMap(i=>Object.entries(v_).map(([t,e])=>[i+t,e+(i==="R"?", right":", left")])))},still:{base:"On the ground"},rig:{base:"On the ground"}};var M_=.13,Gr=class{constructor(t,e,r={}){this.root=new jt,this.body=new jt,this.root.add(this.body),this.kind=t,this.dim=e,this.bone={},this.mesh={};for(let a in ud[t])this.bone[a]=new jt;let n=this.bone;for(let a in n)(a==="crest"||a==="jaw"?n.head:/^(cloth|skirt)/.test(a)?n.pelvis:a==="cape"||a==="armour"?n.torso:a==="capeL"?n.cape:a==="bite"?n.itemR:this.body).add(n[a]);if(t==="hero"){n.crest.position.y=.02,n.clothF.position.set(3.5*ot,.1,0),n.clothB.position.set(-3.5*ot,.1,0);for(let s of["skirt","skirtF","skirtB"])n[s].position.y=.1;let a=e&&e.cape||[-3.5,9,9];if(n.cape.position.set(a[0]*ot,a[1]*ot,0),n.capeL.position.y=-a[2]*ot,n.bite.position.set(-1.5*ot,4*ot,0),e&&e.k)for(let s of["crest","clothF","clothB"])n[s].position.multiplyScalar(e.k)}this.joints=r;for(let a in r)n[a]=new jt;for(let a in r)(n[r[a].up]||this.body).add(n[a]),n[a].position.set(...r[a].p).multiplyScalar(ot)}build(t,e){let r=this.mesh[t.id],n=x_(t,t.pal||e);r?(r.userData.keep||r.geometry.dispose(),r.geometry=n):(r=this.mesh[t.id]=new Dt(n,za),r.castShadow=r.receiveShadow=!0);let a=this.bone[t.bone]||Object.values(this.bone)[0];return r.parent!==a&&a.add(r),r.userData.id=t.id,r.position.set(...t.p).multiplyScalar(ot),r.rotation.set(...t.r.map(s=>s*Math.PI/180)),r.visible=!t.hide,r}drop(t){let e=this.mesh[t];e&&(e.removeFromParent(),e.geometry.dispose(),delete this.mesh[t])}ik(t,e,r,n,a){let s=e.clone().sub(t),o=s.length();s.normalize(),o=Math.min(o,(r+n)*.995);let l=(r*r+o*o-n*n)/(2*o),c=Math.sqrt(Math.max(0,r*r-l*l)),h=a.clone().addScaledVector(s,-a.dot(s)).normalize();return[t.clone().addScaledVector(s,l).addScaledVector(h,c),t.clone().addScaledVector(s,o)]}aimY(t,e,r,n){let a=r.clone().sub(e).normalize(),s=n.clone().addScaledVector(a,-n.dot(a)).normalize(),o=s.clone().cross(a);t.position.copy(e),t.quaternion.setFromRotationMatrix(new Yt().makeBasis(s,a,o))}pose(t){for(let e in this.joints){let r=t[e],n=this.joints[e].p,a=this.bone[e];r&&(a.position.set(n[0]+r[0],n[1]+r[1],n[2]+r[2]).multiplyScalar(ot),a.rotation.set(...[3,4,5].map(s=>r[s]*Math.PI/180)),a.scale.set(r[6],r[7],r[8]),a.visible=Math.max(r[6],r[7],r[8])>.02)}this.kind==="hero"&&this.poseBody(t)}poseBody(t){let e=this.dim,r=this.bone,n=(P,U)=>new Oe().setFromAxisAngle(P,U),a=ye(1,0,0),s=ye(0,0,1),o=ye(t.x,t.y,0),l=ye(t.x+t.hx,e.hip+t.y-t.dip,0),c=n(Ps,t.tw),h=n(s,-t.lean),d=n(a,t.roll);r.pelvis.position.copy(l),r.pelvis.quaternion.copy(n(s,-t.lean*.35).multiply(n(Ps,t.tw*.4)));let u=h.clone().multiply(d).multiply(c),f=l.clone().add(ye(0,e.waist,0).applyQuaternion(r.pelvis.quaternion));r.torso.position.copy(f),r.torso.quaternion.copy(u),r.head.position.copy(f).add(ye(.02,e.neck,0).applyQuaternion(u)),r.head.quaternion.copy(n(s,-t.lean*.45-t.hp).multiply(n(Ps,t.hy+t.tw*.25))),r.crest.rotation.z=t.wind*7/30,r.clothF.rotation.z=t.cloth+.1+Math.max(0,t.lean*.3),r.clothB.rotation.z=t.cloth-.12;let g=ye(1,0,0),_=[t.S,t.H],m=[t.fS,t.fH],p=[],w=[],R=ye(...t.sd);R.lengthSq()<1e-4&&R.set(0,1,0),R.normalize(),this.body.rotation.y=t.spin||0,["R","L"].forEach((P,U)=>{let C=U?1:-1,N=f.clone().add(ye(0,e.shY,C*e.shZ).applyQuaternion(u)),V=ye(..._[U]).add(o);V.y-=t.dip*.85+M_,U&&t.two&&V.lerp(p[0].clone().addScaledVector(R,t.grip||.3),t.two);let[G,K]=this.ik(N,V,e.uA,e.fA,ye(-.45,-.75,C*.55).applyQuaternion(c));this.aimY(r[P+"ua"],N,G,g),this.aimY(r[P+"fa"],G,K,g),r[P+"hand"].position.copy(K),r[P+"hand"].quaternion.copy(r[P+"fa"].quaternion);let z=K.y>N.y+.05?Math.min(.7,(K.y-N.y)*1.6):0;r[P+"pad"].position.copy(N),r[P+"pad"].quaternion.copy(u).multiply(n(a,-C*z));let j=l.clone().add(ye(0,-.02,C*(e.hz||.115)).applyQuaternion(r.pelvis.quaternion)),$=m[U],ut=ye(t.x+$[0],t.y+.1+$[1],$[2]),[ct,Ht]=this.ik(j,ut,e.th,e.sh,ye(1,.1,C*.22));this.aimY(r[P+"tl"],j,ct,g),this.aimY(r[P+"sl"],ct,Ht,ye(1,0,C*.15)),r[P+"foot"].position.copy(Ht),r[P+"foot"].quaternion.copy(n(Ps,-C*.22).multiply(n(s,t.toe[U]))),p.push(K),w.push(ct,Ht)});let b=ye(.15,.1,1),S=R.clone().cross(b).normalize();r.itemR.position.copy(p[0]),r.itemR.quaternion.setFromRotationMatrix(new Yt().makeBasis(S,R,S.clone().cross(R)));let v=ye(...t.hn);v.lengthSq()<1e-4&&v.set(0,0,1),v.normalize();let E=ye(...t.hu).addScaledVector(v,-ye(...t.hu).dot(v));if(E.lengthSq()<1e-4&&E.set(-1,0,0),E.normalize(),r.itemL.quaternion.setFromRotationMatrix(new Yt().makeBasis(E.clone().cross(v),E,v)),r.itemL.position.copy(p[1]).addScaledVector(v,e.off??.13),r.itemL.visible=!t.noShield,this.held(t,p,f,u),t.drop){let P=ye(.62,.06,-.42).add(o);P.y-=t.y,r.itemR.position.lerp(P,t.drop),r.itemR.quaternion.slerp(new Oe().setFromAxisAngle(s,-1.55),t.drop)}r.jaw.rotation.z=-.5*(t.open||0),r.jaw.position.y=-.05*(t.open||0),r.bite.rotation.z=-.75*(t.bite||0),r.armour.visible=t.bones>.5,r.cape.rotation.z=Math.min(-.1,t.lean)-(t.cape||0),r.capeL.rotation.z=-.5*(t.cape||0)+.04;let y=r.pelvis.matrix.compose(r.pelvis.position,r.pelvis.quaternion,r.pelvis.scale).clone().invert(),A=w.map(P=>P.clone().applyMatrix4(y)),I=P=>Math.max(0,...A.map(U=>Math.atan2(U.x*P-.07,.1-U.y)));r.skirtF.rotation.z=Math.min(1.1,I(1)*.85)+Math.max(0,t.cloth),r.skirtB.rotation.z=-Math.min(1.1,I(-1)*.85)+Math.min(0,t.cloth);let D=l.y+.1-t.y;for(let P of["skirt","skirtF","skirtB"])r[P].scale.y=Math.min(1,Math.max(.35,(D-.03)/.7/Math.cos(r[P].rotation.z*.8)));if(e.k)for(let P in ud.hero)r[P].parent===this.body&&r[P].position.multiplyScalar(e.k)}};Gr.prototype.held=function(i,t,e,r){let n=this.bone,a=(m,p)=>{m=ye(...m).normalize();let w=ye(...p).addScaledVector(m,-ye(...p).dot(m));return w.lengthSq()<.001&&w.set(0,1,0).addScaledVector(m,-m.y),w.normalize(),new Oe().setFromRotationMatrix(new Yt().makeBasis(w,m,w.clone().cross(m)))},s=(m,p,w,R)=>{p&&(m.position.lerp(e.clone().add(ye(-.34,.2,w).applyQuaternion(r)),p),m.quaternion.slerp(r.clone().multiply(R),p))};s(n.itemR,i.stow,.02,new Oe().setFromAxisAngle(ye(1,0,0),-.6)),s(n.itemL,i.sling,0,new Oe().setFromAxisAngle(ye(1,0,0),.6).multiply(new Oe().setFromAxisAngle(Ps,-Math.PI/2)));let o=i.ps||0,l=i.pu||[0,1,0],[c,h]=t,d=h.clone().sub(c),u=Math.max(o,.001);for(let m of["prop","rodR","rodL","sheet"])n[m].visible=o>.02;n.prop.position.copy(h),n.prop.quaternion.copy(a(l,i.pf||[1,0,0])),n.prop.scale.setScalar(u);let f=ye(...l),g=d.clone().normalize();f.addScaledVector(g,-f.dot(g)).normalize();let _=new Oe().setFromRotationMatrix(new Yt().makeBasis(f.clone().cross(g),f,g));n.rodR.position.copy(c),n.rodL.position.copy(h),n.sheet.position.copy(c).lerp(h,.5);for(let m of["rodR","rodL","sheet"])n[m].quaternion.copy(_),n[m].scale.setScalar(u);n.sheet.scale.z=Math.max(.05,d.length()/(11*ot))};var S_={l:i=>i,i:i=>i*i,o:i=>1-(1-i)**2,io:i=>i*i*(3-2*i)},w_={noShield:1,bones:1};function $t(i,t,e){let r=t.keys,n=h=>({...i,...h[1]});t.loop&&(e=(e%t.len+t.len)%t.len);let a=r.findIndex(h=>h[0]>=e);if(a<0)return n(r.at(-1));if(!a)return n(r[0]);let s=n(r[a-1]),o=n(r[a]),l=S_[r[a][2]]((e-r[a-1][0])/(r[a][0]-r[a-1][0])),c={};for(let h in i)c[h]=w_[h]?(l<.5?s:o)[h]:Array.isArray(i[h])?s[h].map((d,u)=>d+(o[h][u]-d)*l):s[h]+(o[h]-s[h])*l;return c}function G0(i,t={}){let e=i.bone,r={},n=(a,s,o,l)=>ye(s,o,l).applyQuaternion(e[a].quaternion).add(e[a].position).applyQuaternion(i.body.quaternion);for(let a of["R","L"]){let[s,o]=t[a]||(a==="R"?[.3,.86]:[0,.1]);r[a]=n("item"+a,0,0,0),r["mid"+a]=n("item"+a,0,s,0),r["tip"+a]=n("item"+a,0,o,0)}return r.mouth=n("head",.26,-.14,0),r.head=n("head",0,0,0),e.sheet&&(r.prop=e.sheet.parent&&i.scroll?n("sheet",0,0,0):n("prop",0,.35,0)),r.chest=n("torso",0,.28,0),r.out=n("itemL",0,.35,.05),r.in=n("itemL",0,-.35,.05),r}var Va={k:"#14101b",w:"#ffffff",W:"#c9cfe0",g:"#87899f",G:"#66537a",y:"#fcce56",Y:"#fdd433",a:"#e39b2d",o:"#ff7a2a",O:"#c8431a",r:"#b93c4e",R:"#862435",q:"#fb384b",Q:"#b10233",l:"#d3f7a6",L:"#4fd64a",m:"#0b7a1f",p:"#b765ad",v:"#dcb0ff",x:"#7f6bf0",V:"#a03bea",c:"#8fd8f0",u:"#0a97e3",U:"#0161b8",A:"#f5fcff",b:"#655446",B:"#936151",S:"#c79a59",d:"#552d34",s:"#e7e0dd",f:"#ff8db1",F:"#d8386f"},dd=5e3,wi=Math.PI*2,Wi=i=>Math.max(0,Math.min(1,i)),we=(i,t,e)=>new W(i,t,e),In=(i,t=0)=>{let e=Math.imul(i*127+t*911+17,374761393);return e^=e>>>13,(Math.imul(e,1274126177)>>>0)%1e4/1e4},H0={};for(let i in Va)H0[i]=new St(Va[i]);var T_=["..ccccccc..",".ccccccccc.","ccccccccccc","ceeecccceee","ceeecccceee","ccccceccccc",".cccceecccc","..ccccccccc","..c.c.c.c.."],fd=["..c.c.c.c..","..cccccccc.","...cccccc.."],E_=[".x.x.","xxxxx","xxxxx",".xxx.","..x.."],qi=class{constructor(){this.root=new jt;let t=new ir(ot,ot,ot),e=(r,n)=>{let a=new $n(t,r,dd);return a.count=0,a.frustumCulled=!1,a.setColorAt(0,H0.w),a.layers.set(n),this.root.add(a),a};this.litMat=new oe,this.solid=e(this.litMat,0),this.solid.castShadow=!0,this.glow=e(new he,3),this.ghosts=[],this.ghostMats={},this.look={tint:null,rim:null},this.busy=!1}ghostMat(t){return this.ghostMats[t]||=Object.assign(new he({color:Va[t]}),{onBeforeCompile:e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
gl_Position.z = gl_Position.w * 0.9999;`),e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{ vec2 g = floor(gl_FragCoord.xy / 4.0); if (mod(g.x + g.y, 2.0) > 0.5) discard; }`)}})}clear(){this.begin(),this.end(),this.look={tint:null,rim:null}}begin(){this.cells=[new Map,new Map];for(let t of this.ghosts)t.visible=!1;this.used=0,this.look={tint:null,rim:null}}put(t,e,r=0,n=1){let a=Math.round(t.x/ot),s=Math.round(t.y/ot),o=Math.round(t.z/ot),l=this.cells[r?1:0];s<0||l.size>=dd||l.set(a+","+s+","+o,[a,s,o,e,n])}end(){let t=new Yt;[this.glow,this.solid].forEach((e,r)=>{let n=0;for(let[a,s,o,l,c]of this.cells[r].values())t.makeScale(c,c,c).setPosition(a*ot,s*ot,o*ot),e.setMatrixAt(n,t),e.setColorAt(n++,H0[l]||H0.w);e.count=n,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}),this.busy=this.glow.count>0||this.used>0}draw(t,e,r,n,a){if(this.begin(),!t||!t.length){this.end();return}let s=new Map,o=c=>{let h=Math.round(c*2);return s.has(h)||(n(c),s.set(h,a())),s.get(h)},l=(c,h=e)=>{if(typeof c[0]=="number")return we(...c);let[d,u]=typeof c=="string"?[c]:c,f=o(h)[d].clone();return u?f.add(we(...u)):f};for(let[c,h]of t.entries()){let[d,u]=h.t;e<d||e>=u||A_[h.k]?.(this,h,{ms:e,q:(e-d)/(u-d),age:e-d,left:u-e,at:o,place:l,seed:h.seed??c,fig:r,pose:n})}n(e),this.end()}ball(t,e,r,n,a=0,s=0){let o=Math.ceil(e+1);for(let l=-o;l<=o;l++)for(let c=-o;c<=o;c++)for(let h=-o;h<=o;h++){let d=Math.hypot(l,c,h)+a*(In(l*7+c*31+h*57,s)-.5);if(d>e+.2||d<e-2.4)continue;let u=In(l*5+c*3+h*11,s+3);this.put(we(t.x+l*ot,t.y+c*ot,t.z+h*ot),r[Math.min(r.length-1,Math.floor(Wi(Math.hypot(l-e*.25,c-e*.2,h-e*.45)/(e*1.45)+(u-.5)*.12)*r.length))],n)}}star(t,e,r,n){for(let a=-e;a<=e;a++){let s=Math.abs(a)<=e/2?r:n,o=a*ot;this.put(we(t.x+o,t.y,t.z),s),this.put(we(t.x,t.y+o,t.z),s),this.put(we(t.x,t.y,t.z+o),s)}if(e>2)for(let a of[-1,1])for(let s of[-1,1])for(let o of[-1,1])this.put(we(t.x+a*ot,t.y+s*ot,t.z+o*ot),n)}circle(t,e,r,n,a,s,o=0){let l=Math.max(8,Math.round(wi*e/ot));for(let c=0;c<l;c++){if(a&&Math.floor((c/l+o)%1*a*2)%2)continue;let h=c/l*wi,d=Math.cos(h)*e,u=Math.sin(h)*e;this.put(r==="x"?we(t.x,t.y+u,t.z+d):we(t.x+d,t.y,t.z+u),typeof n=="string"?n[c%n.length]:n,s)}}drawing(t,e,r,n=1,a=1){let s=t[0].length,o=t.length;t.forEach((l,c)=>{for(let h=0;h<s;h++){let d=r[l[h]];if(d)for(let u=0;u<n;u++)this.put(we(e.x-u*ot,e.y+(o/2-c)*ot,e.z+(h-(s-1)/2)*ot*a),d)}})}},pd=(i,t,e)=>{let r=i.findIndex(o=>o[0]>=t);if(r<0&&(r=i.length-1),!r)return[e.place(i[0][1]),i[0][2]];let[n,a]=[i[r-1],i[r]],s=Wi((t-n[0])/(a[0]-n[0]));return[e.place(n[1]).lerp(e.place(a[1]),s),n[2]+(a[2]-n[2])*s]},A_={arc(i,t,{ms:e,at:r,left:n}){let a=Math.min(e,t.end??t.t[1]),s=Math.max(t.t[0],e-t.long),o=Math.max(s,t.t[0]);if(a<=o)return;let l=36,c=t.cols||"wWg",[h,d]=t.of==="out"?["out","in"]:["tip"+t.of,(t.deep?"":"mid")+t.of],u=null;for(let f=0;f<=l;f++){let g=f/l,_=r(o+(a-o)*g),m=_[h],p=_[d],w=(t.wide||.75)*(.15+.85*g)*Math.min(1,n/60),R=Math.max(1,Math.ceil(m.distanceTo(p)*w/(ot*.8))),b=u?Math.min(6,Math.ceil(m.distanceTo(u[0])/(ot*.9))):1;for(let S=0;S<b;S++){let v=(S+1)/b,E=u?u[0].clone().lerp(m,v):m,y=u?u[1].clone().lerp(p,v):p;for(let A=0;A<=R;A++){let I=A/R;i.put(E.clone().lerp(y,I*w),g>.55&&I<.65?c[0]:g>.25?c[1]:c[2])}}u=[m,p]}},star(i,t,{q:e,place:r}){i.star(r(t.at),Math.round(t.n*Math.sin(Math.PI*(.25+.7*e))**.8),(t.cols||"wy")[0],(t.cols||"wy")[1])},puff(i,t,e){let r=e.place(t.at,t.stick?e.ms:t.t[0]),n=t.cols;for(let a=0;a<t.n;a++){let s=w=>In(a*5+w,e.seed),o=(t.spread||0)*s(4),l=Wi((e.q-o)/(1-(t.spread||0)+1e-6));if(e.q<o||l>=1)continue;t.back&&(l=1-l);let c=s(0)*wi,h=t.flat?0:(s(1)-.5)*2,d=Math.sqrt(1-h*h*.8),u=1-(1-l)**2,f=t.r*(.45+.55*s(2))*u,g=t.wide||0,_=we(r.x+Math.cos(c)*d*f+(s(5)-.5)*g+(t.go?t.go[0]*u:0),r.y+h*f+(t.up||0)*u*(.5+s(6)*.5)-(t.grav||0)*l*l+(t.go?t.go[1]*u:0)+(s(8)-.5)*(t.tall??g),r.z+Math.sin(c)*d*f+(s(7)-.5)*g);t.floor&&_.y<0&&(_.y=0);let m=n[Math.min(n.length-1,Math.floor((t.back?1-l:l)*n.length*.7+s(3)*n.length*.35))],p=t.size||1;for(let w=0;w<p;w++)for(let R=0;R<(t.long||p);R++)for(let b=0;b<p;b++)(l<.75||(w+R+b)%2===0)&&i.put(we(_.x+w*ot,_.y+R*ot,_.z+b*ot),m,t.solid)}},ring(i,t,{q:e,place:r,ms:n,t:a}){let s=r(t.at),o=1-(1-e)**2,l=t.r[0]+(t.r[1]-t.r[0])*o;for(let c=0;c<(t.w||1);c++)i.circle(s,l-c*ot,t.axis||"y",t.cols[Math.min(t.cols.length-1,t.fade?Math.floor(e*t.cols.length):c)],e>.6&&!t.solid?t.gap||9:t.gap,t.solid,n*(t.spin||0)/1e3)},aim(i,t,{q:e,place:r,ms:n}){let a=r(t.at),s=Wi(e*2.2),o=t.r[0]+(t.r[1]-t.r[0])*(1-(1-s)**3),l=t.cols;if(!(e>.75&&Math.floor(n/25)%2)){i.circle(a,o,"x",l[0],0),i.circle(a,o-ot,"x",l[0],0);for(let c of[0,1,2,3])for(let h=0;h<4;h++){let d=o+(h-1)*ot,u=[[0,d],[0,-d],[d,0],[-d,0]][c];i.put(we(a.x,a.y+u[0],a.z+u[1]),l[1]||l[0])}t.skull?i.drawing([".ccc.","ccccc","c.c.c","ccccc",".c.c."],a,{c:l[1]}):i.put(a,"w")}},orb(i,t,e){let[r,n]=pd(t.path,e.ms,e);if(n<.3)return;if(t.tail)for(let s=9;s>0;s--){let o=e.ms-s*(t.lag||9);if(o<Math.max(t.t[0],t.from??0))continue;let[l,c]=pd(t.path,o,e);i.ball(l,c*(1-s/10),t.tail[Math.min(t.tail.length-1,Math.floor(s/10*t.tail.length))])}let a=Math.floor(e.ms/45);if(t.fire)for(let s=0;s<n*9;s++){let o=In(s,a)*wi,l=Math.sqrt(In(s,a+50))*n,c=Math.sqrt(Math.max(0,n*n-l*l)),h=Math.round((1-l/n)*n*.9*In(s,a+9)+1);for(let d=0;d<h;d++)i.put(we(r.x+Math.cos(o)*l*ot,r.y+(c+d)*ot,r.z+Math.sin(o)*l*ot),(t.lick||"oO")[d>h*.6?1:0])}i.ball(r,n,t.cols,t.solid,t.fire?.9:0,a),t.cork&&(i.put(we(r.x,r.y+(n+1)*ot,r.z),"s",1),i.put(we(r.x,r.y+(n+2)*ot,r.z),"B",1))},ghosts(i,t,e){let r=Object.values(e.fig.mesh);for(let[n,a]of[70,35].entries()){let s=e.ms-a;if(s<0)continue;e.pose(s),e.fig.root.updateMatrixWorld(!0);let o=e.fig.root.matrixWorld.clone().invert();for(let l of r){let c=l.visible;for(let d=l.parent;d&&c;d=d.parent)c=d.visible;if(!c)continue;let h=i.ghosts[i.used];h||(h=i.ghosts[i.used]=new Dt(l.geometry,i.ghostMat("g")),h.matrixAutoUpdate=!1,h.layers.set(3),h.frustumCulled=!1,i.root.add(h)),i.used++,h.geometry=l.geometry,h.material=i.ghostMat(t.cols[n]||t.cols[0]),h.matrix.multiplyMatrices(o,l.matrixWorld),h.visible=!0}}},tint(i,t,{age:e,left:r}){i.look.tint={mix:(t.mix??1)*Math.min(1,t.in?e/t.in:1,t.out?r/t.out:1),lo:Va[t.cols[0]],hi:t.hi||Va[t.cols[1]]}},rim(i,t,{age:e,left:r,ms:n}){i.look.rim={col:Va[t.cols[Math.floor(n/60)%t.cols.length]],a:Math.min(1,e/40,r/90)}},spikes(i,t,e){let r=e.place(t.at),n=e.ms<t.peak?(e.ms-t.t[0])/(t.peak-t.t[0]):1-((e.ms-t.peak)/(t.t[1]-t.peak))**1.6;for(let a=0;a<t.n;a++){let s=(a+In(a,2)*.5)/t.n*wi,o=t.r*(.85+.35*In(a,4)),l=Math.round(t.h*(.5+.5*In(a,6))*n),c=2.3*(.6+.4*In(a,8));for(let h=0;h<l;h++){let d=c*(1-h/l)+.35,u=h/t.h*7;for(let f=-3;f<=3;f++)for(let g=-3;g<=3;g++)Math.abs(f)+Math.abs(g)<=d&&i.put(we(r.x+Math.cos(s)*(o+u*ot)+f*ot,h*ot,r.z+Math.sin(s)*(o+u*ot)+g*ot),t.cols[g>0||h>l-3?0:f+g>=0?1:2],1)}}},wave(i,t,{age:e,place:r}){let n=r(t.at);for(let a=0;a<t.n;a++){let s=(e-a*t.gap)/t.life;if(s<=0||s>=1)continue;let o=1-(1-s)**1.6,l=.1+t.r*o,c=.08+t.r*.46*o,h=Math.ceil(wi*c/ot)*2;for(let d=0;d<h;d++){let u=d/h;if(!((u*6+a*.5)%1>.72-s*.25))for(let f=0;f<(s<.6?3:2);f++)i.put(we(n.x+l-f*ot*.6,n.y+Math.sin(u*wi)*(c-f*ot),n.z+Math.cos(u*wi)*(c-f*ot)),f||s>.6?"W":"w")}}},lines(i,t,{q:e,place:r}){let n=r(t.at);t.rows.forEach(([a,s,o,l],c)=>{let h=Math.round(o*(1-e*.8)),d=Math.round(e*6*(t.back??1));for(let u=0;u<h;u++)i.put(we(n.x-(u+d)*ot,n.y+a,n.z+s),l||t.cols[Math.min(t.cols.length-1,Math.floor(u/o*t.cols.length))])})},heart(i,t,{q:e,place:r,ms:n}){let a=r(t.at),s=Math.sin(n/60)*.03;if(a.y+=t.up*(1-(1-e)**2),a.z+=s,e>.8&&Math.floor(n/25)%2)return;let o=t.big?[".xx.xx.","xwwxxxx","xwxxxxx","xxxxxxx",".xxxxx.","..xxx..","...x..."]:E_;i.cells&&o.forEach((l,c)=>{for(let h=0;h<l.length;h++)if(l[h]!==".")for(let d of[0,1])i.put(we(a.x-d*ot,a.y-c*ot,a.z+(h-(l.length-1)/2)*ot),l[h]==="w"&&!d?"w":d?"Q":"q",1)})},skull(i,t,{ms:e,q:r,place:n}){let a=n(t.at),s=e>t.bite,o=t.cols,l=r>.7,c={c:o[0],e:o[1]},h=6;if(l&&Math.floor(e/22)%2)return;let d=s?0:5*ot,u=(f,g)=>f.forEach((_,m)=>{for(let p=0;p<11;p++)if(_[p]!=="."){let w=Math.min(p,10-p),R=m===0||w===0?h-1:h;for(let b=0;b<=R;b++)(b===0||w<2||m<2||b===R||f===fd)&&i.put(we(a.x-(b+(w===0?1:0))*ot,g-m*ot,a.z+(p-5)*ot),b===0?c[_[p]]:b>3?o[2]:o[0])}});u(T_,a.y+7*ot),u(fd,a.y-2*ot-d)},claw(i,t,{ms:e,place:r}){let n=r(t.at),a=e<t.peak?Wi((e-t.t[0])/(t.peak-t.t[0])):1,s=Math.round((1-(1-a)**2)*15)-13,o=e>t.peak?Wi((e-t.peak)/90):0,l=(c,h,d,u="s")=>i.put(we(n.x+c*ot,(h+s)*ot,n.z+d*ot),u,1);for(let c=0;c<7;c++)l(0,c,-1,c%3?"s":"W"),l(0,c,1);for(let c=-2;c<=2;c++)for(let h=7;h<10;h++)h===8&&c%2||l(0,h,c,h===9?"W":"s");for(let c=0;c<4;c++)for(let h=0;h<4;h++)l(Math.round(o*h*h*.35),10+h-Math.round(o*(h>2?1:0)),c*1.5-2.25,h===3?"W":"s");for(let c=0;c<3;c++)l(c+1,8+c,-3)},chain(i,t,{ms:e,q:r,place:n}){let a=n(t.at),s=Math.sin(Math.PI*Wi(r*1.05))*t.r,o=Math.round(s/ot);for(let c=1;c<=o;c++)i.put(we(a.x+c*ot,a.y,a.z),c%3?"W":"g",1),c%3===0&&(i.put(we(a.x+c*ot,a.y+ot,a.z),"g",1),i.put(we(a.x+c*ot,a.y-ot,a.z),"g",1));let l=[[1,0],[2,1],[3,2],[4,2],[5,1],[5,0],[5,-1],[4,-2]];for(let[c,h]of l)for(let d of[0,1])i.put(we(a.x+(o+c)*ot,a.y+h*ot,a.z+d*ot),"s",1)},guard(i,t,{q:e,place:r}){let n=r(t.at),a=.62+.12*e;for(let s=-.9;s<=.9;s+=.06)for(let o=-.75;o<=.95;o+=.06){let l=Math.max(Math.abs(s)/.9,Math.abs(o-.1)/.85);l<.93&&Math.abs(s+o*.6+1.1-e*2.4)>.05||i.put(we(n.x+Math.cos(s)*Math.cos(o)*a,n.y+Math.sin(o)*a*1.35,n.z+Math.sin(s)*a),l>.93?"c":"A")}}};var Pn={pal:{0:"#544246",1:"#35613a",2:"#4f8244",3:"#6d9c50",4:"#e6dfc8",5:"#7a5236",6:"#946845",7:"#5e3d29",8:"#2e1d16",9:"#3b2d31",k:"#14101b",a:"#574b64",b:"#534861",c:"#5c4f6a",d:"#4b4058",j:"#362e43",J:"#2d263a",f:"#ffb04a",F:"#d9622a",e:"#8a3a1e",p:"#6f5950",r:"#7d2434",R:"#983246",q:"#5f1a29",y:"#d8ab45",Y:"#a87b30",w:"#7f7285",W:"#7b6f81",v:"#9887ad",n:"#382f45",N:"#3e364c",m:"#3c3349",o:"#c9a27e",A:"#7a6c8e",B:"#736586",C:"#847497",D:"#6a5d7c",E:"#8a7a9e",t:"#5b4f6d",u:"#564b68",U:"#605371",L:"#9483a9",i:"#5b5766",I:"#8f8b9c",S:"#dcd8e2",x:"#0d0a11",X:"#17111c","!":"#170f12","#":"#8a2a14",$:"#b93c18","%":"#e2641e","&":"#f79a34","*":"#ffd56a","(":"#173c5c",")":"#1f5377","+":"#2d6f97","=":"#4b9abd","~":"#c9efff",P:"#8d9a94",Q:"#667570",M:"#544865"},floor:[{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaaaaaaccccaaaaabbbbjcaaaaaaaaaaaaaaaaccccaaaaaabbbbjcaaEbbbbbbbaaaaaccccbbbaaaaEaaajcaabbbbbbbbaaaaccccbbbbaaaaaaaajcaabbbbbbbbaaaccccabbbbaaaaaaaajcaabbbbbbbbaaccccaabbbbaaaaaaaajcbbaaaaaaaaaccccaaaaaaaaaaabbbbjcbbaaaaaaaaccccaaaaaaaaaaaabbbbjcbbaaaaaaaccccaaaaaaaaaaaaabbbbjcbbaaaaaaccccaaaaaaaaaaaaaabbbbjcaaaaaaaccccaaaaaaabbbbaaaaaaaajcaaaaaaccccaaaaaaaabbbbaaaaaaaajcaaaaaccccaaaaaaaaabbbbaaaaaaaajcaaaaccccaaaaaaaaaabbbbaaaaaaaajcaaaccccaaabbbbaaaaaaaaaaaaaaaajcaaccccaaaabbbbaaaaaaaaaaaaaaaajcaccccaaaaabbbbaaaaaaaaaaaaaaaajcccccaaaaaabbbbaaaaaaaaaaaaaaaajccccaaaaaaaaaaabbbbaaaaaaaaaaaajcccaaaaaaaaaaaabbbbaaaaaaaaaaaajccaaaaaaaaaaaaabbbbaaaaaaaaaaacjcaaaaaaaaaaaaaabbbbaaaaaaaaaaccjcbbaaaaaaaaaaaaaaaabbbbaaaaacccjcbbaaaaaaaaaaaaaaaabbbbaaaaccccjcbbaaaaaaaaaaaaaaaabbbbaaaccccajcbbaaaaaaaaaaaaaaaabbbbaaccccaajcaaEaaaaaaaaaaabbbbaaaabcccEaaajcaaaaaaaaaaaaaabbbbaaaaccccaaaajcaaaaaaaaaaaaaabbbbaaaccccbaaaajcaaaaaaaaaaaaaabbbbaaccccbbaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaccccaaaaaaaaaaaaaajcaaaaaaaaaaaccccaaaaaaaaaaaaaaajcbbEbbbaaaaccccaaaaaaaaaaaaEaaajcbbbbbbaaaccccaaaaaaaaaaaaaaaaajcbbbbbbaaccccaaaaaaaaaaaaaaaaaajcbbbbbbaccccaaajaaaaaaaaaaaaaaajcaaaaaaccccaaajcjaabbbbbbbbaaaajcaaaaaccccaaajcccjabbbbbbbbaaaajcaaaaccccaaajcccccjbbbbbbbbaaaajcaaaccccaaajcccccccjbbbbbbbaaaajcaaccccaaajcccccccccjaaaaaaaaaajcaccccaaajcccccccccccjaaaaaaaaajcccccaaajccccccYccccccjaaaaaaaajccccaaajccccccYYYccccccjaaaaaaajcccaaajccccccYYYYYccccccjaaaaaajccbaaaajccccccYYYccccccjaaaaaacjcbbaaaaajccccccYccccccjaaaaaaccjcbbaaaaaajcccccccccccjbaaaaacccjcaabbbbbbbjcccccccccjaaaaaaccccjcaabbbbbbbbjcccccccjaaaaaaccccajcaabbbbbbbbajcccccjaaaaaaccccaajcaabbbbbbbbaajcccjaaaaaaccccaaajcaabbbbaaaabbbjcjaaaaaaccccaaaajcaabbbbaaaabbbbjaaaaaaccccaaaaajcaabbbbaaaabbbbaaaaaaccccaaaaaajcaabbbbaaaabbbbaaaaaccccaaaaaaajcaaEaaaaaaaaaaaaaaaccccaaaaEaaajcaaaaaaaaaaaaaaaaaccccaaaaaaaaajcaaaaaaaaaaaaaaaaccccaaaaaaaaaajcaaaaaaaaaaaaaaaccccaaaaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000001000000000000000200000000000000101000000000000002000000000000010001000000000000020000000000001000001000000000000200000000000100000001000000000002000000000010000000001000000000020000000001000000000001000000000200000000100000000000001000000002000000010000000000000001000000020000001000000000000000001000000200000001000000000000000100000002000000001000000000000010000000020000000001000000000001000000000200000000001000000000100000000002000000000001000000010000000000020000000000001000001000000000000200000000000001000100000000000002000000000000001010000000000000020000000000000001000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcbbaaaaaccccbbbaaaaaaaaaaaaaaaajcbbaaaaccccbbbbaaaaaaaaaaaaaaaajcbbEaaccccaaaaaaaaaaaaaaaaaEaaajcbbaaccccaaaaaaaaaaaaaaaaaaaaaajcbbaccccaaaaaaaaaaaaaaaaaaaaaaajcbbccccaaaaaaaaaaaaaaaaaaaaaaaajcaccccabbbbaaaaaaaabbbbaaaaaaaajcccccaabbbbaaaaaaaabbbbaaaaaaaajccccaaabbbbaaaaaaaabbbbaaaaaaaajcccaaaabbbbaaaaaaaabbbbaaaaaaaajccaaaaabbbbaaaaaaaaaaaabbbbaaacjcaaaaaabbbbaaaaaaaaaaaabbbbaaccjcaaaaaabbbbaaaaaaaaaaaabbbbacccjcaaaaaabbbbaaaaaaaaaaaabbbbccccjcbbaaaabbbbaaaabbbbaaaabbbccccbjcbbaaaabbbbaaaabbbbaaaabbccccbbjcbbaaaabbbbaaaabbbbaaaabccccbbbjcbbaaaabbbbaaaabbbbaaaaccccbbbbjcaaaaaaaaaaaaaaaaaaaaaccccabbbbjcaaaaaaaaaaaaaaaaaaaaccccaabbbbjcaaaaaaaaaaaaaaaaaaaccccaaabbbbjcaaaaaaaaaaaaaaaaaaccccaaaabbbbjcaaaaaaaaaaaaaaaaaccccabbbbaaaajcaaaaaaaaaaaaaaaaccccaabbbbaaaajcaaaaaaaaaaaaaaaccccaaabbbbaaaajcaaaaaaaaaaaaaaccccaaaabbbbaaaajcaaEaaaaaaaaaaccccabbbbaaaaEaaajcaaaaaaaaaaaaccccaabbbbaaaaaaaajcaaaaaaaaaaaccccaaabbbbaaaaaaaajcaaaaaaaaaaccccaaaabbbbaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaccccaaaaaaaaaaaaaaaaaaaaaaaajcaccccaaaaaaaaaaaaaaaaaaaaaaaaajcccEcbbaaaabbbbaaaaaaaaaaaaEaaajccccbbbaaaabbbbaaaaaaaaaaaaaaaajcccbbbbaaaabbbbaaaaaaaaaaaaaaaajccabbbbaaaabbbbaaaaaaaaaaaaaaacjcaaaaaaaaaaaaaaaaaabbbbaaaaaaccjcaaaaaaaaaaaaaaaaaabbbbaaaaacccjcaaaaaaaaaaaaaaaaaabbbbaaaaccccjcaaaaaaaaaaaaaaaaaabbbbaaaccccajcaaaaaaaaaabbbbaaaaaaaaaaccccaajcaaaaaaaaaabbbbaaaaaaaaaccccaaajcaaaaaaaaaabbbbaaaaaaaaccccaaaajcaaaaaaaaaabbbbaaaaaaaccccaaaaajcaaaaaaaaaaaaaaaaaabbccccbbaaaajcaaaaaaaaaaaaaaaaaabccccbbbaaaajcaaaaaaaaaaaaaaaaaaccccbbbbaaaajcaaaaaaaaaaaaaaaaaccccbbbbbaaaajcaaaaaaaaaaaaaaaaccccaabbbbaaaajcaaaaaaaaaaaaaaaccccaaabbbbaaaajcaaaaaaaaaaaaaaccccaaaabbbbaaaajcaaaaaaaaaaaaaccccaaaaabbbbaaaajcaaaaaaaaaaaaccccbbbbbbaaaaaaaajcaaaaaaaaaaaccccbbbbbbbaaaaaaaajcaaaaaaaaaaccccbbbbbbbbaaaaaaaajcaaaaaaaaaccccabbbbbbbbaaaaaaaajcaaEaaaaaccccaaaaaaaaaaaaaaEaaajcaaaaaaaccccaaaaaaaaaaaaaaaaaaajcaaaaaaccccaaaaaaaaaaaaaaaaaaaajcaaaaaccccaaaaaaaaaaaaaaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjccbaaaaaaaaaaaaaaaabbbbbbbbaaacjcbbaaaaaaaaaaaaaaaabbbbbbbbaaccjcaaEaaaaaaaaaaaaaaabbbbaaaaEcccjcaaaaaaaaaaaaaaaaaabbbbaaaaccccjcaaaaaaaaaaaaaaaaaabbbbaaaccccajcaaaaaaaaaaaaaaaaaabbbbaaccccaajcaaaaaabbbbaaaaaaaabbbbaccccaaajcaaaaaabbbbaaaaaaaabbbbccccaaaajcaaaaaabbbbaaaaaaaabbbccccaaaaajcaaaaaabbbbaaaaaaaabbccccaaaaaajcaaaaaaaaaabbbbbbbbaccccaaabbbbjcaaaaaaaaaabbbbbbbbccccaaaabbbbjcaaaaaaaaaabbbbbbbccccaaaaabbbbjcaaaaaaaaaabbbbbbccccaaaaaabbbbjcaaaaaaaaaaaaaaaccccaaaaaaaaaaajcaaaaaaaaaaaaaaccccaaaaaaaaaaaajcaaaaaaaaaaaaaccccaaaaaaaaaaaaajcaaaaaaaaaaaaccccaaaaaaaaaaaaaajcbbbbbbaaaaaccccaaaaaaaaaaaaaaajcbbbbbbaaaaccccaaaaaaaaaaaaaaaajcbbbbbbaaaccccaaaaaaaaaaaaaaaaajcbbbbbbaaccccaaaaaaaaaaaaaaaaaajcaaaaaaaccccaaaaaaaaaaabbbbaaaajcaaaaaaccccaaaaaaaaaaaabbbbaaaajcaaaaaccccaaaaaaaaaaaaabbbbaaaajcaaaaccccaaaaaaaaaaaaaabbbbaaaajcaaEccccaaaaaaabbbbaaaabbbbEaaajcaaccccaaaaaaaabbbbaaaabbbbaaaajcaccccbaaaaaaaabbbbaaaabbbbaaaajcccccbbaaaaaaaabbbbaaaabbbbaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaabbbbaaaaaaaaaaaaaaccccbbjcaaaaaabbbbaaaaaaaaaaaaaccccbbbjcaaEbbbaaaaaaaaaaaaaaaaccccEaaajcaabbbbaaaaaaaaaaaaaaaccccbaaaajcaabbbbaaaaaaaaaaaaaaccccbbaaaajcaabbbbaaaaaaaajaaaaccccbbbaaaajcaaaaaabbbbbbbjcjaaccccaaaaaaaajcaaaaaabbbbbbjcccjccccaaaaaaaaajcaaaaaabbbbbjcccccjccaaaaaaaaaajcaaaaaabbbbjcccccccjaaaaaaaaaaajcaaaaaabbbjcccccccccjaaaaaabbbbjcaaaaaabbjcccccccccccjaaaaabbbbjcaaaaaabjccccccYccccccjaaaabbbbjcaaaaaajccccccYYYccccccjaaabbbbjcaaaaajccccccYYYYYccccccjaaaaaajcaaaaaajccccccYYYccccccjaaaaaaajcaaaaaaajccccccYccccccjaaaaaaaajcaaaaaaacjcccccccccccjaaaaaaaaajcbbaaaacccjcccccccccjaaaaaaaaaajcbbaaaccccajcccccccjaaaaaaaaaaajcbbaaccccaaajcccccjaaaaaaaaaaaajcbbaccccaaaaajcccjaaaaaaaaaaaaajcaaccccaaaabbbjcjaabbbbaaaaaaaajcaccccaaaaabbbbjaaabbbbaaaaaaaajcccccaaaaaabbbbaaaabbbbaaaaaaaajccccaaaaaaabbbbaaaabbbbaaaaaaaajcccEaaabbbbaaaaaaaabbbbaaaaEaaajccaaaaabbbbaaaaaaaabbbbaaaaaaacjcaaaaaabbbbaaaaaaaabbbbaaaaaaccjcaaaaaabbbbaaaaaaaabbbbaaaaaccc",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000001000000000000000200000000000000101000000000000002000000000000010001000000000000020000000000001000001000000000000200000000000100000001000000000002000000000010000000001000000000020000000001000000000001000000000200000000100000000000001000000002000000010000000000000001000000020000001000000000000000001000000200000001000000000000000100000002000000001000000000000010000000020000000001000000000001000000000200000000001000000000100000000002000000000001000000010000000000020000000000001000001000000000000200000000000001000100000000000002000000000000001010000000000000020000000000000001000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaaaaaaaaccccaaaaaaajcaaaaaaaaaaaaaaaaaaccccaaaaaaaajcaaEaaaaaaaaaaaaaaccccaaaaaEaaajcaaaaaaaaaaaaaaaaccccaaaaaaaaaajcaaaaaaaaaaaaaaaccccaaaaaaaaaaajcaaaaaaaaaaaaaaccccaaaaaaaaaaaajcaaaaaaaaaaaaaccccaaaaaaaaabbbbjcaaaaaaaaaaaaccccaaaaaaaaaabbbbjcaaaaaaaaaaaccccaaaaaaaaaaabbbbjcaaaaaaaaaaccccaaaaaaaaaaaabbbbjcaaaaaabbbccccabbbbaaaaaaaaaaaajcaaaaaabbccccaabbbbaaaaaaaaaaaajcaaaaaabccccaaabbbbaaaaaaaaaaaajcaaaaaaccccaaaabbbbaaaaaaaaaaaajcaabbbccccaaaaaaaaaaaaaaaaaaaaajcaabbccccaaaaaaaaaaaaaaaaaaaaaajcaabccccaaaaaaaaaaaaaaaaaaaaaaajcaaccccaaaaaaaaaaaaaaaaaaaaaaaajcbccccabbbbbbbbaaaaaaaaaaaabbbbjcccccaabbbbbbbbaaaaaaaaaaaabbbbjccccaaabbbbbbbbaaaaaaaaaaaabbbbjcccaaaabbbbbbbbaaaaaaaaaaaabbbbjccabbbbaaaabbbbaaaaaaaaaaaaaaacjcaabbbbaaaabbbbaaaaaaaaaaaaaaccjcaabbbbaaaabbbbaaaaaaaaaaaaacccjcaabbbbaaaabbbbaaaaaaaaaaaaccccjcbbEbbbaaaaaaaaaaaaaaaabbbcEccbjcbbbbbbaaaaaaaaaaaaaaaabbccccbbjcbbbbbbaaaaaaaaaaaaaaaabccccbbbjcbbbbbbaaaaaaaaaaaaaaaaccccbbbb",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaaaccccaaaabbbbbbbbjcaaaaaaaaaaaaaccccaaaaabbbbbbbbjcaaEaaaaaaaaaccccaabbbbbbbbEaaajcaaaaaaaaaaaccccaaabbbbbbbbaaaajcaaaaaaaaaaccccaaaabbbbbbbbaaaajcaaaaaaaaaccccaaaaabbbbbbbbaaaajcbbaaaaaaccccaaaaaaaaaaaaaaaaaajcbbaaaaaccccaaaaaaaaaaaaaaaaaaajcbbaaaaccccaaaaaaaaaaaaaaaaaaaajcbbaaaccccaaaaaaaaaaaaaaaaaaaaajcaaaaccccaaaaaaaaaaaaaabbbbaaaajcaaaccccaaaaaaaaaaaaaaabbbbaaaajcaaccccaaaaaaaaaaaaaaaabbbbaaaajcaccccaaaaaaaaaaaaaaaaabbbbaaaajcccccaabbbbaaaaaaaaaaaabbbbaaaajccccaaabbbbaaaaaaaaaaaabbbbaaaajcccaaaabbbbaaaaaaaaaaaabbbbaaaajccaaaaabbbbaaaaaaaaaaaabbbbaaacjcaabbbbaaaaaaaabbbbaaaaaaaaaaccjcaabbbbaaaaaaaabbbbaaaaaaaaacccjcaabbbbaaaaaaaabbbbaaaaaaaaccccjcaabbbbaaaaaaaabbbbaaaaaaaccccajcaabbbbaaaaaaaaaaaaaaaaaaccccaajcaabbbbaaaaaaaaaaaaaaaaaccccaaajcaabbbbaaaaaaaaaaaaaaaaccccaaaajcaabbbbaaaaaaaaaaaaaaaccccaaaaajcaaEaaaaaaaaaaaaaaaaaccccaaEaaajcaaaaaaaaaaaaaaaaaaaccccaaaaaaajcaaaaaaaaaaaaaaaaaaccccaaaaaaaajcaaaaaaaaaaaaaaaaaccccaaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"}],carpet:{0:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"0000000000000000000000000000000000001010001010101010101010101000000000000000000000000000000000000010100010101010101010101010101000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000001010101010101010101010001010000000000000000000000000000000000000001010101010101010100010100000"},1:{c:"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"1111111111111111111111111111111100001010001010101010101010101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000001010101010101010101010001010000000000000000000000000000000000000001010101010101010100010100000"},2:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrryyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrrYyRqRRrrrrrRrrrrrrrrrrrrrrrrRrrryyRqRrrrrrRrrrrrrrrrrrrrrrrrrRrrYyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRryyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRYyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrryyrqrrRrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrryyRqRrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqRrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrrYyRqrrRrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRyyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRrYyrqRrrrrrRrrrrrrrrrrrrrrrrrrRrryyrqRRrrrrrRrrrrrrrrrrrrrrrrRrrrYyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrryyRqRRRRrrrrrRrrrrrrrrrrrrRrrrrrYyRq",d:"0000000000000000000000000000000100001010001010101010101010100001000000000000000000000000000000010010100010101010101010101010001100000000000000000000000000000001101000101010101010101010101000110000000000000000000000000000000110001010101010101010101010100011000000000000000000000000000000010010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000010000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101000001100000000000000000000000000000001001010101010101010101010001000010000000000000000000000000000000100001010101010101010100010100001"},4:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrryYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"0000000000000000000000000000000000001010001010101010101010101000000000000000000000000000000000000010100010101010101010101010101000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111"},5:{c:"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrryYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"1111111111111111111111111111111100001010001010101010101010101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111"},6:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrryyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrrYyRqRRrrrrrRrrrrrrrrrrrrrrrrRrrryyRqRrrrrrRrrrrrrrrrrrrrrrrrrRrrYyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRryyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRYyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrryyrqrrRrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrryyRqRrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqRrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrrYyRqrrRrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRyyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRrYyrqyYyYyYyYyYyYyYyYyYyYyYyYyYyYyyrqyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"0000000000000000000000000000000100001010001010101010101010100001000000000000000000000000000000010010100010101010101010101010001100000000000000000000000000000001101000101010101010101010101000110000000000000000000000000000000110001010101010101010101010100011000000000000000000000000000000010010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000010000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101000001100000000000000000000000000000001000000000000000000000000000000010000000000000000000000000000000111111111111111111111111111111111"},8:{c:"qRyYrrrrrRrrrrrrrrrrrrRrrrrrRRRRqRyyrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyYrrrRrrrrrrrrrrrrrrrrRrrrrrRRqryyrrRrrrrrrrrrrrrrrrrrrRrrrrrRqryYrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryyRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrRrrqRyYrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrRqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrRqRyyrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryYrrrrrrrrrrrrrrrrrrrrrrrrrRrrqryyrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryYRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryyrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryYrrRrrrrrrrrrrrrrrrrrrRrrrrrRqRyyrrrRrrrrrrrrrrrrrrrrRrrrrrRRqRyYrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyyrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"1000000000000000000000000000000010001010001010101010101010101000100000000000000000000000000000001000100010101010101010101010101010000000000000000000000000000000100000101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010001000000000000000000000000000000010001010101010101010101010100010100000000000000000000000000000001000101010101010101010101000101010000000000000000000000000000000100010101010101010101010001010001000000000000000000000000000000010001010101010101010100010100000"},9:{c:"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyqryyYyYyYyYyYyYyYyYyYyYyYyYyYyYyqryYrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryyRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrRrrqRyYrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrRqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrRqRyyrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryYrrrrrrrrrrrrrrrrrrrrrrrrrRrrqryyrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryYRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryyrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryYrrRrrrrrrrrrrrrrrrrrrRrrrrrRqRyyrrrRrrrrrrrrrrrrrrrrRrrrrrRRqRyYrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyyrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"1111111111111111111111111111111110001010001010101010101010101000100000000000000000000000000000001000000000000000000000000000000010000000000000000000000000000000100000101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010001000000000000000000000000000000010001010101010101010101010100010100000000000000000000000000000001000101010101010101010101000101010000000000000000000000000000000100010101010101010101010001010001000000000000000000000000000000010001010101010101010100010100000"},10:{c:"qRyYrrrrrRrrrrrrrrrrrrRrrrrryyRqqRyyrrrrRrrrrrrrrrrrrrrRrrrrYyRqqRyYrrrRrrrrrrrrrrrrrrrrRrrryyRqqryyrrRrrrrrrrrrrrrrrrrrrRrrYyrqqryYrRrrrrrrrrrrrrrrrrrrrrRryyrqqryyRrrrrrrrrrrrrrrrrrrrrrrRYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqRyYrrrrrrrrrrrrrrrrrrrrrrrryyRqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqRyyrrrrrrrrrrrrrrrrrrrrrrrrYyRqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYRrrrrrrrrrrrrrrrrrrrrrrRyyrqqryyrRrrrrrrrrrrrrrrrrrrrrRrYyrqqryYrrRrrrrrrrrrrrrrrrrrrRrryyrqqRyyrrrRrrrrrrrrrrrrrrrrRrrrYyRqqRyYrrrrRrrrrrrrrrrrrrrRrrrryyRqqRyyrrrrrRrrrrrrrrrrrrRrrrrrYyRq",d:"1000000000000000000000000000000110001010001010101010101010100001100000000000000000000000000000011000100010101010101010101010001110000000000000000000000000000001100000101010101010101010101000111000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101010001110000000000000000000000000000001100010101010101010101010101000111000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101010001110000000000000000000000000000001100010101010101010101010101000111000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101010001110000000000000000000000000000001100010101010101010101010101000011000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101000001110000000000000000000000000000001100010101010101010101010001000011000000000000000000000000000000110001010101010101010100010100001"},12:{c:"qRyYrrrrrRrrrrrrrrrrrrRrrrrrRRRRqRyyrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyYrrrRrrrrrrrrrrrrrrrrRrrrrrRRqryyrrRrrrrrrrrrrrrrrrrrrRrrrrrRqryYrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryyRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrRrrqRyYrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrRqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrRqRyyrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryYrrrrrrrrrrrrrrrrrrrrrrrrrRrrqryyrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryYRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryyrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryYyYyYyYyYyYyYyYyYyYyYyYyYyYyYqRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyqRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"1000000000000000000000000000000010001010001010101010101010101000100000000000000000000000000000001000100010101010101010101010101010000000000000000000000000000000100000101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010001000000000000000000000000000000010001010101010101010101010100010100000000000000000000000000000001000101010101010101010101000101010000000000000000000000000000000100000000000000000000000000000001000000000000000000000000000000011111111111111111111111111111111"}},high:21,wall:[{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNBDDBBBBBBBBBBBBBBCBBBNECAADNBBBNBDDBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBDDDDBBBBBBBBBBCBBBNECAADNBBBNBBBDDDDBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBDDCBBBNECAADNBBBNBBBBBBBBBBBBBBBDDCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBDDCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNDBBBBBBBBBBBBBBBBCBBBNECAADNBBBNDBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBDDBBBBBBBBBBBBCBBBNECAADNBBBNBBBDDBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNDDDBBBBDDBBBBBBBBCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNBDDBBDDBBBBBBBBBBCBBBNECAADNBBBNBDDBBDDBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBDDBBBBCBBBNECAADNBBBNBBBBBBBBBBBDDBBBBCBBBNECAADNBBBNBBBBBBBDDBBBBBBBBCBBBNECAADNBBBNBBBBBBBDDBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBDDBBCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBYBBBBBBBBCBBBNECAADNBBBNBBBBBBBYyYBDDBBBBCBBBNECAADNBBBNBBBBBBYyyyYDDBBBBCBBBNECAADNBBBNBBBBBYyyqyyYBBBBBCBBBNECAADNBBBNBBBBBBYyyyYBBBBBBCBBBNECAADNBBBNBDDBBBBYyYBBBBBBBCBBBNECAADNBBBNBDDBBBBDYBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBDDBBBBBBCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111110111111111000000000000011111111000111111110000000000000111111100000111111100000000000001111110000000111111000000000000011111110000011111110000000000000111111110001111111100000000000001111111110111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"}]};var M=(i,t,e)=>new W(i,t,e),Ln=32*ot,Nn=.4,fn=3*Nn,nt=(i,t,e)=>i+(t-i)*e,R_=i=>i*i*(3-2*i),L=(i,t,e)=>R_(Math.min(1,Math.max(0,(i-t)/(e-t)))),H=(i,t=0,e=0,r=1)=>{let n=Math.imul(i*73+t*179+e*283+r*977+11,374761393);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},md={pan:4e3,hero:6e3,back:7500,bones:9e3,line:9500,rise:10300,end:12600},ji=10.4,q0={...Pn.pal,k:"#14101b",1:"#2b2438",2:"#3b3250",3:"#4d4266",4:"#655885",5:"#1c1627",g:"#c98a2e",G:"#f0bd45",H:"#ffe08a",h:"#7a4a22",c:"#7a2338",C:"#9a3147",w:"#e4dac6",s:"#b8ab97",e:"#8f6bd8",6:"#6b6f7d",7:"#9aa0ad",8:"#474a56",9:"#fff0a8","!":"#ffc23f","?":"#ff7a2a","/":"#c8431a"},$r=(i,t,e)=>{let r=H(i>>1,t>>1,e>>1,5);return r<.14?"1":r>.88?"3":"2"};function lt(i,t,e,r,n,a=[0,0,0]){let s="";for(let o=0;o<t;o++)for(let l=0;l<e;l++)for(let c=0;c<r;c++)s+=n(o,l,c)||".";return{id:i,bone:"base",p:a,r:[0,0,0],s:[t,e,r],at:[-(t-1)/2,.5,-(r-1)/2],v:s}}var Vt=(i,t=q0)=>{let e=new Gr("still");for(let r of i)e.build(r,t);return e.root},Wl=()=>Vt([lt("back",7,48,34,(i,t,e)=>{let r=Math.abs(e-16.5),n=47-r*.5-(r>6&&r<11?5:0);return t>n?0:r>14.5||t>n-2?t%8===3?"H":i>5?"G":"g":i===6?r<12&&t>14?0:$r(i,t,e):i===5&&r<12&&t>14?(t+(r|0))%8===0&&e%4===1?"g":(e+(t>>2))%5?"c":"C":$r(i,t,e)},[-15,0,0]),lt("backTop",7,24,30,(i,t,e)=>{let r=Math.abs(e-14.5),n=r<2?23:Math.abs(r-7.5)<1.6?15:Math.abs(r-13)<1.4?7:5-r*.3;if(t>n)return 0;let a=t>n-3;return i<1||i>5||a&&(i<2||i>4)?0:a?"H":i===5?"G":"g"},[-15,38,0]),lt("seat",26,11,34,(i,t,e)=>{let r=Math.min(e,33-e);return t>8?r>4&&i>1&&i<25?t===10&&(r===5||i===24)?0:(i+e)%6?"c":"C":0:i===25&&t>5?e%6===2?"H":"G":t===8&&r<1?"g":$r(i,t,e+9)},[0,0,0]),...[-15.5,15.5].map((i,t)=>lt("arm"+t,24,23,5,(e,r,n)=>{let a=n===0||n===4;return r>18?e>16&&!(a&&(r===22||e===23||e===17))?e===23&&r>19&&r<22&&(n===1||n===3)?"k":(e+r+n)%5?"w":"s":r<21?r===20?"G":"g":0:e>19||e<3||r<11?a||e===23?$r(e,r,n):"1":r>16?"g":0},[1,0,i]))]),C_=[0,1,2].map(i=>({x1:2.5+(2-i)*1,z:4+(2-i)*.7,y:i*Nn})),ql=()=>{let i=(r,n)=>(a,s,o)=>{let l=Math.hypot(a-11.5,o-11.5);return l>r(s)||l<r(s)-2.5?0:n(a,s,o,l)},t=(r,n)=>Math.floor((Math.atan2(n-11.5,r-11.5)/6.2832+1)%1*14),e=lt("shaft",24,48,24,i(()=>8.4,(r,n,a,s)=>s<7.6?"1":t(r,a)%2?$r(r,n,a):"3"));return Vt([lt("foot",24,12,24,i(r=>r<4?11.8:r<6?10.6:r<9?9.8:9,(r,n,a)=>n===5?"G":n<4?$r(r,n,a):"3")),{...e,p:[0,12,0]},{...e,id:"s2",p:[0,60,0]},{...e,id:"s3",p:[0,108,0]}])},B_=()=>Vt([lt("cloth",2,46,22,(i,t,e)=>{let r=Math.abs(e-10.5),n=r<4?8-r*2:r*.4;if(t<n||i&&(e>>2)%2)return 0;let a=Math.hypot((t-28)*.9,e-10.5);return t>43||r>9.5?"g":t>25&&t<28&&r<5||t>27&&t<33&&[0,1,4,5].includes(r|0)&&t<30+(r<1?3:2)?"G":a<9&&a>8?"g":(e+(t>>3))%6===0?"1":"e"})],{...q0,e:"#3a2670",1:"#2b1b57"}),I_=()=>Vt([lt("bowl",16,26,16,(i,t,e)=>{let r=Math.hypot(i-7.5,e-7.5);return t<2?r<5.5?"8":0:t<17?r<1.8?"6":r<3&&t%6===2?"g":0:r<4+(t-17)*.55&&(r>2.6+(t-17)*.55||t<19)?t===25?"7":t===22?"g":"8":t>21&&t<24&&r<6?H(i,t,e)<.5?"?":"/":0})]),Ga=i=>Vt([lt("fire",11,18,11,(t,e,r)=>{let n=e/18,a=Math.hypot(t-5,r-5)/5.5,s=(n<.25?.8+n*.7:1.05*(1-n)**.8)+(H(t,e>>1,r,i)-.5)*.3;return a>s?0:n+a*.55<.4?"9":n+a*.5<.62?"!":n<.72?"?":"/"})]),P_=i=>{let t=a=>a===1||a===2,e=(a,s)=>(Math.atan2(s-10,a-10)/6.2832+1)%1*8,r=lt("bars",21,48,21,(a,s,o)=>{let l=Math.hypot(a-10,o-10),c=e(a,o),h=i&&c>.6&&c<2.4;if(l>10.4)return 0;if(s<2||s===33||s===34)return l>8.4?s===1||s===34?"7":"6":s===0?"5":0;if(s>34){let u=10-(s-34)*1.2;return l<Math.max(1.2,u)&&l>u-2?"8":0}if(h)return 0;let d=(Math.floor(c)+.5)/8*6.2832;return Math.hypot(a-10-9.4*Math.cos(d),o-10-9.4*Math.sin(d))<.8?"6":0}),n=lt("chain",3,48,3,(a,s,o)=>(s%4<3?(s%8<4?a===1:o===1)&&(s%4!==1||a!==1||o!==1):a===1&&o===1)?"8":0,[0,47,0]);return Vt([r,n,{...n,id:"c2",p:[0,95,0]},...i?[lt("door",2,32,14,(a,s,o)=>a===0&&(o%4===1||s===0||s===31)?"7":0,[13,1,15])]:[]])};function Hl(i,t,e,r=32){let n=document.createElement("canvas"),a=n.getContext("2d"),s=a.createImageData(n.width=i*32,n.height=t*r),o={},l=h=>o[h]=o[h]||[1,3,5].map(d=>parseInt((Pn.pal[h]||"#ff00ff").slice(d,d+2),16));for(let h=0;h<n.height;h++)for(let d=0;d<n.width;d++){let[u,f]=e(d/32|0,h/r|0,d%32,h%r),g=+u.d[f],_=(.94+H(d,h)*.12)*(1-Math.min(g,4)*.12),m=l(u.c[f]),p=(h*n.width+d)*4;for(let w=0;w<3;w++)s.data[p+w]=m[w]*_;s.data[p+3]=255}a.putImageData(s,0,0);let c=new kr(n);return c.colorSpace=ze,c.magFilter=Re,c.minFilter=Yr,c.anisotropy=8,c.wrapS=c.wrapT=pi,c}var W0=(i,t,e)=>{let r=new Dt(new pe(t,e),new oe({map:i}));return r.receiveShadow=!0,r},Mr=(()=>{let i;return()=>{if(i)return i;let t=document.createElement("canvas");t.width=t.height=32;let e=t.getContext("2d"),r=e.createRadialGradient(16,16,0,16,16,16);return r.addColorStop(0,"#fff"),r.addColorStop(.35,"rgba(255,255,255,.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,32,32),i=new kr(t)}})();window.cubeThrone=(i,t)=>new Xi(i,t);var Yi=class{constructor(t){if(t.gl){Object.assign(this,{gl:t.gl,rt:t.rt,quad:t.quad,flat:t.flat,flatCam:t.flatCam,scene:new hn,cam:new Ke(34,1,.3,60)});return}let e=this.gl=new Oa({canvas:t,antialias:!1,powerPreference:"high-performance"});this.scene=new hn,e.shadowMap.enabled=!0,e.shadowMap.type=ti,e.toneMapping=vr,this.cam=new Ke(34,1,.3,60),this.rt=new Xe(4,4,{type:lr,samples:4,depthTexture:new En(4,4,Vr)}),this.quad=new Dt(new pe(2,2),new cr({depthTest:!1,depthWrite:!1,uniforms:{t:{value:this.rt.texture},d:{value:this.rt.depthTexture},px:{value:new zt},w:{value:2},fade:{value:1},dream:{value:0},time:{value:0},was:{value:null},over:{value:0},mist:{value:0},nf:{value:new zt(this.cam.near,this.cam.far)}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 u; uniform sampler2D t, d, was; uniform vec2 px, nf; uniform float w, fade, dream, time, over, mist;
        float far(vec2 p){ float z = texture2D(d, p).x * 2.0 - 1.0; return 2.0 * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); }
        void main(){
          vec2 m = u - 0.5, s = u + dream * dot(m, m) * 0.022 * vec2(sin(u.y * 14.0 + time * 1.3), cos(u.x * 12.0 + time * 1.1)); // dream: the picture swims at its edges and loses its colours
          vec3 c = texture2D(t, s).rgb; float z = far(s), e = 0.0;
          // Ground that runs away from the eye is no edge: what it drops on one side it gains on the other.
          for (int i = 0; i < 6; i++) { float a = float(i) * 0.5236; vec2 o = vec2(cos(a), sin(a)) * px * w * (6.0 / z + 0.45); float q = z - far(s + o), r = z - far(s - o); e = max(e, smoothstep(0.22, 0.4, max(q, r) - max(0.0, -min(q, r)))); }
          c = mix(c, vec3(0.0065, 0.005, 0.011), e * 0.92 * (1.0 - mist) * (1.0 - smoothstep(14.0, 24.0, z)));
          c = mix(c, vec3(0.62, 0.78, 1.25) * pow(dot(c, vec3(0.3, 0.59, 0.11)), 0.88) * 1.25, dream * 0.82);
          c = mix(c * (1.0 - dot(m, m) * 1.05), vec3(0.5, 0.62, 0.95), dream * smoothstep(0.16, 0.5, dot(m, m)) * 0.8);
          c *= fade; if (over > 0.0) c = mix(c, texture2D(was, u).rgb, over); // the last picture fades out over the new one
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`})),this.quad.frustumCulled=!1,this.flat=new hn,this.flat.add(this.quad),this.flatCam=new un(-1,1,1,-1,0,1)}figure(t){let e=window.CUBE_MODELS[t],r=new Gr(e.kind,e.dim,e.joints);r.model=e;for(let n of e.parts)!n.use&&!n.mail&&r.build(n,e.pal);return r}size(t,e){this.gl.setSize(t,e,!1),this.rt.setSize(t,e),this.cam.aspect=t/e;let r=this.quad.material.uniforms;r.px.value.set(1/t,1/e),r.w.value=Math.max(1,e/520)}show(){this.gl.setRenderTarget(this.rt),this.gl.render(this.scene,this.cam),this.gl.setRenderTarget(null),this.gl.render(this.flat,this.flatCam)}free(t){this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material!==za&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),!t&&(this.rt.dispose(),this.gl.dispose(),this.gl.forceContextLoss())}},Xi=class extends Yi{constructor(t,{look:e,hero:r,caged:n,cages:a,talk:s=1e3,hold:o=1800}){super(t);let l=this.scene,c=md.line,h=c+Math.max(800,s*.6);this.talk=s,this.beats={...md,rise:h,end:Math.max(h+2300,c+s+o)},l.background=new St("#07050d"),l.fog=new Zn("#07050d",11,27);let d=20,u=11,f=(u-1)/2,g=-3,_=Hl(d,u,(z,j,$,ut)=>{let ct=j-f,Ht=31-ut,Ut=$*32+Ht;return Math.abs(ct)<2?[Pn.carpet[ct===1?8:ct===-1?2:0],Ut]:[Pn.floor[H(z,j,0,3)*8|0],Ut]}),m=W0(_,d*Ln,u*Ln);m.rotation.x=-Math.PI/2,m.position.set((g+d/2)*Ln,0,0),l.add(m);let p=Hl(d,1,(z,j,$,ut)=>[Pn.wall[H(z,5)*4|0],ut*32+$],Pn.high),w=Pn.high*ot,R=new oe({color:"#2a2338"}),b=(z,j,$,ut)=>{let ct=new jt,Ht=W0(p,z,w*1.6),Ut=new Dt(new pe(z,9),R);Ht.position.y=w*.8,Ut.position.y=w*1.6+4.5,ct.add(Ht,Ut),ct.position.set(j,0,$),ct.rotation.y=ut,l.add(ct)},S=u/2*Ln-.6;b(d*Ln,(g+d/2)*Ln,-S,0),b(d*Ln,-2.6,0,Math.PI/2);let v=new oe({color:q0[3]}),E=new oe({color:q0.G}),y=Hl(1,3,(z,j,$,ut)=>[Pn.carpet[[2,0,8][j]],$*32+31-ut]),A=(z,j,$,ut,ct,Ht,Ut)=>{let ee=new Dt(new ir(z,j,$),ut);return ee.position.set(ct,Ht,Ut),ee.castShadow=ee.receiveShadow=!0,l.add(ee),ee};for(let z of C_){let $=z.x1- -2.6;A($,Nn,z.z*2,v,-2.6+$/2,z.y+Nn/2,0),A(.05,.05,z.z*2+.02,E,z.x1,z.y+Nn-.025,0),A($,.05,.05,E,-2.6+$/2,z.y+Nn-.025,-z.z);let ut=W0(y,1,3*Ln);ut.rotation.x=-Math.PI/2,ut.position.set(z.x1-.52,z.y+Nn+.004,0),l.add(ut);let ct=W0(y,Nn,3*Ln);ct.rotation.set(-Math.PI/2,Math.PI/2,0,"YXZ"),ct.rotation.set(0,Math.PI/2,0),ct.geometry=new pe(3*Ln,Nn),ct.material=new oe({color:Pn.pal.r}),ct.position.set(z.x1+.004,z.y+Nn/2,0),l.add(ct)}let I=Wl();I.position.set(0,fn,0),l.add(I);let D=ql();for(let z of[2.6,7.4,12.2,17])for(let j of[-5.6,...z>15?[5.6]:[]]){let $=D.clone();$.position.set(z,0,j),l.add($)}let P=B_();for(let z of[.2,5,9.8,14.6]){let j=P.clone();j.rotation.y=-Math.PI/2,j.position.set(z,3,-S+.12),l.add(j)}for(let z of[-3.4,3.4]){let j=P.clone();j.position.set(-2.5,3.2,z),l.add(j)}this.fires=[];for(let[z,j,$]of[[2,-3.1,fn],[2,3.1,fn],[8.4,-3.6,0],[13,-3.6,0]]){let ut=I_(),ct=Ga(z*7+j),Ht=new Ve("#ff9a4a",13,9,1.6);ut.position.set(z,$,j),ct.position.set(z,$+1.05,j),ct.traverse(Ut=>Ut.isMesh&&(Ut.castShadow=!1)),Ht.position.set(z+.2,$+1.9,j*.93),l.add(ut,ct,Ht),this.fires.push({f:ct,l:Ht,s:z+j})}this.sway=[],[[4.6,2.2],[6.2,1.5],[8.7,2.1],[10.6,1.4],[13.6,1.9],[15.2,1.4]].slice(0,a).forEach(([z,j],$)=>{let ut=n[$],ct=new jt,Ht=P_(!ut);if(ct.add(Ht),Ht.position.y=-7,ct.position.set(z,j+7,-4.55),l.add(ct),this.sway.push(ct),ut){let Ut=this.figure(ut);Ut.root.position.y=-6.9,Ut.root.rotation.y=-Math.PI/2+($%2?.5:-.4),ct.add(Ut.root),Ut.pose(this.still(ut,{hp:.35,lean:.12,noShield:1})),Ut.bone.itemR.visible=Ut.bone.itemL.visible=!1}});let C=this.key=new bi("#e6dcff",125,26,.42,.7,1.7);C.position.set(6.5,10.5,4.5),C.target.position.set(0,2.2,0),C.castShadow=!0;let N=this.low=new bi("#ffe2bd",120,20,.5,.8,1.7);N.position.set(ji-5,7.5,5),N.target.position.set(ji,.6,0),N.castShadow=!0;for(let z of[C,N])z.shadow.mapSize.set(1024,1024),z.shadow.bias=-8e-4,z.shadow.normalBias=.03,z.shadow.camera.near=2;l.add(C,C.target,N,N.target,new dn("#8d80c8",1.05),new Qn("#a99cff","#3a2030",.45)),this.man=this.figure("king_sit"+e),this.bones=e?this.figure("king_sit0"):this.man,this.hero=this.figure(r),this.heroId=r,this.look=e;for(let z of[this.man,this.bones])z.root.position.set(.05,fn,0),l.add(z.root);this.hero.root.rotation.y=Math.PI,l.add(this.hero.root);let V=z=>new Fr(new Tr({map:Mr(),color:z,blending:Je,depthWrite:!1,transparent:!0}));this.eyes=[-1,1].map(z=>{let j=V("#b58cff");return j.position.set(8.6*ot,.9*ot,z*3.2*ot),j.scale.setScalar(.3),this.bones.bone.head.add(j),j}),this.eyeLight=new Ve("#a070ff",0,7,1.5),this.eyeLight.position.set(1.4,fn+2.9,0),l.add(this.eyeLight);let G=160,K=new Float32Array(G*3);this.dust=[...Array(G)].map((z,j)=>[H(j,1)*17-1,H(j,2)*5,H(j,3)*8-4,H(j,4)*6.28]),this.motes=new Or(new _e().setAttribute("position",new ge(K,3)),new Er({map:Mr(),color:"#cbb6ff",size:.06,transparent:!0,opacity:.55,blending:Je,depthWrite:!1})),this.motes.frustumCulled=!1,l.add(this.motes)}still(t,e){return{...window.CUBE_MODELS[t].rest,...e}}king(t){let e=this.beats,r=t>(e.hero+e.back)/2,n=this.man.model.rest,a=Math.sin(t/620),s=d=>[d.x||0,d.y||0,0,0,0,d.rz||0,d.sx??1,d.sy??1,d.sz??1],o=L(t,e.rise,e.rise+1100),l=r?L(t,e.back+300,e.bones):L(t,1700,2900)*.72,c=t>e.line&&t<e.line+this.talk?Math.abs(Math.sin((t-e.line)/95))*15+4:2,h=r?0:L(t,2200,3200)*.25;return{...n,x:.02+o*.42,y:nt(-.075,0,o),hx:0,dip:0,lean:nt(nt(.34,.06,l),.1-o*.08,o)+a*.008,tw:nt(.05,0,l),hp:nt(.36,-.02,l)+a*.012,hy:h,S:[nt(.44,.52,o),nt(.8,.92,o)+a*.004,-.46],sd:[.02,1,-.03],H:[nt(.42,.3,o),nt(.72,.84,o),nt(.36,.5,o)],fS:[nt(.5,.05,o),0,-.12],fH:[nt(.5,-.05,o),0,.12],lap:s({sx:nt(1,.05,L(o,.1,.8)),sy:nt(1,.8,o),sz:nt(1,.9,o)}),fall:o>.75?s({sx:0,sy:0,sz:0}):s({sy:nt(.8,.9,o),sz:1}),hem:o>.02?s({sy:Math.max(.05,L(o,.05,.7)),sx:nt(.7,1,o),rz:-7*Math.sin(o*3.1)}):s({sx:0,sy:0,sz:0}),mCape:s({rz:o*-14*Math.sin(o*3.1)-3,sy:nt(.62,1,o)}),jaw2:[0,-(r?c:2)/14,0,0,0,-(r?c:2),1,1,1],orb:s({sx:1+(r?l:0)*.25,sy:1+(r?l:0)*.25,sz:1})}}camera(t){let e=this.beats,r=Math.min(1,this.cam.aspect/1.5),n=fn,a=[M(5.6,n+2,3.6),M(.1,n+1.55,0)],s=[M(4.9,n+2.05,2.8),M(.1,n+2.2,0)],o=[M(ji-4,2,3),M(ji,.95,0)],l=[M(ji-3.5,1.75,2.6),M(ji,1,0)],c=[M(6.2,n+1,2.9),M(.1,n+1.85,0)],h=[M(6.7,n+.5,2.6),M(.45,n+1.95,0)],d,u,f;t<e.pan?[d,u,f]=[a,s,L(t,0,e.pan+300)]:t<e.hero?[d,u,f]=[s,o,L(t,e.pan,e.hero)]:t<e.back?[d,u,f]=[o,l,L(t,e.hero,e.back)]:t<e.bones?[d,u,f]=[l,c,L(t,e.back,e.bones)]:[d,u,f]=[c,h,L(t,e.bones,e.end)];let g=d[0].clone().lerp(u[0],f),_=d[1].clone().lerp(u[1],f);r<1&&g.sub(_).multiplyScalar(1/r).add(_),this.cam.position.copy(g),this.cam.lookAt(_),this.cam.updateProjectionMatrix()}draw(t){let e=this.beats,r=t>(e.hero+e.back)/2,n=this.hero,a=n.model.moves,s=this.king(t);this.man.root.visible=!r,(r||this.bones!==this.man)&&(this.bones.root.visible=r),(r?this.bones:this.man).pose(s);let o=e.hero+150,l=t<o,c=ji+Math.max(0,o-t)*.0021;n.root.position.set(c,0,0);let h=$t(n.model.rest,l?a.walk:a.idle,t),d=$t(n.model.rest,a.idle,t),u=L(t,o,o+220);for(let m in d)!l&&u<1&&typeof d[m]=="number"&&(d[m]=nt($t(n.model.rest,a.walk,o)[m],d[m],u));let f=l?h:d;typeof f.hp=="number"&&(f.hp-=.32*L(t,o+100,o+700)),n.pose(f);for(let{f:m,l:p,s:w}of this.fires){let R=1+.09*Math.sin(t/70+w)+.06*Math.sin(t/31+w*3);m.scale.set(2-R,R,2-R),m.rotation.y=Math.floor(t/110+w)*1.57,p.intensity=13*R}this.sway.forEach((m,p)=>(m.rotation.x=.022*Math.sin(t/900+p*1.7),m.rotation.z=.03*Math.sin(t/1100+p)));let g=r?L(t,e.back+700,e.bones+200)*(.85+.15*Math.sin(t/90)):0;for(let m of this.eyes)m.material.opacity=g,m.visible=g>0;this.eyeLight.intensity=g*2.2;let _=this.motes.geometry.attributes.position;this.dust.forEach(([m,p,w,R],b)=>_.setXYZ(b,m+.3*Math.sin(t/2600+R),(p+t*12e-5)%5,w+.3*Math.cos(t/3100+R))),_.needsUpdate=!0,this.camera(t),hr.mix.value=0,this.quad.material.uniforms.fade.value=L(t,0,900)*(1-L(t,e.end-700,e.end)),this.show()}};var{sin:Dn,cos:j0,max:gd,PI:L_}=Math,Un=.6,pn=.74,Zi=i=>window.CUBE_MODELS[i];function N_(i,t){let e=Zi(i),r=new Gr(e.kind,e.dim,e.joints);r.model=e;for(let[n,a,s]of t){let o=Zi(n),l={...o.pal,...s};for(let c of o.parts)!c.use&&!c.mail&&a.test(c.id)&&r.build({...c,id:c.id+(n===i?"":"_"+n),pal:c.pal&&{...c.pal,...s}},l)}return r}var Ti="[RL](pad|ua|fa|hand|tl|sl|foot)",D_={knight:["knight",`^(head|crest|torso|pelvis|cloth|${Ti})`],rogue:["rogue",`^(head|fringe|hood|cowl|torso|pelvis|cloth|${Ti})`],brother:["rogue",`^(head|fringe|hood|cowl|torso|pelvis|cloth|${Ti})`],pyro:["pyro",`^(head|hair|brim|hat|torso|neck|pelvis|skirt|${Ti})`],berserker:["berserker",`^(head|nose|hair|torso|neck|pelvis|cloth|${Ti})`],necro:["necro",`^(head|hair|torso|neck|collar|pelvis|skirt|${Ti})`],tamer:["tamer",`^(head|nose|hair|tail|torso|collar|neck|pelvis|cloth|${Ti})`],dancer:["dancer",`^(head|hair|tail|rose|torso|neck|pelvis|skirt|bow|${Ti})`]};function Ji(i){let[t,e]=D_[i],r=N_(t,[[t,new RegExp(e),i==="brother"?U_():{}]]);return r.root.scale.setScalar(i==="brother"?Un*.84:Un),r.bone.head.scale.setScalar(i==="knight"?1.34:1.22),r.bone.torso.scale.set(.96,1,.94),r}var U_=()=>{let i=Zi("rogue").pal,t={};for(let e in i){let r=new St(i[e]),n=r.getHSL({});n.h>.36&&n.h<.52&&n.s>.25&&(t[e]="#"+r.setHSL(.125,.8,Math.min(.6,n.l*1.9)).getHexString())}return t};function Y0(i=0){let t=Zi("king_man6"),e=Zi("knight"),r=Zi("king_man5"),n=[["#6b4630","#4d3122","#86593c"],["#3a2c2a","#2a1f1e","#4f3d38"]][i%2],a=new Gr("hero",e.dim,t.joints);a.model={...e,rest:{...t.rest,...e.rest}};for(let s of e.parts)!s.use&&!s.mail&&!/^(head|crest)/.test(s.id)&&a.build(s,e.pal);for(let s of t.parts)/^(skull|nose|ear|hair)/.test(s.id)&&a.build(s,{...t.pal,n:n[0],N:n[1],M:n[2],L:n[0],j:t.pal.h});return a.build((i%2?t:r).parts.find(s=>s.id==="jaw"),{...t.pal,n:n[0],N:n[1],M:n[2],L:n[0]}),a.bone.head.scale.setScalar(.63),a.root.scale.setScalar(1.02),a}function _d(i){let t=i.figure("king_man6");for(let e of["beams","shades","souls"])t.bone[e].visible=!1;return t.root.scale.setScalar(pn),t}function X0(i){let t=Zi("wolf"),e={};for(let n in t.pal){let a=new St(t.pal[n]),s=a.getHSL({});e[n]=s.s>.45||s.l>.72||s.l<.05?t.pal[n]:"#"+a.setHSL(.075,.42,Math.min(.62,s.l*1.02)).getHexString()}let r=new Gr(t.kind,t.dim,t.joints);r.model=t;for(let n of t.parts)r.build(n,e);return r.root.scale.setScalar(.72),r}var Rr=(i,t=1,e=1)=>({fS:[.26*Dn(i)*t,gd(0,j0(i))*.1*t,-.1],fH:[-.26*Dn(i)*t,gd(0,-j0(i))*.1*t,.1],S:[.16-.2*Dn(i)*t*e,.8,-.38],H:[.16+.2*Dn(i)*t*e,.8,.38],dip:.03+.02*j0(2*i)*t,tw:.1*Dn(i)*t,lean:.06,hem:[0,0,0,0,0,3*Dn(i)*t,1,1,1],mCape:[0,0,0,2*Dn(i)*t,0,-8*t-3*j0(2*i)*t,1,1,1]}),yd={H:[.34,1.02,.34],noShield:1};function bd(i,t,e,r=0){t.root.parent!==i.bone.torso&&i.bone.torso.add(t.root);let n=Dn(e/420);t.root.scale.setScalar(Un/pn),t.root.position.set(.3,-.1,.52),t.root.rotation.set(0,L_+.32,.1+.015*n,"YXZ"),t.pose({...t.model.rest,lean:.1,hp:-.04+.03*n,hy:.1*Dn(e/900),dip:.02,S:[nt(.34,.66,r),nt(1,1.24+.03*Dn(e/190),r),-.14],H:[.36,.98,.2],fS:[.3,.16,-.14],fH:[.28,.12,.14],toe:[-.5,-.5],noShield:1})}var Z0=[["#8a5a3a","#6e4630","#4a2f22","#c9a76a",0,1],["#4f6d8a","#3d566e","#2b3d50","#d8d0c0",1,0],["#7a3f4a","#61303a","#452029","#e0c070",2,0],["#5f7a4a","#4b613a","#364629","#b99a62",3,1],["#8a7448","#6e5c38","#4d4027","#7a5a3a",1,1],["#6a5a86","#53466b","#3b314e","#d8c8a0",0,0],["#a0683a","#80522d","#5a391f","#e6d6b0",2,1]];function J0([i,t,e,r,n,a],s){let o=[["#5b3d2c","#3f2a21","#7f5a40"],["#b98a4a","#94693a","#d2a862"],["#33262b","#241a1f","#473740"],["#9a9298","#7b747c","#b5adb2"]][n],l=window.CUBE_MODELS.king_man6,c=window.CUBE_MODELS.king_man5,h={...l.pal,v:i,V:t,u:e,U:t,x:e,X:e,y:r,Y:r,f:r,F:r,n:o[0],N:o[1],M:o[2],L:o[0],j:l.pal.h},d=new Gr(l.kind,l.dim,l.joints);d.model=l;for(let f of l.parts){if(/^(crown|collar|cape|sceptre|orb|beam|shade|souls)/.test(f.id))continue;let g=f.id==="jaw"&&!a?c.parts.find(_=>_.id==="jaw"):f;d.build(g,h)}let u=new Dt(new ir(.95,.06,.95),new oe({color:"#33262b"}));return u.position.y=.12,d.root.add(u),d.root.scale.setScalar(.5+H(s,60)*.06-(a?0:.03)),d}var{PI:He,sin:be,cos:Ha,max:er,min:ar,floor:Ns,hypot:Kr}=Math,Qt=4.2,Le=-34.7,$0=170,xd=i=>1100+i.length*54,vd=5600,K0=[1e3,2650,4330],Qr={b:"#5a3b2a",B:"#6e4a33",d:"#3f2a20",i:"#8b6a48"},Md=[["#d9c6a0","#cbb58c"],["#c9b7a6","#b9a592"],["#d2b48a","#c2a177"],["#bfc0b4","#aeb0a4"]],jl=[["#9a4a3a","#7f3a30","#b05a45"],["#5d6478","#4c5266","#6d7489"],["#7d5a3c","#694a32","#8e6a48"],["#86404a","#6e323d","#9a4e58"]],Ai=new he({vertexColors:!0}),Ri=i=>{let n=(u,f,g)=>{for(let _=9;_<g-8;_+=14)if(u>=_&&u<_+7&&f>11&&f<21)return u===_||u===_+6||f===12||f===20||u===_+3||f===16?"i":"*";return 0},a=(u,f)=>u>18&&u<28&&f<18&&(u===19||u===27||f===17?"d":u===25&&f===8?"G":u%3?"B":"b"),s=(u,f,g)=>{if(!(u<1||u>44||g<1||g>34))return"d";let _=u<1||u>44,m=_?g:u,p=_?36:46;if(g>34&&a(u,f))return a(u,f);let w=!(g>34&&u>15&&u<31)&&n(m,f,p);return w||(f<4?H(m>>2,f>>1,_,3)<.4?"s":"S":m<2||m>p-3||f>27||f===9||m%14===1?H(m,f,i)<.3?"B":"b":H(m>>1,f>>1,_,i)<.22?"q":"p")},o=(u,f,g)=>{let _=Math.abs(g-22),m=25-_*1.12,p=m-f;return p<0?0:p<3?f<1&&u%4===0?0:(f+(u>>2)*3)%5===0?"Q":H(u>>2,f>>1,g>>2,i)<.25?"T":"R":u>3&&u<50&&_<19?_<1||f===1||Math.abs(_-8)<1?"b":"p":0},l={...Qr,p:Md[i%4][0],q:Md[i%4][1],R:jl[i%4][0],Q:jl[i%4][1],T:jl[i%4][2],s:"#6b6672",S:"#7d7884",G:"#f0bd45","*":"#ffffff"},c=(u,f,g)=>s(u,f,g)==="*"?"*":0,d=Vt([lt("wall",46,30,36,(u,f,g)=>{let _=s(u,f,g);return _==="*"?0:_}),lt("win",46,30,36,c),lt("roof",54,26,45,o,[0,27,0]),lt("chim",7,22,7,(u,f,g)=>(u===0||u===6||g===0||g===6)&&!(f===21&&(u+g)%2)?H(u>>1,f>>1,g>>1)<.4?"s":"S":0,[12,38,-8])],l);return d.traverse(u=>{u.isMesh&&u.userData.id==="win"&&(u.material=Ai,u.castShadow=!1)}),d},Wa=()=>{let i=Vt([lt("post",5,44,5,(t,e,r)=>e<3||t>0&&t<4&&r>0&&r<4&&!((t===1||t===3)&&(r===1||r===3))?e%7?"b":"B":0),lt("arm",13,3,3,(t,e,r)=>r===1&&e===1?"b":0,[5,41,0]),lt("cage",7,10,7,(t,e,r)=>{let n=+(t===0||t===6)+ +(r===0||r===6);return e===0||e===8?"k":e===9?Kr(t-3,r-3)<1.5?"k":0:n===2?"k":0},[9,31,0]),lt("win",5,7,5,()=>"*",[9,32,0])],{...Qr,k:"#2a2430","*":"#ffffff"});return i.traverse(t=>{t.isMesh&&t.userData.id==="win"&&(t.material=Ai,t.castShadow=!1)}),i},kn=i=>{let t=58+(H(i,3)*14|0);return Vt([lt("t",33,t,33,(e,r,n)=>{let a=Kr(e-16,n-16);if(r<12)return a<2.6?"b":0;let s=(t-r)/(t-12),o=(t-r)%13/13,l=15.5*s*(.62+.45*o)+H(e,r>>1,n,i)*1.8;return a>l?0:H(e>>1,r>>1,n>>1,i)<.3?"n":o>.8?"N":"m"})],{...Qr,m:"#3d6a45",n:"#4c7d50",N:"#2d5139"})},qa=i=>Vt([lt("t",9,40,9,(t,e,r)=>{let n=Kr(t-4,r-4),a=20+18*H(i,2)-n*2;return n<3.1-e*.03&&e<a?e>a-3&&H(t,e,r)<.35?"e":H(t,e>>1,r)<.3?"a":"k":0}),lt("arm",12,9,3,(t,e,r)=>Math.abs(e-t*.6)<1.3&&r===1?"k":0,[6,14,0])],{k:"#1c1518",a:"#2c2023",e:"#ff7a2a"}),tc=()=>Vt([lt("f",48,14,3,(i,t,e)=>i%12<3?t<13||i%12===1?"b":0:e===1&&(t===5||t===6||t===10||t===11)?"B":0)],Qr),mn=()=>Vt([lt("b",13,17,13,(i,t,e)=>{let r=Kr(i-6,e-6),n=5.4+be(t/16*He)*1.1;return r>n||r<n-2&&t<15||t>15?0:t===3||t===12?"k":Math.atan2(e-6,i-6)*5%2<.6?"b":"B"})],{...Qr,k:"#4a4a55"}),F_=()=>Vt([lt("p",44,26,44,(i,t,e)=>{let r=t<5?0:t>21?2:4,n=ar(i,e,43-i,43-e);return n<r||n>r+3&&t!==25&&t!==4?0:i===43-r&&t>9&&t<18&&e>12&&e<31?t===10||t===17||e===13||e===30?"g":t%3===0&&e*7%5>1?"d":"y":H(i>>2,t>>2,e>>2)<.22?"k":"a"})],{a:"#857f8a",k:"#736d79",g:"#c98a2e",y:"#e0ac45",d:"#7a4a22"}),O_=i=>{let t=Vt([lt("c",48,10,26,(e,r,n)=>er(...[0,1,2,3].map(s=>1-Kr((e-8-s*10.5)/(8+6*H(i,s)),(r-2)/(4+5*H(i,s,1)),(n-13)/(7+5*H(i,s,2)))))>0?r<3||r<5&&H(e>>2,n>>2,i)<.5?"g":"w":0)],{w:"#ffffff",g:"#d3dbe8"});return t.traverse(e=>e.isMesh&&(e.material=Xl,e.castShadow=e.receiveShadow=!1)),t},Xl=new he({vertexColors:!0,color:"#fff",transparent:!0,opacity:.85,fog:!1}),ri=(i,t,e)=>{let r=document.createElement("canvas");r.width=i,r.height=t;let n=r.getContext("2d"),a=n.createImageData(i,t),s={};for(let l=0;l<t;l++)for(let c=0;c<i;c++){let h=e(c,l);if(!h)continue;let d=s[h]??=parseInt(h.slice(1),16),u=(l*i+c)*4;a.data[u]=d>>16,a.data[u+1]=d>>8&255,a.data[u+2]=d&255,a.data[u+3]=255}n.putImageData(a,0,0);let o=new kr(r);return o.colorSpace=ze,o.magFilter=Re,o.minFilter=Yr,o.anisotropy=8,o},Ds=i=>{let t=ri(256,256,(e,r)=>{let n=be(e*.0736)*Ha(r*.0491)+be((e+r)*.0491);return H(e,r>>1,0,2)<.07?i[3]:H(e>>1,r>>2,0,4)<.14?i[2]:n+(H(e>>2,r>>2)-.5)>.35?i[1]:i[0]});return t.wrapS=t.wrapT=pi,t.repeat.set(200/12.8,90/12.8),t},Q0=16;function k_(){let i=58*Q0,t=15*Q0,e=(r,n)=>{let a=Ns(n/8),s=r+a%2*5,o=Ns(s/10),l=s%10,c=n%8,h=H(o,a,1);return l===0||c===0||(l===1||l===9)&&(c===1||c===7)?"#5d5148":c<3?h<.3?"#a2978d":h<.7?"#978b81":"#aba096":h<.3?"#8c8178":h<.7?"#81766d":"#958a80"};return ri(i,t,(r,n)=>{let a=r/Q0+Le-2,s=n/Q0-7.5,o=(H(r>>3,n>>3)-.5)*.9,l=Kr((a-1.8)/7.6,s/5.6)+o*.12,c=1.45+.35*be(a*.5)+o*.5,h=s-.5*be(a*.28)*L(-a,6,12)*L(a,Le+1,Le+8);return l<1?e(r,n):Math.abs(h)>c?0:a>-9&&H(r>>3,n>>3,2)<L(a,-12,-5)?e(r,n):Math.abs(Math.abs(h)-.7)<.2?"#6b5341":H(r>>1,n>>1,5)<.2?"#8b7055":"#7d634b"})}var z_=()=>ri(12,12,(i,t)=>{let e=(r,n,a)=>Kr(i-r,t-n)<a;return e(4,5.5,3)||e(9,2,1.4)||e(10,5.5,1.4)||e(9,9,1.4)?"#ffffff":0});function Jl(){let n=new Float32Array(14280),a=(u,f,g,_,m,p)=>m*er(0,1-Kr((u-g)/p,(f-_)/(p*1.25)))**1.12,s=(u,f)=>2.2*be(u*.55+f*.3)*Ha(f*.45)+1.3*be(f*1.1+u*.7);for(let u=0;u<84;u++)for(let f=0;f<170;f++){let g=-35-u*.55,_=(f-170/2)*.55,m=L(-g,35-.5,35+3.5),p=er(a(g,_,-64,1,35,36),a(g,_,-66,-26,24,27),a(g,_,-64,27,20,26))+s(g,_)*.75+(H(u>>1,f>>1,3)-.5)*1.8;p=er(p,4.8*m*er(0,1-Math.abs(_)/15)),n[u*170+f]=er(0,Ns(p/.55))}let o=(u,f)=>u<0||f<0||u>=84||f>=170?0:n[u*170+f],l=[];for(let u=0;u<84;u++)for(let f=0;f<170;f++){let g=o(u,f);if(!g)continue;let _=er(0,ar(g-1,o(u-1,f),o(u,f-1),o(u,f+1))),m=Math.abs((f-170/2)*.55)<1.5&&u<5?6:0;for(let p=er(m,m&&u<1?0:_);p<g;p++)l.push([-35-u*.55,p,(f-170/2)*.55,g,u,f])}let c=new $n(new ir(.55,.55,.55),new oe,l.length),h=new Yt,d=new St;return l.forEach(([u,f,g,_,m,p],w)=>{c.setMatrixAt(w,h.makeTranslation(u,(f+.5)*.55,g));let R=f>34+7*H(m>>2,p>>2,7)&&f>_-3,b=f<7&&f===_-1&&H(m>>1,p>>1,9)<.55,S=H(m>>1,f>>1,p>>1,8);c.setColorAt(w,d.set(R?"#e4e8f4":b?"#4d6b48":S<.3?"#5d5868":S<.7?"#6b6576":"#777083"))}),c.castShadow=!1,c.receiveShadow=!0,c.frustumCulled=!1,c}var $l=()=>{let i=(t,e,r)=>{let n=H(t>>2,e+(r>>3)>>2,r>>2,5);return e%6===0&&H(t,e,r)<.6?"d":n<.25?"1":n>.8?"3":"2"};return Vt([lt("arch",12,74,92,(t,e,r)=>{let n=Math.abs(r-45.5);return(e<38?n<23:Kr((e-38)*.95,n)<23)||e>73-er(0,n-26)*1.3-(r>>3)%2*2?0:(e<38?n<28:Kr((e-38)*.95,n)<28)?t>9&&!((e<38?e:Ns(Math.atan2(e-38,r-45.5)*22))%7)?"d":"4":t>9&&H(e>>2,r>>2,3)<.2?0:i(t,e,r)}),lt("skull",8,15,15,(t,e,r)=>{let n=Math.abs(r-7),a=Kr((e-9)/6.2,n/7.3);return e<4?n<4.5&&t<7&&!(e<2&&r%2)?"w":0:a>1||t>7-a*2.5?0:t>4&&Kr(e-8,n-3.2)<2.1||e<6&&n<1?"k":"w"},[8,58,0])],{1:"#4a4356",2:"#585065",3:"#665e74",4:"#756c80",d:"#37313f",w:"#d9d2c4",k:"#120d18"})},Yl=i=>new St(i),Ls={day:{sky:["#4f8fd0","#8dbfe0","#f3dcae"],fog:["#cfd6cf",34,135],sun:["#ffe9c0",2.6,[14,15,11]],amb:["#cfd6ff",1.15],hemi:[.5],win:"#4a5a72",lamp:0,stars:0,cloud:["#ffffff",.9],grey:1},burn:{sky:["#1c0709","#6e1614","#ff6a2c"],fog:["#7a2015",9,62],sun:["#ff7a3c",2.3,[-14,7,-7]],amb:["#c06a70",.85],hemi:[.35],win:"#000000",lamp:0,stars:0,cloud:["#3a1212",.8],burnt:1,grey:1},dream:{sky:["#2b3a63","#5a76ab","#b9cdec"],fog:["#8ea6cf",10,55],sun:["#e4ecff",2.5,[7,15,9]],amb:["#b8c6ff",1.25],hemi:[.5],win:"#ffffff",lamp:.5,stars:1,cloud:["#ffffff",.35],grey:1},night:{sky:["#070b1c","#152042","#34406a"],fog:["#1b2444",14,80],sun:["#9db4ff",1.45,[8,15,10]],amb:["#6f7ec4",.95],hemi:[.35],win:"#ffc765",lamp:1,stars:1,cloud:["#4a5680",.35],grey:1},dawn:{sky:["#4a4a86","#c0708a","#ffc58a"],fog:["#c99093",20,105],sun:["#ffc094",2.3,[16,8,9]],amb:["#a99cd8",1],hemi:[.45],win:"#d99a55",lamp:.25,stars:0,cloud:["#ffc9b8",.75],grey:1}},Kl=i=>ri(1,128,(t,e)=>{let r=1-e/127,n=(r-.5)*2,a=Yl(i.sky[2]),s=Yl(i.sky[1]),o=Yl(i.sky[0]);return"#"+(n<.16?a.lerp(s,L(n,-.02,.16)):s.lerp(o,L(n,.16,.6))).getHexString()});window.cubeIntro=(i,t)=>new Zl(i,t);var Zl=class extends Yi{constructor(t,{lines:e}){super(t);let r=this.scene,n=this.t={},a=this.says=[],s=this.cuts=[],o=(C,N=0,V=0,G=0,K=0,z=r)=>(C.position.set(N,V,G),C.rotation.y=K,z.add(C),C),l=(C,N,V="")=>(a.push({t:C,end:C+xd(N),s:N,who:V}),C+xd(N));this.cam.far=$0,this.quad.material.uniforms.nf.value.set(this.cam.near,$0),this.cam.layers.enable(3);let c=900;s.push(["statue",0]),c=l(c,e.old)+250,n.square=c-100,s.push(["square",n.square]),c=l(c+500,e.gone)+700,n.burn=c,s.push(["burn",c]),c=l(c+700,e.burn)+900,n.wake=c,c+=350,n.dream=c,s.push(["dream",c]),c=l(c+500,e.turn)+200,n.fight1=c-300,s.push(["dreamfight",n.fight1]),l(c,e.see),c=n.fight1+vd+100,n.wake2=c,c+=350,n.come=c,s.push(["come",c]),c=l(c+500,e.come)+300,n.fight2=c,s.push(["fight",c]);for(let[C,N]of[["left",0],["behind",1],["now",2]]){let V=c+K0[N]-850;a.push({t:V,end:V+1150,s:e[C],who:"dream"})}c+=vd,n.cheer=c,s.push(["cheer",c]),c=l(c+500,e.won)+500,n.road=c,s.push(["road",c]),c=l(c+700,e.tracks)+500,n.gate=c,s.push(["gate",c]),c=l(c+1500,e.only,"dream")+200,n.dark=c,n.end=c+1700,this.sky=o(new Dt(new Kn($0*.9,24,32),new he({side:ke,fog:!1,depthWrite:!1}))),this.sky.renderOrder=-2,this.skies={};for(let C in Ls)this.skies[C]=Kl(Ls[C]);let h=new Float32Array(420*3);for(let C=0;C<420;C++){let N=H(C,1)*6.283,V=.08+H(C,2)*.85,G=$0*.86;h.set([Ha(N)*G*Math.sqrt(1-V*V),V*G,be(N)*G*Math.sqrt(1-V*V)],C*3)}this.stars=o(new Or(new _e().setAttribute("position",new ge(h,3)),new Er({color:"#dfe8ff",size:2.4,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8,depthWrite:!1}))),this.stars.frustumCulled=!1,this.clouds=[0,1,2,3,4,5].map(C=>{let N=o(O_(C),-30-H(C,5)*60,30+H(C,6)*16,-62+C*25);return N.scale.setScalar(4+H(C,7)*3),N.rotation.y=He/2,N});let d=o(new Dt(new pe(200,90),new oe({map:Ds(["#5c7f45","#678b4b","#4f7040","#83a35a"])})),-35);d.rotation.x=-He/2,d.receiveShadow=!0,this.earth=d,this.green=d.material.map,this.ash=Ds(["#3d2f30","#463537","#322627","#6b4a3c"]);let u=o(new Dt(new pe(58,15),new oe({map:k_(),alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Le-2+29,.012,0);u.rotation.x=-He/2,u.receiveShadow=!0,this.way=u,this.prints=new jt,r.add(this.prints);let f=new he({map:z_(),color:"#26120e",alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),g=new pe(.42,.42);for(let C=0;C<96;C++){let N=-3.5-C*.34,V=(C%3-1)*.62+.5*be(N*.28)*L(-N,6,12)+(C%2?.14:-.14),G=new Dt(g,f);G.rotation.set(-He/2,0,He+(H(C,4)-.5)*.5),G.position.set(N,.02,V),this.prints.add(G)}let _=this.whole=new jt,m=this.burnt=new jt;r.add(_,m);let p=[[-9.5,-7.6,.12],[-3.4,-8.8,-.06],[2.6,-8.6,.05],[8.4,-7.8,-.1],[-15.5,-9.4,.3],[-9.4,8.6,He-.15],[-15.8,9.2,He-.3],[-3.2,10.2,He],[14.4,-8.4,-.25],[9,11,He+.1]],w=[0,1,2,3].map(Ri),R=[0,1,2,3].map(Ci);p.forEach(([C,N,V],G)=>{let K=1.55+H(G,30)*.25;o(w[G%4].clone(),C,0,N,V,_).scale.set(K,K*(.95+H(G,31)*.2),K),o(R[(G+1)%4].clone(),C,0,N,V,m).scale.set(1.55,1.7+H(G,32)*.6,1.55)});let b=[0,1,2].map(kn),S=[0,1,2].map(qa);for(let C=0;C<46;C++){let N=C%2?1:-1,V=12-H(C,40)*44,G=N*((V>-19?14.5:4.6)+H(C,41)*14),K=1.5+H(C,42)*.9;G>0&&V>3||(o(b[C%3].clone(),V,0,G,C,_).scale.setScalar(K),o(S[C%3].clone(),V,0,G,C,m).scale.setScalar(K))}let v=tc(),E=mn();for(let[C,N,V]of[[-6.4,-5.2,0],[-12.6,-5.6,.1],[-6.6,5.7,0],[-12.4,6,-.1]])o(v.clone(),C,0,N,V,_);for(let[C,N]of[[5.4,-5.6],[6.2,-5.3],[5.8,-4.8],[-.6,-6]])o(E.clone(),C,0,N,C,_);let y=Wa();this.lamps=[[-1.2,-4.6,.9],[7.6,-4.4,2.2],[-8.2,3,-.7]].map(([C,N,V])=>{o(y.clone(),C,0,N,-V,_);let G=new Ve("#ffb25a",0,11,1.5);return G.position.set(C+Ha(V)*.45,1.8,N+be(V)*.45+.3),r.add(G),G}),r.add(Jl()),o($l(),Le,0,0);let A=o(new Dt(new pe(3,3.3),new he({color:"#030207",fog:!1})),Le-.25,1.65,0);A.rotation.y=He/2,this.gateLight=o(new Ve("#ff5a2a",0,9,1.4),Le+.1,.7,0),o(F_(),0,0,0).scale.setScalar(1.15);let D=this.statue=this.figure("king_man6");On(D.root,Fn(1));for(let C of["beams","shades","souls","orb"])D.bone[C]&&(D.bone[C].visible=!1);D.build({id:"neck",bone:"torso",p:[0,8,0],r:[0,0,0],s:[11,16,11],at:[-5,0,-5],v:"a".repeat(1936)},{a:"#8a8290"}).material=D.mesh.chest.material,D.pose({...D.model.rest,S:[.42,.84,-.4],hp:.1,lean:0}),D.root.scale.setScalar(1.12),o(D.root,0,26*ot*1.15,0),this.you=this.figure("knight"),this.fx=new qi,this.you.root.add(this.fx.root),r.add(this.you.root),this.reach=this.you.model.reach||{},this.folk=Z0.map((C,N)=>{let V=J0(C,N);return r.add(V.root),V}),this.foes=[["hound",1.2],["imp",1.6],["wraith",1.9]].map(([C,N])=>{let V=this.figure(C),G=Fn();return V.root.traverse(K=>{K.isMesh&&(K.material=/^fire/.test(K.userData.id)?Ei:G)}),G.userData.u.y1.value=N,r.add(V.root),{id:C,g:V,m:G,u:G.userData.u}}),this.pack=[...Array(9)].map((C,N)=>{let V=["hound","imp","hound","wraith","imp"][N%5],G=this.figure(V);return r.add(G.root),{id:V,g:G,i:N}}),this.bits=new qi,r.add(this.bits.root),this.flames=[...Array(30)].map((C,N)=>{let V=Ga(N*5+3);On(V,Ei),V.traverse(K=>K.isMesh&&(K.castShadow=K.receiveShadow=!1));let G=p[N%p.length];return o(V,G[0]+(H(N,50)-.5)*4.6,N%3?0:1.4+H(N,51),G[1]+(G[1]>0?-1:1)*(1.2+H(N,52)*1.6)),{g:V,s:1.1+H(N,53)*1.7,p:H(N,54)*6}});let P=300;this.spark=[...Array(P)].map((C,N)=>[H(N,11),H(N,12),H(N,13),H(N,14)]),this.motes=new Or(new _e().setAttribute("position",new ge(new Float32Array(P*3),3)),new Er({map:Mr(),size:.1,transparent:!0,blending:Je,depthWrite:!1})),this.motes.frustumCulled=!1,r.add(this.motes);let U=this.sun=new An("#fff",1);U.castShadow=!0,U.shadow.mapSize.set(2048,2048),U.shadow.bias=-6e-4,U.shadow.normalBias=.04,this.amb=new dn("#fff",1),this.hemi=new Qn("#fff2dc","#4a4238",.5),this.rim=new Ve("#ff7a3a",0,16,1.2),r.add(U,U.target,this.amb,this.hemi,this.rim),this.hits=K0}battle(t,e){let r=this.you,n=r.model.moves,a=r.model.rest,[s,o,l]=K0,c=Qt,h=-.35,d=null,u=0,f=$t(a,n.idle,t);if(h=nt(h,-He,L(t,s-520,s-230)),h=nt(h,-2*He,L(t,o-480,o-230)),h=nt(h,-2*He,L(t,l-700,l-400)),t>s-84&&t<s+346)[d,u]=["attack",t-s+84];else if(t>o-215&&t<o+640)[d,u]=["bash",t-o+215];else if(t>l-190&&t<l+560){d="charge";let b=t-l+190;u=b<85?b:b<700?85+(b-85)*.27:250+(b-700)*3.6}c+=1.6*L(t,l-110,l+60);let g=b=>r.pose(d?$t(a,n[d],b):f);if(r.root.position.set(c,0,0),r.root.rotation.set(0,h,0),d?this.fx.draw(n[d].fx,u,r,g,()=>G0(r,this.reach)):(this.fx.clear(),g(0)),!d){let b=L(t,s-700,s-300)*(1-L(t,l+700,l+1e3));r.pose(qt(f,{dip:.1,lean:.14,H:[.24,1.05,.3],hn:[1,.05,.6],fS:[.2,0,-.14],fH:[-.2,0,.14]},b))}let _=(b,S,v,E,y,A)=>{b.g.root.position.set(v,E,y),b.g.root.rotation.y=A,b.g.root.visible=e&&S<1,b.g.root.updateMatrixWorld(!0),b.u.inv.value.copy(b.g.root.matrixWorld).invert(),b.u.burn.value=S},[m,p,w]=this.foes,R=(b,S=750)=>er(0,(t-b)/S);{let b=m.g.model,S=ar(1,er(0,(t+100)/(s-180))),v=ar(1,er(0,(t-s+300)/300)),E=R(s),y=t<s?nt(Qt-9.5,Qt-3.4,S)+1.8*v:Qt-1.6-1.7*(1-(1-ar(1,E*1.6))**2);m.g.pose($t(b.rest,v>0?b.moves.attack:b.moves.walk,v>0?ar(190,v*190):t*1.3)),_(m,E,y,.75*be(He*ar(1,v*.62))*(E?er(0,1-E*2.4):1),0,0),m.g.root.rotation.z=E?.9*ar(1,E*2):.25*(v?1-v*1.4:0)}{let b=p.g.model,S=ar(1,er(0,(t-s+250)/(o-s+100))),v=R(o),E=t<o?nt(Qt+8.5,Qt+1.35,S):Qt+1.35+2.4*(1-(1-ar(1,v*1.3))**2),y=t>o-190;p.g.pose($t(b.rest,y?b.moves.attack:b.moves.walk,y?ar(200,t-o+190):t*1.2)),_(p,v,E,v?.7*be(He*ar(1,v*1.5)):.12*Math.abs(be(t/90)),0,He),p.g.root.rotation.z=-.8*ar(1,v*2)}{let b=w.g.model,S=L(t,o+100,l+120),v=R(l+60,900);w.g.pose($t(b.rest,t>l-150&&!v?b.moves.attack:b.moves.walk,t>l-150&&!v?ar(150,t-l+150):t)),_(w,v,Qt+nt(8.5,2.95,S)+.4*ar(1,v),nt(4.6,.12,S),nt(-3.2,0,S),He),w.g.root.rotation.z=0}if(t<0||!e)for(let b of this.foes)b.g.root.visible=!1;return this.bits.root.position.set(0,0,0),this.bits.draw([[s,[Qt-1,.95,.2]],[o,[Qt+.9,1,.2]],[l+40,[Qt+2.75,1.05,.2]]].flatMap(([b,S])=>[{k:"star",t:[b-10,b+130],at:S,n:9},{k:"puff",t:[b,b+620],at:S,n:46,r:1.15,grav:.7,cols:"wyoOR"}]),t,r,()=>{},()=>({})),r.root.updateMatrixWorld(!0),c}shot(t,e,r){let n={statue:[M(5,1.6,3.6),M(.1,2.4,0),M(4.9,3.6,3.1),M(.1,3.95,0)],square:[M(8.6,1.5,3.3),M(0,3.5,.1),M(12.2,2,3.9),M(-6,4.6,-.6)],burn:[M(12.2,2,3.9),M(-6,4.6,-.6),M(8.7,1.5,2.6),M(-1,2.15,.1)],dream:[M(Qt+3.4,1.25,2.6),M(Qt-.3,1.25,0),M(Qt+2.9,1.45,3.3),M(Qt-.3,1.25,0)],dreamfight:[M(Qt+.4,5.4,7.2),M(Qt+.3,.8,0),M(Qt-1.4,4.4,7.4),M(Qt+.8,.8,0)],come:[M(-1.6,.8,1.7),M(-10,1.35,-.2),M(-2.4,.7,1.5),M(-10,1.35,-.2)],fight:[M(Qt-.6,1.25,6.9),M(Qt-.1,1.15,0),M(Qt+.9,1.1,5.9),M(Qt+.9,1.15,0)],cheer:[M(Qt+6.2,1,3.2),M(Qt+1.4,1.5,0),M(Qt+5.4,.9,2.6),M(Qt+1.4,1.6,0)],road:[M(-1.3,1.25,1.75),M(-8,1.15,-.1),M(-3.9,2.5,1.95),M(-15,2.35,-.2)],gate:[M(Le+13,1.7,3),M(Le,3.6,0),M(Le+8.6,1.35,1.4),M(Le,2.3,0)]}[t],a=t==="fight"||t==="dreamfight"?e:L(e,0,1)*.5+e*.5,s=n[0].clone().lerp(n[2],a),o=n[1].clone().lerp(n[3],a);if(t==="fight"&&!this.calm){let c=r-this.t.fight2,h=0;K0.forEach((u,f)=>{c>u&&c<u+260&&(h=(.05+f*.025)*(1-(c-u)/260))});let d=u=>(H(r/33|0,u)-.5)*2*h;s.add(M(d(1),d(2),0)),o.add(M(d(4),d(5),0))}let l=ar(1,this.cam.aspect/1.5);return l<1&&s.sub(o).multiplyScalar(1/l).add(o),s.y=er(s.y,.6),this.cam.position.copy(s),this.cam.lookAt(o),this.cam.updateProjectionMatrix(),o}mood(t,e,r){let n=Ls[t],a=this.scene;this.now!==t&&(this.now=t,this.sky.material.map=this.skies[t],this.sky.material.needsUpdate=!0,a.fog=a.fog||new Zn("#000",1,2),a.fog.color.set(n.fog[0]),a.fog.near=n.fog[1],a.fog.far=n.fog[2],this.sun.color.set(n.sun[0]),this.sun.intensity=n.sun[1],this.amb.color.set(n.amb[0]),this.amb.intensity=n.amb[1],this.hemi.intensity=n.hemi[0],Ai.color.set(n.win),Xl.color.set(n.cloud[0]),Xl.opacity=n.cloud[1],this.stars.visible=!!n.stars,this.whole.visible=!n.burnt,this.burnt.visible=!!n.burnt,this.earth.material.map=n.burnt?this.ash:this.green,this.way.material.color.set(n.burnt?"#6a5452":"#ffffff"));let s=this.sun.shadow.camera,o=13;s.right!==o&&(Object.assign(s,{left:-o,right:o,top:o,bottom:-o,near:1,far:60}),s.updateProjectionMatrix()),this.sun.target.position.set(e.x,0,e.z),this.sun.position.set(e.x+n.sun[2][0]*1.6,n.sun[2][1]*1.6,e.z+n.sun[2][2]*1.6),this.lamps.forEach((l,c)=>l.intensity=15*n.lamp*(1+.06*be(r/90+c*2))),this.sky.position.copy(this.cam.position),this.stars.position.copy(this.cam.position),this.clouds.forEach((l,c)=>l.position.x=-30-H(c,5)*60+r*25e-5)}people(t,e,r){let n=[[2.2,-3.1,2.4],[3.1,-2.5,2.7],[-2.6,3,-.7],[5.6,-3.6,3],[-3.2,-3.4,.6],[-6.4,1.2,.1],[-7.2,.6,.2]],a=[[Qt-2,-1.7,-.75],[Qt-.7,-2.5,-1.1],[Qt+.9,-2.7,-1.5],[Qt-2.7,.6,.2],[Qt-1.9,1.8,.7],[Qt+2.6,-2.6,-2],[Qt-3.5,-.8,-.15]],s=[[-4.6,-2.5],[-5.7,-2.9],[-6.9,-2.6],[-8.2,-2.7],[-8.6,2.7],[-9.8,2.6],[-11,-2.5]];this.folk.forEach((o,l)=>{let c=t==="square"||t==="statue"||t==="cheer"||t==="road";if(o.root.visible=c,!c)return;let h=o.model.rest,d=be(e/520+l*1.7),[u,f,g=0]=t==="cheer"?a[l]:t==="road"?s[l]:n[l],_=0,m={...h,lean:.03+.01*d,hp:.04*d,hy:.2*be(e/1400+l*2),S:[.2,.74,-.36],H:[.2,.74+.01*d,.36],noShield:1};if(t==="cheer"){let p=er(0,1-r/(650+l*110)),w=L(r,500+l*110,900+l*110),R=Math.abs(be(e/170+l*1.3));u-=Ha(g)*p*3,f+=be(g)*p*3,_=.13*R*w,m=qt(m,{S:[.1,1.72+.1*R,-.5],H:[.1,1.72+.1*(1-R),.5],hp:-.16},w),p>0&&(m={...m,fS:[.2*be(e/60+l),0,-.1],fH:[-.2*be(e/60+l),0,.1],lean:.12})}if(t==="road"){g=f>0?1.2:-1.2;let p=be(e/150+l);m=qt(m,{S:[.1,1.7,-.5+.12*p],hp:-.05},l%2?1:0)}o.root.position.set(u,_,f),o.root.rotation.y=g,o.pose(m)})}draw(t){let e=this.t,r=er(0,this.cuts.findLastIndex(P=>t>=P[1])),[n,a]=this.cuts[r],s=this.cuts[r+1]?this.cuts[r+1][1]:e.end,o=t-a,l=ar(1,o/(s-a)),c={statue:"day",square:"day",burn:"burn",dream:"dream",dreamfight:"dream",come:"night",fight:"night",cheer:"night",road:"dawn",gate:"dawn"}[n],h=this.shot(n,l,t),d={statue:M(0,0,0),square:M(2,0,0),burn:M(2,0,0),come:M(-3,0,0),road:M(-9,0,0),gate:M(Le+5,0,0)}[n]||M(Qt,0,0);this.mood(c,d,t),this.people(n,t,o);let u=this.you,f=u.model.moves,g=u.model.rest,_=$t(g,f.idle,t),m=Qt,p=0,w=He,R=null;if(u.root.visible=n!=="statue"&&n!=="come",this.rim.intensity=0,n==="dreamfight"&&(R=t-e.fight1),n==="fight"&&(R=t-e.fight2),R!==null)this.battle(R,!0);else{for(let P of this.foes)P.g.root.visible=!1;if(this.bits.clear(),this.fx.clear(),n==="square"&&(_={..._,hp:-.42,tw:.05}),n==="burn"&&(_=qt(_,{hp:.42,lean:.22,dip:.08,S:[.24,.82,-.3],sd:[.75,-.6,-.1],H:[.1,.82,.36]},L(o,500,1700)),this.rim.position.set(Qt-3,2.4,-2.4),this.rim.intensity=26*(1+.12*be(t/70))),n==="dream"&&(w=-.35,_=qt(_,{hp:-.3*(1-L(o,700,1900)),hy:.5*be(o/700)*L(o,900,1500)},1)),n==="cheer"){let P=L(o,700,1250);m=Qt+1.6,w=nt(0,-.25,P),_=qt(_,{S:[.08,1.72,-.34],sd:[.06,1,-.04],tw:-.1,hp:-.18,lean:-.05},P)}if(n==="road"&&(m=-4.2-o*.0012,_=$t(g,f.walk,t*.36),p=.5*be(m*.28)*L(-m,6,12)),n==="gate"){let P=er(0,t-(e.dark-900));m=Le+5.6-ar(o,1100)*.0012-P*.0014,_=o<1100||P>0?$t(g,f.walk,t*.36):{..._,hp:-.12}}u.root.position.set(m,0,p),u.root.rotation.set(0,w,0),u.pose(_)}this.pack.forEach(({g:P,id:U,i:C})=>{let N=n==="come"||n==="burn";if(P.root.visible=N,!N)return;let V=P.model,G=V.moves.walk,K,z,j;if(n==="come"){let $=.0034+H(C,70)*9e-4;K=-18-C*.95+o*$,z=-.6+(H(C,71)-.5)*3.6,j=0}else{let $=C%2?1:-1;K=-3-C*2.3,z=$*(1.6+H(C,72)*2.2)-$*o*4e-4,j=$>0?He*.4:-He*.4,C>5&&(P.root.visible=!1)}P.root.position.set(K,U==="wraith"?.35+.1*be(t/300):0,z),P.root.rotation.set(0,j,0),P.pose($t(V.rest,G,t*1.15+C*130))}),this.prints.visible=n==="road"||n==="gate",this.gateLight.intensity=n==="gate"?7*L(o,900,2400)*(1+.15*be(t/110)):0;let b=n==="burn";for(let{g:P,s:U,p:C}of this.flames){if(P.visible=b,!b)continue;let N=1+.12*be(t/70+C)+.08*be(t/31+C*3);P.scale.set(U*(2-N),U*N*1.25,U*(2-N)),P.rotation.y=Ns(t/110+C)*1.57}let S=this.motes.geometry.attributes.position,v=this.motes.material;v.color.set(b?"#ff9a3a":c==="dream"?"#e8f0ff":c==="day"?"#fff0c0":"#ffcf8a"),v.opacity=b?.95:c==="dream"?.7:.35,v.size=b?.13:.08;let E=this.cam.position.x*.5+h.x*.5;this.spark.forEach(([P,U,C,N],V)=>{let G=(U+t*(b?16e-5:3e-5)*(.5+N))%1;S.setXYZ(V,er(-14,E)+(P-.5)*22+.6*be(G*9+N*6),G*6.5,(C-.5)*13+.5*Ha(G*7+P*6))}),S.needsUpdate=!0;let y=(P,U,C)=>t<P?L(t,P-U,P):1-L(t,P,P+C),A=(P,U,C)=>["#000",y(P,U,C)],I=(P,U,C)=>["#e8f0ff",y(P,U,C)];this.veil=[["#000",1-L(t,0,1e3)],["#fff",t>=e.burn&&t<e.burn+260?1-(t-e.burn)/260:0],A(e.dream,700,10),I(e.dream,10,900),I(e.come,380,10),A(e.come,10,700),A(e.road,450,600),["#000",L(t,e.dark,e.dark+1300)]].sort((P,U)=>U[1]-P[1])[0],this.calm&&this.veil[0]==="#fff"&&(this.veil=["#fff",0]),hr.mix.value=0;let D=this.quad.material.uniforms;D.dream.value=c==="dream"?1:0,D.time.value=this.calm?0:t/1e3,this.show()}};var{PI:sr,sin:zn,cos:rh,max:Us,min:Ki,abs:Ce,floor:Hr,hypot:tn}=Math,Cr={1:"#4a4356",2:"#5d5668",3:"#6c6577",4:"#7d7688",d:"#37313f",...Qr,g:"#c98a2e",G:"#f0bd45",k:"#1c1720",K:"#3a3742",w:"#d9d2c4",r:"#7a2338",R:"#9a3147","*":"#ffffff"},ja=(i,t,e=0)=>{let r=t>>2,n=i+r%2*4>>3,a=H(n,r,e);return t%4===0||(i+r%2*4)%8===0?"d":a<.2?"1":a>.82?"4":a>.5?"3":"2"},Bi=(i,t,e=0)=>Vt([lt("w",10,t,i,(r,n,a)=>n>t-5&&(a%10>5||r>1&&r<8)?0:ja(r<2||r>7?a:r,n,e))],Cr),Ql=(i,t,e=0)=>Vt([lt("t",i,t,i,(r,n,a)=>{let s=Ki(r,a,i-1-r,i-1-a),o=n>t-5,l=n>t-9?0:1;return s<l||n>t-7&&s>l+2||o&&(r+a>>2)%2?0:n>20&&n<29&&(Ce(r-i/2+.5)<1.5||Ce(a-i/2+.5)<1.5)?s<l+1?0:"k":n===t-9?"4":ja(r<3||r>i-4?a:r,n,e)})],Cr),Sd=(i,t,e)=>Vt([lt("a",10,e+8,i,(r,n,a)=>{let s=Ce(a-(i-1)/2);return n<8&&s<i/2-(n>3?(n-3)*1.5:0)||n>e+3&&(a%8>4||r>1&&r<8)?0:ja(a,n,3)},[0,t-8,0])],Cr),nc=(i,t)=>Vt([lt("l",3,t,i,(e,r,n)=>e===1?n%5===0?"d":H(n,r>>3)<.3?"B":"b":e===2&&(r%12===5||r%12===6)?"K":e===2&&r%12===4&&n%5===2?"G":e===0&&(Ce(r-9)<1||Ce(r-t+8)<1)?"i":0,[0,0,(i-1)/2+.5])],Cr),V_=(i,t)=>Vt([lt("g",3,t,i,(e,r,n)=>n%5===2?e<2&&!(r<2&&e)?"K":0:r%7===3&&e===0?"K":0)],Cr),G_=()=>Vt([lt("t",16,15,34,(i,t,e)=>t>12?i%4===0?"b":"B":(i<3||i>12)&&(e<3||e>30)?"d":0),lt("box",9,8,12,(i,t,e)=>t===0||(i===0||i===8||e===0||e===11)?e===5&&i===8?"G":t===7||e%11===0?"K":"b":t<6?H(i,t,e)<.3?"g":"G":0,[0,15,-6]),lt("coins",7,4,9,(i,t,e)=>t<4*H(i>>1,e>>1,9)?"G":0,[1,15,9])],Cr),wd=()=>Vt([lt("bed",30,12,20,(i,t,e)=>t<2||(e<1||e>18)&&t<8?i%6===0?"d":"B":0,[0,9,0]),...[[-9,-11],[9,-11],[-9,11],[9,11]].map(([i,t],e)=>lt("w"+e,15,15,2,(r,n)=>{let a=tn(r-7,n-7);return a<7.5&&(a>5.6||a<1.6||Ce(r-n)<1||Ce(r+n-14)<1)?"d":0},[i,0,t])),lt("hay",28,9,17,(i,t,e)=>t<8*H(i>>2,e>>2,4)+1?H(i,t,e)<.3?"y":"Y":0,[0,11,0])],{...Cr,y:"#c9a24a",Y:"#dcb95e"}),th=(i,t,e)=>Vt([lt("t",i*2+1,t,i*2+1,(r,n,a)=>{let s=r-i,o=a-i,l=tn(s,o),c=(Math.atan2(o,s)/6.283+1)%1,h=Hr(c*8),d=c*8-h-.5;return l>i+(n>t-5?.4:-1)||l<i-3?0:n%24>9&&n%24<20-Ce(d)*30&&Ce(d)<.16?Ce(d)<.02||n%24===14?"K":0:n>t-5?"4":ja(Hr(c*i*6.2),n,e)}),lt("in",i*2-5,t,i*2-5,(r,n,a)=>{let s=tn(r-i+3,a-i+3);return s<i-3&&s>i-4.4?"*":0}),lt("roof",i*2+7,i*2,i*2+7,(r,n,a)=>{let s=tn(r-i-3,a-i-3),o=(i+3)*(1-n/(i*2))**.85;return s>o?0:n<2?"g":(n+Hr(Math.atan2(a-i-3,r-i-3)*4))%5===0||H(r>>1,n>>1,a>>1)<.3?"p":"P"},[0,t,0]),lt("tip",3,9,3,(r,n,a)=>r===1&&a===1||n>3&&n<7?"G":0,[0,t+i*2-1,0])],{...Cr,p:"#33406e",P:"#43538a"}),ic=()=>Vt([lt("foot",24,16,24,(i,t,e)=>{let r=Ki(i,e,23-i,23-e),n=t<3?0:t>12?2:5;return r<n||r>n+2&&t<15?0:t===13&&r===n?"g":ja(i+e,t+1,2)}),lt("cage",16,26,16,(i,t,e)=>{let r=(i===0||i===15)+(e===0||e===15),n=tn(i-7.5,e-7.5);return t<2||t===18?r?"K":0:t<18?r===2||r===1&&(i+e)%5===0?"K":0:n<9-(t-18)*1.1&&n>7-(t-18)*1.1?"K":0},[0,16,0])],Cr),H_=i=>Vt([lt("w",9,12,9,(t,e,r)=>{let n=H(t,r,i);return n<.17&&e<7+n*30?e>4+n*30?"Y":"y":0})],{y:"#a8853c",Y:"#e0bb58"}),W_=i=>Vt([lt("m",16,4,30,(t,e,r)=>tn((t-7.5)/8,(r-14.5)/15)<1-e*.2?H(t,e,r,i)<.3?"e":"E":0),i%2?lt("c",3,22,15,(t,e,r)=>t===1&&(Ce(r-7)<1.5||e>12&&e<16)?H(e,r)<.3?"d":"b":0,[0,0,-15]):lt("s",4,18,14,(t,e,r)=>e>17-Us(0,Ce(r-6.5)-2)**1.5*.5?0:t===3&&e>7&&e<13&&r>3&&r<10&&e%3===0?"d":H(t,e>>1,r>>1)<.25?"3":"4",[0,0,-15])],{...Cr,e:"#4a3a30",E:"#5a483a"}),q_=()=>Vt([lt("deck",48,9,62,(i,t,e)=>t===8?e%6===0?"d":H(e/6|0,i>>4)<.4?"i":"B":i===47||e===0||e===61||i===0?(i+e)%9===0?"d":t>5?"g":(i+e+(t>>1))%6<3?"r":"R":0),...[-29,29].map((i,t)=>lt("post"+t,4,46,4,(e,r)=>r>43?"G":r%9===0?"g":"b",[-20,9,i])),lt("top",4,8,62,(i,t,e)=>t<2?"b":t<8-Ce(e%12-5.5)?Hr(e/12)%2?"r":"w":0,[-20,47,0]),...[-23,23].map((i,t)=>lt("cur"+t,3,40,12,(e,r,n)=>(n+(r>>4))%4===e+1||e===1?n%4?"R":"r":0,[-21,9,i]))],Cr),ec=i=>Vt([lt("p",30,28,20,(t,e,r)=>(t<2||t>27)&&(r<2||r>17)?"b":e>9&&e<12?"B":e>=12&&e<15&&H(t>>2,r>>2,i)<.5&&t>3&&t<26?["o","q","G"][(t>>2)%3]:0),lt("roof",34,6,26,(t,e,r)=>e===5-Hr(Ce(r-12.5)/2.6)?(t>>2)%2?"w":["R","P","q"][i%3]:0,[0,28,0])],{...Cr,o:"#c8622e",q:"#5f8a4a",P:"#43538a"}),j_=()=>Vt([lt("w",24,12,24,(i,t,e)=>{let r=tn(i-11.5,e-11.5);return r<12&&r>8.6?ja(Hr(Math.atan2(e-11.5,i-11.5)*11)+40,t,1):t<5&&r<=8.6?"k":0}),lt("p",3,34,24,(i,t,e)=>e<3||e>20?"b":t===26?"d":0),lt("r",20,9,30,(i,t,e)=>t===8-Hr(Ce(i-9.5)*.85)?e%5?"B":"b":0,[0,32,0])],Cr),eh=()=>Vt([lt("l",20,14,30,(i,t,e)=>{let r=t>>2,n=(i+r%2*2)%5-2;return t>12-Ce(i-9.5)*.4?0:tn(n,t%5-2)<2.4?e<1||e>28?"i":H(i>>1,t>>1,e>>3)<.4?"b":"B":0})],Qr),Y_=()=>Vt([lt("wall",48,28,44,(i,t,e)=>{let r=i<3||i>44,n=e<3||e>40;if(!r&&!n)return t===0?"d":0;if(i>44&&e>15&&e<28&&t<21)return 0;if(i>44&&(e===15||e===28)&&t<22)return"d";if(i>44&&t>10&&t<17&&e>32&&e<39)return i===46&&(e===35||t===13)?"d":0;let a=t%5;return a===0?"d":(i<1||i>46||e<1||e>42)&&(a===1||a===4)?0:H(i+e>>3,t/5|0)<.4?"b":"B"}),lt("roof",56,22,54,(i,t,e)=>{let r=Ce(e-26.5),n=20-r*.78,a=n-t;return a<0?0:a<2.4?H(i>>1,t,e>>1)<.3?"n":t%4===0?"d":"m":(i===4||i===51)&&r<21?t%5===0?"d":"b":0},[0,27,0]),lt("glow",40,20,38,(i,t,e)=>i===4&&t>1?"*":0,[0,1,0])],{...Qr,n:"#4b5d3c",m:"#5d5140","*":"#ffffff"}),X_=()=>Vt([lt("c",12,20,30,(i,t,e)=>t%9===0||e<1||e>28||i<1?"d":t%9<6&&e%6>1&&i>3&&i<9?["o","w","q"][Hr(e/6)%3]:0)],{...Qr,o:"#8a4a2e",w:"#b9b09a",q:"#5a6a4a"});function Fs(i,t){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),r=new Map,n=M(0,0,0),a=new Yt,s=new Gt,o=new jt;i.traverse(c=>{if(c.isMesh){let h=t(c.material);r.has(h)?r.get(h).push(c):r.set(h,[c])}});for(let[c,h]of r){let d=h.reduce((S,v)=>S+v.geometry.attributes.position.count,0),u=h.reduce((S,v)=>S+v.geometry.index.count,0),f=new Float32Array(d*3),g=new Int8Array(d*3),_=new Uint8Array(d*3),m=new Uint32Array(u),p=0,w=0;for(let S of h){let{position:v,normal:E,color:y}=S.geometry.attributes,A=S.geometry.index;a.multiplyMatrices(e,S.matrixWorld),s.getNormalMatrix(a);for(let I=0;I<A.count;I++)m[w++]=A.getX(I)+p;for(let I=0;I<v.count;I++,p++)n.fromBufferAttribute(v,I).applyMatrix4(a).toArray(f,p*3),n.fromBufferAttribute(E,I).applyMatrix3(s).normalize(),g[p*3]=n.x*127,g[p*3+1]=n.y*127,g[p*3+2]=n.z*127,_[p*3]=Ki(1,y.getX(I))*255,_[p*3+1]=Ki(1,y.getY(I))*255,_[p*3+2]=Ki(1,y.getZ(I))*255}let R=new _e;R.setAttribute("position",new ge(f,3)),R.setAttribute("normal",new ge(g,3,!0)),R.setAttribute("color",new ge(_,3,!0)),R.setIndex(new ge(m,1));let b=new Dt(R,c);b.castShadow=b.receiveShadow=!c.isMeshBasicMaterial,o.add(b)}let l=new Set;i.traverse(c=>c.isMesh&&l.add(c.geometry));for(let c of l)c.dispose();return o}var rc=12,Z_={c:["#a2978d","#8c8178","#81766d","#5d5148"],d:["#7d634b","#8b7055","#6b5341","#6b5341"],f:["#5a4634","#665040","#4b392b","#3f3025"]};function $i(i,t,e){let r=ri(i*rc,t*rc,(a,s)=>{let o=a/rc-i/2,l=s/rc-t/2,c=e(o+(H(a>>2,s>>2)-.5)*.5,l+(H(a>>2,s>>2,1)-.5)*.5);if(!c)return 0;let h=Z_[c];if(c==="c"){let d=Hr(s/6),u=a+d%2*4,f=H(Hr(u/8),d,1);return u%8===0||s%6===0?h[3]:f<.35?h[0]:f<.7?h[1]:h[2]}return c==="f"?h[s%9<3?3:H(a>>1,s>>1)<.3?1:0]:H(a>>1,s>>1,5)<.2?h[1]:H(a>>2,s>>2,6)<.2?h[2]:h[0]}),n=new Dt(new pe(i,t),new oe({map:r,alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return n.rotation.x=-sr/2,n.position.y=.012,n.receiveShadow=!0,n}var J_={knight(i,t){for(let e of[-1,1])i(Ql(24,50,1),0,0,e*2.75,0,2,"A"),i(Bi(48,34,2),0,0,e*6.2,0,2,"A"),i(Bi(48,34,5),0,0,e*11,0,2,"A"),i(Bi(48,34,6),0,0,e*15.8,0,2,"A");i(Sd(34,32,8),0,0,0,0,2,"A"),[[-7,-5.6,.3],[-8,5.4,sr-.25],[-14,-6.4,.1],[-15,6.2,sr-.1],[-21,-7,0]].forEach(([e,r,n],a)=>{i(Ri(a%4),e,0,r,n,1.65,"W"),i(Ci((a+1)%4),e,0,r,n,1.65,"N")}),i(Wa(),-2.2,0,-2.5,-.6,1,"W"),i(mn(),-1.5,0,3,0,1.1,"W"),i(mn(),-2.1,0,3.4,1,1.1,"W"),i(eh(),-1.6,0,-4.2,.2,1,"W");for(let e=0;e<9;e++){let r=(e%2?1:-1)*(4.5+H(e,1)*9),n=7+H(e,2)*15,a=1.5+H(e,3)*.7;i(kn(e%3),n,0,r,e,a,"W"),i(qa(e%3),n,0,r,e,a,"N")}t.ground=$i(46,9,(e,r)=>Ce(r)<(e<0?1.7:1.2+.3*zn(e))?e<4?"c":"d":""),t.fires=[[-7,2.2,-4.2,1.9],[-8,2.4,4,2.2],[-5.4,0,-4.4,1.6],[-6.4,0,4,1.5],[-13.4,2,-5,2.4],[-14,1.8,5,2.3],[-3.4,0,5.2,1.2],[-3.8,0,-3.9,1],[-10.4,0,-3.9,1.5],[-11,0,3.8,1.4],[6.4,0,-5,1.3],[8,0,5.4,1.5]],t.lamps=[[-1.8,1.9,-2.2]]},rogue(i,t){for(let e of[-21.4,-16.6,-11.8,-7,7,11.8,16.6,21.4])i(Bi(48,42,4+e),0,0,e,0,2,"A");for(let e of[-1,1])i(Ql(26,58,3),0,0,e*3.3,0,2,"A");i(Sd(42,32,16),0,0,0,0,2,"A"),i(V_(42,36),0,0,0,0,2,"A"),[[-9,-6.4,.5],[-10,6,sr-.4],[-14.5,-2,1.2],[-15,9,2.2],[-8,13.5,sr-.2],[-15,-9.5,.3],[-7.6,-12.5,.1]].forEach(([e,r,n],a)=>{let s=i(Ri((a+1)%4),e,0,r,n,1.7,"W");s.scale.y*=1.35,i(Ci(a%4),e,0,r,n,1.7,"N").scale.y*=1.5}),i(G_(),-1.9,0,1.15,.2,1.05,"A"),i(mn(),-1.3,0,-3.1,0,1.1,"A"),i(mn(),-1.5,0,5.3,0,1.1,"A"),i(wd(),-1.55,0,8.6,sr/2,1.35,"A"),i(Wa(),-1.3,0,-2,-.9,1,"W");for(let e=0;e<8;e++)i(kn(e%3),8+H(e,2)*12,0,(e%2?1:-1)*(3.5+H(e,1)*13),e,1.5+H(e,3)*.7,"A");t.ground=$i(40,34,(e,r)=>e<.4?"c":Ce(r)<1.3||tn(e-2.5,r-8.6)<1.6?"d":""),t.fires=[[-9,3,-4.6,2.2],[-9.6,3,4.6,2.2],[-7,0,-5.2,1.5],[-13.5,3.2,-1,2.6],[-7.4,0,6.6,1.5],[-7.6,2.8,12.2,2.3],[-8.4,0,9.6,1.6],[-12,0,2.4,1.8],[-14,3,8,2.4],[-5.2,0,-8.4,1.5],[-10.6,0,-8.2,2]],t.lamps=[[-1,1.9,-1.7]]},pyro(i,t){i(th(15,72,1),-7.5,0,0,0,2.3,"A"),i(th(10,48,2),-6.6,0,-7.2,.3,2.1,"A"),i(th(10,50,3),-6.6,0,7.2,.7,2.1,"A"),i(Bi(48,26,2),-6.6,0,-4,0,2,"A"),i(Bi(48,26,3),-6.6,0,4,0,2,"A");for(let e of[-1,1])i(Bi(48,20,5),-3.6,0,e*8.1,sr/2,2,"A"),i(Bi(48,20,6),1.2,0,e*8.1,sr/2,2,"A"),i(Ql(18,34,2),4.4,0,e*8.1,0,2,"A");i(Wa(),1.8,0,-3.4,-1.2,1.1,"W"),i(Wa(),-1.9,0,4.9,1.2,1.1,"W");for(let e=0;e<10;e++){let r=9+H(e,2)*10,n=(e%2?1:-1)*(3.5+H(e,1)*12);i(kn(e%3),r,0,n,e,1.5+H(e,3)*.7,"W"),i(qa(e%3),r,0,n,e,1.6,"N")}t.ground=$i(30,16,(e,r)=>e<4.6||Ce(r)<1.2?"c":""),t.fires=[[-4.6,0,1.4,1.6],[-4.4,0,-1.8,1.5],[-4.3,2.8,.6,2.2],[-5.2,5.6,-1.2,2.8],[-5,0,4.3,1.8],[-5.4,2.6,3.9,1.9],[-5.3,0,-4.4,1.9],[-5.4,2.6,-3.8,1.8],[-5,5,6.8,2.2],[-5,4.9,-6.9,2.2],[-7.2,9,0,3],[-4.6,7.2,1.8,2.2],[-2.6,0,6.6,1.3],[-2.9,0,-6.7,1.4],[.5,2,7.8,1.4],[.2,2,-7.8,1.4]],t.lamps=[[1.9,1.9,-2.9],[-1.7,1.9,4.4]]},berserker(i,t){i(Ri(0),-6,0,-2.4,1.35,1.75,"W"),i(Ci(1),-6,0,-2.4,1.35,1.75,"N"),i(Ri(2),-11,0,4.4,1.9,2.1,"W"),i(Ci(2),-11,0,4.4,1.9,2.1,"N");for(let[r,n,a]of[[-3.2,2.1,.1],[-.6,2.3,0],[2,2.2,0],[4.6,2.3,0],[-1.6,-2.4,0],[1,-2.3,0],[3.6,-2.4,0]])i(tc(),r,0,n,a,1.08,"A");let e=[0,1,2].map(H_);for(let r=0;r<210;r++){let n=-3.4+H(r,1)*13,a=(r%2?1:-1)*(2.9+H(r,2)*8);i(e[r%3].clone(),n,0,a,r,1.9+H(r,3)*.4,"A")}i(eh(),-2.9,0,-4.4,.4,1.1,"A"),i(wd(),-4.2,0,3.8,.5,1.2,"A");for(let r=0;r<8;r++)i(kn(r%3),-14+H(r,2)*8,0,(r%2?1:-1)*(8+H(r,1)*8),r,1.6+H(r,3)*.7,"A");t.ground=$i(26,24,(r,n)=>Ce(n)<2-.2*zn(r)?"d":r>-4.4&&Ce(n)>2.6?"f":r<-2&&r>-7&&Ce(n)<5?"d":""),t.fires=[[-6,3.2,-1.6,2.4],[-5,0,-.8,1.6],[-5.2,1.6,-3.4,1.9],[-10.6,3.4,4,2.8],[-9,0,3.4,1.8],[-7.4,3.3,-3.4,2.1],[-4.6,0,3.6,1.2],[-9.6,1.8,5.6,2.1],[-7.8,0,.6,1.4]],t.lamps=[]},necro(i,t){[[-6,-4.4,.7],[-7.4,1.6,1.6],[-3.4,6.6,sr-.3],[-1.6,-7.4,0],[3.6,7.2,sr+.2]].forEach(([e,r,n],a)=>i(Ri((a+1)%4),e,0,r,n,1.5,"A")),i(j_(),-2.9,0,-.9,.5,1.25,"A");for(let e=0;e<9;e++)i(W_(e),3.6+e%3*1.5,0,-4.2-Hr(e/3)*2.1,.1*(H(e)-.5),1,"N");i(tc(),-2.6,0,3.2,.3,1.05,"A"),i(mn(),-4.2,0,-2.6,0,1,"A");for(let e=0;e<12;e++)i((e%3?qa:kn)(e%3),-10+H(e,2)*22,0,(e%2?1:-1)*(9.5+H(e,1)*7),e,1.7+H(e,3)*.6,"A");t.ground=$i(24,22,(e,r)=>tn(e*.8,r)<3.6||e>0&&Ce(r-.6)<1.1?"d":""),t.fires=[],t.lamps=[]},tamer(i,t){i(Y_(),-3.8,0,0,0,1.55,"A"),i(eh(),-2.4,0,3,0,1,"A"),i(qa(2),1.6,0,2.5,0,1,"A").scale.y=.5;for(let e=0;e<30;e++){let r=e/30*6.283*3.02+H(e,1)*.3,n=7.4+Hr(e/10)*3.6+H(e,2)*2.4,a=rh(r)*n,s=zn(r)*n;a>2&&Ce(s)<2.6||i(kn(e%3),a-1,0,s,e,1.6+H(e,3),"A")}t.ground=$i(24,12,(e,r)=>tn((e-.6)*.8,r)<2.7||e>0&&Ce(r+.3*zn(e))<.9?"d":""),t.fires=[[-5.2,2.6,1.4,1.9],[-3.6,3,-1,2],[-5,0,-4,1.5],[-3,0,3.4,1],[-2,2.2,1.6,1.1]],t.lamps=[]},dancer(i,t){let e=i(q_(),-.9,0,0,0,1.75,"A");t.deck=9*ot*1.75,i(Vt([lt("s",8,5,16,(n,a,s)=>a<5-(n>>1)?"B":0)],Cr),1.55,0,1.5,0,1.75,"A"),[[6.5,-7,.2],[13,-6.6,-.3],[1,-8.4,0],[-6,-5.5,.6],[6.5,7.4,sr],[13.4,6.8,sr+.3],[.6,8.6,sr],[-6.4,5.4,2.4],[17.5,.4,-sr/2]].forEach(([n,a,s],o)=>{i(Ri(o%4),n,0,a,s,1.65,"W"),i(Ci(o%4),n,0,a,s,1.65,"N")}),i(ec(0),5.5,0,-4,.15,1.35,"W"),i(ec(1),9.2,0,-3.9,-.1,1.35,"W"),i(ec(2),5.4,0,4.4,sr-.1,1.35,"W"),i(ec(1),9.4,0,4.2,sr,1.35,"W"),i(mn(),3.2,0,-3.7,0,1.1,"A"),i(mn(),3,0,4,0,1.1,"A"),t.ground=$i(36,22,(n,a)=>tn((n-3)/14,a/8.4)<1?"c":""),t.fires=[[5.5,.9,-4,1.7],[9.2,.8,-4,1.8],[5.4,.9,4.5,1.6],[6.5,3,-6,2.4],[13,3,-5.6,2.4],[6.6,3,6.4,2.3],[13,2.8,5.8,2.4],[1,3.2,-7.6,2],[1,3.2,7.6,2.1],[11.4,0,-1.6,1.3],[12,0,2.2,1.5],[-2.7,1.2,-2.4,1],[-2.7,1.2,2.5,1.1]],t.lamps=[];let r=new jt;for(let[n,a]of[[[-2,4.7,-2.5],[5.2,4.3,-5]],[[-2,4.7,2.5],[5.2,4.3,5.2]],[[-2,4.7,-2.5],[-2,4.7,2.5]],[[5.2,4.3,-5],[5.2,4.3,5.2]]])for(let s=1;s<12;s++){let o=s/12,l=new Dt(new ir(.13,.17,.13),new he({color:["#ffd27a","#ff9a6a","#ffe9a8"][s%3]}));l.position.set(n[0]+(a[0]-n[0])*o,n[1]+(a[1]-n[1])*o-.95*zn(o*sr),n[2]+(a[2]-n[2])*o),l.userData.p=l.position.clone(),r.add(l)}t.lights=r}};function Ed(i){let t=new jt,e={W:new jt,N:new jt,A:new jt},r={root:t,id:i},n=new oe({vertexColors:!0}),a=new oe({vertexColors:!0,color:"#c0a8a4"});J_[i]((o,l,c,h,d,u,f)=>(o.position.set(l,c,h),o.rotation.y=d,o.scale.setScalar(u),e[f].add(o),o),r);let s=o=>Fs(e[o],l=>l===Ai?Ai:o==="N"?a:n);return r.whole=s("W"),r.left=s("N"),t.add(r.whole,r.left,s("A")),r.ground&&t.add(r.ground),r.lights&&t.add(r.lights),r.mat=n,r.left.visible=!1,r.set=(o,l=o)=>{r.whole.visible=!o,r.left.visible=!!o,n.color.set("#ffffff").lerp(Td,l),r.ground&&r.ground.material.color.set("#ffffff").lerp(Td,l*.8),r.lights&&(r.lights.visible=!o)},r}var Td=new St("#8f7472"),$_=["#fff3b8","#ffd257","#ff9a30","#ef5a1e","#9c2a14","#2a1618"].map(i=>new St(i)),K_=["#f4f0ff","#b9c8ff","#7f8cff","#6a4ae0","#3a2a8a","#16122a"].map(i=>new St(i)),Q_=new ir(1,1,1),gn=class{constructor(t,{per:e=44,cold:r=0}={}){this.spots=t,this.per=e,this.pal=r?K_:$_;let n=Us(1,t.length*e);this.mesh=new $n(Q_,new he({fog:!0}),n),this.mesh.frustumCulled=!1,this.mesh.visible=t.length>0,this.mesh.instanceColor=new ki(new Float32Array(n*3),3),this.glow=t.map(()=>new Fr(new Tr({map:Mr(),color:r?"#7a86ff":"#ff7a2a",blending:Je,depthWrite:!1,transparent:!0,fog:!1}))),this.root=new jt,this.root.add(this.mesh,...this.glow),this.M=new Yt,this.Q=new Oe,this.E=new Ur,this.C=new St,this.P=M(0,0,0),this.S=M(1,1,1)}draw(t,e=()=>1,r=.12){let{spots:n,per:a,mesh:s,M:o,Q:l,E:c,C:h,P:d,S:u,pal:f}=this,g=0;n.forEach(([_,m,p,w],R)=>{let b=e(R),S=this.glow[R],v=1+.07*zn(t/130+R*2)+.05*zn(t/53+R);S.visible=b>.02,S.position.set(_,m+w*.5,p),S.scale.setScalar(Us(.01,w*2.7*v*b)),S.material.opacity=.3*b;for(let E=0;E<a;E++,g++){let y=H(R,E,1),A=H(R,E,2),I=H(R,E,3),D=(t*(75e-5+5e-4*A)+y)%1,P=w*.42*Math.sqrt(I)*(1-D*.75),U=w*(.06+1.45*D*(.55+.6*(1-I))),C=y*40+A*9,N=b<.02?0:w*b*.185*(.7+.6*A)*Math.sqrt(Us(0,zn(sr*Ki(1,D*.92+.1))));d.set(_+rh(C)*P+.09*w*zn(D*7+C+t/400)*D+r*w*D*D,m+U*(.35+.65*b),p+zn(C)*P+.08*w*rh(D*6+C)*D),c.set(0,C+t*.0012*(A-.5),0),o.compose(d,l.setFromEuler(c),u.setScalar(Us(1e-4,N))),s.setMatrixAt(g,o);let V=Ki(4.999,(D*.85+.4*I*(.3+D))*5),G=Hr(V);s.setColorAt(g,h.copy(f[G]).lerp(f[G+1],V-G))}}),s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}};function Ad(){let i=new jt,t=new Dt(new ir(5.4,3,4.4),new oe({color:"#4b392b",side:ke}));t.position.y=1.5,t.receiveShadow=!0;let e=new oe({vertexColors:!0}),r=Vt([lt("side",96,26,3,(c,h,d)=>{let u=H(c>>3,h>>2,1);return d===0||u<.18?u>.82?"i":H(c>>1,h>>1)<.2?"E":"e":0},[0,0,-42]),lt("back",3,26,86,(c,h,d)=>{let u=H(d>>3,h>>2,2);return c===0||u<.18?u>.82?"i":H(d>>1,h>>1)<.2?"E":"e":0},[-46,0,0]),lt("floor",96,2,86,(c,h,d)=>h===0?H(c>>2,d>>2,4)<.3?"E":"e":0)],{e:"#4b392b",E:"#5a4634",i:"#6b6672"}),n=new jt;n.add(r);let a=X_();a.position.set(-1.95,.05,.9),n.add(a);let s=mn();s.position.set(-1.5,.05,-1.5),s.scale.setScalar(1.1),n.add(s);let o=mn();o.position.set(1.2,.05,-1.7),o.scale.setScalar(1.1),n.add(o),i.add(Fs(n,()=>e));let l=[];for(let c=0;c<13;c++){let h=Vt([lt("b",104,2,7,(d,u,f)=>H(d>>3,f,c)<.3?"B":d%26===2&&f===3?"d":"b")],Qr);h.position.set(0,1.42,(c-6)*.4),h.userData.z=h.position.z,i.add(h),l.push(h)}for(let c of[-1.7,1.7]){let h=Vt([lt("beam",5,5,86,(d,u,f)=>H(f>>3,u)<.3?"d":"b")],Qr);h.position.set(c,1.16,0),i.add(h)}return{root:i,boards:l,top:1.52}}var{PI:ty,sin:Br,cos:Rd,max:nh,min:Cd,hypot:ey}=Math,ac=170,ih=i=>1300+i.length*52,oc=(i,t,e)=>Cd(e,nh(t,i)),Ir=(i,t,e,r)=>Math.atan2(t-r,e-i),sc={...Ls,eve:{sky:["#3d4a80","#cf7a5c","#ffc680"],fog:["#d8a07e",16,85],sun:["#ffb870",2.5,[10,7,9]],amb:["#b6a0d6",1.05],hemi:[.45],win:"#ffc765",lamp:.7,stars:0},raid:{sky:["#080916","#26142a","#b84a26"],fog:["#4a2022",9,62],sun:["#93a6ff",1.35,[8,14,10]],amb:["#8f74a6",.95],hemi:[.35],win:"#ffb050",lamp:1,stars:1},spell:{sky:["#070a1e","#1b1f4c","#4a52b8"],fog:["#262c62",9,62],sun:["#a6b4ff",1.5,[8,14,10]],amb:["#7c80cc",1],hemi:[.35],win:"#9fb0ff",lamp:.8,stars:1},fest:{sky:["#0b1030","#232a5c","#6a4a7a"],fog:["#2a2444",13,62],sun:["#ffc98a",1.5,[9,13,7]],amb:["#9a86c4",1.1],hemi:[.4],win:"#ffc765",lamp:1,stars:1},hush:{sky:["#31465a","#5e7684","#a9bcb2"],fog:["#93a8a2",4.5,30],sun:["#dfeae2",1.55,[7,12,8]],amb:["#aebfca",1.05],hemi:[.4],win:"#2a3640",lamp:0,stars:0},below:{sky:["#1a0d10","#4a1c18","#ff8a3c"],fog:["#241512",5,16],sun:["#ffb573",5.2,[.8,15,1.6]],amb:["#8a7a92",.8],hemi:[.15],win:"#000000",lamp:0,stars:0},gold:{sky:["#d98f4e","#f6c078","#ffe7b0"],fog:["#f4c584",5,27],sun:["#ffdf9c",2.9,[9,9,10]],amb:["#ffd0a0",1.25],hemi:[.5],win:"#ffe9a0",lamp:1,stars:0},lost:{sky:["#140a16","#3c1820","#b0452a"],fog:["#4a2024",9,60],sun:["#ff9c70",1.7,[9,10,10]],amb:["#8d6f8c",1],hemi:[.35],win:"#241a20",lamp:0,stars:1},cold:{sky:["#0a0c22","#20245a","#5a62c8"],fog:["#2b3170",9,60],sun:["#aab6ff",1.7,[9,10,10]],amb:["#8488d0",1.05],hemi:[.35],win:"#1c2040",lamp:0,stars:1},pale:{sky:["#25303c","#4a5a66","#8fa09a"],fog:["#73858a",6,36],sun:["#cfe0dc",1.6,[7,12,8]],amb:["#93a4b4",1],hemi:[.35],win:"#20282e",lamp:0,stars:0},grey:{sky:["#55658c","#a98fa0","#efc6a0"],fog:["#b9a3a4",14,85],sun:["#ffdcb4",2.2,[12,9,10]],amb:["#aaaad4",1.05],hemi:[.45],win:"#3a3a48",lamp:0,stars:0}},Ya=class extends Yi{constructor(t,e,r){super(t),this.id=e;let n=this.scene;this.cam.far=ac,this.cast=[],this.folk=[],this.pack=[],this.men=[];let a=(h,d=0,u=0,f=0,g=0,_=n)=>(h.position.set(d,u,f),h.rotation.y=g,_.add(h),h);this.sky=a(new Dt(new Kn(ac*.9,24,32),new he({side:ke,fog:!1,depthWrite:!1}))),this.sky.renderOrder=-2,this.skies={};for(let h of new Set(r))this.skies[h]=Kl(sc[h]);let s=new Float32Array(420*3);for(let h=0;h<420;h++){let d=H(h,1)*6.283,u=.08+H(h,2)*.85,f=ac*.86;s.set([Rd(d)*f*Math.sqrt(1-u*u),u*f,Br(d)*f*Math.sqrt(1-u*u)],h*3)}this.stars=a(new Or(new _e().setAttribute("position",new ge(s,3)),new Er({color:"#dfe8ff",size:2.4,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8,depthWrite:!1}))),this.stars.frustumCulled=!1,this.green=Ds(["#5c7f45","#678b4b","#4f7040","#83a35a"]),this.ash=Ds(["#4d3f3c","#574643","#413432","#6b5448"]),this.earth=a(new Dt(new pe(200,90),new oe({map:this.green})),-35),this.earth.rotation.x=-ty/2,this.earth.receiveShadow=!0;let o=this.place=Ed(e);n.add(o.root),this.fire=new gn(o.fires,{cold:e==="pyro"}),n.add(this.fire.root),this.lamps=o.lamps.map(([h,d,u])=>a(new Ve("#ffb25a",0,11,1.5),h,d,u));let l=this.sun=new An("#fff",1);l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.bias=-6e-4,l.shadow.normalBias=.04,this.amb=new dn("#fff",1),this.hemi=new Qn("#fff2dc","#4a4238",.5),this.hot=[0,1].map(()=>new Ve(e==="pyro"?"#7c86ff":"#ff7a3a",0,17,1.2)),this.near=new Ve("#fff",0,9,1.3),n.add(l,l.target,this.amb,this.hemi,...this.hot,this.near),n.fog=new Zn("#000",1,2);let c=260;this.spark=[...Array(c)].map((h,d)=>[H(d,11),H(d,12),H(d,13),H(d,14)]),this.motes=new Or(new _e().setAttribute("position",new ge(new Float32Array(c*3),3)),new Er({map:Mr(),size:.1,transparent:!0,blending:Je,depthWrite:!1})),this.motes.frustumCulled=!1,n.add(this.motes)}join(t){return this.cast.push(t),this.scene.add(t.root),t.root.visible=!1,t}people(t){return this.folk=Z0.slice(0,t).map((e,r)=>this.join(J0(e,r)))}beasts(t,e=["hound","imp","hound","wraith","hound"]){return this.pack=[...Array(t)].map((r,n)=>{let a=e[n%e.length],s=this.join(this.figure(a)),o=Fn();return s.root.traverse(l=>{l.isMesh&&(l.material=/^fire/.test(l.userData.id)?Ei:o)}),o.userData.u.y1.value={hound:1.2,imp:1.6,wraith:1.9}[a],s.u=o.userData.u,s.id=a,s})}put(t,e,r,n,a,s,o=0){return t===this.kid&&(t.root.parent!==this.scene&&this.scene.add(t.root),t.root.scale.setScalar(Un)),t.root.visible=!0,t.root.position.set(e,r,n),t.root.rotation.set(0,a,o,"YXZ"),t.pose(s),t}rest(t,e,r={},n=0){let a=t.model.rest,s=Br(e/620+n*1.7);return{...a,noShield:1,lean:(a.lean||0)+.012*s,hp:.02*s,S:[.2,.8+.008*s,-.34],H:[.2,.8+.008*s,.34],...r}}move(t,e,r,n={}){return{...$t(t.model.rest,t.model.moves[e],r),...n}}light(t,e,r,n,a){let s=sc[t],o=this.scene,l=this.set||{};this.sky.material.map=this.skies[t],o.fog.color.set(s.fog[0]),o.fog.near=s.fog[1],o.fog.far=s.fog[2],this.sun.color.set(s.sun[0]),this.sun.intensity=s.sun[1]*(l.sun||1),this.amb.color.set(s.amb[0]),this.amb.intensity=s.amb[1],this.hemi.intensity=s.hemi[0],Ai.color.set(s.win),this.stars.visible=!!s.stars;let c=t==="below"?5:13,h=this.sun.shadow.camera;h.right!==c&&(Object.assign(h,{left:-c,right:c,top:c,bottom:-c,near:1,far:60}),h.updateProjectionMatrix()),this.sun.target.position.copy(e).setY(0),this.sun.position.set(e.x+s.sun[2][0]*1.6,s.sun[2][1]*1.6,e.z+s.sun[2][2]*1.6),this.sky.position.copy(this.cam.position),this.stars.position.copy(this.cam.position),this.lamps.forEach((f,g)=>f.intensity=n||!this.place.root.visible?0:15*s.lamp*(1+.06*Br(r/90+g*2)));let d=this.place.fires;this.hot.forEach((f,g)=>{let _=d[g*2]||[0,0,0,0];f.position.set(_[0]+1,_[1]+1.6,_[2]*.75),f.intensity=d.length?34*a*(1+.1*Br(r/83+g*2)+.06*Br(r/37+g)):0}),l.rear&&(this.hot[1].position.set(...l.rear.slice(0,3)),this.hot[1].intensity=l.rear[3]);let u=l.near;this.near.intensity=u?u[4]:0,u&&(this.near.position.set(u[0],u[1],u[2]),this.near.color.set(u[3]))}paintFrame(t,e){let[r,n,a,s,o]=this.cuts[e],l=t-n,c=oc(l/(a-n),0,1),h=s==="below",d=this.place.lights;this.len=a-n,this.set=null,this.shake=0;for(let N of this.cast)N.root.visible=!1;if(this.dress(r,s,o),d)for(let[N,V]of d.children.entries())V.position.y=V.userData.p.y+.03*Br(t/700+N*.6);let[u,f,g,_]=this.picture(r).call(this,l,c,t),m=this.ease(c,r),p=u.clone().lerp(g,m),w=f.clone().lerp(_,m);if(!this.calm){let N=p.distanceTo(w)*.0016;if(p.add(M(0,Br(t/1300)*N,Br(t/1900)*N)),w.add(M(0,Br(t/1100+2)*N*1.4,Br(t/1700+1)*N*1.4)),this.shake){let V=this.shake;p.add(M(0,Br(t/21)*V,Br(t/27)*V)),w.add(M(0,Br(t/23+1)*V,0))}}let R=Cd(1,this.cam.aspect/1.5);R<1&&p.sub(w).multiplyScalar(1/R).add(w),p.y=nh(p.y,h?.3:.55),this.cam.position.copy(p),this.cam.lookAt(w),this.cam.updateProjectionMatrix();let b=this.blaze(r,l,o),S=this.set||{},v=this.place,E=S.fire;this.fire.root.visible=b>0,b>0&&this.fire.draw(t,N=>(r==="spread"?L(b,N/v.fires.length,N/v.fires.length+.25):b)*(E??1)),this.light(s,S.focus||(h?M(0,0,0):w.clone().lerp(p,.25)),t,o,b);let y=this.motes.geometry.attributes.position,A=this.motes.material,I=S.snow,D=b>.3&&!I,P=this.id==="pyro",U=I?-7e-5:D?13e-5:25e-6;A.color.set(I?"#eef6ff":D?P?"#8f9aff":"#ff9a3a":s==="dream"?"#e8f0ff":s==="gold"?"#fff0c0":this.id==="necro"?"#cfe6dc":"#ffdfa0"),A.opacity=I||D?.9:s==="dream"?.7:h?.4:s==="gold"?.8:.35,A.size=I?.1:D?.12:h?.022:.07,A.blending=Je,this.spark.forEach(([N,V,G,K],z)=>{let j=((V+t*U*(.5+K))%1+1)%1,$=w.x+(N-.5)*(h?5:17)+.5*Br(j*7+K*6),ut=j*(h?1.5:6.5),ct=w.z+(G-.5)*(h?4:12)+.4*Rd(j*6+N*6);y.setXYZ(z,$,ey($-p.x,ut-p.y,ct-p.z)>(h?.9:2.6)?ut:-9,ct)}),y.needsUpdate=!0,hr.mix.value=0;let C=this.quad.material.uniforms;C.dream.value=s==="dream"?1:0,C.time.value=this.calm?0:t/1e3,C.over.value=0,C.nf.value.set(this.cam.near,ac)}ease(t){return .45*L(t,0,1)+.55*t}fade(){return 650}draw(t){let e=nh(0,this.cuts.findLastIndex(s=>t>=s[1])),r=t-this.cuts[e][1],n=this.fade(e);e&&r<n&&this.kept!==e&&(this.old||(this.old=new Xe(4,4,{type:lr})),this.old.setSize(this.rt.width,this.rt.height),this.paintFrame(this.cuts[e][1]-1,e-1),this.quad.material.uniforms.was.value=null,this.gl.setRenderTarget(this.rt),this.gl.render(this.scene,this.cam),this.gl.setRenderTarget(this.old),this.gl.render(this.flat,this.flatCam),this.gl.setRenderTarget(null),this.kept=e),e&&r>=n&&(this.kept=-1),this.paintFrame(t,e);let a=this.quad.material.uniforms;this.kept===e&&r<n&&(a.was.value=this.old.texture,a.over.value=1-L(r,0,n)),this.veil=this.veils(t),this.show()}free(t){this.old&&this.old.dispose(),super.free(t)}};var{PI:en,sin:Ue,cos:Os,max:Xa,min:cc,abs:ks,hypot:ry}=Math,ny=()=>Vt([lt("gold",48,26,48,(i,t,e)=>{let r=Math.hypot(i-23.5,e-23.5),n=24-r*1.05+3*H(i>>1,e>>1,3);return t>n||r>23?0:H(i,t,e)<.12?"H":H(i,t,e,2)<.3?"g":H(i>>1,t,e>>1,4)<.015?"!":"G"})]),ni=800,ah=2300,sh=new St,Bd={pyro:"cold",necro:"pale"},Id=[[-1.5,-1.5],[-2.1,.3],[-1.2,1.9],[.1,-2.3],[-2.9,-1.2],[-2.8,1.6],[1.5,-2.5]],lc=class extends Ya{constructor(t,e,r){super(t,e,["gold",Bd[e]||"lost"]),this.t=r;let n=this.scene,a=Bd[e]||"lost",s=e==="necro"||e==="tamer"?0:1;this.cuts=[["gift",r.town,r.reveal+ni,"gold",0],["price",r.reveal+ni,r.tries,a,s],["tries",r.tries,r.last,a,s],["last",r.last,r.over+500,a,s]],this.haze=new Dt(new Kn(34,20,12),new he({side:ke,fog:!1,transparent:!0,depthWrite:!1})),this.haze.renderOrder=-1,n.add(this.haze),this.you=this.join(this.figure(e));let o=c=>{let h=Fn();return On(c.root,h),h.userData.u.y1.value=3.1,c.u=h.userData.u,c},l=(c,h,d,u)=>c.eyes=[-1,1].map(f=>{let g=new Fr(new Tr({map:Mr(),color:h,blending:Je,depthWrite:!1,transparent:!0}));return g.position.set(u[0]*ot,u[1]*ot,f*u[2]*ot),g.scale.setScalar(d),c.bone.head.add(g),g});if(["knight","pyro","necro","dancer"].includes(e)&&this.people(7).forEach(o),e==="knight"&&(this.leaves=[-1,1].map(c=>{let h=new jt;return h.add(nc(16,32)),h.scale.set(2,2,2*-c),h.position.set(-.35,0,c*1.62),h.rotation.y=c*1.75,n.add(h),h})),e==="rogue"){let c=ny();this.gold=new jt,n.add(this.gold),[[-7.3,1.6,1.5],[-7,4.9,1.3],[-4.4,.2,1.1],[-9,3.3,1.9],[-3.1,4.9,.7],[-6.2,7,1.4],[-4.7,6.1,.8],[-8.6,-.7,1.5],[-2.9,2.2,.45],[-11,1,1.6]].forEach(([h,d,u],f)=>{let g=c.clone();g.position.set(h,0,d),g.rotation.y=h*2,g.scale.setScalar(u),this.gold.add(g)}),this.bro=o(this.join(Ji("brother"))),this.bro.u.y1.value=1.7,this.hood=this.join(Ji("brother"));for(let h in this.hood.mesh)/^hood/.test(h)||(this.hood.mesh[h].visible=!1)}if(e==="pyro"&&(this.shrine=ic(),this.shrine.scale.setScalar(1.15),n.add(this.shrine),this.hands=new gn([[0,0,0,.4],[0,0,0,.4]],{cold:1,per:30}),this.ring=new gn([...Array(13)].map((c,h)=>{let d=1.25+h/12*4.7;return[1.9+Os(d)*2.7,0,Ue(d)*2.7,.95+.4*H(h,5)]}),{cold:1,per:34}),n.add(this.hands.root,this.ring.root)),e==="berserker"&&(this.devil=this.join(this.figure("satan")),l(this.devil,"#ffb020",.2,[9.6,.8,4])),e==="necro")for(let c of this.folk)l(c,"#dff6ff",.13,[8.6,.9,3.2]);e==="tamer"&&(this.dog=o(this.join(X0(this))),l(this.dog,"#ff3a20",.16,[7,3,3]),this.beasts(6,["hound"]))}picture(t){return this[this.id+"_"+t]}fade(t){return t===1?0:t===3?900:700}ease(t,e){return e==="gift"?1-(1-t)**2:e==="price"?L(t,.18,1):e==="last"?t:.45*L(t,0,1)+.55*t}dress(t,e,r){let n=this.place;n.set(r,r?.8:0),this.earth.material.map=r?this.ash:this.green,this.earth.visible=!0,this.id==="necro"&&(n.left.visible=!0,n.whole.visible=!1),this.ring&&(this.ring.root.visible=this.hands.root.visible=!1)}blaze(t){return t==="gift"||this.id==="necro"||this.id==="tamer"?0:this.id==="pyro"?1:this.id==="dancer"?.35:.55}light(t,e,r,n,a){super.light(t,e,r,n,a);let s=this.since,o=L(s,0,ni-50)*(1-L(s,ni+100,ah)),l=L(s,ni,ah-300),c=this.haze,h=this.scene.fog,d=sc.gold;if(this.quad.material.uniforms.mist.value=o,c.visible=o>0||s>0&&l<1,!c.visible)return;let u=s<ni?0:1-l;h.color.lerp(sh.set(d.fog[0]),u),h.near=nt(h.near,1.5,o),h.far=nt(h.far,8.5,o),c.material.color.copy(h.color),c.material.opacity=o,c.position.copy(this.cam.position),this.sun.color.lerp(sh.set(d.sun[0]),u),this.sun.intensity=nt(this.sun.intensity,d.sun[1],u),this.amb.color.lerp(sh.set(d.amb[0]),u),this.amb.intensity=nt(this.amb.intensity,d.amb[1],u)}get since(){return this.ms-this.t.reveal}get go(){return this.ms-this.t.tries}draw(t){this.ms=t,super.draw(t)}paintFrame(t,e){let r=this.ms;this.ms=t,super.paintFrame(t,e),this.ms=r}veils(t){let e=this.t;return t<e.dark?["#ffb27a",1-L(t,e.town,e.town+1500)]:["#000",L(t,e.dark,e.dark+900)]}bow(t,e){return{...t,hp:(typeof t.hp=="number"?t.hp:0)+.42*e,lean:(t.lean||0)+.12*e}}crumble(t,e){t.root.updateMatrixWorld(!0),t.u.inv.value.copy(t.root.matrixWorld).invert(),t.u.burn.value=Xa(0,cc(1,e)),e>=1&&(t.root.visible=!1)}crowd(t,e,r={}){let n=this.ms;this.folk.forEach((a,s)=>{let[o,l]=Id[s],c=ks(Ue(n/250+s*1.3)),h=(this.since-900-s*260)/1700,d=L(n,this.t.town+100+s*90,this.t.town+700+s*90)*(1-L(this.since,ni*.6,ni*.6+500)),u=qt(this.rest(a,n,{hy:.2*Ue(n/1400+s*2)},s),{S:[.1,1.62+.12*c,-.46],H:[.1,1.62+.12*(1-c),.46],hp:-.16},d);h>=1||(this.put(a,t+o,.07*c*d,e+l,Ir(t+o,e+l,t,e),{...u,...r}),this.crumble(a,h))})}knight_you(t){let e=this.you,r=this.go,n=L(t,this.t.town+300,this.t.town+1e3)*(1-L(this.since,500,1900)),a=L(r,1500,2e3)*(1-L(r,3e3,3600)),s=this.move(e,"idle",t);s=qt(s,{S:[.08,1.72,-.34],sd:[.06,1,-.04],hp:-.18,lean:-.05},n),s=qt(s,{H:[.34,1.5,.2],noShield:1,hp:-.2,lean:.06},a),s=this.bow(s,L(r,3700,5e3)),this.put(e,2.4,0,0,.1+en*L(r,300,1400)-.7*L(r,2200,2900)+.5*L(r,3300,4100),s)}knight_gift(t,e,r){return this.knight_you(r),this.crowd(2.4,0),[M(7.6,1.5,3.4),M(1.9,1.4,0),M(6.9,1.45,2.3),M(1.9,1.4,0)]}knight_price(t,e,r){return this.knight_you(r),this.crowd(2.4,0),[M(6.9,1.45,2.3),M(1.9,1.4,0),M(9.6,2.1,2.9),M(1.2,1.7,-.1)]}knight_tries(t,e,r){return this.knight_you(r),[M(-3.6,1.5,1.35),M(2.3,1.35,0),M(-2.3,1.45,1.1),M(2.3,1.3,0)]}knight_last(t,e,r){return this.knight_you(r),[M(9.5,4.2,3.8),M(.6,1,0),M(15.5,11.5,7),M(-2.4,.4,0)]}rogue_you(t){let e=this.you,r=this.since,n=this.go,a=L(r,1500,2300),s=L(n,300,1500),o=Ue(t/640),l=this.rest(e,t,{...e.model.rest,hp:.3,S:[.3,.86,-.34],H:[.34,.9,.3]});l=qt(l,{S:[.56,.9,-.2],H:[.56,.9,.2],lean:.16},a),l=qt(l,{dip:.34,lean:.34,hp:.42+.012*o,S:[.5,.72,-.12],H:[.5,.72,.12],fS:[.24,0,-.14],fH:[-.28,.02,.12],toe:[0,-.7]},s),this.put(e,-6.05,0,3.1,.15,l),e.bone.itemR.visible=e.bone.itemL.visible=!1,e.root.updateMatrixWorld(!0);let c=this.bro,h=ks(Ue(t/290)),d=L(t,this.t.town+500,this.t.town+1100)*(1-L(r,900,1500)),u=(r-1500)/2e3;if(u<1&&(this.put(c,-4.75,.08*h*d,2.95,-1.95,this.rest(c,t,{hp:-.3,S:[.24,nt(.85,1.45+.1*h,d),-.36],H:[.24,nt(.85,1.45+.1*(1-h),d),.36]},2)),this.crumble(c,u)),u>.55){let f=this.hood,g=L(u,.55,1.05),_=L(n,900,1900),m=e.bone.Rhand.getWorldPosition(M(0,0,0)),p=e.bone.Lhand.getWorldPosition(M(0,0,0)).lerp(m,.5);f.root.scale.setScalar(Un*.84),this.put(f,0,0,0,-1.95+.75*_,{...f.model.rest,hp:.3*g}),f.root.position.set(nt(-4.75,p.x+.1,_),nt(nt(0,-.66,g*g),p.y-.7,_),nt(2.95,p.z,_))}}rogue_gift(t,e,r){return this.rogue_you(r),[M(-1.6,1.5,7.6),M(-5.5,1,3),M(-2.3,1.35,6.4),M(-5.4,1,3)]}rogue_price(t,e,r){return this.rogue_you(r),this.set={near:[-4,1.9,4.6,"#ffe6b8",7*L(this.since,ni,ah)]},[M(-2.3,1.35,6.4),M(-5.4,1,3),M(-1.9,1.7,7.6),M(-5.6,1.1,2.6)]}rogue_tries(t,e,r){return this.rogue_you(r),this.set={near:[-4,1.9,4.6,"#ffe6b8",7]},[M(-2.5,1,4.5),M(-5.7,.95,3.05),M(-3.2,.95,4),M(-5.7,.85,3.05)]}rogue_last(t,e,r){return this.rogue_you(r),[M(-.5,4.6,8.2),M(-6,.5,2.9),M(4.5,12.5,12.5),M(-7.4,.2,2.2)]}pyro_you(t){let e=this.you,r=this.go,n=L(t,this.t.town+200,this.t.town+1300)*(1-L(this.since,900,2200)),a=L(r,300,800)*(1-L(r,2900,3800)),s=.02*Ue(t/31)*a,o=this.move(e,"idle",t,{noShield:1});o=qt(o,{S:[.22,1.5,-.56],H:[.22,1.5,.56],hp:-.2,lean:-.06},n),o=qt(o,{S:[.56+s,1.1,-.3],H:[.56-s,1.1,.3],hp:.05,lean:.14},a),o=this.bow(o,L(r,3e3,4200)),this.put(e,1.9,0,0,.25+1.3*L(r,0,700)-2*L(r,1500,2400),o),e.bone.itemR.visible=e.bone.itemL.visible=!1,e.root.updateMatrixWorld(!0);let l=this.hands,c=this.since<1900?n:a*0;l.root.visible=c>.02,["Rhand","Lhand"].forEach((d,u)=>{let f=e.bone[d].getWorldPosition(M(0,0,0));l.spots[u][0]=f.x,l.spots[u][1]=f.y+.05,l.spots[u][2]=f.z}),c>.02&&l.draw(t,()=>c,0);let h=L(this.since,1100,3200);this.ring.root.visible=h>0,h&&this.ring.draw(t,d=>L(h,d/20,d/20+.35)*(.8+.35*L(r,800+d*60,2400+d*60)),.05)}pyro_gift(t,e,r){return this.pyro_you(r),this.crowd(1.9,0),this.set={near:[2.6,1.9,.2,"#8f9aff",16]},[M(7.4,1.4,3.2),M(1.2,1.6,0),M(6.5,1.3,2.3),M(1.2,1.55,0)]}pyro_price(t,e,r){return this.pyro_you(r),this.crowd(1.9,0),this.set={near:[2.6,1.6,1.2,"#8f9aff",20]},[M(6.5,1.3,2.3),M(1.2,1.55,0),M(10.4,1.7,2.9),M(-1.5,3.1,0)]}pyro_tries(t,e,r){return this.pyro_you(r),this.set={near:[3,1.8,.8,"#a6b0ff",20]},[M(6.6,1.4,2.4),M(1.9,1.3,0),M(5.9,1.35,2),M(1.9,1.3,0)]}pyro_last(t,e,r){return this.pyro_you(r),[M(10.5,5,4),M(.4,1.2,0),M(17,14,7.5),M(-2.4,1.4,0)]}berserker_both(t){let e=this.you,r=this.devil,n=this.go,a=Ue(t/640),s=r.model.rest,o=(n-420)%800,l=n>420?Xa(0,1-ks(o-300)/150):0,c=this.move(e,"idle",t),h=L(n,0,420),d=e.model.moves.attack.len;n>420?c=qt(this.move(e,"attack",cc(d,o)),c,Xa(L(o,d-90,d+110),1-L(o,0,90))):n>0?c=this.move(e,"walk",t):c=qt(c,{S:[.6,1.12,-.12]},L(t,this.t.town+400,this.t.town+1e3)*(1-L(this.since,1500,2100))),this.put(e,nt(1.15,.45,h),0,0,en,c);let u=1-L(this.since,1500,2300);this.put(r,-1.5,0,0,0,{...s,lean:.03+.012*a+.02*l,S:[.16,.73+.012*a,-.62],H:[nt(.16,.62,u),nt(.73,1.02,u),nt(.62,.1,u)],hp:.24,hy:.05*Ue(t/1900),wingL:ur({ry:-62,rx:-2*a}),wingR:ur({ry:62,rx:2*a}),tail:ur({ry:9*a}),blaze:ur({s:1+.07*Ue(t/60)})});for(let f of r.eyes)f.material.opacity=.75+.2*Ue(t/90);this.shake=.02*l}berserker_gift(t,e,r){return this.berserker_both(r),[M(8.3,1.6,2.2),M(-.9,2.15,-.1),M(7.4,1.45,2),M(-.9,2.15,-.1)]}berserker_price(t,e,r){return this.berserker_both(r),[M(7.4,1.45,2),M(-.9,2.15,-.1),M(7.6,1.2,2.2),M(-1.1,2.1,-.1)]}berserker_tries(t,e,r){return this.berserker_both(r),[M(3.2,2.9,6.6),M(-.8,1.7,0),M(2.2,2.7,5.9),M(-.8,1.75,0)]}berserker_last(t,e,r){return this.berserker_both(r),[M(6.5,4,6.2),M(-.8,1.2,0),M(13,12,11),M(-1.6,.5,0)]}necro_all(t){let e=this.you,r=this.since,n=this.go,a=1,s=1,o=this.move(e,"idle",t,{noShield:1}),l=L(t,this.t.town+300,this.t.town+1200)*(1-L(r,1500,2500)),c=L(n,400,1e3)*(1-L(n,3e3,3900));o=qt(o,{S:[.36,1.05,-.5],H:[.36,1.05,.5],hp:-.06},l),o=qt(o,{S:[.5,1.28,-.3],H:[.5,1.28,.3],hp:-.05,lean:.06},c),this.put(e,a,0,s,.35+.5*Ue(n/900)*c,this.bow(o,L(n,3300,4600))),e.bone.itemR.visible=e.bone.itemL.visible=!1,this.folk.forEach((h,d)=>{let[u,f]=Id[d],g=L(r,500+d*120,1700+d*120),_=Xa(0,r-2300),m=L(_,0,1500),p=Math.atan2(f,u)+_*21e-5*L(_,0,2600),w=ry(u,f),R=nt(w,2.35+d%3*.5,m),b=a+Os(p)*R,S=s+Ue(p)*R,v=L(t,this.t.town+200+d*120,this.t.town+900+d*120)*(1-g),E=ks(Ue(t/300+d*1.3)),y=Rr(_*.0021*R+d*2,m,.25),A=Ir(b,S,a,s),I=-p-en/2,D=((I-A+en)%(2*en)+2*en)%(2*en)-en,P=this.rest(h,t,{hy:.15*Ue(t/1400+d*2)*(1-g)},d),U=qt(P,{S:[.3,1.35+.08*E,-.4],H:[.3,1.35+.08*(1-E),.4],hp:-.1},v);U={...U,fS:y.fS,fH:y.fH,dip:y.dip*m,tw:y.tw,hem:y.hem,hp:(U.hp||0)*(1-g)+.16*g,lean:.05*m},this.put(h,b,0,S,A+D*L(r,2e3+d*90,3300+d*90),U),h.u.grey.value=.72*g,h.u.burn.value=0;for(let C of h.eyes)C.visible=g>0,C.material.opacity=.9*g})}necro_gift(t,e,r){return this.necro_all(r),[M(6.9,1.6,4.6),M(.5,1.2,.9),M(6,1.45,3.9),M(.5,1.2,.9)]}necro_price(t,e,r){return this.necro_all(r),[M(6,1.45,3.9),M(.5,1.2,.9),M(6.9,1.9,4.9),M(.5,1.2,.8)]}necro_tries(t,e,r){return this.necro_all(r),[M(6.6,2.5,3.9),M(.9,1,.9),M(5.7,2.3,3.4),M(.9,1,.9)]}necro_last(t,e,r){return this.necro_all(r),[M(6.6,4.2,6),M(.6,.7,.8),M(10.5,11.5,9.5),M(-.4,.2,0)]}lap(t){return[-3,0,4.45,.25-78e-5*t]}tamer_all(t){let e=this.you,r=this.dog,n=this.since,a=this.go,s=Ue(t/640),[o,l,c]=this.lap(0),h=L(n,300,1700);for(let u of r.eyes)u.visible=h>0,u.material.opacity=h;if(r.u.grey.value=.55*h,r.u.burn.value=0,a<0){let u=L(n,1500,2600),f=L(n,1700,2700),g=Xa(0,1-(t-this.t.town-200)/900),_=nt(2.2,2.9,u),m=.05*Ue(t/210)*(1-h);this.put(r,_+2.5*Xa(0,g),.25*Ue(en*g),.2,en,{...this.move(r,g>0&&g<1?"walk":"idle",t*(g>0?1.6:1))});let p={dip:.34,lean:.24,hp:.06+.01*s,S:[.5,.95+m,-.2],H:[.52,.9,.16],fS:[.26,0,-.14],fH:[-.3,.02,.12],toe:[0,-.7]};this.put(e,1.05-.45*f,0,.1,0,qt(qt(this.move(e,"idle",t),p,1-f),{S:[.3,.9,-.4],H:[.3,1,.36],lean:-.1},f)),e.bone.itemR.visible=e.bone.itemL.visible=!1,this.pack.forEach((w,R)=>{let b=5.4+R%3*.95-.7*f,S=(R*2%6-2.5)*.85;w.u.burn.value=0,this.put(w,b,0,S,en+.16*(S>0?1:-1),this.move(w,"idle",t+R*170))});return}let d=(u,f,g,_,m)=>{let p=this.lap(a)[3]+f,w=c+g;this.put(u,o+Os(p)*w,0,l+Ue(p)*w,-p+en/2,this.move(u,_,t*m+f*3e3))};d(e,0,0,"walk",1.5),e.bone.itemR.visible=e.bone.itemL.visible=!1,d(r,.36,.1*Ue(t/700),"walk",1.9),this.pack.forEach((u,f)=>{u.u.burn.value=0,d(u,.66+f*.16,(f%3-1)*.45,"walk",1.8)})}tamer_gift(t,e,r){return this.tamer_all(r),[M(4.9,1.25,5.9),M(1.9,.95,.1),M(4.3,1.15,4.9),M(1.8,.9,.1)]}tamer_price(t,e,r){return this.tamer_all(r),[M(4.3,1.15,4.9),M(1.8,.9,.1),M(-1,1.9,2.2),M(3.3,.85,.1)]}tamer_tries(t,e,r){this.tamer_all(r);let[n,a,s,o]=this.lap(this.go),l=o-nt(1,.84,e),c=M(n+Os(l)*(s+.6),1.25,a+Ue(l)*(s+.6)),h=M(n+Os(o+.33)*s,.95,a+Ue(o+.33)*s);return[c,h,c,h]}tamer_last(t,e,r){return this.tamer_all(r),[M(.5,11.5,5.5),M(-3.6,.5,.2),M(1,22,7),M(-3.8,.2,0)]}dancer_all(t){let e=this.you,r=e.model.moves,n=this.place.deck,a=t-this.t.town,s=[r.sweep,r.slip,r.finale,r.swap],o=120,l=s.reduce((u,f)=>u+f.len+o,0),c=a*.72%l,h=0;for(;c>s[h].len+o;)c-=s[h++].len+o;let d=qt($t(e.model.rest,s[h],cc(c,s[h].len)),$t(e.model.rest,s[(h+1)%4],0),L(c,s[h].len-40,s[h].len+o));this.put(e,.1+.3*Ue(a/900),n,.35*Ue(a/1300),-a/830,this.bow(d,.4*L(this.go,1800,3200))),this.folk.forEach((u,f)=>{let g=L(this.since,900+f*210,1700+f*210),_=1-g,m=.1+.16*ks(Ue(cc(t,this.t.reveal+900+f*210)/190+f*.4)),p=3.35+f%2*.95+.25*H(f,3),w=(f-3)*.86;this.put(u,p,0,w,Ir(p,w,0,0),{...this.rest(u,t*_,{},f),hp:-.24,S:[.46,1.16,-m],H:[.46,1.16,m]}),u.u.grey.value=g,u.u.burn.value=0})}dancer_gift(t,e,r){return this.dancer_all(r),[M(7.9,2,2.9),M(.3,1.75,0),M(7.2,2.05,2.1),M(.3,1.7,0)]}dancer_price(t,e,r){return this.dancer_all(r),[M(7.2,2.05,2.1),M(.3,1.7,0),M(-2.1,3.1,2.6),M(4.2,1,0)]}dancer_tries(t,e,r){return this.dancer_all(r),[M(4.3,1.75,2),M(.1,1.8,0),M(3.7,1.75,1.6),M(.1,1.8,0)]}dancer_last(t,e,r){return this.dancer_all(r),[M(9,3.4,3.6),M(.8,1.3,0),M(15.5,9.5,6.5),M(1.2,.8,0)]}};var{PI:Ii,sin:Be,cos:ta,max:Pr,min:ii}=Math,Pd=8.6,dr=7,Qi=12.2,oh=1,hc=25,uc=i=>1100+i.length*62,ur=i=>[i.x||0,i.y||0,i.z||0,i.rx||0,i.ry||0,i.rz||0,i.s??1,i.s??1,i.sz??i.s??1],qt=(i,t,e)=>{let r={...i};for(let n in t)r[n]=Array.isArray(t[n])?t[n].map((a,s)=>Array.isArray(i[n])?nt(i[n][s],a,e):a):typeof t[n]=="number"&&typeof i[n]=="number"?nt(i[n],t[n],e):t[n];return r};function Fn(i){let t=new oe({vertexColors:!0}),e=t.userData.u={burn:{value:0},y0:{value:0},y1:{value:3},grey:{value:i||0},inv:{value:new Yt}};return t.onBeforeCompile=r=>{Object.assign(r.uniforms,e),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vb; varying float vy; uniform mat4 inv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vb = position / ${ot.toFixed(3)} - normal * 0.5; vy = (inv * modelMatrix * vec4(position, 1.0)).y;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vb; varying float vy; uniform float burn, y0, y1, grey; vec3 hot = vec3(0.0);`).replace("#include <color_fragment>",`#include <color_fragment>
        if (grey > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.155, 0.175) * (0.45 + 1.3 * sqrt(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)))), grey);
        if (burn > 0.0) {
          vec3 b = floor(vb + 0.5); float n = fract(sin(dot(b, vec3(12.99, 78.23, 37.72))) * 43758.55);
          float w = burn * 1.75 - clamp((vy - y0) / (y1 - y0), 0.0, 1.0) - n * 0.3;
          if (w > 0.42) discard;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012, 0.009, 0.012), smoothstep(-0.12, 0.1, w));
          hot = vec3(1.0, 0.26, 0.04) * smoothstep(0.2, 0.4, w) * (0.35 + n) + vec3(0.9, 0.16, 0.02) * smoothstep(-0.12, -0.03, w) * (1.0 - smoothstep(-0.03, 0.08, w)) * step(0.45, n);
        }`).replace("#include <opaque_fragment>",`outgoingLight += hot;
#include <opaque_fragment>`)},t}var On=(i,t,e=[])=>i.traverse(r=>{r.isMesh&&!e.includes(r.userData.id)&&(r.material=t)}),Ei=new he({vertexColors:!0,color:new St(1.15,.95,.85)});function dc(i,t,e){let r=document.createElement("canvas");r.width=r.height=t;let n=r.getContext("2d"),a=n.createImageData(t,t),s=(h,d,u=255)=>{let f=parseInt(d.slice(1),16);a.data.set([f>>16,f>>8&255,f&255,u],h*4)},o=t/2,l=[...Array(11)].map((h,d)=>({a:d/11*6.283+H(d,e)*.4,l:.6+H(d,e,1)*.4}));if(i==="pit")for(let h=0;h<t;h++)for(let d=0;d<t;d++){let u=Math.atan2(h-o,d-o),f=Math.hypot(d-o+.5,h-o+.5)/o,g=.8+.1*Be(u*5+e)+.07*Be(u*11+e*2)+(H(d>>1,h>>1,e)-.5)*.08,_=f/g;_<1&&s(h*t+d,_>.93?"#1a0c10":_>.86?"#5a1410":["#fff0a8","#ffc23f","#ff9a30","#ff7a2a","#d8481c"][ii(4,_*3.2+H(d>>2,h>>2,e,2)*1.8|0)])}else for(let{a:h,l:d}of l){let u=o,f=o,g=h,_=(m,p,w,R,b)=>{for(let S=0;S<R;S++){w+=(H(S>>2,h*100|0,e,3)-.5)*.5,m+=ta(w),p+=Be(w);let v=S/R;for(let E=-2;E<=2;E++)for(let y=-2;y<=2;y++){let A=Math.hypot(E,y),I=b*(1-v*.8),D=m+E|0,P=p+y|0;if(A>I+.8||D<0||P<0||D>=t||P>=t)continue;let U=P*t+D;A<I*.55?s(U,v<.4?"#ffc23f":"#ff7a2a"):a.data[U*4]<200&&s(U,"#4a120e")}S===R*.45|0&&b>1&&_(m,p,w+(H(S,e)<.5?.8:-.8),R*.4,b*.6)}};_(u,f,g,o*d*.96,1.9)}n.putImageData(a,0,0);let c=new kr(r);return c.colorSpace=ze,c.magFilter=Re,c}var fc=(i,t,e)=>{let r=new Dt(new pe(t,t),new he({map:i,alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return r.rotation.x=-Ii/2,r.position.y=e,r},Ci=i=>Vt([lt("wall",48,40,40,(t,e,r)=>{let n=t<3||t>44||r<3||r>36,a=10+22*H(t+r>>4,i,1)+5*H(t>>2,r>>2,i);return!n||e>a||r>36&&t>18&&t<29&&e<20||t<3&&r>14&&r<24&&e>9&&e<20?0:e>a-3?"k":e%7===0?"1":(t+r)%13===0?"b":H(t>>2,e>>2,r>>2,i)<.4?"k":"a"}),...[0,1,2].map(t=>lt("beam"+t,4,46-t*8,4,(e,r,n)=>r>40-t*8&&H(e,r,n)<.5?0:H(e,r>>1,n,7)<.05?"e":"b",[-14+t*13,0,-10+t*9]))],{k:"#1c1518",1:"#2c2023",a:"#3b2c2e",b:"#241719",e:"#ff7a2a"});window.cubeFinale=(i,t)=>new ch(i,t);var ch=class extends Xi{constructor(t,{hero:e,lines:r}){super(t,{look:6,hero:e,caged:[],cages:6});let n=this.scene,a=(v,E=0,y=0,A=0)=>(v.position.set(E,y,A),n.add(v),v);this.man.root.visible=!1,this.motes.material.opacity=.4,this.cam.far=80,this.quad.material.uniforms.nf.value.set(this.cam.near,80);let s=this.t={},o=this.says={start:[],attack:[],accept:[]},l=5300,c=(v,E,y,A=250)=>{o[v].push({t:l,end:l+uc(y),who:E,s:y}),l+=uc(y)+A};s.crack=1300,s.fire=2100,s.lie=2700,r.king.forEach((v,E)=>{E===2&&(s.burn=l-200),c("start","king",v)}),s.ash=l+900,s.crown=s.ash+300,l=s.ash+3e3,s.laugh=l,c("start","satan",r.laugh,0),s.pit=l-500,s.hands=l,s.up=l+1400,s.wings=l+2900,l+=4300,s.talk=l,r.satan.forEach((v,E)=>{E===r.satan.length-1&&(s.last=l),c("start","satan",v)}),s.walk=l,s.pass=l+3500,s.choice=l+5600,l=0,s.hit=0,s.accept=700,l=700,c("accept","satan",r.taken),s.leave=l,s.white=l+2600,s.town=s.white+700;let[h,d,u,f]=r.got;l=s.town+1500,c("accept","town",h,700),s.reveal=l,l+=1500,c("accept","town",d,700),s.tries=l,l+=900,c("accept","town",u,1900),s.last=l,l+=900,c("accept","satan",f,900),s.dark=l,l+=1500,c("accept","over",r.over,500),s.over=l,this.lines=r,this.pit=a(fc(dc("pit",72,3),5.4),dr,.02,0),this.crack=a(fc(dc("crack",220,5),15),dr,.012,0),this.pit2=a(fc(dc("pit",72,8),5.4),0,.022,0),this.crack2=a(fc(dc("crack",160,9),9),0,.014,0),this.flames=[...Array(46)].map((v,E)=>{let y=E<15,A=E*2.4+H(E,1),I=y?1.5+H(E,2)*.9:0,D=y?dr+ta(A)*(I+.7):-1+H(E,3)*23,P=y?Be(A)*I:(E%2&&D<2.5?1:-1)*(3.3+H(E,4)*3.6),U=Ga(E*5+1);return On(U,Ei),U.traverse(C=>C.isMesh&&(C.castShadow=C.receiveShadow=!1)),a(U,D,0,P),{f:U,ring:y,s:(y?.9:1.2)+H(E,5)*(y?.5:1.6),t:y?s.fire+200+H(E,6)*1300:s.fire+500+Math.hypot(D-dr,P)*330,p:H(E,7)*6}}),this.burst=[...Array(12)].map((v,E)=>{let y=Ga(E*7+90);return On(y,Ei),y.traverse(A=>A.isMesh&&(A.castShadow=A.receiveShadow=!1)),n.add(y),{f:y,a:E/12*6.283,p:H(E,8)*6}}),this.glow=[new Ve("#ff6a24",0,16,1.4),new Ve("#ff6a24",0,14,1.4)],this.glow[0].position.set(dr,1.3,0),n.add(...this.glow),this.back=new bi("#ff8a5a",0,22,.7,.8,1.3),n.add(this.back,this.back.target);let g=260;this.ember=[...Array(g)].map((v,E)=>[H(E,11),H(E,12),H(E,13),H(E,14)]),this.embers=new Or(new _e().setAttribute("position",new ge(new Float32Array(g*3),3)),new Er({map:Mr(),color:"#ff9a3a",size:.11,transparent:!0,blending:Je,depthWrite:!1})),this.embers.frustumCulled=!1,n.add(this.embers),this.rocks=[...Array(22)].map((v,E)=>{let y=5+(H(E,20)*8|0),A=Vt([lt("r",y+3,y,y+1,(D,P,U)=>ii(D,y+2-D)+ii(P,y-1-P)+ii(U,y-U)<2&&H(D,P,U,E)<.8?0:$r(D+E,P,U))]),I=(E%2?1:-1)*(2.3+H(E,21)*4);return n.add(A),{o:A,x:1+H(E,22)*20,z:E%5===0?-I:I,t:1e3+H(E,23)*4200+(E>14?s.pit-1500:0),r:H(E,24)*6}});for(let v of[-5.4,5.4])a(Vt([lt("w",14,48,44,$r),lt("w2",14,48,44,$r,[0,48,0]),lt("w3",14,48,44,$r,[0,96,0]),lt("g",16,122,3,(E,y)=>y%9===4?"H":"G",[0,0,v>0?-22:22])]),hc,0,v).scale.z=1.9;a(Vt([lt("l",14,30,48,$r),lt("g",16,3,48,()=>"G",[0,-2,0])]),hc,6,0).scale.z=3;let _=document.createElement("canvas");_.width=1,_.height=32;let m=_.getContext("2d"),p=m.createLinearGradient(0,0,0,32);p.addColorStop(0,"#7a1f2a"),p.addColorStop(.55,"#d8532e"),p.addColorStop(1,"#ffc47a"),m.fillStyle=p,m.fillRect(0,0,1,32);let w=new kr(_);w.colorSpace=ze;let R=a(new Dt(new pe(16,9),new he({map:w,fog:!1})),hc+3,3.4,0);R.rotation.y=-Ii/2,this.sun=a(new Ve("#ff9a5a",26,12,1.3),hc-1.5,2.6,0);let b=this.king1=this.figure("king_man6");this.burnMat=Fn(),On(b.root,this.burnMat,["crown"]),n.add(b.root);for(let v of["beams","shades","souls"])b.bone[v]&&(b.bone[v].visible=!1);this.crown=b.mesh.crown.clone(),this.crown.visible=!1,n.add(this.crown);let S=this.satan=this.figure("satan");n.add(S.root),this.eyes2=[-1,1].map(v=>{let E=new Fr(new Tr({map:Mr(),color:"#ffb020",blending:Je,depthWrite:!1,transparent:!0}));return E.position.set(9.6*ot,.8*ot,v*4*ot),E.scale.setScalar(.2),S.bone.head.add(E),E}),this.ending=new lc(this,e,s)}figure(t){if(t!=="satan")return super.figure(t);let e=super.figure(t),r=e.model.pal,n=[];for(let a of e.model.parts)a.bone==="blaze"&&n.push(e.mesh[a.id]);return n.forEach(a=>a.material=Ei),e}way(t){let e=this.t,r=Pr(0,t-e.walk);return ii(21.5,dr+(r<700?r*r/1400:r-350)*.00165)}side(t){return-1.15*L(t,dr,Qi-1)}choose(t,e){this.at=e;let r=this.way(e);this.from=r;let n=Pr(300,(r-2-Qi)/5.6*1e3),a=this.t;this.run=n,a.hit=n+260;let s=a.hit+1300;return a.turn=a.hit+1e3,this.says.attack=[{t:s+300,end:s+300+uc(this.lines.caught),who:"satan",s:this.lines.caught}],a.grab=a.turn+750,a.lift=a.grab+500,s+=300+uc(this.lines.caught),a.open=s-500,a.sink=s+300,a.end=s+2600,this.says[t]}devil(t,e){let r=this.t,n=this.satan.model.rest,a=Be(e/700),s=this.says[t].some(_=>_.who==="satan"&&e>_.t&&e<_.t+_.s.length*32+100)?Math.abs(Be(e/95)):0,o=(_,m=1)=>({wingL:ur({ry:-_,rx:-2*a}),wingR:ur({ry:_,rx:2*a})}),l={blaze:ur({s:1+.07*Be(e/60)}),tail:ur({ry:9*a}),jaw2:ur({rz:-3-15*s,x:-.3*s})},c={...n,lean:.03+.012*a,S:[.16,.73+.012*a,-.62],H:[.16,.73+.012*a,.62],...o(34),...l},h=dr,d=0,u=0,f=0,g=(_,m=1)=>({fS:[.27*Be(_)*m,Pr(0,ta(_))*.09*m,-.15],fH:[-.27*Be(_)*m,Pr(0,-ta(_))*.09*m,.15],S:[.1-.16*Be(_)*m,.74,-.6],H:[.1+.16*Be(_)*m,.74,.6],dip:.03+.02*ta(2*_)*m,tw:.08*Be(_)*m,lean:.06});if(t==="start"){let _=L(e,r.hands,r.hands+420),m=L(e,r.up,r.up+1300),p=L(e,r.wings,r.wings+260)*(1-L(e,r.wings+1100,r.wings+2e3));d=nt(-5.6,-2.75,_)+2.75*m;let w={...c,S:[.42,nt(1.62,1.32,_)-.5*m,-.66],H:[.42,nt(1.62,1.32,_)-.5*m,.66],lean:.3,hp:-.25,...o(82)};if(e<r.wings?c=w:c=qt(w,c,L(e,r.wings,r.wings+300)),p>0&&(c=qt(c,{S:[.05,.95,-.95],H:[.05,.95,.95],lean:-.14,hp:-.3,...o(2),jaw2:ur({rz:-26,x:-.5})},p)),e>r.talk){let R=L(e,r.talk+600,r.talk+1200)*(1-L(e,r.last-500,r.last));c=qt(c,{S:[.5,1.02,-.5],H:[.12,.75,.6],hy:-.12,hp:.16,lean:.12},R)}if(c=qt(c,{S:[.36,.98,-.8],H:[.36,.98,.8],hp:.14},L(e,r.last,r.last+500)*(1-L(e,r.walk-500,r.walk))),e>r.walk){h=this.way(e);let R=h<21.4?L(e,r.walk,r.walk+500):0;c=qt(c,{...g((h-dr)*1.9,R),...o(62)},L(e,r.walk,r.walk+500)),f=-.18*L(e,r.walk,r.walk+400)*(1-L(e,r.walk+2600,r.walk+3800)),u=this.side(h)}}else if(h=this.from,u=this.side(h),c={...c,...o(62)},t==="accept"){let _=L(e,100,700)*(1-L(e,r.leave-300,r.leave+200));c=qt(c,{hy:-1,tw:-.45,hp:.1},_),e>r.leave&&(h+=(e-r.leave)*.0024,c={...c,...g(h*1.9)})}else{let _=L(e,r.hit-130,r.hit-10),m=L(e,r.turn,r.turn+600),p=L(e,r.grab,r.grab+200),w=L(e,r.lift,r.lift+600),R=L(e,r.open,r.open+300);c=qt(c,{...o(6),tail:ur({ry:-62})},L(e,0,350)),c=qt(c,{H:[-.56,.84,.34],tw:-.36,lean:.02},_),c=qt(c,{H:[.3,.8,.55],S:[.42,.95,-.3],tw:0,lean:.12,hp:.2,...o(12),tail:ur({ry:40})},m),f=Ii*m,c=qt(c,{S:[.62,nt(.86,1.2,w),-.12],lean:.1,hp:.12-.12*w},p),c=qt(c,{...o(3),H:[.05,1.1,.95],jaw2:ur({rz:-8-16*s})},R),d=-6*L(e,r.sink,r.sink+1700)**1.4}return this.satan.root.position.set(h,d,u),this.satan.root.rotation.y=f,this.satan.root.visible=t!=="start"||e>r.hands-100,this.satan.pose(c),this.satan.root.updateMatrixWorld(!0),{x:h,y:d,z:u}}fall(t){let e=this.t,r=this.king1,n=r.model.rest,a=Be(t/640),s=L(t,e.lie,e.lie+900),o=L(t,e.lie+700,e.lie+1900),l=this.says.start.some(m=>m.who==="king"&&t>m.t&&t<m.t+m.s.length*32+80)?Math.abs(Be(t/105))*11+3:1,c={...n,dip:.3,lean:.34+.02*a,hp:.34-.24*L(t,600,1500)+.02*a,tw:.1,S:[.5,1.18,-.2],sd:[.06,1,0],H:[.34,.98,.3],fS:[.26,0,-.14],fH:[-.3,.02,.12],toe:[0,-.7],mCape:ur({rz:-14})};c.hem=[0,5,0,0,0,0,1.12,.45,1.05];let h={...n,dip:0,lean:-.04,hp:.12,tw:0,S:[.36,.98+.006*a,-.05],sd:[-.02,1,.05],H:[.34,.86+.006*a,.06],fS:[0,0,-.09],fH:[0,0,.09],toe:[-.5,-.5],mCape:ur({rz:3})},d=L(t,5e3,5600),u=L(t,e.burn+2500,e.burn+3600),f=qt(c,h,o);f=qt(f,{hp:.45,hy:-.35},d*(1-u)),f.jaw2=ur({rz:-l,y:-l/14}),r.pose(f),r.root.rotation.z=Ii/2*o,r.root.position.set(nt(Pd-.6,Pd,s),.44*L(o,0,.6),0),r.root.updateMatrixWorld(!0);let g=this.burnMat.userData.u;g.inv.value.copy(r.root.matrixWorld).invert(),g.y1.value=3.1,g.burn.value=t<e.burn?0:L(t,e.burn,e.burn+200)*.02+.98*((t-e.burn)/(e.ash-e.burn)),r.root.visible=t<e.ash+60;let _=this.crown;if(r.mesh.crown.visible=t<e.crown,_.visible=t>=e.crown,_.visible&&!this.crownAt&&this.fallAt(r),_.visible){let[m,p]=this.crownAt,w=(t-e.crown)/1e3,R=ii(1,w/.34),b=w>.34&&w<.62?.1*Be((w-.34)/.28*Ii):0;_.position.copy(m).lerp(M(m.x+.2,.03,.35),R),_.position.y=nt(m.y,.03,R*R)+b,_.quaternion.copy(p).slerp(new Oe().setFromEuler(new Ur(0,.6,0)),ii(1,w/.6))}}fallAt(t){let e=t.mesh.crown;e.updateWorldMatrix(!0,!1),this.crownAt=[new W().setFromMatrixPosition(e.matrixWorld),new Oe().setFromRotationMatrix(e.matrixWorld)]}yours(t,e){let r=this.t,n=this.hero,a=n.model.moves,s=n.model.rest,o=n.root,l=Qi,c=0,h=0,d=Ii,u=$t(s,a.idle,e),f=0,g=.55*L(e,r.hands,r.hands+350),_=L(e,r.walk+300,r.walk+1100);if(t==="start")l=Qi+g,h=oh*_,(g>0&&g<.55||_>0&&_<1)&&(u=$t(s,a.walk,e)),typeof u.hp=="number"&&(u.hp+=.22*L(e,400,1300)*(1-L(e,r.hands,r.hands+300))-.34*L(e,r.up,r.up+900)*(1-L(e,r.walk+800,r.walk+2e3))),d=Ii+Ii*L(e,r.pass-300,r.pass+900);else if(l=Qi+.55,h=oh,d=0,t==="attack"){let m=ii(1,e/this.run),p=this.satan,w=this.from-1.95;if(l=nt(l,w,m),h=nt(oh,this.side(this.from)-.1,L(m,0,.8)),m<1)u=$t(s,a.walk,e*1.1);else{let S=e-this.run;u=$t(s,a.attack,S<260?S/260*78:78)}let R=L(e,r.turn,r.grab);R&&(u=qt(u,{...s,lean:-.12,hp:-.3},R),l+=.1*R);let b=L(e,r.grab,r.grab+200);if(b){let S=new W().setFromMatrixPosition(p.bone.Rhand.matrixWorld),v=Be(e/75)*.16*L(e,r.lift,r.lift+300);l=nt(l,S.x-.12,b),h=nt(h,S.z,b),c=Pr(e>r.sink?-9:0,S.y-1.32)*(e>r.lift?1:0)||0,c=e<r.lift?0:nt(0,S.y-1.32,L(e,r.lift,r.lift+250)),u=qt(u,{hp:-.45,lean:-.05,fS:[.05+v,.02,-.1],fH:[.02-v,.02,.1],S:[.3,1.22,-.08],H:[.3,1.22,.1],sd:[.3,-1,-.5],cloth:v*.6},b),f=.06*Be(e/140)}}return o.position.set(l,c,h),o.rotation.set(f,d,0),n.pose(u),{x:l,y:c,z:h}}shot(t,e,r,n){let a=this.t,s=(g,_,m,p,w=m,R=p)=>({a:g,end:_,p:[m,p,w,R]}),o;t==="start"&&(o=[s(0,a.lie+1900,M(14.6,2.4,6),M(9.7,1.45,0),M(13.6,2.9,5.9),M(9,1.15,0)),s(a.lie+1900,a.burn,M(7.4,2.5,3),M(5.9,.75,0),M(7.1,2,2.5),M(5.75,.7,0)),s(a.burn,a.ash-500,M(8.8,2.9,3.9),M(6.7,.5,0),M(7.2,2,2.7),M(5.9,.55,0)),s(a.ash-500,a.laugh,M(7,1.5,2.6),M(5.5,.3,.2),M(6.6,1.1,2.1),M(5.6,.25,.3)),s(a.laugh,a.pit,M(9.4,1.6,2.6),M(Qi,1.15,0),M(9.6,1.5,2.3),M(Qi,1.2,0)),s(a.pit,a.talk,M(14.6,1.7,2.3),M(dr,1.7,0),M(14.2,1.1,2.1),M(dr,2.75,0)),s(a.talk,this.says.start.at(-3).end+120,M(12.2,2.6,2.9),M(dr,3.15,0),M(11.4,2.7,2.6),M(dr,3.25,0)),s(this.says.start.at(-3).end+120,a.last-120,M(9.2,3.9,2.1),M(12.6,1.1,0),M(9,3.6,1.9),M(12.6,1.2,0)),s(a.last-120,a.walk+500,M(14.8,1.5,1.9),M(dr,2.4,0),M(14.6,1.4,1.8),M(dr,2.5,0))]);let l,c;if(t==="start"&&e<a.walk+500){let g=o.find(m=>e<m.end)||o.at(-1),_=L(e,g.a,g.end);l=g.p[0].clone().lerp(g.p[2],_),c=g.p[1].clone().lerp(g.p[3],_)}else if(t==="start"){let g=L(e,a.walk+500,a.pass+1300);l=M(14.4,1.5,4.4).lerp(M(9.2,1.75,2.45),g),c=M(9.5,1.9,0).lerp(M(Pr(16,r.x),2.05,-.4),g)}else if(t==="accept"){if(l=M(9.2,1.75,2.45),c=M(Pr(16,this.from),2.05,-.4),e<a.leave){let g=L(e,0,a.leave)*.4;l=M(this.from+2.6-g,2.35,r.z+4.1),c=M(this.from-.5,2.75,r.z)}}else{let g=this.from,_=L(e,0,this.run+100),m=L(e,a.turn,a.grab),p=L(e,a.open,a.sink+400);l=M(9.2,1.75,2.45).lerp(M(g-2.6,1.9,r.z+6.6),_),c=M(Pr(16,g),2.05,-.4).lerp(M(g-.9,1.95,r.z),_),l.lerp(M(g-3.4,1.7,r.z+5.9),m),c.lerp(M(g-.7,2.2,r.z),m),l.lerp(M(g-4,3,r.z+6.6),p),c.lerp(M(g-.4,1.1,r.z),p)}let h=t==="start"?[[a.crack,1500,.05],[a.fire,900,.08],[a.laugh,2200,.03],[a.pit,1600,.1],[a.wings,700,.07]]:t==="attack"?[[a.hit,260,.1],[a.lift,300,.05],[a.open,1800,.08]]:[],d=0;for(let[g,_,m]of h)e>g&&e<g+_&&(d=Pr(d,m*(1-(e-g)/_)));this.calm&&(d=0);let u=g=>(H(e/33|0,g)-.5)*d;l.add(M(u(1),u(2),u(3))),c.add(M(u(4),u(5),u(6)));let f=ii(1,this.cam.aspect/1.5);f<1&&l.sub(c).multiplyScalar(1/f).add(c),this.cam.position.copy(l),this.cam.lookAt(c),this.cam.updateProjectionMatrix()}warm(){let t=this.t;for(let e of[t.reveal-1,t.tries-1])this.draw("accept",e)}free(){this.ending.free(!0),super.free()}draw(t,e){let r=this.t,n=this.scene,a=t==="start"?e:1e7,s=this.ending,o=t==="start"?e:this.at+e;if(t==="accept"&&e>=r.town){s.cam.aspect=this.cam.aspect,s.calm=this.calm,s.draw(e),this.veil=s.veil;return}let l=this.devil(t,e),c=this.yours(t,e);this.fall(a),a>r.pit+200&&(this.crown.visible=a<r.pit+200);let h=L(a,r.fire,r.fire+700)*.62+.38*L(a,r.pit,r.pit+500);this.crack.scale.setScalar(Pr(.001,L(a,r.crack,r.fire+900))),this.pit.scale.setScalar(Pr(.001,h)),this.pit.rotation.z=0;let d=(S,v,E,y=o)=>{let A=1+.12*Be(y/70+E)+.08*Be(y/31+E*3);S.scale.set(v*(2-A),v*A*1.15,v*(2-A)),S.rotation.y=Math.floor(y/110+E)*1.57,S.visible=v>.02};for(let S of this.flames)d(S.f,S.s*L(a,S.t,S.t+600)*(S.ring?.62+.38*L(a,r.burn,r.ash):1),S.p);let u=t==="attack"?L(e,r.open,r.open+500):0,f=u?l.x-.7:dr,g=u?l.z:0;this.pit2.visible=this.crack2.visible=u>0,this.pit2.scale.setScalar(Pr(.001,u)),this.crack2.scale.setScalar(Pr(.001,u)),this.pit2.position.x=this.crack2.position.x=f,this.pit2.position.z=this.crack2.position.z=g;let _=u?L(e,r.open,r.open+300):L(a,r.pit,r.pit+300)*(1-L(a,r.wings,r.wings+700)*(t==="start"?.55:1));for(let S of this.burst)S.f.position.set(f+ta(S.a)*2.35,0,g+Be(S.a)*2.35),d(S.f,1.9*_,S.p);for(let{f:S,l:v,s:E}of this.fires)d(S,.9,E),v.intensity=12;let m=L(a,r.fire,r.fire+900),p=1+.12*Be(o/80)+.06*Be(o/33);this.glow[0].intensity=(22*m+40*L(a,r.pit,r.pit+400)*(1-.4*L(a,r.walk,r.walk+1e3)))*p,this.glow[1].intensity=60*u*p,this.glow[1].position.set(f,1.4,g+.6);let w=t==="start"&&a<r.pit?M(dr,.6,0):M(l.x,2.4,l.z);this.key.color.set("#e6dcff").lerp(new St("#ffb08a"),m*.7),this.key.position.set(w.x+4.5,10,6),this.key.target.position.copy(w),this.key.intensity=135,this.key.angle=.5,this.low.position.set(c.x-3,7,c.z+5.5),this.low.target.position.set(c.x,.8,c.z),this.low.intensity=90,this.back.position.set(l.x-6,6,l.z-4),this.back.target.position.set(l.x,2.4,l.z),this.back.intensity=70*L(a,r.pit,r.pit+600);for(let S of this.eyes2)S.material.opacity=.75+.2*Be(o/90);for(let S of this.rocks){let v=(a-S.t)/1e3,E=9-14*v*v,y=v<0;S.o.visible=!y,S.o.position.set(S.x,Pr(0,E),S.z),S.o.rotation.set(0,S.r,0)}this.sway.forEach((S,v)=>{let E=.022+.05*m;S.rotation.x=E*Be(o/500+v*1.7),S.rotation.z=E*Be(o/610+v)});let R=this.embers.geometry.attributes.position;this.embers.material.opacity=.9*m,this.ember.forEach(([S,v,E,y],A)=>{let I=(v+o*16e-5*(.5+y))%1;R.setXYZ(A,-1+S*24+.5*Be(I*9+y*6),I*6,E*11-5.5+.4*ta(I*7+S*6))}),R.needsUpdate=!0,n.background.set("#07050d"),n.fog.color.set("#07050d"),n.fog.near=nt(11,14,m),n.fog.far=32,this.shot(t,e,l,c),hr.mix.value=0,this.veil=t==="start"?["#000",1-L(e,0,900)]:t==="attack"?e>r.sink+700?["#2a0405",L(e,r.sink+700,r.end-700)]:["#000",0]:["#ffb27a",L(e,r.leave+700,r.white)];let b=this.quad.material.uniforms;b.fade.value=1,b.over.value=b.dream.value=0,b.nf.value.set(this.cam.near,80),this.gl.setRenderTarget(this.rt),this.gl.render(n,this.cam),this.gl.setRenderTarget(null),this.gl.render(this.flat,this.flatCam)}};var ea=10.2,Sr=1.55,te={line:1700,dark:5600,dawn:8900,stop:11600,you:12300,beg:12900,bones:15700,law:16300,face:18e3,strike:19300,black:20100,end:24200,hero:0,back:0,rise:0};function iy(){let e=document.createElement("canvas"),r=e.getContext("2d"),n=(s,o,l,c,h)=>(r.fillStyle=h,r.fillRect(s,o,l,c));e.width=96,e.height=92,n(0,0,96,92,"#8a6a3a"),n(2,2,92,90,"#3a2a26"),n(5,5,86,87,"#1d1720");for(let s=8;s<92;s+=14){n(5,s,86,4,"#4a3b4e"),n(5,s+4,86,1,"#120c14");for(let o=9;o<88;o+=8)Math.abs(o-96/2)>4&&n(o,s+1,2,2,"#c9a25a")}n(96/2-4,5,8,92,"#120c14"),n(96/2-2,5,4,92,"#c8431a"),n(96/2-1,5,2,92,"#ffc23f");let a=new kr(e);return a.colorSpace=ze,a.magFilter=Re,new Dt(new pe(7.4,7.1),new he({map:a,color:"#c8b0b0"}))}window.cubeGuard=(i,t)=>new lh(i,t);var lh=class extends Xi{constructor(t,{hero:e,next:r,calm:n}){super(t,{look:0,hero:r,caged:[],cages:6}),this.beats=te,this.calm=n;let a=this.scene,s=iy();s.position.set(-2.52,3.55,0),s.rotation.y=Math.PI/2,a.add(s),this.heat=new Ve("#ff6a24",20,12,1.4),this.heat.position.set(-1.3,4.6,0),a.add(this.heat);let o=this.you=this.figure(e),l=this.figure("king_man6").mesh.crown;o.root.position.set(Sr,fn,0),a.add(o.root);let c=this.crown=l.clone();c.scale.setScalar(.58),c.position.y*=.84,o.bone.head.add(c)}shots(t){let e=fn,r=(n,a,s,o,l,c)=>[s.clone().lerp(l,L(t,n,a)),o.clone().lerp(c,L(t,n,a))];return t<(te.dark+te.dawn)/2?r(0,te.dark,M(8.6,e+1,2.2),M(.4,e+1.7,0),M(5.4,e+1.25,1.5),M(Sr,e+1.15,0)):t<te.you?r(te.dawn,te.you,M(ea-4.6,1.6,2.8),M(ea+1.2,1,0),M(ea-3.6,1.5,2.3),M(ea,1.05,0)):t>te.bones+300&&t<te.face?r(te.bones,te.face,M(Sr+5.6,e+.5,2.1),M(Sr-.3,e+1.95,0),M(Sr+4.7,e+.3,1.7),M(Sr-.3,e+2.15,0)):t<te.face?r(te.you,te.face,M(Sr+3.6,e+.95,1.5),M(Sr-.2,e+1.25,0),M(Sr+3.3,e+.55,1.3),M(Sr-.3,e+1.5,0)):r(te.face,te.black,M(ea+3,1.9,1.9),M(Sr,e+1.2,0),M(ea+2,1.5,1.5),M(Sr,e+1.5,0))}draw(t){let e=t>(te.dark+te.dawn)/2,r=t>te.bones,n=this.hero,a=n.model.moves,s=this.you,o=t>te.face,l=t-te.bones,c=l>0&&l<620&&!this.calm&&Math.floor(l/70)%2===1,h=r&&!c||o;s.root.visible=!h,this.man.root.visible=h;let d=$t(s.model.rest,s.model.moves.idle,t*(e?.6:1));if(typeof d.hp=="number"&&(d.hp+=e?.3-.25*L(t,te.you,te.beg):.1),s.pose(d),h){let b=super.king(1e6),S=t>te.law&&t<te.law+900?Math.abs(Math.sin((t-te.law)/95))*15+4:2;b.jaw2=[0,-S/14,0,0,0,-S,1,1,1],this.man.pose(b),this.man.root.position.set(Sr-.5,fn,0)}let u=h?.85+.15*Math.sin(t/90):0;for(let b of this.eyes)b.material.opacity=u,b.visible=u>0;this.eyeLight.intensity=u*2.2,this.eyeLight.position.x=Sr+1.2,n.root.visible=e;let f=ea+Math.max(0,te.stop-t)*.0021,g=Math.max(0,t-te.strike);n.root.position.set(f-g*.0035,0,0);let _=t<te.stop?$t(n.model.rest,a.walk,t):t<te.strike?$t(n.model.rest,a.idle,t):$t(n.model.rest,a.walk,t*1.15);typeof _.hp=="number"&&t>te.stop&&(_.hp-=.3),n.pose(_);for(let{f:b,l:S,s:v}of this.fires){let E=1+.09*Math.sin(t/70+v)+.06*Math.sin(t/31+v*3),y=e?.72:1;b.scale.set((2-E)*y,E*y,(2-E)*y),b.rotation.y=Math.floor(t/110+v)*1.57,S.intensity=13*E*y}this.heat.intensity=(e?16:26)*(1+.12*Math.sin(t/130)+.06*Math.sin(t/47)),this.sway.forEach((b,S)=>(b.rotation.x=.022*Math.sin(t/900+S*1.7),b.rotation.z=.03*Math.sin(t/1100+S))),this.key.target.position.set(Sr,fn+1,0),this.low.target.position.set(n.root.position.x,.6,0),this.low.position.x=n.root.position.x-5;let m=this.motes.geometry.attributes.position;this.dust.forEach(([b,S,v,E],y)=>m.setXYZ(y,b+.3*Math.sin(t/2600+E),(S+t*12e-5)%5,v+.3*Math.cos(t/3100+E))),m.needsUpdate=!0;let[p,w]=this.shots(t),R=Math.min(1,this.cam.aspect/1.5);R<1&&p.sub(w).multiplyScalar(1/R).add(w),this.cam.position.copy(p),this.cam.lookAt(w),this.cam.updateProjectionMatrix(),hr.mix.value=0,this.quad.material.uniforms.fade.value=t<te.dark+1200?L(t,0,1e3)*(1-L(t,te.dark,te.dark+900)):t<te.dawn?0:L(t,te.dawn,te.dawn+900)*(t>te.black?0:1),this.show()}};var{PI:Me,sin:Lt,cos:Vn,max:Lr,min:ra,abs:rn,floor:D2,hypot:ay}=Math,sy={knight:[["post","eve","a",900,500],["hold","raid","b",600,500],["away","raid","c",500,300],["shut","raid","",2700,0],["climb","dawn","d",800,600,1],["now","day","e",700,500]],rogue:[["toll","raid","a",800,400],["coin","raid","b",500,500],["wall","raid","c",400,500],["back","raid","d",500,700],["alone","grey","e",900,900,1],["now","night","f",700,500,1]],pyro:[["one","night","a",800,400],["touch","spell","b",400,900],["spread","spell","c",800,700],["out","spell","d",600,500],["now","grey","e",800,600,1]],berserker:[["under","below","a",1e3,500],["hear","below","b",500,600],["boards","below","c",700,800],["field","grey","d",600,500,1],["now","eve","e",500,700,1]],necro:[["quiet","hush","a",900,500],["wake","hush","b",600,800],["past","hush","c",600,700],["now","night","d",600,1100]],tamer:[["home","eve","a",800,600],["door","raid","b",600,700],["one","raid","c",500,400],["bark","raid","d",500,600],["now","grey","e",900,900]],dancer:[["dance","fest","a",800,400],["behind","fest","b",500,700],["off","raid","c",500,400],["empty","raid","",2600,0,1],["now","grey","d",700,700,1]]},oy=()=>Vt([lt("c",2,9,9,(i,t,e)=>{let r=ay(t-4,e-4);return r>4.4?0:r>3.3||t===4&&rn(e-4)<2||e===4&&rn(t-4)<2.5?"g":"G"})],{g:"#c98a2e",G:"#ffd257"}),cy=()=>Vt([lt("i",9,14,9,(i,t,e)=>{let r=rn(i-4)+rn(e-4);return r>4.2*(1-rn(t-6)/8)?0:t>9||H(i,t,e)<.3?"w":r<1.5?"i":"b"})],{w:"#eafaff",i:"#bfeaff",b:"#7cc8f0"});window.cubeOrigin=(i,t)=>new hh(i,t);var hh=class extends Ya{constructor(t,{hero:e,lines:r}){let n=[],a=[],s={},o=0;for(let[v,E,y,A,I,D]of[...sy[e],["vision","dream","dream",2900,900],["gate","dawn","go",1500,1500]]){let P=o;o+=A,y&&(n.push({t:o,end:o+ih(r[y]),s:r[y],who:y==="dream"?"dream":""}),o+=ih(r[y])),o+=I,a.push([v,P,o,E,D||0]),s[v]=P}s.dark=o-300,s.end=o+1200,a.at(-1)[2]=s.end,super(t,e,new Set(a.map(v=>v[3]))),Object.assign(this,{says:n,cuts:a,t:s});let l=this.scene,c=(v,E=0,y=0,A=0,I=0,D=l)=>(v.position.set(E,y,A),v.rotation.y=I,D.add(v),v),h=this.peak=new jt,d=new jt;l.add(h),h.add(Jl()),c($l(),Le,0,0,0,h);let u=c(new Dt(new pe(3,3.3),new he({color:"#030207",fog:!1})),Le-.25,1.65,0,Me/2,h);this.gateLight=c(new Ve("#ff5a2a",0,9,1.4),Le+.1,.7,0);for(let v=0;v<12;v++){let E=(v%2?1:-1)*(4.8+H(v,41)*9);c(kn(v%3),Le+1.5+H(v,40)*9,0,E,v,d).scale.setScalar(1.5+H(v,42)*.8)}this.trees=c(Fs(d,()=>new oe({vertexColors:!0})).children[0]);let f=12,g=this.way=c(new Dt(new pe(36,7),new oe({alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,map:ri(36*f,7*f,(v,E)=>{let y=E/f-3.5,A=(H(v>>2,E>>2)-.5)*.7;return rn(y)>1.2+A?0:rn(rn(y)-.6)<.16?"#6b5341":H(v>>1,E>>1,5)<.2?"#8b7055":"#7d634b"})})),Le+16,.01,0);g.rotation.x=-Me/2,g.receiveShadow=!0;let _=this.hall=new jt;l.add(_);let m=new jt;c(Wl(),-3.2,0,0,0,m);let p=ql();for(let v of[-2.6,2.6,7.4])for(let E of[-4.2,4.2])c(p.clone(),v,0,E,0,m);_.add(Fs(m,()=>new oe({vertexColors:!0})));let w=c(new Dt(new pe(60,40),new oe({map:ri(480,320,(v,E)=>{let y=v%16,A=E%16,I=H(v>>4,E>>4);return y===0||A===0?"#1c1627":I<.3?"#4d4266":I<.7?"#453a5c":"#3b3250"})})),0,.02,0,0,_);w.rotation.x=-Me/2,w.receiveShadow=!0;let R=v=>this.join(v);this.man=R(_d(this)),this.burn=Fn(),On(this.man.root,this.burn,["crown"]),this.burn.userData.u.y1.value=3.3,this.king=R(this.figure("king"));for(let v of["beams","shades","souls"])this.king.bone[v]&&(this.king.bone[v].visible=!1);this.eyes=[-1,1].map(v=>{let E=new Fr(new Tr({map:Mr(),color:"#b58cff",blending:Je,depthWrite:!1,transparent:!0}));return E.position.set(8.6*ot,.9*ot,v*3.2*ot),this.king.bone.head.add(E),E}),this.kid=R(Ji(e)),this.you=R(this.figure(e));let b=v=>this.people(v),S=(v,E)=>this.beasts(v,E);if(e==="knight"&&(S(8,["hound","hound","imp","hound","hound","imp","hound","wraith"]),this.men=[R(Y0())],this.leaves=[-1,1].map(v=>{let E=new jt;return E.add(nc(16,32)),E.scale.set(2,2,2*-v),E.position.set(-.35,0,v*1.62),l.add(E),E})),e==="rogue"){b(7),this.men=[R(Y0(0)),R(Y0(1))],this.bro=R(Ji("brother")),this.coin=oy(),l.add(this.coin),this.hood=R(Ji("brother"));for(let v in this.hood.mesh)/^hood/.test(v)||(this.hood.mesh[v].visible=!1)}e==="pyro"&&(S(6),this.shrine=ic(),this.shrine.scale.setScalar(1.15),l.add(this.shrine),this.cold=new gn([[0,1.25,0,.75]],{cold:1,per:40}),this.wave=new gn([...Array(9)].map(()=>[0,0,0,1]),{cold:1,per:30}),l.add(this.cold.root,this.wave.root),this.ice=[0,1,2].map(()=>{let v=cy();return l.add(v),v})),e==="berserker"&&(S(3,["hound","imp","hound"]),this.cell=Ad(),l.add(this.cell.root)),e==="necro"&&(b(7),this.dead=[R(this.figure("thrall")),R(this.figure("thrall"))]),e==="tamer"&&(S(7,["hound"]),this.dog=R(X0(this)),this.camp=new gn([[1.95,.05,-1.55,.7]],{per:34}),l.add(this.camp.root)),e==="dancer"&&(b(7),S(6,["hound","hound","imp"]),this.rose=this.kid.mesh.rose&&this.kid.mesh.rose.clone(),this.rose&&(this.rose.scale.setScalar(Un*1.5),l.add(this.rose)))}carry(t,e,r,n,a,s=0,o=0){let l=this.man;l.root.scale.setScalar(pn),this.put(l,t,o,e,r,{...l.model.rest,...Rr(n*2.7),...yd}),this.kid.root.visible=!0,bd(l,this.kid,a,s),l.root.updateMatrixWorld(!0)}beast(t,e,r,n,a,s="walk",o=0){let l=this.pack[t],c=l.model;return l.id==="wraith"&&(o+=.3+.08*Lt(a/300+t)),l.u.burn.value=0,this.put(l,e,o,r,n,$t(c.rest,c.moves[s],s==="attack"?ra(a,c.moves.attack.len):a+t*137))}knight_post(t,e,r){let[n]=this.men,a=this.kid,s=L(t,1500,2500)*(1-L(t,3700,4500)),o=L(t,900,1900);return this.put(n,.5,0,-.55,.06,{...n.model.rest,hy:.06*Lt(r/1500)-1.15*s,hp:.3*s,lean:.05+.01*Lt(r/640)}),this.put(a,-.15,0,.72,.12,this.rest(a,r,{hp:-.32*s,hy:.6*s,S:[nt(.2,.33,o),nt(.8,.98,o),-.27],H:[nt(.2,.02,o),.92,.4]})),this.doors(1),[M(-4.9,1.55,2),M(.9,1.3,-.1),M(-3.7,1.2,1.55),M(.9,1.2,-.05)]}doors(t){this.leaves.forEach((e,r)=>e.rotation.y=(r?-1:1)*-1.75*t)}knight_hold(t,e,r){let[n]=this.men,a=L(t,2100,2700)*(1-L(t,3900,4400)),s=L(t,300,900);this.put(n,.7,0,0,0,qt({...n.model.rest,lean:.05},{dip:.1,lean:.14,H:[.3,1.05,.26],hn:[1,.05,.5],fS:[.22,0,-.16],fH:[-.2,0,.16],hy:1.9*a,tw:.5*a},s)),this.put(this.kid,-2.1,0,.55,.05,this.rest(this.kid,r,{S:[.28,1+.01*Lt(t/60),-.16],H:[.28,1,.16],hp:-.1,dip:.06},1)),this.doors(1);for(let o=0;o<8;o++){let l=.0017+3e-4*H(o,1),c=Lr(2.2+(o>>1)*.42,7.9+o*.85-t*l),h=(o%2?1:-1)*nt(.8+.36*(o>>1),1.9+.1*o,L(c,3.4,6.5));this.beast(o,c,h,Me+(h>0?.25:-.25),r*.8)}return[M(7.4,1,.35),M(0,1.45,0),M(6.4,1.55,.25),M(0,1.15,0)]}knight_away(t,e,r){let n=-6.7-t*.00105;this.carry(n,.1,Me,t*.00105,r,.55+.45*L(t,600,1500)),this.doors(1);let a=-6.7-.00105*this.len;return[M(n+4.3,1.75,-2.3),M(n,1.3,-.25),M(a+3.7,1.7,-1.9),M(a,1.35,-.25)]}knight_shut(t,e,r){let[n]=this.men,a=(t+350)%1050;this.put(n,1.15,0,0,0,qt(this.move(n,"attack",ra(a,430)),{...n.model.rest,dip:.1,lean:.16},Lr(L(a,300,560),1-L(a,0,110))));for(let s=0;s<6;s++){let o=(t/1050+s*.37)%1,l=s<2?Lr(0,Lt(o*Me)):0;this.beast(s,3.1+s*.75-l*1,(s%2?1:-1)*(.5+s*.2),Me,r,"walk",l*.35)}return this.doors(1-L(t,500,2300)**1.4),[M(-6.4,1.85,-.3),M(.6,1.25,0),M(-7.6,1.95,-.35),M(.6,1.3,0)]}knight_climb(t,e,r){let n=t*9e-4,a=-14.2-n,s=this.man;return s.root.scale.setScalar(pn),this.put(s,a,0,.05,Me,{...s.model.rest,...Rr(n*2.7),S:[.3,.9,-.44]}),this.doors(0),this.put(this.kid,-10.3,0,.55,Me+.04,this.rest(this.kid,r,{hp:-.2,S:[nt(.2,.3,L(t,1700,2500)),nt(.8,1.55,L(t,1700,2500))+.04*Lt(r/170)*L(t,2500,2700),-.32]})),[M(-6.3,1.75,1.75),M(-13,1.15,.1),M(-6.7,1.95,1.7),M(-14,1.35,0)]}knight_now(t,e,r){return this.doors(1),this.put(this.you,.7,0,0,0,this.move(this.you,"idle",r,{hp:.3*(1-L(t,500,1700))})),this.peak.visible=!1,[M(7,.95,.35),M(0,1.5,0),M(5,1,.25),M(.2,1.38,0)]}hold(t){t.rotation.set(0,0,0),t.visible=!0}rogue_toll(t,e,r){let[n,a]=this.men,s=L(t,1500,2300);this.put(n,-1.05,0,1.15,Me-.1,{...n.model.rest,noShield:1,H:[nt(.2,.55,L(t,900,1500)*(1-s)),nt(.85,1.05,L(t,900,1500)),.2],hp:.12}),this.put(a,-.9,0,-1.25,Me+.15,{...a.model.rest,hy:.25*Lt(r/1300)});let o=[[-2.95,1.1],[-3.75,.75],[-4.6,.55],[-5.4,.2],[-6.3,.35],[-7.1,-.2],[-7.9,.1]];return this.folk.forEach((l,c)=>{let h=c?s:0,[d,u]=o[c],[f,g]=o[Lr(0,c-1)];if(!c){let _=L(t,1500,3600),m=nt(d,-.55,_),p=nt(u,-.2,_);this.put(l,m,0,p,Ir(d,u,-.5,-.2)*_,{...this.rest(l,r,{},c),..._>0&&_<1?{fS:Rr(_*9).fS,fH:Rr(_*9).fH}:{}});return}this.put(l,nt(d,f,h*.95),0,nt(u,g,h*.95),0,{...this.rest(l,r,{hy:.35*Lt(r/900+c*2)},c),...h>0&&h<1?{fS:Rr(h*6+c).fS,fH:Rr(h*6+c).fH}:{}})}),this.put(this.kid,-4.1,0,2.55,.35,this.rest(this.kid,r,{H:[.05,.85,.5]})),this.put(this.bro,-4.35,0,3.15,.3,this.rest(this.bro,r,{S:[.2,1,-.4],hy:-.4*Lt(r/1100)},2)),[M(-5.2,2,6.4),M(-2.3,1,1),M(-4.9,1.7,5.9),M(-2.6,.95,1.2)]}rogue_coin(t,e,r){let n=this.kid,a=this.bro,s=L(t,200,900),o=L(t,2100,2900);return this.put(n,-4.15,0,2.5,-.45,this.rest(n,r,{S:[nt(.2,.46,s),nt(.85,.9,s),-.2],sd:[0,0,1],hp:.3-.1*o,hy:nt(.2,-.75,o)})),this.put(a,-4.25,0,3.2,0,this.rest(a,r,{S:[.24,1.02,-.36],hp:-.2*o,hy:nt(-.2,.85,o)},2)),n.root.updateMatrixWorld(!0),this.coin.visible=!0,n.bone.Rhand.getWorldPosition(this.coin.position),this.coin.position.y+=.14,this.coin.scale.setScalar(.42),this.coin.rotation.y=r/700,this.folk.forEach((l,c)=>this.put(l,-5.6-c*.9,0,.3+.3*Lt(c*3),0,this.rest(l,r,{},c))),[M(-1.9,1.05,3.9),M(-4.05,.82,2.86),M(-2.35,.95,3.55),M(-4.05,.8,2.88)]}rogue_wall(t,e,r){let n=this.man,a=this.kid,s=L(t,250,2500),o=L(t,2300,3300);return n.root.scale.setScalar(pn),this.put(n,-1.75,1,8.6,0,{...n.model.rest,noShield:1,S:[.34,nt(1.05,1.95,s),-.3],H:[.34,nt(1.05,1.95,s),.3],lean:-.04,hp:-.34*s,sd:[0,1,-.3]}),n.bone.itemR.visible=!1,this.put(a,nt(-1.35,-.2,o),nt(2.05,3.66,s)+.54*o,8.6,0,this.rest(a,r,{S:[.3,nt(1.2,1.5,s),-.24],H:[.3,nt(1.2,1.5,s),.24],hp:-.2,fS:[.05+.1*Lt(t/240),.06,-.12],fH:[.02-.1*Lt(t/240),.06,.12],lean:.1+.25*o})),[M(-5.4,1.5,14.6),M(-1.1,2.6,8.7),M(-5,2.7,14),M(-.8,3.65,8.7)]}rogue_back(t,e,r){let n=Lr(0,t-200)*.00115,a=this.man;return a.root.scale.setScalar(pn),this.put(a,-3.2-n*.97,0,8.2-n*.32,Me-.3,{...a.model.rest,...Rr(n*2.7)}),this.put(this.kid,-.25,4.1,8.7,Me-.15,this.rest(this.kid,r,{dip:.24,lean:.3,S:[.42,.72,-.24],H:[.42,.72,.24],fS:[.1,0,-.16],fH:[-.16,0,.16],hp:-.1})),[M(3.4,6.6,10.3),M(-3.6,1.7,7.9),M(2.6,6.1,10),M(-4.8,1.3,7.6)]}rogue_alone(t,e,r){let n=this.man,a=this.kid,s=L(t,0,1700),o=L(t,1600,2700),l=Lt(r/640);n.root.scale.setScalar(pn);let c={...n.model.rest,...Rr(s*4.4,1-s*s),noShield:1,H:[.42,.9,.16],hp:.3},h={...n.model.rest,dip:.3,lean:.24+.012*l,hp:.3,S:[.3,1,-.36],H:[.62,1.16,.06],noShield:1,fS:[.26,0,-.14],fH:[-.3,.02,.12],toe:[0,-.7],hem:[0,5,0,0,0,0,1.12,.45,1.05]};this.put(n,2.4+1.5*s,0,4.9,0,qt(c,h,o)),n.bone.itemR.visible=!1,n.root.updateMatrixWorld(!0);let d=this.hood,u=L(t,2900,3700);d.root.scale.setScalar(Un*.84),this.put(d,0,0,0,.4,{...d.model.rest,hp:.5});let f=n.bone.Lhand.getWorldPosition(M(0,0,0));return d.root.position.set(f.x+.16*u,f.y-.62,f.z),this.put(a,5.35,0,5,Me,this.rest(a,r,{S:[nt(.2,.5,u),nt(.8,1.1,u),-.2],H:[nt(.2,.5,u),nt(.8,1.1,u),.2],hp:nt(-.24,.3,L(t,2100,3e3))})),[M(5.9,1.15,10.6),M(4.3,1.15,4.9),M(5.3,1.05,9.4),M(4.5,1,4.9)]}rogue_now(t,e,r){let n=this.you,a=1500,s=(t-500)%a/a,o=t>500&&s<.62?s/.62:-1,l=this.coin;return this.put(n,-4.5,0,6,.95,this.rest(n,r,{...n.model.rest,noShield:0,S:[.42,1.06+(o>=0&&o<.12?.12:0),-.2],sd:[.1,.2,1],hp:o>=0?-.3*Lt(Me*o):.1})),n.bone.itemR.visible=n.bone.itemL.visible=!1,n.root.updateMatrixWorld(!0),l.visible=!0,l.scale.setScalar(.5),n.bone.Rhand.getWorldPosition(l.position),l.position.y+=.13+(o>=0?1.15*4*o*(1-o):0),l.rotation.set(0,.6,o>=0?o*18:0),this.set={near:[l.position.x+.2,l.position.y,l.position.z+.5,"#ffd9a0",6]},[M(-2.3,1.4,1.5),M(-4.4,1.3,6),M(-2.5,1.35,2.2),M(-4.45,1.4,6)]}lit(t="#8f9aff",e=15){this.set={near:[.5,1.9,.3,t,e]}}pyro_one(t,e,r){let n=this.kid,a=L(t,1500,3300);return this.lit(),this.put(n,1.75-.3*a,0,.25,Me,this.rest(n,r,{S:[nt(.2,.52,a),nt(.8,1.2,a),-.12],hp:-.2,lean:.03+.1*a})),this.cold.draw(r,()=>1,0),[M(2.6,1.35,5.4),M(.6,1.2,0),M(1.9,1.25,4.2),M(.75,1.15,0)]}pyro_touch(t,e,r){let n=this.kid,a=L(t,200,1e3),s=L(t,1300,1550),o=t-1400,l=L(t,950,1300)*(1-s);this.lit("#8f9aff",15+26*L(t,900,1500)),this.cold.draw(r,()=>1-.5*s,.4*a),this.put(n,1.25,0,.1,0,this.rest(n,r,{S:[nt(-.1,.56,s),nt(1.1,1.24,s)+.2*l,-.2],H:[nt(-.1,.56,s),nt(1.1,1.24,s)+.2*l,.2],lean:.05-.14*l+.22*s,hp:-.05,fS:[.2*s,0,-.12],fH:[-.18*s,0,.12]}));for(let h=0;h<6;h++){let d=6.6+h*.85,u=Lr(4.4+h*.75,d+2-t*.0017),f=(h%3-1)*1.35+.3*Lt(h*5),g=this.beast(h,u,f,Me,r),_=o-260-h*130,m=oc(_/1500,0,1);g.root.updateMatrixWorld(!0),g.u.inv.value.copy(g.root.matrixWorld).invert(),g.u.burn.value=m,m>=1&&(g.root.visible=!1)}this.wave.spots.forEach((h,d)=>{let u=Lr(0,o*.0075-d*.2),f=ra(u,3.2+d*.65),g=f*.34;h[0]=1.8+f,h[1]=nt(.95,.05,ra(1,f/2.4)),h[2]=.1+g*(d*2%5/2-1),h[3]=.55+f*.24}),this.wave.draw(r*1.3,h=>L(o,h*30,180+h*50)*(1-.4*L(o,1800,3600)),.5);let c=[M(-2.1,2,2.9),M(3.4,.85,-.5),M(-1.7,1.85,2.7),M(3.8,.85,-.5)];return this.shake=o>0?.06*Lr(0,1-o/700):0,c}pyro_spread(t,e,r){let n=this.kid,a=L(t,1100,2e3),s=t*3e-4;return this.cold.draw(r,()=>1,.1),this.put(n,2.9+s,0,.3,Me,this.rest(n,r,{S:[nt(.3,.1,a),nt(1.1,1.52,a),-.3],H:[nt(.3,.1,a),nt(1.1,1.52,a),.3],hp:-.34,lean:-.05,...t>200?{fS:[.1*Lt(t/210),0,-.1],fH:[-.1*Lt(t/210),0,.1]}:{}})),[M(8.6,1.15,1.9),M(-4,2.5,.1),M(10.4,1.4,2.2),M(-4,3.5,.1)]}pyro_out(t,e,r){let n=t*.00115,a=-3.4+n;return this.carry(a,.15,0,n,r,.7),this.cold.draw(r,()=>.5,.1),this.shrine.visible=this.cold.root.visible=!1,[M(6.6,1,-1.5),M(a-.2,1.9,.1),M(6.2,1.05,-1.3),M(-3.4+this.len*.00115-.2,1.75,.1)]}pyro_now(t,e,r){let n=this.you,a=L(t,500,1600),s=Lt(r/640);this.put(n,1.5,0,.2,.25,this.rest(n,r,{...n.model.rest,H:[nt(.04,.5,a),nt(.9,1.06,a)+.01*s,.28],hp:.24*a,hy:.35*a,lean:.02})),n.root.updateMatrixWorld(!0);let o=n.bone.Lhand.getWorldPosition(M(0,0,0));return this.cold.root.visible=!1,this.ice.forEach((l,c)=>{let h=r/900+c*2.1;l.visible=a>0,l.scale.setScalar(Lr(.01,(.4-.08*c)*a)),l.position.set(o.x+.05+.15*Vn(h)*(c?1:0),o.y+.16+.05*Lt(r/400+c)+.06*c,o.z+.15*Lt(h)*(c?1:0)),l.rotation.y=h}),this.set={near:[o.x+.4,o.y+.3,o.z+.2,"#dff4ff",2.2*a],snow:1},[M(6,1.45,-1.9),M(1.2,1.35,.25),M(4.9,1.3,-1.35),M(1.4,1.25,.25)]}above(t){for(let e=0;e<3;e++){let r=-5.5+(t*.0014+e*3.1)%11;this.beast(e,r,(e-1)*.75,0,t*.8,"walk",this.cell.top)}}hide(t,e){let r=.008*Lt(t/37)+.006*Lt(t/23);this.put(this.kid,-.35,.1,.15,-.35,this.rest(this.kid,t,{dip:.33,lean:.34,S:[.44,1.02+r,-.14],H:[.44,1.02-r,.14],fS:[.24,0,-.13],fH:[.2,0,.13],hp:.2+r,x:r,...e}))}berserker_under(t,e,r){return this.above(t+1200),this.hide(r,{hp:nt(.3,-.15,L(t,1400,2200))}),[M(2.35,.95,1.45),M(-.4,.62,-.05),M(1.95,.8,1.25),M(-.4,.62,.05)]}berserker_hear(t,e,r){this.above(t+5200);let n=L(t,900,1500)*(1-L(t,2600,3200)),a=L(t,2600,3300);return this.hide(r,{hp:.12-.36*n+.3*a,hy:.4*Lt(t/700)*n,S:[nt(.44,.16,a),nt(1.02,1.5,a),-.28],H:[nt(.44,.16,a),nt(1.02,1.5,a),.28]}),[M(1.35,.72,.85),M(-.3,.6,.1),M(.95,.66,.68),M(-.3,.6,.12)]}berserker_boards(t,e,r){let n=L(t,500,1500),a=this.man,s=L(t,1500,2500),o=Lt(r/620);return this.cell.boards.forEach((l,c)=>{let h=[5,6,7].indexOf(c);if(h<0)return;let d=L(t,400+h*130,1300+h*130);l.position.y=1.42+.35*Lt(Me*d)+.06*d*(3-h),l.position.z=l.userData.z-(2.1+h*.05)*d}),a.root.scale.setScalar(pn),this.put(a,1.75,this.cell.top,-.1,Me,{...a.model.rest,noShield:1,dip:.3,lean:.42,hp:.3,S:[.3,.9,-.44],H:[nt(.4,.95,s),nt(.95,.5,s)+.01*o,.12],hem:[0,5,0,0,0,0,1.12,.45,1.05],fS:[.26,0,-.14],fH:[-.3,.02,.12]}),a.root.visible=t>350,this.hide(r,{hp:-.5*n,lean:.2,hy:.25*n,H:[nt(.44,.6,s),nt(1.02,1.35,s),.1]}),this.set={sun:.62,near:[.3,2.3,.4,"#ffd9a0",7*n]},[M(-2.3,.55,-.55),M(.6,1.25,.1),M(-2.2,.5,-.5),M(.7,1.55,.1)]}berserker_field(t,e,r){let n=t*.001,a=-1.6+n;return this.carry(a,0,0,n,r,.1),[M(a+1.6,1.75,6.6),M(a+.1,1.45,0),M(a+1,1.6,5.7),M(a+.1,1.45,0)]}berserker_now(t,e,r){let n=this.you,a=t-1300;return this.put(n,1,0,0,-.3,a>0&&a<1240?this.move(n,"cry",a/2):this.move(n,"idle",r)),this.shake=a>300&&a<1e3?.018:0,[M(4.7,.8,2.3),M(.9,1.25,0),M(3.9,.7,1.8),M(.9,1.3,0)]}lying(t,e){[[1.15,.75,1.5],[-.9,2.1,.4],[-1.2,-2,2.6],[2.6,-1.3,-.6],[3.9,1.9,2.2],[-3.9,1,1.1],[.9,-2.6,.2]].forEach(([r,n,a],s)=>{let o=this.folk[s],l=o.model.rest,c=s?0:e||0;this.put(o,r,.27,n,a,{...l,noShield:1,hp:.1,hy:.3*(s%3-1),S:[.06,.7+.25*(s%2),-.5],H:[.1,.62,.46],lean:0},Me/2-.06+.07*c)})}necro_quiet(t,e,r){this.lying(r);let n=t*8e-4,a=7.6-n,s=this.man;s.root.scale.setScalar(pn),this.put(s,a,0,.9,Me,{...s.model.rest,...Rr(n*2.7,.9),hp:.1,hy:.25*Lt(t/900)});let o=Lr(0,Lt(t/260));return this.put(this.kid,.35,0,1.5,Ir(.35,1.5,1.15,.75),this.kneel(r,o)),[M(11.6,2.7,3.4),M(1.2,1,.4),M(10.2,2.3,2.9),M(1,.95,.5)]}kneel(t,e){return this.rest(this.kid,t,{dip:.34,lean:.42,hp:.2,S:[.42+.14*e,.74,-.15],H:[.42+.14*e,.74,.15],fS:[-.16,0,-.1],fH:[-.2,0,.1],toe:[-.9,-.9]})}necro_wake(t,e,r){let n=L(t,2900,3500),a=(.5+.5*Lt(t/210))*(1-n);this.lying(r,a),this.put(this.kid,.35,0,1.5,Ir(.35,1.5,1.15,.75),{...this.kneel(r,a),hp:.2+.16*n});let s=L(t,1900,3e3),o=this.man;return o.root.scale.setScalar(pn),this.put(o,3.3-.6*s,0,.1+.15*s,Ir(2.7,.2,.35,1.5),{...o.model.rest,...Rr(s*2.4,1-s),hp:.34}),[M(.2,1.15,6.4),M(1.35,.9,1),M(.35,1,5.7),M(1.35,.95,1)]}necro_past(t,e,r){this.lying(r);let n=t*95e-5,a=2.4+n;return this.carry(a,.55,0,n,r,.5+.5*L(t,500,1400)),[M(a-4.9,1.45,3.3),M(a,1.15,.75),M(a-4.4,1.6,3.3),M(a+.2,1.25,.8)]}necro_now(t,e,r){let n=this.you,a=L(t,900,2600),s=n.model.moves.raise,o=t>500?this.move(n,"raise",ra(s.len*.55,(t-500)*.3)):this.move(n,"idle",r);return this.put(n,2.7,0,-2.2,Ir(2.7,-2.2,4.6,-4.4),o),this.dead.forEach((l,c)=>{let h=L(t,1100+c*700,2900+c*700);h>0&&this.put(l,3.75+c*1.5,-1.5*(1-h),-3.9-c*.3,Ir(3.75,-3.9,2.7,-2.2),{...$t(l.model.rest,l.model.moves.idle,r+c*300)})}),this.set={near:[4.3,.6,-3.5,"#7dff9a",16*a*(1+.1*Lt(r/90))]},[M(-1.2,1.9,-.2),M(3.6,.95,-3.4),M(-.5,1.75,-.6),M(3.7,.95,-3.4)]}hound(t,e,r,n={}){let a=t.model,s=$t(a.rest,a.moves[r],e),o=(l,...c)=>s[l]=s[l].map((h,d)=>h+(c[d]||0));return n.wag&&o("tail1",0,0,0,0,n.wag*Lt(e/70),22),n.bark&&(o("jaw",0,0,0,0,0,-26*n.bark),o("head",0,0,0,0,0,12*n.bark)),n.low&&o("neck",0,0,0,0,0,-14*n.low),n.up&&o("neck",0,0,0,0,0,16*n.up),s}barks(t,e=560){let r=t%e;return r<190?Lt(r/190*Me):0}tamer_home(t,e,r){let n=this.kid,a=Lt(r/230);return this.put(n,.45,0,.5,Ir(.45,.5,1.15,-.25),this.rest(n,r,{dip:.16,lean:.2,S:[.54,.98+.03*a,-.02+.07*a],H:[.3,.86,.3],hp:.2})),this.put(this.dog,1.2,0,-.32,Ir(1.2,-.32,.45,.5)+.05*Lt(r/400),this.hound(this.dog,r,"idle",{wag:24,up:1})),this.camp.draw(r),this.set={near:[1.95,.8,-1.4,"#ff9a4a",7]},[M(4.9,1.4,4),M(.85,.8,0),M(4.2,1.15,3.3),M(.85,.75,0)]}tamer_door(t,e,r){this.put(this.kid,-3.5,.08,-.62,.1,this.rest(this.kid,r,{dip:.16,lean:.14,S:[.34,.98,-.12],H:[.34,.98,.12]}));let n=this.barks(t);this.put(this.dog,-1.95+.05*n,.08,.05,0,this.hound(this.dog,r,"idle",{bark:n,low:1})),this.man.root.visible=!1;for(let a=0;a<7;a++){let s=Lr(.9+a*.75,6+a*1.3-t*.0015),o=(a%2?1:-1)*(.45+.3*(a%3))+.1;this.beast(a,s,o,Me,r*.7)}return this.camp.draw(r,()=>1),this.set={near:[.6,1.5,0,"#ff7a3a",16*L(t,200,1800)]},[M(-5.2,1.3,.55),M(0,.82,-.05),M(-4.7,1.15,.45),M(0,.8,0)]}tamer_one(t,e,r){let n=t*.00115,a=3.4+n;return this.carry(a,.1,0,n,r,.5+.5*L(t,500,1300)),this.set={near:[a-1.8,2.1,1.5,"#ffb080",9]},[M(a-3.3,1.95,1.75),M(a,1.55,.3),M(a-2.9,1.85,1.6),M(a,1.55,.3)]}tamer_bark(t,e,r){let n=this.barks(t,620)*(1-L(t,this.len-1100,this.len-700));this.put(this.dog,-1.75+.05*n,0,.05,0,this.hound(this.dog,r,"idle",{bark:n,low:1}));for(let a=0;a<7;a++){let s=(a%2?1:-1)*(.42+.3*(a>>1)),o=nt(3.3,1.95,L(t,0,this.len))+.3*(a%3===2?1:0);this.beast(a,-1.5+Vn(s)*o,Lt(s)*o,Ir(Vn(s),Lt(s),0,0),r*.55)}return this.set={near:[-2.2,1.3,.2,"#ffb45a",9]},[M(5,2.5,.3),M(-1.6,.75,.05),M(7.8,2.9,.35),M(-1.6,1,.05)]}tamer_now(t,e,r){let n=this.you,a=L(t,400,1100)*(1-L(t,2500,3200)),s=L(t,3e3,3800);return this.put(n,1.5,0,.5,Me-.2,this.rest(n,r,{...n.model.rest,H:[nt(.06,.36,a),nt(.86,1.48,a),nt(.42,.04,a)],hp:-.14*a+.25*s,hy:.25*Lt(t/800)*(1-a)})),n.bone.itemR.visible=!1,[M(-2.6,1.35,4.2),M(1.3,1.2,.6),M(-2,1.3,3.5),M(1.35,1.25,.55)]}twirl(t,e){let r=t/470,n=rn(Lt(r));return this.rest(e,t,{dip:.05-.05*n,lean:0,S:[.12*Vn(r),1.5+.16*Lt(r),-.42],H:[.12*Lt(r),1.5-.16*Lt(r),.42],fS:[.12*Lt(r),.05*Lr(0,Vn(r)),-.08],fH:[-.12*Lt(r),.05*Lr(0,-Vn(r)),.08],toe:[-.4,-.4],cloth:.1*Lt(r),hp:-.1,roll:.06*Lt(r)})}crowd(t,e=2.9){let r=[[0,-1.5],[.25,-.1],[0,1.45],[1.25,-2.3],[1.3,-.85],[1.35,.75],[1.2,2.3]];this.folk.forEach((n,a)=>{let[s,o]=r[a],l=.08+.15*rn(Lt(t/210+a*.5));this.put(n,e+s,0,o,Me+o*.12,this.rest(n,t,{S:[.46,1.14,-l],H:[.46,1.14,l],hp:-.14,hy:.06*Lt(t/800+a),y:.03*rn(Lt(t/420+a))},a))})}dancer_dance(t,e,r){this.crowd(r);let n=-r/620;return this.put(this.kid,.15+.35*Lt(r/900),this.place.deck,.5*Vn(r/900),n,this.twirl(r,this.kid)),this.set={near:[1.4,2.6,0,"#ffc98a",14]},[M(7.6,2.35,2.9),M(.4,1.5,0),M(6.3,2.05,2.1),M(.3,1.45,0)]}dancer_behind(t,e,r){this.crowd(r),this.put(this.kid,-.1,this.place.deck,-.15+.15*Lt(r/900),-r/620,this.twirl(r,this.kid));for(let n=0;n<6;n++){let a=13.5+n%3*1.1-t*.0011,s=-3.1+n*1.22;this.beast(n,a,s,Me,r*.6)}return this.set={near:[1.4,2.6,0,"#ffc98a",11],rear:[10.5-t*8e-4,1.2,.3,15*L(t,700,2600)]},[M(-3.1,2.55,1.15),M(5.4,1.25,-.1),M(-2.5,2.35,.85),M(6.2,1.2,0)]}dancer_off(t,e,r){let n=t*.00125,a=2.6+n;this.carry(a,.2,0,n,r,1),this.folk.forEach((s,o)=>{let l=t*(.0024+4e-4*(o%3)),c=o%2?1:-1,h=3.2+o%4*1.4,d=c*(1+.2*o+l*.28),u=-c*.3;this.put(s,h+l*.9,0,d,u,{...this.rest(s,r,{},o),...Rr(t/75+o,1.1),S:[.24,1.5+.1*Lt(t/90+o),-.4],H:[.24,1.5-.1*Lt(t/90+o),.4]})});for(let s=0;s<4;s++)this.beast(s,1-s*.9+t*.0012,(s%2?1:-1)*(2.3+.5*s),.1,r);return[M(a-3.7,2,2.3),M(a+.1,1.5,.35),M(a-3.1,1.85,2),M(a+.1,1.5,.4)]}dancer_empty(t,e,r){return this.rose&&(this.rose.visible=!0,this.rose.position.set(.5,this.place.deck+.09,.25),this.rose.rotation.set(.2,.5,.35)),this.set={near:[.9,1.7,.5,"#ffb070",5]},[M(3.6,1.6,2.2),M(.1,1.05,.1),M(2.9,1.45,1.75),M(.35,.95,.2)]}dancer_now(t,e,r){let n=this.you,a=n.model.moves,s=[a.sweep,a.slip,a.finale,a.swap],o=s.reduce((d,u)=>d+u.len+90,0),l=r*.5%o,c=0;for(;l>s[c].len+90;)l-=s[c++].len+90;this.put(n,.2+.2*Lt(r/900),this.place.deck,.2*Vn(r/900),-t/850,qt($t(n.model.rest,s[c],ra(l,s[c].len)),$t(n.model.rest,s[(c+1)%4],0),L(l,s[c].len-40,s[c].len+90)));let h=-.5+.7*e;return[M(5.6*Vn(h),2,5.6*Lt(-h)),M(.1,1.75,0),M(5*Vn(h),1.8,5*Lt(-h)),M(.1,1.75,0)]}vision(t,e,r){let n=this.man,a=this.king,s=oc((t-1200)/1700,0,1),o=L(t,2700,3600),l=Lt(r/640),c=L(t,3e3,3300)*(1-L(t,this.len-1300,this.len-900))*rn(Lt(r/110)),h={...n.model.rest,S:[.44,.86+.006*l,-.42],hp:nt(.3,-.04,o),lean:.06-.05*o};n.root.scale.setScalar(1),s<1&&(this.put(n,0,0,0,0,h),n.root.updateMatrixWorld(!0),this.burn.userData.u.inv.value.copy(n.root.matrixWorld).invert()),this.burn.userData.u.burn.value=s,s>.04&&(this.put(a,0,0,0,0,{...a.model.rest,...h,H:[.18,.8,.46],jaw2:a.model.rest.jaw2&&[0,-c,0,0,0,-3-13*c,1,1,1]}),a.root.scale.setScalar(s<1?.985:1));for(let d of this.eyes)d.scale.setScalar(.28+.5*L(t,2500,2800)*(1-L(t,2800,3800))),d.material.opacity=L(t,2300,2700);return this.set={near:[2.2,2.2,.8,"#b58cff",18*L(t,2300,2800)]},[M(8.4,1.15,1.5),M(0,1.75,0),M(5.5,.95,1),M(0,2.15,0)]}gate(t,e,r){let n=this.you,a=Lr(0,r-(this.t.dark-1e3)),s=ra(t,1500),o=Le+6.4-s*.0011-a*.0013,l=t<1500||a>0,c=L(t,1400,1650)*(1-L(a,0,200)),h=l||c<1?this.move(n,"walk",r*.42):null,d=this.move(n,"idle",r,{hp:-.12});return this.put(n,o,0,0,Me,h?qt(h,d,c):d),this.gateLight.intensity=7*L(t,700,2400)*(1+.12*Lt(r/110)),this.set={focus:M(Le+5,0,0)},[M(Le+12.4,1.75,3),M(Le,3.5,0),M(Le+8.6,1.35,1.5),M(Le,2.3,0)]}blaze(t,e,r){return t==="vision"||t==="gate"||this.id==="necro"||t==="post"||t==="home"||t==="dance"||t==="behind"||t==="now"||t==="one"||t==="touch"?0:t==="spread"?.15+.85*L(e,0,this.len*.85):t==="toll"?.55:this.id==="tamer"?0:r?t==="empty"?.8:.45:t==="out"?1:.95}picture(t){return this[t==="vision"||t==="gate"?t:this.id+"_"+t]}fade(t){return["vision","gate"].includes(this.cuts[t][0])?0:650}dress(t,e,r){this.man.bone.itemR.visible=!0;for(let o of[this.coin,this.rose,...this.ice||[]])o&&(o.visible=!1);let n=t!=="vision"&&t!=="gate",a=this.place,s=e==="below";for(let o of[this.shrine,this.cold,this.camp])o&&((o.root||o).visible=n&&!(o===this.camp&&!["home","door"].includes(t))&&!(o===this.shrine&&t==="now"));if(this.wave&&(this.wave.root.visible=t==="touch"),this.cell&&(this.cell.root.visible=s),this.leaves)for(let o of this.leaves)o.visible=n;this.burn.userData.u.burn.value=0,a.root.visible=n&&!s,a.set(r,r?t==="now"&&this.id==="dancer"?.5:.8:e==="raid"?.2:0),this.id==="necro"&&(a.left.visible=t==="now",a.whole.visible=!1),this.hall.visible=t==="vision",this.peak.visible=t==="gate"||this.id==="knight"&&n,this.trees.visible=this.way.visible=t==="gate"||t==="climb",this.earth.visible=t!=="vision"&&!s,this.earth.material.map=r&&n?this.ash:this.green,this.gateLight.intensity=0}veils(t){let e=this.t,r=(n,a,s)=>["#e8f0ff",t<n?L(t,n-a,n):1-L(t,n,n+s)];return[["#000",1-L(t,0,1100)],r(e.vision,700,1100),["#000",t<e.gate?L(t,e.gate-600,e.gate):1-L(t,e.gate,e.gate+800)],["#000",L(t,e.dark-200,e.dark+1e3)]].sort((n,a)=>a[1]-n[1])[0]}};var pc=.38,Pi=60,Ld=2,Nd="#14101b",mc=(i,t,e)=>new W(i,t,e);window.cubeCamera=i=>{let t=typeof OffscreenCanvas<"u",e=t?new OffscreenCanvas(4,4):document.createElement("canvas"),r=e.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!i});return r&&new uh(e,r,t)};var uh=class{constructor(t,e,r){let n=this.gl=new Oa({canvas:t,context:e,alpha:!0,antialias:!1});this.canvas=t,this.off=r,n.shadowMap.enabled=!0,n.shadowMap.type=ti,n.toneMapping=vr,n.autoClear=!1,this.scene=new hn,this.turn=new jt,this.fx=new qi,this.turn.add(this.fx.root),this.key=new An("#fff6e6",2.4),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.bias=-.001,this.key.shadow.normalBias=.02;let a=new An("#ffd9b0",.7),s=new dn("#c8c4ff",1.35);a.position.set(4,1,2);for(let l of[this.key,a,s])l.layers.enable(3);this.scene.add(this.turn,this.key,a,s),this.cam=new un(-1,1,1,-1,.1,40);let o=l=>new Xe(4,4,{type:lr,samples:l});this.rt=o(4),this.small=o(4),this.quad=new Dt(new pe(2,2),new cr({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},r:{value:new zt},edge:{value:new St(Nd)},mode:{value:0},n:{value:new zt},rim:{value:new St},rimA:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec2 r, n; uniform vec3 edge, rim; uniform float rimA; uniform int mode;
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
        }`})),this.quad.frustumCulled=!1,this.flat=new hn,this.flat.add(this.quad),this.flatCam=new un(-1,1,1,-1,0,1),this.mask=new he({colorWrite:!1}),this.ribbon=new he({vertexColors:!0,transparent:!0,side:jr,depthWrite:!1}),this.figs={}}fig(t){if(this.figs[t])return this.figs[t];let e=window.CUBE_MODELS[t],r=new Gr(e.kind,e.dim,e.joints);for(let n of e.parts)r.build(n,e.pal);return this.figs[t]=r}put(t,e,r){let n=this.quad.material.uniforms;n.t.value=t.texture,n.mode.value=e,r&&n.n.value.set(...r),this.gl.setRenderTarget(null),this.gl.render(this.flat,this.flatCam)}shoot(t,e,r,n,a,s,o,l,c,h){let{gl:d,turn:u,cam:f}=this,g=window.CUBE_MODELS[t],_=this.fig(t),m=g.moves&&g.moves[e],[p,w,R,b]=o;this.shown!==_&&(this.shown&&u.remove(this.shown.root),u.add(_.root),this.shown=_);let S=Math.max(1,a/Pi/3.2);this.size!==S&&(this.size=S,this.key.position.set(-1.6,5,4).multiplyScalar(S),Object.assign(this.key.shadow.camera,{left:-2*S,right:2*S,top:2.4*S,bottom:-2*S,far:20*S}),this.key.shadow.camera.updateProjectionMatrix()),Object.assign(f,{left:(p-a/2)/Pi,right:(p+R-a/2)/Pi,top:(a/2-w)/Pi,bottom:(a/2-w-b)/Pi}),f.updateProjectionMatrix();let v=mc(0,Math.cos(pc),-Math.sin(pc)),E=v.clone().multiplyScalar((a/2-s)/Pi);f.up.copy(v),f.position.copy(E).add(mc(0,Math.sin(pc),Math.cos(pc)).multiplyScalar(14)),f.lookAt(E),f.updateMatrixWorld(),_.root.rotation.z=h?Math.PI/2:0,_.root.position.set(h?.8:0,h?.2:0,0),u.rotation.y=-n,u.updateMatrixWorld(!0);let y=P=>{let U=m?$t(g.rest,m,P):g.rest;_.pose(U),_.scroll=/^use_(map|flame|blink)$/.test(e);for(let C of g.parts)C.use&&(_.mesh[C.id].visible=C.use.includes(e));for(let C of g.parts)C.mail&&(_.mesh[C.id].visible=e!=="bonearm"||U.bones>.5)};g.rest&&y(r),this.fx.draw(m&&m.fx,r,_,y,()=>G0(_,g.reach));let A=this.fx.look,I=this.quad.material.uniforms;if(hr.mix.value=A.tint?A.tint.mix:0,A.tint&&(hr.lo.value.set(A.tint.lo),hr.hi.value.set(A.tint.hi)),I.rimA.value=A.rim?A.rim.a:0,I.rim.value.set(A.rim?A.rim.col:Nd),I.r.value.set(.95*ot*Pi/R,.95*ot*Pi/b),(this.W!==l||this.H!==c)&&(d.setSize(this.W=l,this.H=c,!1),this.rt.setSize(l*Ld,c*Ld)),d.setRenderTarget(null),d.setClearColor(0,0),d.clear(),f.layers.set(0),d.shadowMap.autoUpdate=!0,this.pass(this.rt,this.scene),this.put(this.rt,0),d.shadowMap.autoUpdate=!1,this.fx.busy){let P=[za,this.fx.litMat];P.forEach(U=>U.colorWrite=!1),f.layers.enable(3),this.pass(this.rt,this.scene),P.forEach(U=>U.colorWrite=!0),this.put(this.rt,1)}if(m&&m.trail&&this.trail(g,_,m,r,R,b),this.off)return this.canvas.transferToImageBitmap();let D=document.createElement("canvas");return D.width=l,D.height=c,D.getContext("2d").drawImage(this.canvas,0,0),D}pass(t,e){this.gl.setRenderTarget(t),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(e,this.cam)}trail(t,e,r,n,a,s){let{joint:o,a:l,b:c,t:[h,d]}=r.trail;if(n<=h||n>=d)return;let u=60,f=40,g=[],_=[],m=[],p=Math.min(1,(d-n)/(d-h-40))**1.3,w=Math.max(h,Math.max(h,Math.min(n,h+60)-u)+(n-h)*.15),R=e.bone[o],b=this.turn.matrixWorld.clone().invert();for(let I=0;I<=f;I++){let D=I/f;e.pose($t(t.rest,r,w+(Math.min(n,w+u*1.4)-w)*D)),e.root.updateMatrixWorld(!0);let P=R.localToWorld(mc(0,l*ot,0)).applyMatrix4(b),U=R.localToWorld(mc(0,c*ot,0)).applyMatrix4(b),C=P.clone().lerp(U,(.25+.75*D)*.8),N=Math.min(1,p*1.7)*Math.min(1,D*2.2);g.push(P.x,P.y,P.z,C.x,C.y,C.z),_.push(1,1,1,N,.6,.78,1,N*.85),I<f&&m.push(I*2,I*2+1,I*2+2,I*2+1,I*2+3,I*2+2)}let S=new _e;S.setAttribute("position",new Ye(g,3)),S.setAttribute("color",new Ye(_,4)),S.setIndex(m);let v=new Dt(S,this.ribbon),E=new jt,y=new hn;E.rotation.copy(this.turn.rotation),E.add(v),y.add(E),e.pose($t(t.rest,r,n));let A=[Math.round(a/3),Math.round(s/3)];this.small.setSize(...A),this.scene.overrideMaterial=this.mask,this.cam.layers.set(0),this.pass(this.small,this.scene),this.scene.overrideMaterial=null,this.gl.render(y,this.cam),this.put(this.small,2,A),S.dispose()}time(t){let e=this.gl.getContext(),r=()=>{let n=performance.now();return this.shoot(t,"idle",0,.74,240,36,[40,30,170,200],170,200),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),performance.now()-n};return r(),r(),Math.min(r(),r(),r())}};})();
