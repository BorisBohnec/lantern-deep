(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var al=0,A0=1,sl=2;var on=1,ol=2,Ti=3,Tn=0,Qe=1,pr=2,Gr=0,Ai=1,cn=2,R0=3,C0=4,cl=5;var Hn=100,ll=101,hl=102,ul=103,dl=104,fl=200,pl=201,ml=202,gl=203,B0=204,I0=205,_l=206,yl=207,xl=208,bl=209,vl=210,Ml=211,Sl=212,wl=213,El=214,ss=0,os=1,cs=2,_i=3,ls=4,hs=5,us=6,ds=7,Us=0,Tl=1,Al=2,tr=0,P0=1,N0=2,L0=3,D0=4,U0=5,F0=6,O0=7;var z0=300,An=301,Wn=302,Fs=303,Os=304,pa=306,yi=1e3,Nr=1001,fs=1002,ve=1003,Rl=1004;var ma=1005;var ze=1006,zs=1007;var Hr=1008;var ar=1009,k0=1010,V0=1011,Ri=1012,ks=1013,hr=1014,mr=1015,er=1016,Vs=1017,Gs=1018,Ci=1020,G0=35902,H0=35899,W0=1021,q0=1022,gr=1023,Lr=1026,Rn=1027,Hs=1028,Ws=1029,Cn=1030,qs=1031;var Ys=1033,ga=33776,_a=33777,ya=33778,xa=33779,js=35840,Xs=35841,Zs=35842,Js=35843,$s=36196,Ks=37492,Qs=37496,to=37488,eo=37489,ba=37490,ro=37491,no=37808,io=37809,ao=37810,so=37811,oo=37812,co=37813,lo=37814,ho=37815,uo=37816,fo=37817,po=37818,mo=37819,go=37820,_o=37821,yo=36492,xo=36494,bo=36495,vo=36283,Mo=36284,va=36285,So=36286;var ji=2300,ps=2301,is=2302,_0=2303,y0=2400,x0=2401,b0=2402;var Cl=3200;var wo=0,Bl=1,ln="",Le="srgb",Xi="srgb-linear",Zi="linear",re="srgb";var as=7680;var Il=519,Pl=512,Nl=513,Ll=514,Eo=515,Dl=516,Ul=517,To=518,Fl=519,Y0=35044;var j0="300 es",wr=2e3,xi=2001;function Oh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function zh(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ji(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ol(){let n=Ji("canvas");return n.style.display="block",n}var Pc={},bi=null;function $i(...n){let t="THREE."+n.shift();bi?bi("log",t,...n):console.log(t,...n)}function zl(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ut(...n){n=zl(n);let t="THREE."+n.shift();if(bi)bi("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Dt(...n){n=zl(n);let t="THREE."+n.shift();if(bi)bi("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function zn(...n){let t=n.join(" ");t in Pc||(Pc[t]=!0,Ut(...n))}function kl(n,t,e){return new Promise(function(r,i){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:r()}}setTimeout(a,e)})}var Vl={[ss]:os,[cs]:us,[ls]:ds,[_i]:hs,[os]:ss,[us]:cs,[ds]:ls,[hs]:_i},Dr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(e)===-1&&r[t].push(e)}hasEventListener(t,e){let r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(e)!==-1}removeEventListener(t,e){let r=this._listeners;if(r===void 0)return;let i=r[t];if(i!==void 0){let a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let r=e[t.type];if(r!==void 0){t.target=this;let i=r.slice(0);for(let a=0,s=i.length;a<s;a++)i[a].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jo=Math.PI/180,Ki=180/Math.PI;function xn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[r&255]+We[r>>8&255]+We[r>>16&255]+We[r>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function kh(n,t){return(n%t+t)%t}function Xo(n,t,e){return(1-e)*n+e*t}function Pr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function oe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var K0=class K0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,r=this.y,i=t.elements;return this.x=i[0]*e+i[3]*r+i[6],this.y=i[1]*e+i[4]*r+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar($t(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos($t(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y;return e*e+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let r=Math.cos(e),i=Math.sin(e),a=this.x-t.x,s=this.y-t.y;return this.x=a*r-s*i+t.x,this.y=a*i+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};K0.prototype.isVector2=!0;var Ot=K0,Se=class{constructor(t=0,e=0,r=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=i}static slerpFlat(t,e,r,i,a,s,o){let l=r[i+0],c=r[i+1],h=r[i+2],d=r[i+3],u=a[s+0],p=a[s+1],g=a[s+2],x=a[s+3];if(d!==x||l!==u||c!==p||h!==g){let f=l*u+c*p+h*g+d*x;f<0&&(u=-u,p=-p,g=-g,x=-x,f=-f);let m=1-o;if(f<.9995){let S=Math.acos(f),E=Math.sin(S);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E,l=l*m+u*o,c=c*m+p*o,h=h*m+g*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+g*o,d=d*m+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,r,i,a,s){let o=r[i],l=r[i+1],c=r[i+2],h=r[i+3],d=a[s],u=a[s+1],p=a[s+2],g=a[s+3];return t[e]=o*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-o*p,t[e+2]=c*g+h*p+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,i){return this._x=t,this._y=e,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let r=t._x,i=t._y,a=t._z,s=t._order,o=Math.cos,l=Math.sin,c=o(r/2),h=o(i/2),d=o(a/2),u=l(r/2),p=l(i/2),g=l(a/2);switch(s){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let r=e/2,i=Math.sin(r);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,r=e[0],i=e[4],a=e[8],s=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=r+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-i)*p}else if(r>o&&r>d){let p=2*Math.sqrt(1+r-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+s)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-r-d);this._w=(a-c)/p,this._x=(i+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-r-o);this._w=(s-i)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let r=this.angleTo(t);if(r===0)return this;let i=Math.min(1,e/r);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let r=t._x,i=t._y,a=t._z,s=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=r*h+s*o+i*c-a*l,this._y=i*h+s*l+a*o-r*c,this._z=a*h+s*c+r*l-i*o,this._w=s*h-r*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){let r=t._x,i=t._y,a=t._z,s=t._w,o=this.dot(t);o<0&&(r=-r,i=-i,a=-a,s=-s,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+r*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+s*e,this._onChangeCallback()}else this._x=this._x*l+r*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+s*e,this.normalize();return this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q0=class Q0{constructor(t=0,e=0,r=0){this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,r=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*r+a[6]*i,this.y=a[1]*e+a[4]*r+a[7]*i,this.z=a[2]*e+a[5]*r+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,r=this.y,i=this.z,a=t.elements,s=1/(a[3]*e+a[7]*r+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*r+a[8]*i+a[12])*s,this.y=(a[1]*e+a[5]*r+a[9]*i+a[13])*s,this.z=(a[2]*e+a[6]*r+a[10]*i+a[14])*s,this}applyQuaternion(t){let e=this.x,r=this.y,i=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*i-o*r),h=2*(o*e-a*i),d=2*(a*r-s*e);return this.x=e+l*c+s*d-o*h,this.y=r+l*h+o*c-a*d,this.z=i+l*d+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,r=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*r+a[8]*i,this.y=a[1]*e+a[5]*r+a[9]*i,this.z=a[2]*e+a[6]*r+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar($t(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let r=t.x,i=t.y,a=t.z,s=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*s-r*l,this.z=r*o-i*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos($t(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y,i=this.z-t.z;return e*e+r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){let i=Math.sin(e)*t;return this.x=i*Math.sin(r),this.y=Math.cos(e)*t,this.z=i*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Q0.prototype.isVector3=!0;var F=Q0,Zo=new F,Nc=new Se,tc=class tc{constructor(t,e,r,i,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,i,a,s,o,l,c)}set(t,e,r,i,a,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,i=e.elements,a=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],d=r[7],u=r[2],p=r[5],g=r[8],x=i[0],f=i[3],m=i[6],S=i[1],E=i[4],v=i[7],w=i[2],M=i[5],R=i[8];return a[0]=s*x+o*S+l*w,a[3]=s*f+o*E+l*M,a[6]=s*m+o*v+l*R,a[1]=c*x+h*S+d*w,a[4]=c*f+h*E+d*M,a[7]=c*m+h*v+d*R,a[2]=u*x+p*S+g*w,a[5]=u*f+p*E+g*M,a[8]=u*m+p*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*s*h-e*o*c-r*a*h+r*o*l+i*a*c-i*s*l}invert(){let t=this.elements,e=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,u=o*l-h*a,p=c*a-s*l,g=e*d+r*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(i*c-h*r)*x,t[2]=(o*r-i*s)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*a-o*e)*x,t[6]=p*x,t[7]=(r*l-c*e)*x,t[8]=(s*e-r*a)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,i,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-i*c,i*l,-i*(-c*s+l*o)+o+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jo.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jo.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,r=t.elements;for(let i=0;i<9;i++)if(e[i]!==r[i])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tc.prototype.isMatrix3=!0;var zt=tc,Jo=new zt,Lc=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vh(){let n={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(i,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===re&&(i.r=rn(i.r),i.g=rn(i.g),i.b=rn(i.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===re&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ln?Zi:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,s){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return zn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return zn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[Xi]:{primaries:t,whitePoint:r,transfer:Zi,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:r,transfer:re,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),n}var Jt=Vh();function rn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Kn,ms=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{Kn===void 0&&(Kn=Ji("canvas")),Kn.width=t.width,Kn.height=t.height;let i=Kn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),r=Kn}return r.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ji("canvas");e.width=t.width,e.height=t.height;let r=e.getContext("2d");r.drawImage(t,0,0,t.width,t.height);let i=r.getImageData(0,0,t.width,t.height),a=i.data;for(let s=0;s<a.length;s++)a[s]=rn(a[s]/255)*255;return r.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let r=0;r<e.length;r++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[r]=Math.floor(rn(e[r]/255)*255):e[r]=rn(e[r]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gh=0,vi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=xn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?a.push($o(i[s].image)):a.push($o(i[s]))}else a=$o(i);r.url=a}return e||(t.images[this.uuid]=r),r}};function $o(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ms.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Hh=0,Ko=new F,$e=class n extends Dr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,r=Nr,i=Nr,a=ze,s=Hr,o=gr,l=ar,c=n.DEFAULT_ANISOTROPY,h=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=xn(),this.name="",this.source=new vi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ko).x}get height(){return this.source.getSize(Ko).y}get depth(){return this.source.getSize(Ko).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let r=t[e];if(r===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&r&&i.isVector2&&r.isVector2||i&&r&&i.isVector3&&r.isVector3||i&&r&&i.isMatrix3&&r.isMatrix3?i.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),e||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==z0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case Nr:t.x=t.x<0?0:1;break;case fs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case Nr:t.y=t.y<0?0:1;break;case fs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=z0;$e.DEFAULT_ANISOTROPY=1;var ec=class ec{constructor(t=0,e=0,r=0,i=1){this.x=t,this.y=e,this.z=r,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,r,i){return this.x=t,this.y=e,this.z=r,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,r=this.y,i=this.z,a=this.w,s=t.elements;return this.x=s[0]*e+s[4]*r+s[8]*i+s[12]*a,this.y=s[1]*e+s[5]*r+s[9]*i+s[13]*a,this.z=s[2]*e+s[6]*r+s[10]*i+s[14]*a,this.w=s[3]*e+s[7]*r+s[11]*i+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,r,i,a,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,v=(p+1)/2,w=(m+1)/2,M=(h+u)/4,R=(d+x)/4,y=(g+f)/4;return E>v&&E>w?E<.01?(r=0,i=.707106781,a=.707106781):(r=Math.sqrt(E),i=M/r,a=R/r):v>w?v<.01?(r=.707106781,i=0,a=.707106781):(i=Math.sqrt(v),r=M/i,a=y/i):w<.01?(r=.707106781,i=.707106781,a=0):(a=Math.sqrt(w),r=R/a,i=y/a),this.set(r,i,a,e),this}let S=Math.sqrt((f-g)*(f-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(f-g)/S,this.y=(d-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar($t(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this.w=t.w+(e.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ec.prototype.isVector4=!0;var _e=ec,gs=class extends Dr{constructor(t=1,e=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=r.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:r.depth},a=new $e(i),s=r.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,r=1){if(this.width!==t||this.height!==e||this.depth!==r){this.width=t,this.height=e,this.depth=r;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=r,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,r=t.textures.length;e<r;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new vi(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fe=class extends gs{constructor(t=1,e=1,r={}){super(t,e,r),this.isWebGLRenderTarget=!0}},Qi=class extends $e{constructor(t=null,e=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:r,depth:i},this.magFilter=ve,this.minFilter=ve,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _s=class extends $e{constructor(t=null,e=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:r,depth:i},this.magFilter=ve,this.minFilter=ve,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ds=class Ds{constructor(t,e,r,i,a,s,o,l,c,h,d,u,p,g,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,r,i,a,s,o,l,c,h,d,u,p,g,x,f)}set(t,e,r,i,a,s,o,l,c,h,d,u,p,g,x,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=r,m[12]=i,m[1]=a,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ds().fromArray(this.elements)}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],e[9]=r[9],e[10]=r[10],e[11]=r[11],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],this}copyPosition(t){let e=this.elements,r=t.elements;return e[12]=r[12],e[13]=r[13],e[14]=r[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,r){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,e,r){return this.set(t.x,e.x,r.x,0,t.y,e.y,r.y,0,t.z,e.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,r=t.elements,i=1/Qn.setFromMatrixColumn(t,0).length(),a=1/Qn.setFromMatrixColumn(t,1).length(),s=1/Qn.setFromMatrixColumn(t,2).length();return e[0]=r[0]*i,e[1]=r[1]*i,e[2]=r[2]*i,e[3]=0,e[4]=r[4]*a,e[5]=r[5]*a,e[6]=r[6]*a,e[7]=0,e[8]=r[8]*s,e[9]=r[9]*s,e[10]=r[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,r=t.x,i=t.y,a=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let u=s*h,p=s*d,g=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+p*c,e[10]=s*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u+x*o,e[4]=g*o-p,e[8]=s*c,e[1]=s*d,e[5]=s*h,e[9]=-o,e[2]=p*o-g,e[6]=x+u*o,e[10]=s*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u-x*o,e[4]=-s*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=s*h,e[9]=x-u*o,e[2]=-s*c,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){let u=s*h,p=s*d,g=o*h,x=o*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){let u=s*l,p=s*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+p,e[1]=d,e[5]=s*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=s*l,p=s*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=s*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wh,t,qh)}lookAt(t,e,r){let i=this.elements;return or.subVectors(t,e),or.lengthSq()===0&&(or.z=1),or.normalize(),pn.crossVectors(r,or),pn.lengthSq()===0&&(Math.abs(r.z)===1?or.x+=1e-4:or.z+=1e-4,or.normalize(),pn.crossVectors(r,or)),pn.normalize(),Na.crossVectors(or,pn),i[0]=pn.x,i[4]=Na.x,i[8]=or.x,i[1]=pn.y,i[5]=Na.y,i[9]=or.y,i[2]=pn.z,i[6]=Na.z,i[10]=or.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,i=e.elements,a=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],d=r[5],u=r[9],p=r[13],g=r[2],x=r[6],f=r[10],m=r[14],S=r[3],E=r[7],v=r[11],w=r[15],M=i[0],R=i[4],y=i[8],T=i[12],C=i[1],L=i[5],P=i[9],O=i[13],B=i[2],k=i[6],X=i[10],Z=i[14],et=i[3],j=i[7],z=i[11],W=i[15];return a[0]=s*M+o*C+l*B+c*et,a[4]=s*R+o*L+l*k+c*j,a[8]=s*y+o*P+l*X+c*z,a[12]=s*T+o*O+l*Z+c*W,a[1]=h*M+d*C+u*B+p*et,a[5]=h*R+d*L+u*k+p*j,a[9]=h*y+d*P+u*X+p*z,a[13]=h*T+d*O+u*Z+p*W,a[2]=g*M+x*C+f*B+m*et,a[6]=g*R+x*L+f*k+m*j,a[10]=g*y+x*P+f*X+m*z,a[14]=g*T+x*O+f*Z+m*W,a[3]=S*M+E*C+v*B+w*et,a[7]=S*R+E*L+v*k+w*j,a[11]=S*y+E*P+v*X+w*z,a[15]=S*T+E*O+v*Z+w*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[4],i=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],x=t[7],f=t[11],m=t[15],S=l*p-c*u,E=o*p-c*d,v=o*u-l*d,w=s*p-c*h,M=s*u-l*h,R=s*d-o*h;return e*(x*S-f*E+m*v)-r*(g*S-f*w+m*M)+i*(g*E-x*w+m*R)-a*(g*v-x*M+f*R)}determinantAffine(){let t=this.elements,e=t[0],r=t[4],i=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(s*h-o*c)-r*(a*h-o*l)+i*(a*c-s*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,r){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=r),this}invert(){let t=this.elements,e=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],x=t[13],f=t[14],m=t[15],S=e*o-r*s,E=e*l-i*s,v=e*c-a*s,w=r*l-i*o,M=r*c-a*o,R=i*c-a*l,y=h*x-d*g,T=h*f-u*g,C=h*m-p*g,L=d*f-u*x,P=d*m-p*x,O=u*m-p*f,B=S*O-E*P+v*L+w*C-M*T+R*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return t[0]=(o*O-l*P+c*L)*k,t[1]=(i*P-r*O-a*L)*k,t[2]=(x*R-f*M+m*w)*k,t[3]=(u*M-d*R-p*w)*k,t[4]=(l*C-s*O-c*T)*k,t[5]=(e*O-i*C+a*T)*k,t[6]=(f*v-g*R-m*E)*k,t[7]=(h*R-u*v+p*E)*k,t[8]=(s*P-o*C+c*y)*k,t[9]=(r*C-e*P-a*y)*k,t[10]=(g*M-x*v+m*S)*k,t[11]=(d*v-h*M-p*S)*k,t[12]=(o*T-s*L-l*y)*k,t[13]=(e*L-r*T+i*y)*k,t[14]=(x*E-g*w-f*S)*k,t[15]=(h*w-d*E+u*S)*k,this}scale(t){let e=this.elements,r=t.x,i=t.y,a=t.z;return e[0]*=r,e[4]*=i,e[8]*=a,e[1]*=r,e[5]*=i,e[9]*=a,e[2]*=r,e[6]*=i,e[10]*=a,e[3]*=r,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,r,i))}makeTranslation(t,e,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,r,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,e,-r,0,0,r,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,0,r,0,0,1,0,0,-r,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,0,r,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let r=Math.cos(e),i=Math.sin(e),a=1-r,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+r,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+r,h*l-i*s,0,c*l-i*o,h*l+i*s,a*l*l+r,0,0,0,0,1),this}makeScale(t,e,r){return this.set(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,e,r,i,a,s){return this.set(1,r,a,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,r){let i=this.elements,a=e._x,s=e._y,o=e._z,l=e._w,c=a+a,h=s+s,d=o+o,u=a*c,p=a*h,g=a*d,x=s*h,f=s*d,m=o*d,S=l*c,E=l*h,v=l*d,w=r.x,M=r.y,R=r.z;return i[0]=(1-(x+m))*w,i[1]=(p+v)*w,i[2]=(g-E)*w,i[3]=0,i[4]=(p-v)*M,i[5]=(1-(u+m))*M,i[6]=(f+S)*M,i[7]=0,i[8]=(g+E)*R,i[9]=(f-S)*R,i[10]=(1-(u+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,r){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let a=this.determinantAffine();if(a===0)return r.set(1,1,1),e.identity(),this;let s=Qn.set(i[0],i[1],i[2]).length(),o=Qn.set(i[4],i[5],i[6]).length(),l=Qn.set(i[8],i[9],i[10]).length();a<0&&(s=-s),br.copy(this);let c=1/s,h=1/o,d=1/l;return br.elements[0]*=c,br.elements[1]*=c,br.elements[2]*=c,br.elements[4]*=h,br.elements[5]*=h,br.elements[6]*=h,br.elements[8]*=d,br.elements[9]*=d,br.elements[10]*=d,e.setFromRotationMatrix(br),r.x=s,r.y=o,r.z=l,this}makePerspective(t,e,r,i,a,s,o=wr,l=!1){let c=this.elements,h=2*a/(e-t),d=2*a/(r-i),u=(e+t)/(e-t),p=(r+i)/(r-i),g,x;if(l)g=a/(s-a),x=s*a/(s-a);else if(o===wr)g=-(s+a)/(s-a),x=-2*s*a/(s-a);else if(o===xi)g=-s/(s-a),x=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,r,i,a,s,o=wr,l=!1){let c=this.elements,h=2/(e-t),d=2/(r-i),u=-(e+t)/(e-t),p=-(r+i)/(r-i),g,x;if(l)g=1/(s-a),x=s/(s-a);else if(o===wr)g=-2/(s-a),x=-(s+a)/(s-a);else if(o===xi)g=-1/(s-a),x=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,r=t.elements;for(let i=0;i<16;i++)if(e[i]!==r[i])return!1;return!0}fromArray(t,e=0){for(let r=0;r<16;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t[e+9]=r[9],t[e+10]=r[10],t[e+11]=r[11],t[e+12]=r[12],t[e+13]=r[13],t[e+14]=r[14],t[e+15]=r[15],t}};Ds.prototype.isMatrix4=!0;var qt=Ds,Qn=new F,br=new qt,Wh=new F(0,0,0),qh=new F(1,1,1),pn=new F,Na=new F,or=new F,Uc=new qt,Fc=new Se,Er=class n{constructor(t=0,e=0,r=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=r,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,r,i=this._order){return this._x=t,this._y=e,this._z=r,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,r=!0){let i=t.elements,a=i[0],s=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$t(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,r){return Uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uc,e,r)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yh=0,Oc=new F,ti=new Se,Jr=new qt,La=new F,Oi=new F,jh=new F,Xh=new Se,zc=new F(1,0,0),kc=new F(0,1,0),Vc=new F(0,0,1),Gc={type:"added"},Zh={type:"removed"},ei={type:"childadded",child:null},Qo={type:"childremoved",child:null},Ae=class n extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Er,r=new Se,i=new F(1,1,1);function a(){r.setFromEuler(e,!1)}function s(){e.setFromQuaternion(r,void 0,!1)}e._onChange(a),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new zt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ti.setFromAxisAngle(t,e),this.quaternion.multiply(ti),this}rotateOnWorldAxis(t,e){return ti.setFromAxisAngle(t,e),this.quaternion.premultiply(ti),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(kc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return Oc.copy(t).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(kc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jr.copy(this.matrixWorld).invert())}lookAt(t,e,r){t.isVector3?La.copy(t):La.set(t,e,r);let i=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jr.lookAt(Oi,La,this.up):Jr.lookAt(La,Oi,this.up),this.quaternion.setFromRotationMatrix(Jr),i&&(Jr.extractRotation(i.matrixWorld),ti.setFromRotationMatrix(Jr),this.quaternion.premultiply(ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gc),ei.child=t,this.dispatchEvent(ei),ei.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zh),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gc),ei.child=t,this.dispatchEvent(ei),ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let r=0,i=this.children.length;r<i;r++){let s=this.children[r].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,r=[]){this[t]===e&&r.push(this);let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].getObjectsByProperty(t,e,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,t,jh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,Xh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let r=0,i=e.length;r<i;r++)e[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let r=0,i=e.length;r<i;r++)e[r].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,r=t.y,i=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*r-a[8]*i,a[13]+=r-a[1]*e-a[5]*r-a[9]*i,a[14]+=i-a[2]*e-a[6]*r-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let r=0,i=e.length;r<i;r++)e[r].updateMatrixWorld(t)}updateWorldMatrix(t,e,r=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),e===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let e=t===void 0||typeof t=="string",r={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),u=s(t.skeletons),p=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=i,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let r=0;r<t.children.length;r++){let i=t.children[r];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ae.DEFAULT_UP=new F(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var be=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jh={type:"move"},Mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let r of t.hand.values())this._getHandJoint(e,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,r){let i=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){s=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,r),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,r),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jh)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let r=new be;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[e.jointName]=r,t.add(r)}return t.joints[e.jointName]}},Gl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},Da={h:0,s:0,l:0};function t0(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var It=class{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,r,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=r,Jt.colorSpaceToWorking(this,i),this}setHSL(t,e,r,i=Jt.workingColorSpace){if(t=kh(t,1),e=$t(e,0,1),r=$t(r,0,1),e===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+e):r+e-r*e,s=2*r-a;this.r=t0(s,a,t+1/3),this.g=t0(s,a,t),this.b=t0(s,a,t-1/3)}return Jt.colorSpaceToWorking(this,i),this}setStyle(t,e=Le){function r(a){a!==void 0&&parseFloat(a)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=i[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(a,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let r=Gl[t.toLowerCase()];return r!==void 0?this.setHex(r,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rn(t.r),this.g=rn(t.g),this.b=rn(t.b),this}copyLinearToSRGB(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Jt.workingToColorSpace(qe.copy(this),t),Math.round($t(qe.r*255,0,255))*65536+Math.round($t(qe.g*255,0,255))*256+Math.round($t(qe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(qe.copy(this),e);let r=qe.r,i=qe.g,a=qe.b,s=Math.max(r,i,a),o=Math.min(r,i,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let d=s-o;switch(c=h<=.5?d/(s+o):d/(2-s-o),s){case r:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-r)/d+2;break;case a:l=(r-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Le){Jt.workingToColorSpace(qe.copy(this),t);let e=qe.r,r=qe.g,i=qe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(t,e,r){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(mn),t.getHSL(Da);let r=Xo(mn.h,Da.h,e),i=Xo(mn.s,Da.s,e),a=Xo(mn.l,Da.l,e);return this.setHSL(r,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,r=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*r+a[6]*i,this.g=a[1]*e+a[4]*r+a[7]*i,this.b=a[2]*e+a[5]*r+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new It;It.NAMES=Gl;var ea=class n{constructor(t,e=1,r=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=r}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ur=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vr=new F,$r=new F,e0=new F,Kr=new F,ri=new F,ni=new F,Hc=new F,r0=new F,n0=new F,i0=new F,a0=new _e,s0=new _e,o0=new _e,en=class n{constructor(t=new F,e=new F,r=new F){this.a=t,this.b=e,this.c=r}static getNormal(t,e,r,i){i.subVectors(r,e),vr.subVectors(t,e),i.cross(vr);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,r,i,a){vr.subVectors(i,e),$r.subVectors(r,e),e0.subVectors(t,e);let s=vr.dot(vr),o=vr.dot($r),l=vr.dot(e0),c=$r.dot($r),h=$r.dot(e0),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(s*h-o*l)*u;return a.set(1-p-g,g,p)}static containsPoint(t,e,r,i){return this.getBarycoord(t,e,r,i,Kr)===null?!1:Kr.x>=0&&Kr.y>=0&&Kr.x+Kr.y<=1}static getInterpolation(t,e,r,i,a,s,o,l){return this.getBarycoord(t,e,r,i,Kr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Kr.x),l.addScaledVector(s,Kr.y),l.addScaledVector(o,Kr.z),l)}static getInterpolatedAttribute(t,e,r,i,a,s){return a0.setScalar(0),s0.setScalar(0),o0.setScalar(0),a0.fromBufferAttribute(t,e),s0.fromBufferAttribute(t,r),o0.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(a0,a.x),s.addScaledVector(s0,a.y),s.addScaledVector(o0,a.z),s}static isFrontFacing(t,e,r,i){return vr.subVectors(r,e),$r.subVectors(t,e),vr.cross($r).dot(i)<0}set(t,e,r){return this.a.copy(t),this.b.copy(e),this.c.copy(r),this}setFromPointsAndIndices(t,e,r,i){return this.a.copy(t[e]),this.b.copy(t[r]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,r,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vr.subVectors(this.c,this.b),$r.subVectors(this.a,this.b),vr.cross($r).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,r,i,a){return n.getInterpolation(t,this.a,this.b,this.c,e,r,i,a)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let r=this.a,i=this.b,a=this.c,s,o;ri.subVectors(i,r),ni.subVectors(a,r),r0.subVectors(t,r);let l=ri.dot(r0),c=ni.dot(r0);if(l<=0&&c<=0)return e.copy(r);n0.subVectors(t,i);let h=ri.dot(n0),d=ni.dot(n0);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),e.copy(r).addScaledVector(ri,s);i0.subVectors(t,a);let p=ri.dot(i0),g=ni.dot(i0);if(g>=0&&p<=g)return e.copy(a);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(r).addScaledVector(ni,o);let f=h*g-p*d;if(f<=0&&d-h>=0&&p-g>=0)return Hc.subVectors(a,i),o=(d-h)/(d-h+(p-g)),e.copy(i).addScaledVector(Hc,o);let m=1/(f+x+u);return s=x*m,o=u*m,e.copy(r).addScaledVector(ri,s).addScaledVector(ni,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fr=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e+=3)this.expandByPoint(Mr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,r=t.count;e<r;e++)this.expandByPoint(Mr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let r=Mr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let r=t.geometry;if(r!==void 0){let a=r.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,Mr):Mr.fromBufferAttribute(a,s),Mr.applyMatrix4(t.matrixWorld),this.expandByPoint(Mr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ua.copy(r.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}let i=t.children;for(let a=0,s=i.length;a<s;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mr),Mr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,r;return t.normal.x>0?(e=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),e<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zi),Fa.subVectors(this.max,zi),ii.subVectors(t.a,zi),ai.subVectors(t.b,zi),si.subVectors(t.c,zi),gn.subVectors(ai,ii),_n.subVectors(si,ai),Dn.subVectors(ii,si);let e=[0,-gn.z,gn.y,0,-_n.z,_n.y,0,-Dn.z,Dn.y,gn.z,0,-gn.x,_n.z,0,-_n.x,Dn.z,0,-Dn.x,-gn.y,gn.x,0,-_n.y,_n.x,0,-Dn.y,Dn.x,0];return!c0(e,ii,ai,si,Fa)||(e=[1,0,0,0,1,0,0,0,1],!c0(e,ii,ai,si,Fa))?!1:(Oa.crossVectors(gn,_n),e=[Oa.x,Oa.y,Oa.z],c0(e,ii,ai,si,Fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qr=[new F,new F,new F,new F,new F,new F,new F,new F],Mr=new F,Ua=new Fr,ii=new F,ai=new F,si=new F,gn=new F,_n=new F,Dn=new F,zi=new F,Fa=new F,Oa=new F,Un=new F;function c0(n,t,e,r,i){for(let a=0,s=n.length-3;a<=s;a+=3){Un.fromArray(n,a);let o=i.x*Math.abs(Un.x)+i.y*Math.abs(Un.y)+i.z*Math.abs(Un.z),l=t.dot(Un),c=e.dot(Un),h=r.dot(Un);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Te=new F,za=new Ot,$h=0,Ue=class extends Dr{constructor(t,e,r=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$h++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=r,this.usage=Y0,this.updateRanges=[],this.gpuType=mr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,r){t*=this.itemSize,r*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[r+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,r=this.count;e<r;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,r=this.count;e<r;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,r=this.count;e<r;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let r=this.array[t*this.itemSize+e];return this.normalized&&(r=Pr(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=oe(r,this.array)),this.array[t*this.itemSize+e]=r,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pr(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pr(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pr(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=r,this}setXYZ(t,e,r,i){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),r=oe(r,this.array),i=oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=i,this}setXYZW(t,e,r,i,a){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),r=oe(r,this.array),i=oe(i,this.array),a=oe(a,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ra=class extends Ue{constructor(t,e,r){super(new Uint16Array(t),e,r)}};var na=class extends Ue{constructor(t,e,r){super(new Uint32Array(t),e,r)}};var Oe=class extends Ue{constructor(t,e,r){super(new Float32Array(t),e,r)}},Kh=new Fr,ki=new F,l0=new F,nn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let r=this.center;e!==void 0?r.copy(e):Kh.setFromPoints(t).getCenter(r);let i=0;for(let a=0,s=t.length;a<s;a++)i=Math.max(i,r.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let r=this.center.distanceToSquared(t);return e.copy(t),r>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ki.subVectors(t,this.center);let e=ki.lengthSq();if(e>this.radius*this.radius){let r=Math.sqrt(e),i=(r-this.radius)*.5;this.center.addScaledVector(ki,i/r),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(l0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ki.copy(t.center).add(l0)),this.expandByPoint(ki.copy(t.center).sub(l0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qh=0,fr=new qt,h0=new Ae,oi=new F,cr=new Fr,Vi=new Fr,Ne=new F,Re=class n extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oh(t)?na:ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,r=0){this.groups.push({start:t,count:e,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new zt().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fr.makeRotationFromQuaternion(t),this.applyMatrix4(fr),this}rotateX(t){return fr.makeRotationX(t),this.applyMatrix4(fr),this}rotateY(t){return fr.makeRotationY(t),this.applyMatrix4(fr),this}rotateZ(t){return fr.makeRotationZ(t),this.applyMatrix4(fr),this}translate(t,e,r){return fr.makeTranslation(t,e,r),this.applyMatrix4(fr),this}scale(t,e,r){return fr.makeScale(t,e,r),this.applyMatrix4(fr),this}lookAt(t){return h0.lookAt(t),h0.updateMatrix(),this.applyMatrix4(h0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let r=[];for(let i=0,a=t.length;i<a;i++){let s=t[i];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Oe(r,3))}else{let r=Math.min(t.length,e.count);for(let i=0;i<r;i++){let a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let r=0,i=e.length;r<i;r++){let a=e[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,cr.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,cr.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(cr.min),this.boundingBox.expandByPoint(cr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let r=this.boundingSphere.center;if(cr.setFromBufferAttribute(t),e)for(let a=0,s=e.length;a<s;a++){let o=e[a];Vi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(cr.min,Vi.min),cr.expandByPoint(Ne),Ne.addVectors(cr.max,Vi.max),cr.expandByPoint(Ne)):(cr.expandByPoint(Vi.min),cr.expandByPoint(Vi.max))}cr.getCenter(r);let i=0;for(let a=0,s=t.count;a<s;a++)Ne.fromBufferAttribute(t,a),i=Math.max(i,r.distanceToSquared(Ne));if(e)for(let a=0,s=e.length;a<s;a++){let o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ne.fromBufferAttribute(o,c),l&&(oi.fromBufferAttribute(t,c),Ne.add(oi)),i=Math.max(i,r.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=e.position,i=e.normal,a=e.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Ue(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[];for(let y=0;y<r.count;y++)o[y]=new F,l[y]=new F;let c=new F,h=new F,d=new F,u=new Ot,p=new Ot,g=new Ot,x=new F,f=new F;function m(y,T,C){c.fromBufferAttribute(r,y),h.fromBufferAttribute(r,T),d.fromBufferAttribute(r,C),u.fromBufferAttribute(a,y),p.fromBufferAttribute(a,T),g.fromBufferAttribute(a,C),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[y].add(x),o[T].add(x),o[C].add(x),l[y].add(f),l[T].add(f),l[C].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let y=0,T=S.length;y<T;++y){let C=S[y],L=C.start,P=C.count;for(let O=L,B=L+P;O<B;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let E=new F,v=new F,w=new F,M=new F;function R(y){w.fromBufferAttribute(i,y),M.copy(w);let T=o[y];E.copy(T),E.sub(w.multiplyScalar(w.dot(T))).normalize(),v.crossVectors(M,T);let L=v.dot(l[y])<0?-1:1;s.setXYZW(y,E.x,E.y,E.z,L)}for(let y=0,T=S.length;y<T;++y){let C=S[y],L=C.start,P=C.count;for(let O=L,B=L+P;O<B;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==e.count)r=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",r);else for(let u=0,p=r.count;u<p;u++)r.setXYZ(u,0,0,0);let i=new F,a=new F,s=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),s.fromBufferAttribute(e,f),h.subVectors(s,a),d.subVectors(i,a),h.cross(d),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,x),c.fromBufferAttribute(r,f),o.add(h),l.add(h),c.add(h),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(x,l.x,l.y,l.z),r.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),s.fromBufferAttribute(e,u+2),h.subVectors(s,a),d.subVectors(i,a),h.cross(d),r.setXYZ(u+0,h.x,h.y,h.z),r.setXYZ(u+1,h.x,h.y,h.z),r.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,r=t.count;e<r;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new Ue(u,h,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,r=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,r);e.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,r);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ys=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Y0,this.updateRanges=[],this.version=0,this.uuid=xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,r){t*=this.stride,r*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[r+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(e,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Je=new F,ia=class n{constructor(t,e,r,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=r,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,r=this.data.count;e<r;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let r=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(r=Pr(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=oe(r,this.array)),this.data.array[t*this.data.stride+this.offset+e]=r,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pr(e,this.array)),e}setXY(t,e,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=r,this}setXYZ(t,e,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),r=oe(r,this.array),i=oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=r,this.data.array[t+2]=i,this}setXYZW(t,e,r,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),r=oe(r,this.array),i=oe(i,this.array),a=oe(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=r,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){$i("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let r=0;r<this.count;r++){let i=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$i("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let r=0;r<this.count;r++){let i=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},u0=new F,tu=new F,eu=new zt,Sr=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,r,i){return this.normal.set(t,e,r),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,r){let i=u0.subVectors(r,e).cross(tu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,r=!0){let i=t.delta(u0),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/a;return r===!0&&(s<0||s>1)?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return e<0&&r>0||r<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let r=e||eu.getNormalMatrix(t),i=this.coplanarPoint(u0).applyMatrix4(t),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ru=0,Or=class extends Dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=xn(),this.name="",this.type="Material",this.blending=Ai,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=B0,this.blendDst=I0,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let r=t[e];if(r===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector2&&r&&r.isVector2||i&&i.isEuler&&r&&r.isEuler||i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(e){let a=i(t.textures),s=i(t.images);a.length>0&&(r.textures=a),s.length>0&&(r.images=s)}return r}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(r=>new Sr().fromJSON(r))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ot().fromArray(r)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,r=null;if(e!==null){let i=e.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=e[a].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},bn=class extends Or{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ci,Gi=new F,li=new F,hi=new F,ui=new Ot,Hi=new Ot,Hl=new qt,ka=new F,Wi=new F,Va=new F,Wc=new Ot,d0=new Ot,qc=new Ot,kn=class extends Ae{constructor(t=new bn){if(super(),this.isSprite=!0,this.type="Sprite",ci===void 0){ci=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new ys(e,5);ci.setIndex([0,1,2,0,2,3]),ci.setAttribute("position",new ia(r,3,0,!1)),ci.setAttribute("uv",new ia(r,2,3,!1))}this.geometry=ci,this.material=t,this.center=new Ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),li.setFromMatrixScale(this.matrixWorld),Hl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&li.multiplyScalar(-hi.z);let r=this.material.rotation,i,a;r!==0&&(a=Math.cos(r),i=Math.sin(r));let s=this.center;Ga(ka.set(-.5,-.5,0),hi,s,li,i,a),Ga(Wi.set(.5,-.5,0),hi,s,li,i,a),Ga(Va.set(.5,.5,0),hi,s,li,i,a),Wc.set(0,0),d0.set(1,0),qc.set(1,1);let o=t.ray.intersectTriangle(ka,Wi,Va,!1,Gi);if(o===null&&(Ga(Wi.set(-.5,.5,0),hi,s,li,i,a),d0.set(0,1),o=t.ray.intersectTriangle(ka,Va,Wi,!1,Gi),o===null))return;let l=t.ray.origin.distanceTo(Gi);l<t.near||l>t.far||e.push({distance:l,point:Gi.clone(),uv:en.getInterpolation(Gi,ka,Wi,Va,Wc,d0,qc,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ga(n,t,e,r,i,a){ui.subVectors(n,e).addScalar(.5).multiply(r),i!==void 0?(Hi.x=a*ui.x-i*ui.y,Hi.y=i*ui.x+a*ui.y):Hi.copy(ui),n.copy(t),n.x+=Hi.x,n.y+=Hi.y,n.applyMatrix4(Hl)}var tn=new F,f0=new F,Ha=new F,Wa=new F,aa=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let r=e.dot(this.direction);return r<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(tn.copy(this.origin).addScaledVector(this.direction,e),tn.distanceToSquared(t))}distanceSqToSegment(t,e,r,i){f0.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),Wa.copy(this.origin).sub(f0);let a=t.distanceTo(e)*.5,s=-this.direction.dot(Ha),o=Wa.dot(this.direction),l=-Wa.dot(Ha),c=Wa.lengthSq(),h=Math.abs(1-s*s),d,u,p,g;if(h>0)if(d=s*l-o,u=s*o-l,g=a*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+s*u+2*o)+u*(s*d+u+2*l)+c}else u=a,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-s*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(d=Math.max(0,-(s*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c);else u=s>0?-a:a,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*l)+c;return r&&r.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(f0).addScaledVector(Ha,u),p}intersectSphere(t,e){if(t.radius<0)return null;tn.subVectors(t.center,this.origin);let r=tn.dot(this.direction),i=tn.dot(tn)-r*r,a=t.radius*t.radius;if(i>a)return null;let s=Math.sqrt(a-i),o=r-s,l=r+s;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(t.normal)+t.constant)/e;return r>=0?r:null}intersectPlane(t,e){let r=this.distanceToPlane(t);return r===null?null:this.at(r,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let r,i,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(r=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(r=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,s=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,s=(t.min.y-u.y)*h),r>s||a>i||((a>r||isNaN(r))&&(r=a),(s<i||isNaN(i))&&(i=s),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),r>l||o>i)||((o>r||r!==r)&&(r=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(r>=0?r:i,e)}intersectsBox(t){return this.intersectBox(t,tn)!==null}intersectTriangle(t,e,r,i,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-s.x,u=t.y-s.y,p=t.z-s.z,g=e.x-s.x,x=e.y-s.y,f=e.z-s.z,m=r.x-s.x,S=r.y-s.y,E=r.z-s.z,v=Math.abs(l),w=Math.abs(c),M=Math.abs(h),R,y,T,C,L,P,O,B,k,X,Z,et;if(v>=w&&v>=M?(T=l,P=d,k=g,et=m,l>=0?(R=c,y=h,C=u,L=p,O=x,B=f,X=S,Z=E):(R=h,y=c,C=p,L=u,O=f,B=x,X=E,Z=S)):w>=M?(T=c,P=u,k=x,et=S,c>=0?(R=h,y=l,C=p,L=d,O=f,B=g,X=E,Z=m):(R=l,y=h,C=d,L=p,O=g,B=f,X=m,Z=E)):(T=h,P=p,k=f,et=E,h>=0?(R=l,y=c,C=d,L=u,O=g,B=x,X=m,Z=S):(R=c,y=l,C=u,L=d,O=x,B=g,X=S,Z=m)),T===0)return null;let j=R/T,z=y/T,W=1/T,ot=C-j*P,st=L-z*P,Tt=O-j*k,Ft=B-z*k,Lt=X-j*et,Y=Z-z*et,tt=Lt*Ft-Y*Tt,Mt=ot*Y-st*Lt,kt=Tt*st-Ft*ot;if(i){if(tt<0||Mt<0||kt<0)return null}else if((tt<0||Mt<0||kt<0)&&(tt>0||Mt>0||kt>0))return null;let bt=tt+Mt+kt;if(bt===0)return null;let Wt=W*(tt*P+Mt*k+kt*et);return(bt>0?Wt<0:Wt>0)?null:this.at(Wt/bt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class extends Or{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=Us,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yc=new qt,Fn=new aa,qa=new nn,jc=new F,Ya=new F,ja=new F,Xa=new F,p0=new F,Za=new F,Xc=new F,Ja=new F,ne=class extends Ae{constructor(t=new Re,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let i=e[r[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=i.length;a<s;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){let r=this.geometry,i=r.attributes.position,a=r.morphAttributes.position,s=r.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(a&&o){Za.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(p0.fromBufferAttribute(d,t),s?Za.addScaledVector(p0,h):Za.addScaledVector(p0.sub(e),h))}e.add(Za)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),qa.copy(r.boundingSphere),qa.applyMatrix4(a),Fn.copy(t.ray).recast(t.near),!(qa.containsPoint(Fn.origin)===!1&&(Fn.intersectSphere(qa,jc)===null||Fn.origin.distanceToSquared(jc)>(t.far-t.near)**2))&&(Yc.copy(a).invert(),Fn.copy(t.ray).applyMatrix4(Yc),!(r.boundingBox!==null&&Fn.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,e,Fn)))}_computeIntersections(t,e,r){let i,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,x=u.length;g<x;g++){let f=u[g],m=s[f.materialIndex],S=Math.max(f.start,p.start),E=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let v=S,w=E;v<w;v+=3){let M=o.getX(v),R=o.getX(v+1),y=o.getX(v+2);i=$a(this,m,t,r,c,h,d,M,R,y),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let S=o.getX(f),E=o.getX(f+1),v=o.getX(f+2);i=$a(this,s,t,r,c,h,d,S,E,v),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,x=u.length;g<x;g++){let f=u[g],m=s[f.materialIndex],S=Math.max(f.start,p.start),E=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let v=S,w=E;v<w;v+=3){let M=v,R=v+1,y=v+2;i=$a(this,m,t,r,c,h,d,M,R,y),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let S=f,E=f+1,v=f+2;i=$a(this,s,t,r,c,h,d,S,E,v),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}};function nu(n,t,e,r,i,a,s,o){let l;if(t.side===Qe?l=r.intersectTriangle(s,a,i,!0,o):l=r.intersectTriangle(i,a,s,t.side===Tn,o),l===null)return null;Ja.copy(o),Ja.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:n}}function $a(n,t,e,r,i,a,s,o,l,c){n.getVertexPosition(o,Ya),n.getVertexPosition(l,ja),n.getVertexPosition(c,Xa);let h=nu(n,t,e,r,Ya,ja,Xa,Xc);if(h){let d=new F;en.getBarycoord(Xc,Ya,ja,Xa,d),i&&(h.uv=en.getInterpolatedAttribute(i,o,l,c,d,new Ot)),a&&(h.uv1=en.getInterpolatedAttribute(a,o,l,c,d,new Ot)),s&&(h.normal=en.getInterpolatedAttribute(s,o,l,c,d,new F),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};en.getNormal(Ya,ja,Xa,u.normal),h.face=u,h.barycoord=d}return h}var sa=class extends $e{constructor(t=null,e=1,r=1,i,a,s,o,l,c=ve,h=ve,d,u){super(null,s,o,l,c,h,i,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oa=class extends Ue{constructor(t,e,r,i=1){super(t,e,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},di=new qt,Zc=new qt,Ka=[],Jc=new Fr,iu=new qt,qi=new ne,Yi=new nn,ca=class extends ne{constructor(t,e,r){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<r;i++)this.setMatrixAt(i,iu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<e;r++)this.getMatrixAt(r,di),Jc.copy(t.boundingBox).applyMatrix4(di),this.boundingBox.union(Jc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<e;r++)this.getMatrixAt(r,di),Yi.copy(t.boundingSphere).applyMatrix4(di),this.boundingSphere.union(Yi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let r=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=r.length+1,s=t*a+1;for(let o=0;o<r.length;o++)r[o]=i[s+o]}raycast(t,e){let r=this.matrixWorld,i=this.count;if(qi.geometry=this.geometry,qi.material=this.material,qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yi.copy(this.boundingSphere),Yi.applyMatrix4(r),t.ray.intersectsSphere(Yi)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,di),Zc.multiplyMatrices(r,di),qi.matrixWorld=Zc,qi.raycast(t,Ka);for(let s=0,o=Ka.length;s<o;s++){let l=Ka[s];l.instanceId=a,l.object=this,e.push(l)}Ka.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let r=e.morphTargetInfluences,i=r.length+1;this.morphTexture===null&&(this.morphTexture=new sa(new Float32Array(i*this.count),i,this.count,Hs,mr));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<r.length;c++)s+=r[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=i*t;return a[l]=o,a.set(r,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},On=new nn,au=new Ot(.5,.5),Qa=new F,Si=class{constructor(t=new Sr,e=new Sr,r=new Sr,i=new Sr,a=new Sr,s=new Sr){this.planes=[t,e,r,i,a,s]}set(t,e,r,i,a,s){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(r),o[3].copy(i),o[4].copy(a),o[5].copy(s),this}copy(t){let e=this.planes;for(let r=0;r<6;r++)e[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,e=wr,r=!1){let i=this.planes,a=t.elements,s=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],p=a[7],g=a[8],x=a[9],f=a[10],m=a[11],S=a[12],E=a[13],v=a[14],w=a[15];if(i[0].setComponents(c-s,p-h,m-g,w-S).normalize(),i[1].setComponents(c+s,p+h,m+g,w+S).normalize(),i[2].setComponents(c+o,p+d,m+x,w+E).normalize(),i[3].setComponents(c-o,p-d,m-x,w-E).normalize(),r)i[4].setComponents(l,u,f,v).normalize(),i[5].setComponents(c-l,p-u,m-f,w-v).normalize();else if(i[4].setComponents(c-l,p-u,m-f,w-v).normalize(),e===wr)i[5].setComponents(c+l,p+u,m+f,w+v).normalize();else if(e===xi)i[5].setComponents(l,u,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),On.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),On.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(On)}intersectsSprite(t){On.center.set(0,0,0);let e=au.distanceTo(t.center);return On.radius=.7071067811865476+e,On.applyMatrix4(t.matrixWorld),this.intersectsSphere(On)}intersectsSphere(t){let e=this.planes,r=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let r=0;r<6;r++){let i=e[r];if(Qa.x=i.normal.x>0?t.max.x:t.min.x,Qa.y=i.normal.y>0?t.max.y:t.min.y,Qa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vn=class extends Or{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$c=new qt,v0=new aa,ts=new nn,es=new F,Vn=class extends Ae{constructor(t=new Re,e=new vn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let r=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,s=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),ts.copy(r.boundingSphere),ts.applyMatrix4(i),ts.radius+=a,t.ray.intersectsSphere(ts)===!1)return;$c.copy(i).invert(),v0.copy(t.ray).applyMatrix4($c);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=r.index,d=r.attributes.position;if(c!==null){let u=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);for(let g=u,x=p;g<x;g++){let f=c.getX(g);es.fromBufferAttribute(d,f),Kc(es,f,l,i,t,e,this)}}else{let u=Math.max(0,s.start),p=Math.min(d.count,s.start+s.count);for(let g=u,x=p;g<x;g++)es.fromBufferAttribute(d,g),Kc(es,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let i=e[r[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=i.length;a<s;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Kc(n,t,e,r,i,a,s){let o=v0.distanceSqToPoint(n);if(o<e){let l=new F;v0.closestPointToPoint(n,l),l.applyMatrix4(r);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var la=class extends $e{constructor(t=[],e=An,r,i,a,s,o,l,c,h){super(t,e,r,i,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},an=class extends $e{constructor(t,e,r,i,a,s,o,l,c){super(t,e,r,i,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zr=class extends $e{constructor(t,e,r=hr,i,a,s,o=ve,l=ve,c,h=Lr,d=1){if(h!==Lr&&h!==Rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,a,s,o,l,h,r,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xs=class extends zr{constructor(t,e=hr,r=An,i,a,s=ve,o=ve,l,c=Lr){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,r,i,a,s,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kr=class n extends Re{constructor(t=1,e=1,r=1,i=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:r,widthSegments:i,heightSegments:a,depthSegments:s};let o=this;i=Math.floor(i),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,r,e,t,s,a,0),g("z","y","x",1,-1,r,e,-t,s,a,1),g("x","z","y",1,1,t,r,e,i,s,2),g("x","z","y",1,-1,t,r,-e,i,s,3),g("x","y","z",1,-1,t,e,r,i,a,4),g("x","y","z",-1,-1,t,e,-r,i,a,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(d,2));function g(x,f,m,S,E,v,w,M,R,y,T){let C=v/R,L=w/y,P=v/2,O=w/2,B=M/2,k=R+1,X=y+1,Z=0,et=0,j=new F;for(let z=0;z<X;z++){let W=z*L-O;for(let ot=0;ot<k;ot++){let st=ot*C-P;j[x]=st*S,j[f]=W*E,j[m]=B,c.push(j.x,j.y,j.z),j[x]=0,j[f]=0,j[m]=M>0?1:-1,h.push(j.x,j.y,j.z),d.push(ot/R),d.push(1-z/y),Z+=1}}for(let z=0;z<y;z++)for(let W=0;W<R;W++){let ot=u+W+k*z,st=u+W+k*(z+1),Tt=u+(W+1)+k*(z+1),Ft=u+(W+1)+k*z;l.push(ot,st,Ft),l.push(st,Tt,Ft),et+=6}o.addGroup(p,et,T),p+=et,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ye=class n extends Re{constructor(t=1,e=1,r=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:r,heightSegments:i};let a=t/2,s=e/2,o=Math.floor(r),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,p=[],g=[],x=[],f=[];for(let m=0;m<h;m++){let S=m*u-s;for(let E=0;E<c;E++){let v=E*d-a;g.push(v,-S,0),x.push(0,0,1),f.push(E/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let E=S+c*m,v=S+c*(m+1),w=S+1+c*(m+1),M=S+1+c*m;p.push(E,v,M),p.push(v,w,M)}this.setIndex(p),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function qn(n){let t={};for(let e in n){t[e]={};for(let r in n[e]){let i=n[e][r];if(Qc(i))i.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][r]=null):t[e][r]=i.clone();else if(Array.isArray(i))if(Qc(i[0])){let a=[];for(let s=0,o=i.length;s<o;s++)a[s]=i[s].clone();t[e][r]=a}else t[e][r]=i.slice();else t[e][r]=i}}return t}function Xe(n){let t={};for(let e=0;e<n.length;e++){let r=qn(n[e]);for(let i in r)t[i]=r[i]}return t}function Qc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function su(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function X0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Wl={clone:qn,merge:Xe},ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Or{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ou,this.fragmentShader=cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qn(t.uniforms),this.uniformsGroups=su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(e.extensions=r),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let r in t.uniforms){let i=t.uniforms[r];switch(this.uniforms[r]={},i.type){case"t":this.uniforms[r].value=e[i.value]||null;break;case"c":this.uniforms[r].value=new It().setHex(i.value);break;case"v2":this.uniforms[r].value=new Ot().fromArray(i.value);break;case"v3":this.uniforms[r].value=new F().fromArray(i.value);break;case"v4":this.uniforms[r].value=new _e().fromArray(i.value);break;case"m3":this.uniforms[r].value=new zt().fromArray(i.value);break;case"m4":this.uniforms[r].value=new qt().fromArray(i.value);break;default:this.uniforms[r].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)this.extensions[r]=t.extensions[r];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bs=class extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var je=class extends Or{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=Us,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vs=class extends Or{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ms=class extends Or{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fi(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function m0(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Mn=class{constructor(t,e,r,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(r),this.sampleValues=e,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,r=this._cachedIndex,i=e[r],a=e[r-1];r:{t:{let s;e:{n:if(!(t<i)){for(let o=r+2;;){if(i===void 0){if(t<a)break n;return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===o)break;if(a=i,i=e[++r],t<i)break t}s=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(r=2,a=o);for(let l=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===l)break;if(i=a,a=e[--r-1],t>=a)break t}s=r,r=0;break e}break r}for(;r<s;){let o=r+s>>>1;t<e[o]?s=o:r=o+1}if(i=e[r],a=e[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=t*i;for(let s=0;s!==i;++s)e[s]=r[a+s];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ss=class extends Mn{constructor(t,e,r,i){super(t,e,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:y0,endingEnd:y0}}intervalChanged_(t,e,r){let i=this.parameterPositions,a=t-2,s=t+1,o=i[a],l=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case x0:a=t,o=2*e-r;break;case b0:a=i.length-2,o=e+i[a]-i[a+1];break;default:a=t,o=r}if(l===void 0)switch(this.getSettings_().endingEnd){case x0:s=t,l=2*r-e;break;case b0:s=1,l=r+i[1]-i[0];break;default:s=t-1,l=e}let c=(r-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-r),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(t,e,r,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(r-e)/(i-e),x=g*g,f=x*g,m=-u*f+2*u*x-u*g,S=(1+u)*f+(-1.5-2*u)*x+(-.5+u)*g+1,E=(-1-p)*f+(1.5+p)*x+.5*g,v=p*f-p*x;for(let w=0;w!==o;++w)a[w]=m*s[h+w]+S*s[c+w]+E*s[l+w]+v*s[d+w];return a}},ws=class extends Mn{constructor(t,e,r,i){super(t,e,r,i)}interpolate_(t,e,r,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(r-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)a[u]=s[c+u]*d+s[l+u]*h;return a}},Es=class extends Mn{constructor(t,e,r,i){super(t,e,r,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ts=class extends Mn{interpolate_(t,e,r,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(r-e)/(i-e),x=1-g;for(let f=0;f!==o;++f)a[f]=s[c+f]*x+s[l+f]*g;return a}let u=o*2,p=t-1;for(let g=0;g!==o;++g){let x=s[c+g],f=s[l+g],m=p*u+g*2,S=d[m],E=d[m+1],v=t*u+g*2,w=h[v],M=h[v+1],R=hu(r,e,S,w,i);a[g]=ql(R,x,E,M,f)}return a}};function ql(n,t,e,r,i){let a=1-n;return a*a*a*t+3*a*a*n*e+3*a*n*n*r+n*n*n*i}function lu(n,t,e,r,i){let a=1-n;return 3*a*a*(e-t)+6*a*n*(r-e)+3*n*n*(i-r)}function hu(n,t,e,r,i){let a=(n-t)/(i-t);for(let s=0;s<8;s++){let o=ql(a,t,e,r,i)-n;if(Math.abs(o)<1e-10)break;let l=lu(a,t,e,r,i);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var lr=class{constructor(t,e,r,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fi(e,this.TimeBufferType),this.values=fi(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,r;if(e.toJSON!==this.toJSON)r=e.toJSON(t);else{r={name:t.name,times:fi(t.times,Array),values:fi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(r.interpolation=i),m0(t.settings)&&(r.settings={inTangents:fi(t.settings.inTangents,Array),outTangents:fi(t.settings.outTangents,Array)})}return r.type=t.ValueTypeName,r}InterpolantFactoryMethodDiscrete(t){return new Es(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ws(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ss(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ts(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ji:e=this.InterpolantFactoryMethodDiscrete;break;case ps:e=this.InterpolantFactoryMethodLinear;break;case is:e=this.InterpolantFactoryMethodSmooth;break;case _0:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return Ut("KeyframeTrack:",r),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ji;case this.InterpolantFactoryMethodLinear:return ps;case this.InterpolantFactoryMethodSmooth:return is;case this.InterpolantFactoryMethodBezier:return _0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let r=0,i=e.length;r!==i;++r)e[r]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let r=0,i=e.length;r!==i;++r)e[r]*=t;m0(this.settings)&&(tl(this.settings.inTangents,t),tl(this.settings.outTangents,t))}return this}trim(t,e){let r=this.times,i=r.length,a=0,s=i-1;for(;a!==i&&r[a]<t;)++a;for(;s!==-1&&r[s]>e;)--s;if(++s,a!==0||s!==i){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=r.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let r=this.times,i=this.values,a=r.length;a===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==a;o++){let l=r[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(s!==null&&s>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,s),t=!1;break}s=l}if(i!==void 0&&zh(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===is,a=t.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*r,u=d-r,p=d+r;for(let g=0;g!==r;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[p+g]){l=!0;break}}}if(l){if(o!==s){t[s]=t[o];let d=o*r,u=s*r;for(let p=0;p!==r;++p)e[u+p]=e[d+p]}++s}}if(a>0){t[s]=t[a];for(let o=a*r,l=s*r,c=0;c!==r;++c)e[l+c]=e[o+c];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*r)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),r=this.constructor,i=new r(this.name,t,e);return i.createInterpolant=this.createInterpolant,m0(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function tl(n,t){for(let e=0,r=n.length;e!==r;e+=2)n[e]*=t}lr.prototype.ValueTypeName="";lr.prototype.TimeBufferType=Float32Array;lr.prototype.ValueBufferType=Float32Array;lr.prototype.DefaultInterpolation=ps;var Sn=class extends lr{constructor(t,e,r){super(t,e,r)}};Sn.prototype.ValueTypeName="bool";Sn.prototype.ValueBufferType=Array;Sn.prototype.DefaultInterpolation=ji;Sn.prototype.InterpolantFactoryMethodLinear=void 0;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends lr{constructor(t,e,r,i){super(t,e,r,i)}};As.prototype.ValueTypeName="color";var Rs=class extends lr{constructor(t,e,r,i){super(t,e,r,i)}};Rs.prototype.ValueTypeName="number";var Cs=class extends Mn{constructor(t,e,r,i){super(t,e,r,i)}interpolate_(t,e,r,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(r-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Se.slerpFlat(a,0,s,c-o,s,c,l);return a}},ua=class extends lr{constructor(t,e,r,i){super(t,e,r,i)}InterpolantFactoryMethodLinear(t){return new Cs(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends lr{constructor(t,e,r){super(t,e,r)}};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=ji;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends lr{constructor(t,e,r,i){super(t,e,r,i)}};Bs.prototype.ValueTypeName="vector";var Is=class{constructor(t,e,r){let i=this,a=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=r,this._abortController=null,this.itemStart=function(h){o++,a===!1&&i.onStart!==void 0&&i.onStart(h,s,o),a=!0},this.itemEnd=function(h){s++,i.onProgress!==void 0&&i.onProgress(h,s,o),s===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yl=new Is,Ps=class{constructor(t){this.manager=t!==void 0?t:Yl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let r=this;return new Promise(function(i,a){r.load(t,i,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var En=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},da=class extends En{constructor(t,e,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},g0=new qt,el=new F,rl=new F,wi=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=ar,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;el.setFromMatrixPosition(t.matrixWorld),e.position.copy(el),rl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,r,i){g0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r.setFromProjectionMatrix(g0,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,s=i?i.z/a.x:1,o=i?i.w/a.y:1,l=i?i.x/a.x:0,c=i?i.y/a.y:0;t.coordinateSystem===xi||t.reversedDepth?e.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(g0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rs=new F,ns=new Se,Ir=new F,fa=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=wr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rs,ns,Ir),Ir.x===1&&Ir.y===1&&Ir.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,ns,Ir.set(1,1,1)).invert()}updateWorldMatrix(t,e,r=!1){super.updateWorldMatrix(t,e,r),this.matrixWorld.decompose(rs,ns,Ir),Ir.x===1&&Ir.y===1&&Ir.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,ns,Ir.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yn=new F,nl=new Ot,il=new Ot,De=class extends fa{constructor(t=50,e=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ki*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,r){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yn.x,yn.y).multiplyScalar(-t/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(yn.x,yn.y).multiplyScalar(-t/yn.z)}getViewSize(t,e){return this.getViewBounds(t,nl,il),e.subVectors(il,nl)}setViewOffset(t,e,r,i,a,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jo*.5*this.fov)/this.zoom,r=2*e,i=this.aspect*r,a=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*i/l,e-=s.offsetY*r/c,i*=s.width/l,r*=s.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},M0=class extends wi{constructor(){super(new De(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,r=Ki*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(r!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=r,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},sn=class extends En{constructor(t,e,r=0,i=Math.PI/3,a=0,s=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=r,this.angle=i,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new M0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},S0=class extends wi{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends En{constructor(t,e,r=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new S0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Tr=class extends fa{constructor(t=-1,e=1,r=1,i=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=r,this.bottom=i,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,r,i,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-t,s=r+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},w0=class extends wi{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ei=class extends En{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new w0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Gn=class extends En{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var pi=-90,mi=1,Ns=class extends Ae{constructor(t,e,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new De(pi,mi,t,e);i.layers=this.layers,this.add(i);let a=new De(pi,mi,t,e);a.layers=this.layers,this.add(a);let s=new De(pi,mi,t,e);s.layers=this.layers,this.add(s);let o=new De(pi,mi,t,e);o.layers=this.layers,this.add(o);let l=new De(pi,mi,t,e);l.layers=this.layers,this.add(l);let c=new De(pi,mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[r,i,a,s,o,l]=e;for(let c of e)this.remove(c);if(t===wr)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xi)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(r,0,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(r,1,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(r,2,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(r,3,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(r,4,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),r.texture.generateMipmaps=x,t.setRenderTarget(r,5,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,r.texture.needsPMREMUpdate=!0}},Ls=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Z0="\\[\\]\\.:\\/",uu=new RegExp("["+Z0+"]","g"),J0="[^"+Z0+"]",du="[^"+Z0.replace("\\.","")+"]",fu=/((?:WC+[\/:])*)/.source.replace("WC",J0),pu=/(WCOD+)?/.source.replace("WCOD",du),mu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",J0),gu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",J0),_u=new RegExp("^"+fu+pu+mu+gu+"$"),yu=["material","materials","bones","map"],E0=class{constructor(t,e,r){let i=r||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(t,e)}setValue(t,e){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].unbind()}},me=class n{constructor(t,e,r){this.path=e,this.parsedPath=r||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,r):new n(t,e,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uu,"")}static parseTrackName(t){let e=_u.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=r.nodeName&&r.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=r.nodeName.substring(i+1);yu.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,i),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(e);if(r!==void 0)return r}if(t.children){let r=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===e||o.uuid===e)return o;let l=r(o.children);if(l)return l}return null},i=r(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)t[e++]=r[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,r=e.objectName,i=e.propertyName,a=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=e.objectIndex;switch(r){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[i];if(s===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=E0;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N1=new Float32Array(1);var rc=class rc{constructor(t,e,r,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,r,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let r=0;r<4;r++)this.elements[r]=t[r+e];return this}set(t,e,r,i){let a=this.elements;return a[0]=t,a[2]=e,a[1]=r,a[3]=i,this}};rc.prototype.isMatrix2=!0;var T0=rc;function $0(n,t,e,r){let i=xu(r);switch(e){case W0:return n*t;case Hs:return n*t/i.components*i.byteLength;case Ws:return n*t/i.components*i.byteLength;case Cn:return n*t*2/i.components*i.byteLength;case qs:return n*t*2/i.components*i.byteLength;case q0:return n*t*3/i.components*i.byteLength;case gr:return n*t*4/i.components*i.byteLength;case Ys:return n*t*4/i.components*i.byteLength;case ga:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ya:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xs:case Js:return Math.max(n,16)*Math.max(t,8)/4;case js:case Zs:return Math.max(n,8)*Math.max(t,8)/2;case $s:case Ks:case to:case eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qs:case ba:case ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ao:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case so:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case oo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case co:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ho:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case po:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case mo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case go:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _o:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case yo:case xo:case bo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vo:case Mo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case va:case So:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xu(n){switch(n){case ar:case k0:return{byteLength:1,components:1};case Ri:case V0:case er:return{byteLength:2,components:1};case Vs:case Gs:return{byteLength:2,components:4};case hr:case ks:case mr:return{byteLength:4,components:1};case G0:case H0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ph(){let n=null,t=!1,e=null,r=null;function i(a,s){r=n.requestAnimationFrame(i),e(a,s)}return{start:function(){t!==!0&&e!==null&&n!==null&&(r=n.requestAnimationFrame(i),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function vu(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:s}}var Mu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Su=`#ifdef USE_ALPHAHASH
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
#endif`,wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Au=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ru=`#ifdef USE_AOMAP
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
#endif`,Cu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bu=`#ifdef USE_BATCHING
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
#endif`,Iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Du=`#ifdef USE_IRIDESCENCE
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
#endif`,Uu=`#ifdef USE_BUMPMAP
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
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qu=`#define PI 3.141592653589793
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
} // validated`,Yu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Xu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$u=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ku="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,td=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,id=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ld=`#ifdef USE_GRADIENTMAP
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
}`,hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xd=`PhysicalMaterial material;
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
#endif`,bd=`uniform sampler2D dfgLUT;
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
}`,vd=`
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wd=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Ed=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Td=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pd=`#if defined( USE_POINTS_UV )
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
#endif`,Nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ud=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`#ifdef USE_MORPHTARGETS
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
#endif`,zd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qd=`#ifdef USE_NORMALMAP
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
#endif`,Yd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$d=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ef=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cf=`float getShadowMask() {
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
}`,lf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hf=`#ifdef USE_SKINNING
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
#endif`,uf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,ff=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_f=`#ifdef USE_TRANSMISSION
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
#endif`,yf=`#ifdef USE_TRANSMISSION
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wf=`uniform sampler2D t2D;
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
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`#include <common>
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
}`,Bf=`#if DEPTH_PACKING == 3200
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
}`,If=`#define DISTANCE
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
}`,Pf=`#define DISTANCE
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`uniform float scale;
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Ff=`#include <common>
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
}`,Of=`uniform vec3 diffuse;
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
}`,zf=`#define LAMBERT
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
}`,kf=`#define LAMBERT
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
}`,Vf=`#define MATCAP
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
}`,Gf=`#define MATCAP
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
}`,Hf=`#define NORMAL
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
}`,Wf=`#define NORMAL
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
}`,qf=`#define PHONG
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
}`,Yf=`#define PHONG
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
}`,jf=`#define STANDARD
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
}`,Xf=`#define STANDARD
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
}`,Zf=`#define TOON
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
}`,Jf=`#define TOON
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
}`,$f=`uniform float size;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,tp=`uniform vec3 color;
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
}`,ep=`uniform float rotation;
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
}`,rp=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Mu,alphahash_pars_fragment:Su,alphamap_fragment:wu,alphamap_pars_fragment:Eu,alphatest_fragment:Tu,alphatest_pars_fragment:Au,aomap_fragment:Ru,aomap_pars_fragment:Cu,batching_pars_vertex:Bu,batching_vertex:Iu,begin_vertex:Pu,beginnormal_vertex:Nu,bsdfs:Lu,iridescence_fragment:Du,bumpmap_pars_fragment:Uu,clipping_planes_fragment:Fu,clipping_planes_pars_fragment:Ou,clipping_planes_pars_vertex:zu,clipping_planes_vertex:ku,color_fragment:Vu,color_pars_fragment:Gu,color_pars_vertex:Hu,color_vertex:Wu,common:qu,cube_uv_reflection_fragment:Yu,defaultnormal_vertex:ju,displacementmap_pars_vertex:Xu,displacementmap_vertex:Zu,emissivemap_fragment:Ju,emissivemap_pars_fragment:$u,colorspace_fragment:Ku,colorspace_pars_fragment:Qu,envmap_fragment:td,envmap_common_pars_fragment:ed,envmap_pars_fragment:rd,envmap_pars_vertex:nd,envmap_physical_pars_fragment:pd,envmap_vertex:id,fog_vertex:ad,fog_pars_vertex:sd,fog_fragment:od,fog_pars_fragment:cd,gradientmap_pars_fragment:ld,lightmap_pars_fragment:hd,lights_lambert_fragment:ud,lights_lambert_pars_fragment:dd,lights_pars_begin:fd,lights_toon_fragment:md,lights_toon_pars_fragment:gd,lights_phong_fragment:_d,lights_phong_pars_fragment:yd,lights_physical_fragment:xd,lights_physical_pars_fragment:bd,lights_fragment_begin:vd,lights_fragment_maps:Md,lights_fragment_end:Sd,lightprobes_pars_fragment:wd,logdepthbuf_fragment:Ed,logdepthbuf_pars_fragment:Td,logdepthbuf_pars_vertex:Ad,logdepthbuf_vertex:Rd,map_fragment:Cd,map_pars_fragment:Bd,map_particle_fragment:Id,map_particle_pars_fragment:Pd,metalnessmap_fragment:Nd,metalnessmap_pars_fragment:Ld,morphinstance_vertex:Dd,morphcolor_vertex:Ud,morphnormal_vertex:Fd,morphtarget_pars_vertex:Od,morphtarget_vertex:zd,normal_fragment_begin:kd,normal_fragment_maps:Vd,normal_pars_fragment:Gd,normal_pars_vertex:Hd,normal_vertex:Wd,normalmap_pars_fragment:qd,clearcoat_normal_fragment_begin:Yd,clearcoat_normal_fragment_maps:jd,clearcoat_pars_fragment:Xd,iridescence_pars_fragment:Zd,opaque_fragment:Jd,packing:$d,premultiplied_alpha_fragment:Kd,project_vertex:Qd,dithering_fragment:tf,dithering_pars_fragment:ef,roughnessmap_fragment:rf,roughnessmap_pars_fragment:nf,shadowmap_pars_fragment:af,shadowmap_pars_vertex:sf,shadowmap_vertex:of,shadowmask_pars_fragment:cf,skinbase_vertex:lf,skinning_pars_vertex:hf,skinning_vertex:uf,skinnormal_vertex:df,specularmap_fragment:ff,specularmap_pars_fragment:pf,tonemapping_fragment:mf,tonemapping_pars_fragment:gf,transmission_fragment:_f,transmission_pars_fragment:yf,uv_pars_fragment:xf,uv_pars_vertex:bf,uv_vertex:vf,worldpos_vertex:Mf,background_vert:Sf,background_frag:wf,backgroundCube_vert:Ef,backgroundCube_frag:Tf,cube_vert:Af,cube_frag:Rf,depth_vert:Cf,depth_frag:Bf,distance_vert:If,distance_frag:Pf,equirect_vert:Nf,equirect_frag:Lf,linedashed_vert:Df,linedashed_frag:Uf,meshbasic_vert:Ff,meshbasic_frag:Of,meshlambert_vert:zf,meshlambert_frag:kf,meshmatcap_vert:Vf,meshmatcap_frag:Gf,meshnormal_vert:Hf,meshnormal_frag:Wf,meshphong_vert:qf,meshphong_frag:Yf,meshphysical_vert:jf,meshphysical_frag:Xf,meshtoon_vert:Zf,meshtoon_frag:Jf,points_vert:$f,points_frag:Kf,shadow_vert:Qf,shadow_frag:tp,sprite_vert:ep,sprite_frag:rp},pt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},qr={basic:{uniforms:Xe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Xe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Xe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Xe([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Xe([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new It(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Xe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Xe([pt.points,pt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Xe([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Xe([pt.common,pt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Xe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Xe([pt.sprite,pt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:Xe([pt.common,pt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:Xe([pt.lights,pt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};qr.physical={uniforms:Xe([qr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Ao={r:0,b:0,g:0},np=new qt,mh=new zt;mh.set(-1,0,0,0,1,0,0,0,1);function ip(n,t,e,r,i,a){let s=new It(0),o=i===!0?0:1,l,c,h=null,d=0,u=null;function p(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let v=S.backgroundBlurriness>0;E=t.get(E,v)}return E}function g(S){let E=!1,v=p(S);v===null?f(s,o):v&&v.isColor&&(f(v,1),E=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,E){let v=p(E);v&&(v.isCubeTexture||v.mapping===pa)?(c===void 0&&(c=new ne(new kr(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:qn(qr.backgroundCube.uniforms),vertexShader:qr.backgroundCube.vertexShader,fragmentShader:qr.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(np.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mh),c.material.toneMapped=Jt.getTransfer(v.colorSpace)!==re,(h!==v||d!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ne(new Ye(2,2),new ke({name:"BackgroundMaterial",uniforms:qn(qr.background.uniforms),vertexShader:qr.background.vertexShader,fragmentShader:qr.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(v.colorSpace)!==re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,E){S.getRGB(Ao,X0(n)),e.buffers.color.setClear(Ao.r,Ao.g,Ao.b,E,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(S,E=1){s.set(S),o=E,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,f(s,o)},render:g,addToRenderList:x,dispose:m}}function ap(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,s=!1;function o(L,P,O,B,k){let X=!1,Z=d(L,B,O,P);a!==Z&&(a=Z,c(a.object)),X=p(L,B,O,k),X&&g(L,B,O,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(X||s)&&(s=!1,v(L,P,O,B),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function d(L,P,O,B){let k=B.wireframe===!0,X=r[P.id];X===void 0&&(X={},r[P.id]=X);let Z=L.isInstancedMesh===!0?L.id:0,et=X[Z];et===void 0&&(et={},X[Z]=et);let j=et[O.id];j===void 0&&(j={},et[O.id]=j);let z=j[k];return z===void 0&&(z=u(l()),j[k]=z),z}function u(L){let P=[],O=[],B=[];for(let k=0;k<e;k++)P[k]=0,O[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:B,object:L,attributes:{},index:null}}function p(L,P,O,B){let k=a.attributes,X=P.attributes,Z=0,et=O.getAttributes();for(let j in et)if(et[j].location>=0){let W=k[j],ot=X[j];if(ot===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(ot=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(ot=L.instanceColor)),W===void 0||W.attribute!==ot||ot&&W.data!==ot.data)return!0;Z++}return a.attributesNum!==Z||a.index!==B}function g(L,P,O,B){let k={},X=P.attributes,Z=0,et=O.getAttributes();for(let j in et)if(et[j].location>=0){let W=X[j];W===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(W=L.instanceColor));let ot={};ot.attribute=W,W&&W.data&&(ot.data=W.data),k[j]=ot,Z++}a.attributes=k,a.attributesNum=Z,a.index=B}function x(){let L=a.newAttributes;for(let P=0,O=L.length;P<O;P++)L[P]=0}function f(L){m(L,0)}function m(L,P){let O=a.newAttributes,B=a.enabledAttributes,k=a.attributeDivisors;O[L]=1,B[L]===0&&(n.enableVertexAttribArray(L),B[L]=1),k[L]!==P&&(n.vertexAttribDivisor(L,P),k[L]=P)}function S(){let L=a.newAttributes,P=a.enabledAttributes;for(let O=0,B=P.length;O<B;O++)P[O]!==L[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function E(L,P,O,B,k,X,Z){Z===!0?n.vertexAttribIPointer(L,P,O,k,X):n.vertexAttribPointer(L,P,O,B,k,X)}function v(L,P,O,B){x();let k=B.attributes,X=O.getAttributes(),Z=P.defaultAttributeValues;for(let et in X){let j=X[et];if(j.location>=0){let z=k[et];if(z===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(z=L.instanceColor)),z!==void 0){let W=z.normalized,ot=z.itemSize,st=t.get(z);if(st===void 0)continue;let Tt=st.buffer,Ft=st.type,Lt=st.bytesPerElement,Y=Ft===n.INT||Ft===n.UNSIGNED_INT||z.gpuType===ks;if(z.isInterleavedBufferAttribute){let tt=z.data,Mt=tt.stride,kt=z.offset;if(tt.isInstancedInterleavedBuffer){for(let bt=0;bt<j.locationSize;bt++)m(j.location+bt,tt.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let bt=0;bt<j.locationSize;bt++)f(j.location+bt);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let bt=0;bt<j.locationSize;bt++)E(j.location+bt,ot/j.locationSize,Ft,W,Mt*Lt,(kt+ot/j.locationSize*bt)*Lt,Y)}else{if(z.isInstancedBufferAttribute){for(let tt=0;tt<j.locationSize;tt++)m(j.location+tt,z.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let tt=0;tt<j.locationSize;tt++)f(j.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let tt=0;tt<j.locationSize;tt++)E(j.location+tt,ot/j.locationSize,Ft,W,ot*Lt,ot/j.locationSize*tt*Lt,Y)}}else if(Z!==void 0){let W=Z[et];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(j.location,W);break;case 3:n.vertexAttrib3fv(j.location,W);break;case 4:n.vertexAttrib4fv(j.location,W);break;default:n.vertexAttrib1fv(j.location,W)}}}}S()}function w(){T();for(let L in r){let P=r[L];for(let O in P){let B=P[O];for(let k in B){let X=B[k];for(let Z in X)h(X[Z].object),delete X[Z];delete B[k]}}delete r[L]}}function M(L){if(r[L.id]===void 0)return;let P=r[L.id];for(let O in P){let B=P[O];for(let k in B){let X=B[k];for(let Z in X)h(X[Z].object),delete X[Z];delete B[k]}}delete r[L.id]}function R(L){for(let P in r){let O=r[P];for(let B in O){let k=O[B];if(k[L.id]===void 0)continue;let X=k[L.id];for(let Z in X)h(X[Z].object),delete X[Z];delete k[L.id]}}}function y(L){for(let P in r){let O=r[P],B=L.isInstancedMesh===!0?L.id:0,k=O[B];if(k!==void 0){for(let X in k){let Z=k[X];for(let et in Z)h(Z[et].object),delete Z[et];delete k[X]}delete O[B],Object.keys(O).length===0&&delete r[P]}}}function T(){C(),s=!0,a!==i&&(a=i,c(a.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:f,disableUnusedAttributes:S}}function sp(n,t,e){let r;function i(l){r=l}function a(l,c){n.drawArrays(r,l,c),e.update(c,r,1)}function s(l,c,h){h!==0&&(n.drawArraysInstanced(r,l,c,h),e.update(c,r,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,r,1)}this.setMode=i,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function op(n,t,e,r){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(R){return!(R!==gr&&r.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let y=R===er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ar&&R!==mr&&!y&&r.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:v,maxSamples:w,samples:M}}function cp(n){let t=this,e=null,r=0,i=!1,a=!1,s=new Sr,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||r!==0||i;return i=u,r=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,m=n.get(d);if(!i||g===null||g.length===0||a&&!f)a?h(null):c();else{let S=a?0:r,E=S*4,v=m.clippingState||null;l.value=v,v=h(g,u,E,p);for(let w=0;w!==E;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(d,u,p,g){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let m=p+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,v=p;E!==x;++E,v+=4)s.copy(d[E]).applyMatrix4(S,o),s.normal.toArray(f,v),f[v+3]=s.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var Ii=4,lp=6,hp=20,up=256,Ma=new Tr,jl=new It,nc=null,ic=0,ac=0,sc=!1,dp=new F,Yn=new F,Co=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,r=.1,i=100,a={}){let{size:s=256,position:o=dp}=a;nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,r,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(nc,ic,ac),this._renderer.xr.enabled=sc,t.scissorTest=!1,Bi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===An||t.mapping===Wn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=e||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,r={magFilter:ze,minFilter:ze,generateMipmaps:!1,type:er,format:gr,colorSpace:Xi,depthBuffer:!1},i=Xl(t,e,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xl(t,e,r);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=fp(a)),this._blurMaterial=mp(a,t,e),this._ggxMaterial=pp(a,t,e)}return i}_compileMaterial(t){let e=new ne(new Re,t);this._renderer.compile(e,Ma)}_sceneToCubeUV(t,e,r,i,a){let l=new De(90,1,e,r),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(jl),d.toneMapping=tr,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ne(new kr,new Ke({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,f=x.material,m=!1,S=t.background;S?S.isColor&&(f.color.copy(S),t.background=null,m=!0):(f.color.copy(jl),m=!0);for(let E=0;E<6;E++){let v=E%3;v===0?(l.up.set(0,c[E],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[E],a.y,a.z)):v===1?(l.up.set(0,0,c[E]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[E],a.z)):(l.up.set(0,c[E],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[E]));let w=this._cubeSize;Bi(i,v*w,E>2?w:0,w,w),d.setRenderTarget(i),m&&d.render(x,l),d.render(t,l)}d.toneMapping=p,d.autoClear=u,t.background=S}_textureToCubeUV(t,e){let r=this._renderer,i=t.mapping===An||t.mapping===Wn;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());let a=i?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;let o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;Bi(e,0,0,3*l,2*l),r.setRenderTarget(e),r.render(s,Ma)}_applyPMREM(t){let e=this._renderer,r=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=r}_applyGGXFilter(t,e,r){let i=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[r];o.material=s;let l=s.uniforms,c=r/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,p=d*u,{_lodMax:g}=this,x=this._sizeLods[r],f=3*x*(r>g-Ii?r-g+Ii:0),m=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=g-e,Bi(a,f,m,3*x,2*x),i.setRenderTarget(a),i.render(o,Ma),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-r,Bi(t,f,m,3*x,2*x),i.setRenderTarget(t),i.render(o,Ma)}_blur(t,e,r,i){let a=this._pingPongRenderTarget,s=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,r,s),this._blurPass(a,t,r,r,s)}_blurPass(t,e,r,i,a){let s=this._renderer,o=this._blurMaterial,l=this._lodMeshes[i];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-r;let h=this._sizeLods[i],d=3*h*(i>this._lodMax-Ii?i-this._lodMax+Ii:0),u=4*(this._cubeSize-h);Bi(e,d,u,3*h,2*h),s.setRenderTarget(e),s.render(l,Ma)}};function fp(n){let t=[],e=[],r=n,i=n-Ii+1+lp;for(let a=0;a<i;a++){let s=Math.pow(2,r);t.push(s);let o=1/(s-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,p=3,g=new Float32Array(p*u*d),x=new Float32Array(p*u*d);for(let m=0;m<d;m++){let S=m%3*2/3-1,E=m>2?0:-1,v=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];g.set(v,p*u*m);for(let w=0;w<u;w++){let M=h[w*2]*2-1,R=h[w*2+1]*2-1;m===0?Yn.set(1,R,M):m===1?Yn.set(-M,1,-R):m===2?Yn.set(-M,R,1):m===3?Yn.set(-1,R,-M):m===4?Yn.set(-M,-1,R):Yn.set(M,R,-1),Yn.toArray(x,(m*u+w)*p)}}let f=new Re;f.setAttribute("position",new Ue(g,p)),f.setAttribute("outputDirection",new Ue(x,p)),e.push(new ne(f,null)),r>Ii&&r--}return{lodMeshes:e,sizeLods:t}}function Xl(n,t,e){let r=new Fe(n,t,e);return r.texture.mapping=pa,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Bi(n,t,e,r,i){n.viewport.set(t,e,r,i),n.scissor.set(t,e,r,i)}function pp(n,t,e){return new ke({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:up,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Io(),fragmentShader:`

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
		`,blending:Gr,depthTest:!1,depthWrite:!1})}function mp(n,t,e){return new ke({name:"SphericalGaussianBlur",defines:{SAMPLES:hp,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Io(),fragmentShader:`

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
		`,blending:Gr,depthTest:!1,depthWrite:!1})}function Zl(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Io(),fragmentShader:`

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
		`,blending:Gr,depthTest:!1,depthWrite:!1})}function Jl(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Io(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gr,depthTest:!1,depthWrite:!1})}function Io(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Bo=class extends Fe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let r={width:t,height:t,depth:1},i=[r,r,r,r,r,r];this.texture=new la(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new kr(5,5,5),a=new ke({name:"CubemapFromEquirect",uniforms:qn(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Qe,blending:Gr});a.uniforms.tEquirect.value=e;let s=new ne(i,a),o=e.minFilter;return e.minFilter===Hr&&(e.minFilter=ze),new Ns(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e=!0,r=!0,i=!0){let a=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,r,i);t.setRenderTarget(a)}};function gp(n){let t=new WeakMap,e=new WeakMap,r=null;function i(u,p=!1){return u==null?null:p?s(u):a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===Fs||p===Os)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Bo(g.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){let p=u.mapping,g=p===Fs||p===Os,x=p===An||p===Wn;if(g||x){let f=e.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return r===null&&(r=new Co(n)),f=g?r.fromEquirectangular(u,f):r.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let S=u.image;return g&&S&&S.height>0||x&&S&&l(S)?(r===null&&(r=new Co(n)),f=g?r.fromEquirectangular(u):r.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===Fs?u.mapping=An:p===Os&&(u.mapping=Wn),u}function l(u){let p=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function _p(n){let t={};function e(r){if(t[r]!==void 0)return t[r];let i=n.getExtension(r);return t[r]=i,i}return{has:function(r){return e(r)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(r){let i=e(r);return i===null&&zn("WebGLRenderer: "+r+" extension not supported."),i}}}function yp(n,t,e,r){let i={},a=new WeakMap;function s(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",s),delete i[u.id];let p=a.get(u);p&&(t.remove(p),a.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",s),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,x=0;if(g===void 0)return;if(p!==null){let S=p.array;x=p.version;for(let E=0,v=S.length;E<v;E+=3){let w=S[E+0],M=S[E+1],R=S[E+2];u.push(w,M,M,R,R,w)}}else{let S=g.array;x=g.version;for(let E=0,v=S.length/3-1;E<v;E+=3){let w=E+0,M=E+1,R=E+2;u.push(w,M,M,R,R,w)}}let f=new(g.count>=65535?na:ra)(u,1);f.version=x;let m=a.get(d);m&&t.remove(m),a.set(d,f)}function h(d){let u=a.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function xp(n,t,e){let r;function i(d){r=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function l(d,u){n.drawElements(r,u,a,d*s),e.update(u,r,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(r,u,a,d*s,p),e.update(u,r,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,a,d,0,p);let x=0;for(let f=0;f<p;f++)x+=u[f];e.update(x,r,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bp(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,s,o){switch(e.calls++,s){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:Dt("WebGLInfo: Unknown draw mode:",s);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:r}}function vp(n,t,e){let r=new WeakMap,i=new _e;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=r.get(o);if(u===void 0||u.count!==d){let T=function(){R.dispose(),r.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let v=o.attributes.position.count*E,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*w*4*d),R=new Qi(M,v,w,d);R.type=mr,R.needsUpdate=!0;let y=E*4;for(let C=0;C<d;C++){let L=f[C],P=m[C],O=S[C],B=v*w*4*C;for(let k=0;k<L.count;k++){let X=k*y;p===!0&&(i.fromBufferAttribute(L,k),M[B+X+0]=i.x,M[B+X+1]=i.y,M[B+X+2]=i.z,M[B+X+3]=0),g===!0&&(i.fromBufferAttribute(P,k),M[B+X+4]=i.x,M[B+X+5]=i.y,M[B+X+6]=i.z,M[B+X+7]=0),x===!0&&(i.fromBufferAttribute(O,k),M[B+X+8]=i.x,M[B+X+9]=i.y,M[B+X+10]=i.z,M[B+X+11]=O.itemSize===4?i.w:1)}}u={count:d,texture:R,size:new Ot(v,w)},r.set(o,u),o.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function Mp(n,t,e,r,i){let a=new WeakMap;function s(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return u}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:o}}var Sp={[P0]:"LINEAR_TONE_MAPPING",[N0]:"REINHARD_TONE_MAPPING",[L0]:"CINEON_TONE_MAPPING",[D0]:"ACES_FILMIC_TONE_MAPPING",[F0]:"AGX_TONE_MAPPING",[O0]:"NEUTRAL_TONE_MAPPING",[U0]:"CUSTOM_TONE_MAPPING"};function wp(n,t,e,r,i,a){let s=new Fe(t,e,{type:n,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Re;c.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let h=new bs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ne(c,h),u=new Tr(-1,1,1,-1,0,1),p=null,g=null,x=!1,f,m=null,S=[],E=!1;this.setSize=function(v,w){s.setSize(v,w),o!==null&&o.setSize(v,w),l!==null&&l.setSize(v,w);for(let M=0;M<S.length;M++){let R=S[M];R.setSize&&R.setSize(v,w)}},this.setEffects=function(v){S=v,E=S.length>0&&S[0].isRenderPass===!0;let w=s.width,M=s.height;S.length>0&&o===null&&(o=new Fe(w,M,{type:er,depthBuffer:!1,stencilBuffer:!1}),l=new Fe(w,M,{type:er,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<S.length;R++){let y=S[R];y.setSize&&y.setSize(w,M)}},this.begin=function(v,w){if(x||v.toneMapping===tr&&S.length===0)return!1;if(m=w,w!==null){let M=w.width,R=w.height;(s.width!==M||s.height!==R)&&this.setSize(M,R)}return E===!1&&v.setRenderTarget(s),f=v.toneMapping,v.toneMapping=tr,!0},this.hasRenderPass=function(){return E},this.end=function(v,w){v.toneMapping=f,x=!0;let M=s,R=o;for(let y=0;y<S.length;y++){let T=S[y];T.enabled!==!1&&(T.render(v,R,M,w),T.needsSwap!==!1&&(M=R,R=R===o?l:o))}if(p!==v.outputColorSpace||g!==v.toneMapping){p=v.outputColorSpace,g=v.toneMapping,h.defines={},Jt.getTransfer(p)===re&&(h.defines.SRGB_TRANSFER="");let y=Sp[g];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(m),v.render(d,u),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var gh=new $e,lc=new zr(1,1),_h=new Qi,yh=new _s,xh=new la,$l=[],Kl=[],Ql=new Float32Array(16),th=new Float32Array(9),eh=new Float32Array(4);function Li(n,t,e){let r=n[0];if(r<=0||r>0)return n;let i=t*e,a=$l[i];if(a===void 0&&(a=new Float32Array(i),$l[i]=a),t!==0){r.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=e,n[s].toArray(a,o)}return a}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,r=n.length;e<r;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,r=t.length;e<r;e++)n[e]=t[e]}function Po(n,t){let e=Kl[t];e===void 0&&(e=new Int32Array(t),Kl[t]=e);for(let r=0;r!==t;++r)e[r]=n.allocateTextureUnit();return e}function Ep(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Tp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function Ap(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function Rp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function Cp(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Be(e,r))return;eh.set(r),n.uniformMatrix2fv(this.addr,!1,eh),Ie(e,r)}}function Bp(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Be(e,r))return;th.set(r),n.uniformMatrix3fv(this.addr,!1,th),Ie(e,r)}}function Ip(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Be(e,r))return;Ql.set(r),n.uniformMatrix4fv(this.addr,!1,Ql),Ie(e,r)}}function Pp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Np(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function Lp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function Dp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function Up(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function Op(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function zp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function kp(n,t,e){let r=this.cache,i=e.allocateTextureUnit();r[0]!==i&&(n.uniform1i(this.addr,i),r[0]=i);let a;this.type===n.SAMPLER_2D_SHADOW?(lc.compareFunction=e.isReversedDepthBuffer()?To:Eo,a=lc):a=gh,e.setTexture2D(t||a,i)}function Vp(n,t,e){let r=this.cache,i=e.allocateTextureUnit();r[0]!==i&&(n.uniform1i(this.addr,i),r[0]=i),e.setTexture3D(t||yh,i)}function Gp(n,t,e){let r=this.cache,i=e.allocateTextureUnit();r[0]!==i&&(n.uniform1i(this.addr,i),r[0]=i),e.setTextureCube(t||xh,i)}function Hp(n,t,e){let r=this.cache,i=e.allocateTextureUnit();r[0]!==i&&(n.uniform1i(this.addr,i),r[0]=i),e.setTexture2DArray(t||_h,i)}function Wp(n){switch(n){case 5126:return Ep;case 35664:return Tp;case 35665:return Ap;case 35666:return Rp;case 35674:return Cp;case 35675:return Bp;case 35676:return Ip;case 5124:case 35670:return Pp;case 35667:case 35671:return Np;case 35668:case 35672:return Lp;case 35669:case 35673:return Dp;case 5125:return Up;case 36294:return Fp;case 36295:return Op;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return kp;case 35679:case 36299:case 36307:return Vp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Hp}}function qp(n,t){n.uniform1fv(this.addr,t)}function Yp(n,t){let e=Li(t,this.size,2);n.uniform2fv(this.addr,e)}function jp(n,t){let e=Li(t,this.size,3);n.uniform3fv(this.addr,e)}function Xp(n,t){let e=Li(t,this.size,4);n.uniform4fv(this.addr,e)}function Zp(n,t){let e=Li(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jp(n,t){let e=Li(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $p(n,t){let e=Li(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Kp(n,t){n.uniform1iv(this.addr,t)}function Qp(n,t){n.uniform2iv(this.addr,t)}function tm(n,t){n.uniform3iv(this.addr,t)}function em(n,t){n.uniform4iv(this.addr,t)}function rm(n,t){n.uniform1uiv(this.addr,t)}function nm(n,t){n.uniform2uiv(this.addr,t)}function im(n,t){n.uniform3uiv(this.addr,t)}function am(n,t){n.uniform4uiv(this.addr,t)}function sm(n,t,e){let r=this.cache,i=t.length,a=Po(e,i);Be(r,a)||(n.uniform1iv(this.addr,a),Ie(r,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=lc:s=gh;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||s,a[o])}function om(n,t,e){let r=this.cache,i=t.length,a=Po(e,i);Be(r,a)||(n.uniform1iv(this.addr,a),Ie(r,a));for(let s=0;s!==i;++s)e.setTexture3D(t[s]||yh,a[s])}function cm(n,t,e){let r=this.cache,i=t.length,a=Po(e,i);Be(r,a)||(n.uniform1iv(this.addr,a),Ie(r,a));for(let s=0;s!==i;++s)e.setTextureCube(t[s]||xh,a[s])}function lm(n,t,e){let r=this.cache,i=t.length,a=Po(e,i);Be(r,a)||(n.uniform1iv(this.addr,a),Ie(r,a));for(let s=0;s!==i;++s)e.setTexture2DArray(t[s]||_h,a[s])}function hm(n){switch(n){case 5126:return qp;case 35664:return Yp;case 35665:return jp;case 35666:return Xp;case 35674:return Zp;case 35675:return Jp;case 35676:return $p;case 5124:case 35670:return Kp;case 35667:case 35671:return Qp;case 35668:case 35672:return tm;case 35669:case 35673:return em;case 5125:return rm;case 36294:return nm;case 36295:return im;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return lm}}var hc=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.setValue=Wp(e.type)}},uc=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hm(e.type)}},dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,r){let i=this.seq;for(let a=0,s=i.length;a!==s;++a){let o=i[a];o.setValue(t,e[o.id],r)}}},oc=/(\w+)(\])?(\[|\.)?/g;function rh(n,t){n.seq.push(t),n.map[t.id]=t}function um(n,t,e){let r=n.name,i=r.length;for(oc.lastIndex=0;;){let a=oc.exec(r),s=oc.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===i){rh(e,c===void 0?new hc(o,n,t):new uc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new dc(o),rh(e,d)),e=d}}}var Pi=class{constructor(t,e){this.seq=[],this.map={};let r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){let o=t.getActiveUniform(e,s),l=t.getUniformLocation(e,o.name);um(o,l,this)}let i=[],a=[];for(let s of this.seq)s.type===t.SAMPLER_2D_SHADOW||s.type===t.SAMPLER_CUBE_SHADOW||s.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(s):a.push(s);i.length>0&&(this.seq=i.concat(a))}setValue(t,e,r,i){let a=this.map[e];a!==void 0&&a.setValue(t,r,i)}setOptional(t,e,r){let i=e[r];i!==void 0&&this.setValue(t,r,i)}static upload(t,e,r,i){for(let a=0,s=e.length;a!==s;++a){let o=e[a],l=r[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let r=[];for(let i=0,a=t.length;i!==a;++i){let s=t[i];s.id in e&&r.push(s)}return r}};function nh(n,t,e){let r=n.createShader(t);return n.shaderSource(r,e),n.compileShader(r),r}var dm=37297,fm=0;function pm(n,t){let e=n.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let s=i;s<a;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${e[s]}`)}return r.join(`
`)}var ih=new zt;function mm(n){Jt._getMatrix(ih,Jt.workingColorSpace,n);let t=`mat3( ${ih.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(n)){case Zi:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ah(n,t,e){let r=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+pm(n.getShaderSource(t),o)}else return a}function gm(n,t){let e=mm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var _m={[P0]:"Linear",[N0]:"Reinhard",[L0]:"Cineon",[D0]:"ACESFilmic",[F0]:"AgX",[O0]:"Neutral",[U0]:"Custom"};function ym(n,t){let e=_m[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ro=new F;function xm(){Jt.getLuminanceCoefficients(Ro);let n=Ro.x.toFixed(4),t=Ro.y.toFixed(4),e=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function vm(n){let t=[];for(let e in n){let r=n[e];r!==!1&&t.push("#define "+e+" "+r)}return t.join(`
`)}function Mm(n,t){let e={},r=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let a=n.getActiveAttrib(t,i),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[s]={type:a.type,location:n.getAttribLocation(t,s),locationSize:o}}return e}function wa(n){return n!==""}function sh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function oh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(n){return n.replace(Sm,Em)}var wm=new Map;function Em(n,t){let e=Ht[t];if(e===void 0){let r=wm.get(t);if(r!==void 0)e=Ht[r],Ut('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return fc(e)}var Tm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(n){return n.replace(Tm,Am)}function Am(n,t,e,r){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function lh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Rm={[on]:"SHADOWMAP_TYPE_PCF",[Ti]:"SHADOWMAP_TYPE_VSM"};function Cm(n){return Rm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bm={[An]:"ENVMAP_TYPE_CUBE",[Wn]:"ENVMAP_TYPE_CUBE",[pa]:"ENVMAP_TYPE_CUBE_UV"};function Im(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Bm[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Pm={[Wn]:"ENVMAP_MODE_REFRACTION"};function Nm(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Pm[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lm={[Us]:"ENVMAP_BLENDING_MULTIPLY",[Tl]:"ENVMAP_BLENDING_MIX",[Al]:"ENVMAP_BLENDING_ADD"};function Dm(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Lm[n.combine]||"ENVMAP_BLENDING_NONE"}function Um(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:r,maxMip:e}}function Fm(n,t,e,r){let i=n.getContext(),a=e.defines,s=e.vertexShader,o=e.fragmentShader,l=Cm(e),c=Im(e),h=Nm(e),d=Dm(e),u=Um(e),p=bm(e),g=vm(a),x=i.createProgram(),f,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wa).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wa).join(`
`),m.length>0&&(m+=`
`)):(f=[lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),m=[lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==tr?"#define TONE_MAPPING":"",e.toneMapping!==tr?Ht.tonemapping_pars_fragment:"",e.toneMapping!==tr?ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,gm("linearToOutputTexel",e.outputColorSpace),xm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wa).join(`
`)),s=fc(s),s=sh(s,e),s=oh(s,e),o=fc(o),o=sh(o,e),o=oh(o,e),s=ch(s),o=ch(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===j0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===j0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=S+f+s,v=S+m+o,w=nh(i,i.VERTEX_SHADER,E),M=nh(i,i.FRAGMENT_SHADER,v);i.attachShader(x,w),i.attachShader(x,M),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(L){if(n.debug.checkShaderErrors){let P=i.getProgramInfoLog(x)||"",O=i.getShaderInfoLog(w)||"",B=i.getShaderInfoLog(M)||"",k=P.trim(),X=O.trim(),Z=B.trim(),et=!0,j=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(et=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,x,w,M);else{let z=ah(i,w,"vertex"),W=ah(i,M,"fragment");Dt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+z+`
`+W)}else k!==""?Ut("WebGLProgram: Program Info Log:",k):(X===""||Z==="")&&(j=!1);j&&(L.diagnostics={runnable:et,programLog:k,vertexShader:{log:X,prefix:f},fragmentShader:{log:Z,prefix:m}})}i.deleteShader(w),i.deleteShader(M),y=new Pi(i,x),T=Mm(i,x)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(x,dm)),C},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=M,this}var Om=0,pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,r){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(r)===!1&&(i.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let r of e)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,r=e.get(t);return r===void 0&&(r=new Set,e.set(t,r)),r}_getShaderStage(t){let e=this.shaderCache,r=e.get(t);return r===void 0&&(r=new mc(t),e.set(t,r)),r}},mc=class{constructor(t){this.id=Om++,this.code=t,this.usedTimes=0}};function zm(n){return n===Cn||n===ba||n===va}function km(n,t,e,r,i,a){let s=new ta,o=new pc,l=new Set,c=[],h=new Map,d=r.logarithmicDepthBuffer,u=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,T,C,L,P,O){let B=L.fog,k=P.geometry,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,et=t.get(y.envMap||X,Z),j=et&&et.mapping===pa?et.image.height:null,z=p[y.type];y.precision!==null&&(u=r.getMaxPrecision(y.precision),u!==y.precision&&Ut("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let W=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ot=W!==void 0?W.length:0,st=0;k.morphAttributes.position!==void 0&&(st=1),k.morphAttributes.normal!==void 0&&(st=2),k.morphAttributes.color!==void 0&&(st=3);let Tt,Ft,Lt,Y;if(z){let de=qr[z];Tt=de.vertexShader,Ft=de.fragmentShader}else{Tt=y.vertexShader,Ft=y.fragmentShader;let de=o.getVertexShaderStage(y),te=o.getFragmentShaderStage(y);o.update(y,de,te),Lt=de.id,Y=te.id}let tt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),kt=P.isInstancedMesh===!0,bt=P.isBatchedMesh===!0,Wt=!!y.map,Ce=!!y.matcap,jt=!!et,Qt=!!y.aoMap,ue=!!y.lightMap,Zt=!!y.bumpMap&&y.wireframe===!1,ge=!!y.normalMap,Pe=!!y.displacementMap,ir=!!y.emissiveMap,xe=!!y.metalnessMap,we=!!y.roughnessMap,D=y.anisotropy>0,Ge=y.clearcoat>0,ie=y.dispersion>0,A=y.retroreflectivity>0,_=y.iridescence>0,U=y.sheen>0,H=y.transmission>0,J=D&&!!y.anisotropyMap,it=Ge&&!!y.clearcoatMap,ct=Ge&&!!y.clearcoatNormalMap,$=Ge&&!!y.clearcoatRoughnessMap,Q=_&&!!y.iridescenceMap,lt=_&&!!y.iridescenceThicknessMap,Rt=U&&!!y.sheenColorMap,ft=U&&!!y.sheenRoughnessMap,ht=!!y.specularMap,Ct=!!y.specularColorMap,Pt=!!y.specularIntensityMap,Vt=H&&!!y.transmissionMap,N=H&&!!y.thicknessMap,ut=!!y.gradientMap,K=!!y.alphaMap,dt=y.alphaTest>0,yt=!!y.alphaHash,rt=!!y.extensions,Bt=tr;y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Bt=n.toneMapping);let Et={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:Tt,fragmentShader:Ft,defines:y.defines,customVertexShaderID:Lt,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:bt,batchingColor:bt&&P._colorsTexture!==null,instancing:kt,instancingColor:kt&&P.instanceColor!==null,instancingMorph:kt&&P.morphTexture!==null,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Wt,matcap:Ce,envMap:jt,envMapMode:jt&&et.mapping,envMapCubeUVHeight:j,aoMap:Qt,lightMap:ue,bumpMap:Zt,normalMap:ge,displacementMap:Pe,emissiveMap:ir,normalMapObjectSpace:ge&&y.normalMapType===Bl,normalMapTangentSpace:ge&&y.normalMapType===wo,packedNormalMap:ge&&y.normalMapType===wo&&zm(y.normalMap.format),metalnessMap:xe,roughnessMap:we,anisotropy:D,anisotropyMap:J,clearcoat:Ge,clearcoatMap:it,clearcoatNormalMap:ct,clearcoatRoughnessMap:$,dispersion:ie,retroreflection:A,iridescence:_,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:U,sheenColorMap:Rt,sheenRoughnessMap:ft,specularMap:ht,specularColorMap:Ct,specularIntensityMap:Pt,transmission:H,transmissionMap:Vt,thicknessMap:N,gradientMap:ut,opaque:y.transparent===!1&&y.blending===Ai&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:dt,alphaHash:yt,combine:y.combine,mapUv:Wt&&g(y.map.channel),aoMapUv:Qt&&g(y.aoMap.channel),lightMapUv:ue&&g(y.lightMap.channel),bumpMapUv:Zt&&g(y.bumpMap.channel),normalMapUv:ge&&g(y.normalMap.channel),displacementMapUv:Pe&&g(y.displacementMap.channel),emissiveMapUv:ir&&g(y.emissiveMap.channel),metalnessMapUv:xe&&g(y.metalnessMap.channel),roughnessMapUv:we&&g(y.roughnessMap.channel),anisotropyMapUv:J&&g(y.anisotropyMap.channel),clearcoatMapUv:it&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ct&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(y.sheenRoughnessMap.channel),specularMapUv:ht&&g(y.specularMap.channel),specularColorMapUv:Ct&&g(y.specularColorMap.channel),specularIntensityMapUv:Pt&&g(y.specularIntensityMap.channel),transmissionMapUv:Vt&&g(y.transmissionMap.channel),thicknessMapUv:N&&g(y.thicknessMap.channel),alphaMapUv:K&&g(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ge||D),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(Wt||K),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&ge===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:st,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Wt&&y.map.isVideoTexture===!0&&Jt.getTransfer(y.map.colorSpace)===re,decodeVideoTextureEmissive:ir&&y.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(y.emissiveMap.colorSpace)===re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pr,flipSided:y.side===Qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:rt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&y.extensions.multiDraw===!0||bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function f(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)T.push(C),T.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(T,y),S(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function m(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function S(y,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),y.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),y.push(s.mask)}function E(y){let T=p[y.type],C;if(T){let L=qr[T];C=Wl.clone(L.uniforms)}else C=y.uniforms;return C}function v(y,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new Fm(n,T,y,i),c.push(C),h.set(T,C)),C}function w(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function R(){o.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:E,acquireProgram:v,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:R}}function Vm(){let n=new WeakMap;function t(s){return n.has(s)}function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function r(s){n.delete(s)}function i(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:r,update:i,dispose:a}}function Gm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function hh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function uh(){let n=[],t=0,e=[],r=[],i=[];function a(){t=0,e.length=0,r.length=0,i.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,x,f,m){let S=n[t];return S===void 0?(S={id:u.id,object:u,geometry:p,material:g,materialVariant:s(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:m},n[t]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=g,S.materialVariant=s(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=f,S.group=m),t++,S}function l(u,p,g,x,f,m,S){S.reversedDepth===!0&&(f=-f);let E=o(u,p,g,x,f,m);g.transmission>0?r.push(E):g.transparent===!0?i.push(E):e.push(E)}function c(u,p,g,x,f,m){let S=o(u,p,g,x,f,m);g.transmission>0?r.unshift(S):g.transparent===!0?i.unshift(S):e.unshift(S)}function h(u,p){e.length>1&&e.sort(u||Gm),r.length>1&&r.sort(p||hh),i.length>1&&i.sort(p||hh)}function d(){for(let u=t,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:r,transparent:i,init:a,push:l,unshift:c,finish:d,sort:h}}function Hm(){let n=new WeakMap;function t(r,i){let a=n.get(r),s;return a===void 0?(s=new uh,n.set(r,[s])):i>=a.length?(s=new uh,a.push(s)):s=a[i],s}function e(){n=new WeakMap}return{get:t,dispose:e}}function Wm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new It};break;case"SpotLight":e={position:new F,direction:new F,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function qm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ym=0;function jm(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Xm(n){let t=new Wm,e=qm(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new F);let i=new F,a=new qt,s=new qt;function o(c){let h=0,d=0,u=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let p=0,g=0,x=0,f=0,m=0,S=0,E=0,v=0,w=0,M=0,R=0,y=0,T=0,C=0;c.sort(jm);for(let P=0,O=c.length;P<O;P++){let B=c[P],k=B.color,X=B.intensity,Z=B.distance,et=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Cn?et=B.shadow.map.texture:et=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=k.r*X,d+=k.g*X,u+=k.b*X;else if(B.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(B.sh.coefficients[j],X);C++}else if(B.isSunLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let z=B.shadow,W=e.get(B);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),r.sunShadow[g]=W,r.sunShadowMap[g]=et;let ot=z.getViewportCount();for(let st=0;st<ot;st++)r.sunShadowMatrix[x+st]=z.getMatrix(st),r.sunShadowCascade[x+st]=z._cascadeData[st];x+=ot,g++}r.sun[p]=j,p++}else if(B.isDirectionalLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let z=B.shadow,W=e.get(B);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,r.directionalShadow[f]=W,r.directionalShadowMap[f]=et,r.directionalShadowMatrix[f]=B.shadow.matrix,w++}r.directional[f]=j,f++}else if(B.isSpotLight){let j=t.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy(k).multiplyScalar(X),j.distance=Z,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,r.spot[S]=j;let z=B.shadow;if(B.map&&(r.spotLightMap[y]=B.map,y++,z.updateMatrices(B),B.castShadow&&T++),r.spotLightMatrix[S]=z.matrix,B.castShadow){let W=e.get(B);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,r.spotShadow[S]=W,r.spotShadowMap[S]=et,R++}S++}else if(B.isRectAreaLight){let j=t.get(B);j.color.copy(k).multiplyScalar(X),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),r.rectArea[E]=j,E++}else if(B.isPointLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){let z=B.shadow,W=e.get(B);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,W.shadowCameraNear=z.camera.near,W.shadowCameraFar=z.camera.far,r.pointShadow[m]=W,r.pointShadowMap[m]=et,r.pointShadowMatrix[m]=B.shadow.matrix,M++}r.point[m]=j,m++}else if(B.isHemisphereLight){let j=t.get(B);j.skyColor.copy(B.color).multiplyScalar(X),j.groundColor.copy(B.groundColor).multiplyScalar(X),r.hemi[v]=j,v++}}E>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=pt.LTC_FLOAT_1,r.rectAreaLTC2=pt.LTC_FLOAT_2):(r.rectAreaLTC1=pt.LTC_HALF_1,r.rectAreaLTC2=pt.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let L=r.hash;(L.sunLength!==p||L.directionalLength!==f||L.pointLength!==m||L.spotLength!==S||L.rectAreaLength!==E||L.hemiLength!==v||L.numSunShadows!==g||L.numDirectionalShadows!==w||L.numPointShadows!==M||L.numSpotShadows!==R||L.numSpotMaps!==y||L.numLightProbes!==C)&&(r.sun.length=p,r.directional.length=f,r.spot.length=S,r.rectArea.length=E,r.point.length=m,r.hemi.length=v,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=x,r.sunShadowCascade.length=x,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.directionalShadowMatrix.length=w,r.pointShadow.length=M,r.pointShadowMap.length=M,r.pointShadowMatrix.length=M,r.spotShadow.length=R,r.spotShadowMap.length=R,r.spotLightMatrix.length=R+y-T,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=T,r.numLightProbes=C,L.sunLength=p,L.directionalLength=f,L.pointLength=m,L.spotLength=S,L.rectAreaLength=E,L.hemiLength=v,L.numSunShadows=g,L.numDirectionalShadows=w,L.numPointShadows=M,L.numSpotShadows=R,L.numSpotMaps=y,L.numLightProbes=C,r.version=Ym++)}function l(c,h){let d=0,u=0,p=0,g=0,x=0,f=0,m=h.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let v=c[S];if(v.isSunLight){let w=r.sun[d];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let w=r.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),u++}else if(v.isSpotLight){let w=r.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let w=r.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),s.identity(),a.copy(v.matrixWorld),a.premultiply(m),s.extractRotation(a),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(s),w.halfHeight.applyMatrix4(s),x++}else if(v.isPointLight){let w=r.point[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let w=r.hemi[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:r}}function dh(n){let t=new Xm(n),e=[],r=[],i=[];function a(u){d.camera=u,e.length=0,r.length=0,i.length=0}function s(u){e.push(u)}function o(u){r.push(u)}function l(u){i.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:h,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function Zm(n){let t=new WeakMap;function e(i,a=0){let s=t.get(i),o;return s===void 0?(o=new dh(n),t.set(i,[o])):a>=s.length?(o=new dh(n),s.push(o)):o=s[a],o}function r(){t=new WeakMap}return{get:e,dispose:r}}var Jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$m=`uniform sampler2D shadow_pass;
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
}`,Km=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Qm=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],fh=new qt,Sa=new F,cc=new F;function t1(n,t,e){let r=new Si,i=new Ot,a=new Ot,s=new _e,o=new vs,l=new Ms,c={},h=e.maxTextureSize,d={[Tn]:Qe,[Qe]:Tn,[pr]:pr},u=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Jm,fragmentShader:$m}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ne(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=on;let m=this.type;this.render=function(M,R,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===ol&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=on);let T=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Gr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let O=m!==this.type;O&&R.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(k=>k.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,k=M.length;B<k;B++){let X=M[B],Z=X.shadow;if(Z===void 0){Ut("WebGLShadowMap:",X,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let et=Z.getFrameExtents();i.multiply(et),a.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/et.x),i.x=a.x*et.x,Z.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/et.y),i.y=a.y*et.y,Z.mapSize.y=a.y));let j=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=j,Z.map===null||O===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ti){if(X.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Fe(i.x,i.y,{format:Cn,type:er,minFilter:ze,magFilter:ze,generateMipmaps:!1}),Z.map.texture.name=X.name+".shadowMap",Z.map.depthTexture=new zr(i.x,i.y,mr),Z.map.depthTexture.name=X.name+".shadowMapDepth",Z.map.depthTexture.format=Lr,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ve,Z.map.depthTexture.magFilter=ve}else X.isPointLight?(Z.map=new Bo(i.x),Z.map.depthTexture=new xs(i.x,hr)):(Z.map=new Fe(i.x,i.y),Z.map.depthTexture=new zr(i.x,i.y,hr)),Z.map.depthTexture.name=X.name+".shadowMap",Z.map.depthTexture.format=Lr,this.type===on?(Z.map.depthTexture.compareFunction=j?To:Eo,Z.map.depthTexture.minFilter=ze,Z.map.depthTexture.magFilter=ze):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ve,Z.map.depthTexture.magFilter=ve);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==i.x||Z.map.height!==i.y)&&Z.map.setSize(i.x,i.y);let z=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();X.isPointLight!==!0&&Z.updateMatrices(X,y);for(let W=0;W<z;W++){let ot=Z.getCamera(W);if(X.isPointLight){let st=Z.camera,Tt=Z.matrix,Ft=X.distance||st.far;Ft!==st.far&&(st.far=Ft,st.updateProjectionMatrix()),Sa.setFromMatrixPosition(X.matrixWorld),st.position.copy(Sa),cc.copy(st.position),cc.add(Km[W]),st.up.copy(Qm[W]),st.lookAt(cc),st.updateMatrixWorld(),Tt.makeTranslation(-Sa.x,-Sa.y,-Sa.z),fh.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(fh,st.coordinateSystem,st.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,W),n.clear();else{W===0&&(n.setRenderTarget(Z.map),n.clear());let st=Z.getViewport(W);s.set(a.x*st.x,a.y*st.y,a.x*st.z,a.y*st.w),P.viewport(s)}r=Z.getFrustum(W),v(R,y,ot,X,this.type)}Z.isPointLightShadow!==!0&&this.type===Ti&&S(Z,y),Z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(T,C,L)};function S(M,R){let y=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Fe(i.x,i.y,{format:Cn,type:er}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,y,u,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,y,p,x,null)}function E(M,R,y,T){let C=null,L=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)C=L;else if(C=y.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let P=C.uuid,O=R.uuid,B=c[P];B===void 0&&(B={},c[P]=B);let k=B[O];k===void 0&&(k=C.clone(),B[O]=k,R.addEventListener("dispose",w)),C=k}if(C.visible=R.visible,C.wireframe=R.wireframe,T===Ti?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:d[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=n.properties.get(C);P.light=y}return C}function v(M,R,y,T,C){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Ti)&&(!M.frustumCulled||M.intersectsFrustum(r))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let O=t.update(M),B=M.material;if(Array.isArray(B)){let k=O.groups;for(let X=0,Z=k.length;X<Z;X++){let et=k[X],j=B[et.materialIndex];if(j&&j.visible){let z=E(M,j,T,C);M.onBeforeShadow(n,M,R,y,O,z,et),n.renderBufferDirect(y,null,O,z,M,et),M.onAfterShadow(n,M,R,y,O,z,et)}}}else if(B.visible){let k=E(M,B,T,C);M.onBeforeShadow(n,M,R,y,O,k,null),n.renderBufferDirect(y,null,O,k,M,null),M.onAfterShadow(n,M,R,y,O,k,null)}}let P=M.children;for(let O=0,B=P.length;O<B;O++)v(P[O],R,y,T,C)}function w(M){M.target.removeEventListener("dispose",w);for(let y in c){let T=c[y],C=M.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function e1(n,t){function e(){let N=!1,ut=new _e,K=null,dt=new _e(0,0,0,0);return{setMask:function(yt){K!==yt&&!N&&(n.colorMask(yt,yt,yt,yt),K=yt)},setLocked:function(yt){N=yt},setClear:function(yt,rt,Bt,Et,de){de===!0&&(yt*=Et,rt*=Et,Bt*=Et),ut.set(yt,rt,Bt,Et),dt.equals(ut)===!1&&(n.clearColor(yt,rt,Bt,Et),dt.copy(ut))},reset:function(){N=!1,K=null,dt.set(-1,0,0,0)}}}function r(){let N=!1,ut=!1,K=null,dt=null,yt=null;return{setReversed:function(rt){if(ut!==rt){let Bt=t.get("EXT_clip_control");rt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),ut=rt;let Et=yt;yt=null,this.setClear(Et)}},getReversed:function(){return ut},setTest:function(rt){rt?tt(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(rt){K!==rt&&!N&&(n.depthMask(rt),K=rt)},setFunc:function(rt){if(ut&&(rt=Vl[rt]),dt!==rt){switch(rt){case ss:n.depthFunc(n.NEVER);break;case os:n.depthFunc(n.ALWAYS);break;case cs:n.depthFunc(n.LESS);break;case _i:n.depthFunc(n.LEQUAL);break;case ls:n.depthFunc(n.EQUAL);break;case hs:n.depthFunc(n.GEQUAL);break;case us:n.depthFunc(n.GREATER);break;case ds:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=rt}},setLocked:function(rt){N=rt},setClear:function(rt){yt!==rt&&(yt=rt,ut&&(rt=1-rt),n.clearDepth(rt))},reset:function(){N=!1,K=null,dt=null,yt=null,ut=!1}}}function i(){let N=!1,ut=null,K=null,dt=null,yt=null,rt=null,Bt=null,Et=null,de=null;return{setTest:function(te){N||(te?tt(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(te){ut!==te&&!N&&(n.stencilMask(te),ut=te)},setFunc:function(te,xr,Cr){(K!==te||dt!==xr||yt!==Cr)&&(n.stencilFunc(te,xr,Cr),K=te,dt=xr,yt=Cr)},setOp:function(te,xr,Cr){(rt!==te||Bt!==xr||Et!==Cr)&&(n.stencilOp(te,xr,Cr),rt=te,Bt=xr,Et=Cr)},setLocked:function(te){N=te},setClear:function(te){de!==te&&(n.clearStencil(te),de=te)},reset:function(){N=!1,ut=null,K=null,dt=null,yt=null,rt=null,Bt=null,Et=null,de=null}}}let a=new e,s=new r,o=new i,l=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],x=null,f=!1,m=null,S=null,E=null,v=null,w=null,M=null,R=null,y=new It(0,0,0),T=0,C=!1,L=null,P=null,O=null,B=null,k=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,et=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=et>=1):j.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=et>=2);let z=null,W={},ot=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),Tt=new _e().fromArray(ot),Ft=new _e().fromArray(st);function Lt(N,ut,K,dt){let yt=new Uint8Array(4),rt=n.createTexture();n.bindTexture(N,rt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<K;Bt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(ut+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return rt}let Y={};Y[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),tt(n.DEPTH_TEST),s.setFunc(_i),Zt(!1),ge(A0),tt(n.CULL_FACE),Qt(Gr);function tt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Mt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function kt(N,ut){return u[N]!==ut?(n.bindFramebuffer(N,ut),u[N]=ut,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ut),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function bt(N,ut){let K=g,dt=!1;if(N){K=p.get(ut),K===void 0&&(K=[],p.set(ut,K));let yt=N.textures;if(K.length!==yt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,Bt=yt.length;rt<Bt;rt++)K[rt]=n.COLOR_ATTACHMENT0+rt;K.length=yt.length,dt=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,dt=!0);dt&&n.drawBuffers(K)}function Wt(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let Ce={[Hn]:n.FUNC_ADD,[ll]:n.FUNC_SUBTRACT,[hl]:n.FUNC_REVERSE_SUBTRACT};Ce[ul]=n.MIN,Ce[dl]=n.MAX;let jt={[fl]:n.ZERO,[pl]:n.ONE,[ml]:n.SRC_COLOR,[B0]:n.SRC_ALPHA,[vl]:n.SRC_ALPHA_SATURATE,[xl]:n.DST_COLOR,[_l]:n.DST_ALPHA,[gl]:n.ONE_MINUS_SRC_COLOR,[I0]:n.ONE_MINUS_SRC_ALPHA,[bl]:n.ONE_MINUS_DST_COLOR,[yl]:n.ONE_MINUS_DST_ALPHA,[Ml]:n.CONSTANT_COLOR,[Sl]:n.ONE_MINUS_CONSTANT_COLOR,[wl]:n.CONSTANT_ALPHA,[El]:n.ONE_MINUS_CONSTANT_ALPHA};function Qt(N,ut,K,dt,yt,rt,Bt,Et,de,te){if(N===Gr){f===!0&&(Mt(n.BLEND),f=!1);return}if(f===!1&&(tt(n.BLEND),f=!0),N!==cl){if(N!==m||te!==C){if((S!==Hn||w!==Hn)&&(n.blendEquation(n.FUNC_ADD),S=Hn,w=Hn),te)switch(N){case Ai:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cn:n.blendFunc(n.ONE,n.ONE);break;case R0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case C0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Dt("WebGLState: Invalid blending: ",N);break}else switch(N){case Ai:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case R0:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case C0:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",N);break}E=null,v=null,M=null,R=null,y.set(0,0,0),T=0,m=N,C=te}return}yt=yt||ut,rt=rt||K,Bt=Bt||dt,(ut!==S||yt!==w)&&(n.blendEquationSeparate(Ce[ut],Ce[yt]),S=ut,w=yt),(K!==E||dt!==v||rt!==M||Bt!==R)&&(n.blendFuncSeparate(jt[K],jt[dt],jt[rt],jt[Bt]),E=K,v=dt,M=rt,R=Bt),(Et.equals(y)===!1||de!==T)&&(n.blendColor(Et.r,Et.g,Et.b,de),y.copy(Et),T=de),m=N,C=!1}function ue(N,ut){N.side===pr?Mt(n.CULL_FACE):tt(n.CULL_FACE);let K=N.side===Qe;ut&&(K=!K),Zt(K),N.blending===Ai&&N.transparent===!1?Qt(Gr):Qt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),a.setMask(N.colorWrite);let dt=N.stencilWrite;o.setTest(dt),dt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ir(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function ge(N){N!==al?(tt(n.CULL_FACE),N!==P&&(N===A0?n.cullFace(n.BACK):N===sl?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),P=N}function Pe(N){N!==O&&(Z&&n.lineWidth(N),O=N)}function ir(N,ut,K){N?(tt(n.POLYGON_OFFSET_FILL),(B!==ut||k!==K)&&(B=ut,k=K,s.getReversed()&&(ut=-ut),n.polygonOffset(ut,K))):Mt(n.POLYGON_OFFSET_FILL)}function xe(N){N?tt(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function we(N){N===void 0&&(N=n.TEXTURE0+X-1),z!==N&&(n.activeTexture(N),z=N)}function D(N,ut,K){K===void 0&&(z===null?K=n.TEXTURE0+X-1:K=z);let dt=W[K];dt===void 0&&(dt={type:void 0,texture:void 0},W[K]=dt),(dt.type!==N||dt.texture!==ut)&&(z!==K&&(n.activeTexture(K),z=K),n.bindTexture(N,ut||Y[N]),dt.type=N,dt.texture=ut)}function Ge(){let N=W[z];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ie(){try{n.compressedTexImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function A(){try{n.compressedTexImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function _(){try{n.texSubImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function U(){try{n.texSubImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function J(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function it(){try{n.texStorage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function ct(){try{n.texStorage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function $(){try{n.texImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function Q(){try{n.texImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function lt(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function Rt(N,ut){d[N]!==ut&&(n.pixelStorei(N,ut),d[N]=ut)}function ft(N){Tt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Tt.copy(N))}function ht(N){Ft.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Ft.copy(N))}function Ct(N,ut){let K=c.get(ut);K===void 0&&(K=new WeakMap,c.set(ut,K));let dt=K.get(N);dt===void 0&&(dt=n.getUniformBlockIndex(ut,N.name),K.set(N,dt))}function Pt(N,ut){let dt=c.get(ut).get(N);l.get(ut)!==dt&&(n.uniformBlockBinding(ut,dt,N.__bindingPointIndex),l.set(ut,dt))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},z=null,W={},u={},p=new WeakMap,g=[],x=null,f=!1,m=null,S=null,E=null,v=null,w=null,M=null,R=null,y=new It(0,0,0),T=0,C=!1,L=null,P=null,O=null,B=null,k=null,Tt.set(0,0,n.canvas.width,n.canvas.height),Ft.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:tt,disable:Mt,bindFramebuffer:kt,drawBuffers:bt,useProgram:Wt,setBlending:Qt,setMaterial:ue,setFlipSided:Zt,setCullFace:ge,setLineWidth:Pe,setPolygonOffset:ir,setScissorTest:xe,activeTexture:we,bindTexture:D,unbindTexture:Ge,compressedTexImage2D:ie,compressedTexImage3D:A,texImage2D:$,texImage3D:Q,pixelStorei:Rt,getParameter:lt,updateUBOMapping:Ct,uniformBlockBinding:Pt,texStorage2D:it,texStorage3D:ct,texSubImage2D:_,texSubImage3D:U,compressedTexSubImage2D:H,compressedTexSubImage3D:J,scissor:ft,viewport:ht,reset:Vt}}function r1(n,t,e,r,i,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,d=new Set,u,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,_){return g?new OffscreenCanvas(A,_):Ji("canvas")}function f(A,_,U){let H=1,J=ie(A);if((J.width>U||J.height>U)&&(H=U/Math.max(J.width,J.height)),H<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let it=Math.floor(H*J.width),ct=Math.floor(H*J.height);u===void 0&&(u=x(it,ct));let $=_?x(it,ct):u;return $.width=it,$.height=ct,$.getContext("2d").drawImage(A,0,0,it,ct),Ut("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+it+"x"+ct+")."),$}else return"data"in A&&Ut("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function S(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(A,_,U,H,J,it=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ct;H&&(ct=t.get("EXT_texture_norm16"),ct||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=_;if(_===n.RED&&(U===n.FLOAT&&($=n.R32F),U===n.HALF_FLOAT&&($=n.R16F),U===n.UNSIGNED_BYTE&&($=n.R8),U===n.UNSIGNED_SHORT&&ct&&($=ct.R16_EXT),U===n.SHORT&&ct&&($=ct.R16_SNORM_EXT)),_===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&($=n.R8UI),U===n.UNSIGNED_SHORT&&($=n.R16UI),U===n.UNSIGNED_INT&&($=n.R32UI),U===n.BYTE&&($=n.R8I),U===n.SHORT&&($=n.R16I),U===n.INT&&($=n.R32I)),_===n.RG&&(U===n.FLOAT&&($=n.RG32F),U===n.HALF_FLOAT&&($=n.RG16F),U===n.UNSIGNED_BYTE&&($=n.RG8),U===n.UNSIGNED_SHORT&&ct&&($=ct.RG16_EXT),U===n.SHORT&&ct&&($=ct.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&($=n.RG8UI),U===n.UNSIGNED_SHORT&&($=n.RG16UI),U===n.UNSIGNED_INT&&($=n.RG32UI),U===n.BYTE&&($=n.RG8I),U===n.SHORT&&($=n.RG16I),U===n.INT&&($=n.RG32I)),_===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&($=n.RGB8UI),U===n.UNSIGNED_SHORT&&($=n.RGB16UI),U===n.UNSIGNED_INT&&($=n.RGB32UI),U===n.BYTE&&($=n.RGB8I),U===n.SHORT&&($=n.RGB16I),U===n.INT&&($=n.RGB32I)),_===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&($=n.RGBA8UI),U===n.UNSIGNED_SHORT&&($=n.RGBA16UI),U===n.UNSIGNED_INT&&($=n.RGBA32UI),U===n.BYTE&&($=n.RGBA8I),U===n.SHORT&&($=n.RGBA16I),U===n.INT&&($=n.RGBA32I)),_===n.RGB&&(U===n.UNSIGNED_SHORT&&ct&&($=ct.RGB16_EXT),U===n.SHORT&&ct&&($=ct.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),_===n.RGBA){let Q=it?Zi:Jt.getTransfer(J);U===n.FLOAT&&($=n.RGBA32F),U===n.HALF_FLOAT&&($=n.RGBA16F),U===n.UNSIGNED_BYTE&&($=Q===re?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&ct&&($=ct.RGBA16_EXT),U===n.SHORT&&ct&&($=ct.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function w(A,_){let U;return A?_===null||_===hr||_===Ci?U=n.DEPTH24_STENCIL8:_===mr?U=n.DEPTH32F_STENCIL8:_===Ri&&(U=n.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===hr||_===Ci?U=n.DEPTH_COMPONENT24:_===mr?U=n.DEPTH_COMPONENT32F:_===Ri&&(U=n.DEPTH_COMPONENT16),U}function M(A,_){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==ve&&A.minFilter!==ze?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function R(A){let _=A.target;_.removeEventListener("dispose",R),T(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&d.delete(_)}function y(A){let _=A.target;_.removeEventListener("dispose",y),L(_)}function T(A){let _=r.get(A);if(_.__webglInit===void 0)return;let U=A.source,H=p.get(U);if(H){let J=H[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&C(A),Object.keys(H).length===0&&p.delete(U)}r.remove(A)}function C(A){let _=r.get(A);n.deleteTexture(_.__webglTexture);let U=A.source,H=p.get(U);delete H[_.__cacheKey],s.memory.textures--}function L(A){let _=r.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),r.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(_.__webglFramebuffer[H]))for(let J=0;J<_.__webglFramebuffer[H].length;J++)n.deleteFramebuffer(_.__webglFramebuffer[H][J]);else n.deleteFramebuffer(_.__webglFramebuffer[H]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[H])}else{if(Array.isArray(_.__webglFramebuffer))for(let H=0;H<_.__webglFramebuffer.length;H++)n.deleteFramebuffer(_.__webglFramebuffer[H]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let H=0;H<_.__webglColorRenderbuffer.length;H++)_.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[H]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let U=A.textures;for(let H=0,J=U.length;H<J;H++){let it=r.get(U[H]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),s.memory.textures--),r.remove(U[H])}r.remove(A)}let P=0;function O(){P=0}function B(){return P}function k(A){P=A}function X(){let A=P;return A>=i.maxTextures&&Ut("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),P+=1,A}function Z(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function et(A,_){let U=r.get(A);if(A.isVideoTexture&&D(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&U.__version!==A.version){let H=A.image;if(H===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(U,A,_);return}}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+_)}function j(A,_){let U=r.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){Mt(U,A,_);return}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+_)}function z(A,_){let U=r.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){Mt(U,A,_);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+_)}function W(A,_){let U=r.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&U.__version!==A.version){kt(U,A,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+_)}let ot={[yi]:n.REPEAT,[Nr]:n.CLAMP_TO_EDGE,[fs]:n.MIRRORED_REPEAT},st={[ve]:n.NEAREST,[Rl]:n.NEAREST_MIPMAP_NEAREST,[ma]:n.NEAREST_MIPMAP_LINEAR,[ze]:n.LINEAR,[zs]:n.LINEAR_MIPMAP_NEAREST,[Hr]:n.LINEAR_MIPMAP_LINEAR},Tt={[Pl]:n.NEVER,[Fl]:n.ALWAYS,[Nl]:n.LESS,[Eo]:n.LEQUAL,[Ll]:n.EQUAL,[To]:n.GEQUAL,[Dl]:n.GREATER,[Ul]:n.NOTEQUAL};function Ft(A,_){if(_.type===mr&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===ze||_.magFilter===zs||_.magFilter===ma||_.magFilter===Hr||_.minFilter===ze||_.minFilter===zs||_.minFilter===ma||_.minFilter===Hr)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ot[_.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ot[_.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ot[_.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,st[_.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,st[_.minFilter]),_.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Tt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ve||_.minFilter!==ma&&_.minFilter!==Hr||_.type===mr&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||r.get(_).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),r.get(_).__currentAnisotropy=_.anisotropy}}}function Lt(A,_){let U=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",R));let H=_.source,J=p.get(H);J===void 0&&(J={},p.set(H,J));let it=Z(_);if(it!==A.__cacheKey){J[it]===void 0&&(J[it]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,U=!0),J[it].usedTimes++;let ct=J[A.__cacheKey];ct!==void 0&&(J[A.__cacheKey].usedTimes--,ct.usedTimes===0&&C(_)),A.__cacheKey=it,A.__webglTexture=J[it].texture}return U}function Y(A,_,U){return Math.floor(Math.floor(A/U)/_)}function tt(A,_,U,H){let it=A.updateRanges;if(it.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,U,H,_.data);else{it.sort((Rt,ft)=>Rt.start-ft.start);let ct=0;for(let Rt=1;Rt<it.length;Rt++){let ft=it[ct],ht=it[Rt],Ct=ft.start+ft.count,Pt=Y(ht.start,_.width,4),Vt=Y(ft.start,_.width,4);ht.start<=Ct+1&&Pt===Vt&&Y(ht.start+ht.count-1,_.width,4)===Pt?ft.count=Math.max(ft.count,ht.start+ht.count-ft.start):(++ct,it[ct]=ht)}it.length=ct+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let Rt=0,ft=it.length;Rt<ft;Rt++){let ht=it[Rt],Ct=Math.floor(ht.start/4),Pt=Math.ceil(ht.count/4),Vt=Ct%_.width,N=Math.floor(Ct/_.width),ut=Pt,K=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,Vt,N,ut,K,U,H,_.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,lt)}}function Mt(A,_,U){let H=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(H=n.TEXTURE_3D);let J=Lt(A,_),it=_.source;e.bindTexture(H,A.__webglTexture,n.TEXTURE0+U);let ct=r.get(it);if(it.version!==ct.__version||J===!0){if(e.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let K=Jt.getPrimaries(Jt.workingColorSpace),dt=_.colorSpace===ln?null:Jt.getPrimaries(_.colorSpace),yt=_.colorSpace===ln||K===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let Q=f(_.image,!1,i.maxTextureSize);Q=Ge(_,Q);let lt=a.convert(_.format,_.colorSpace),Rt=a.convert(_.type),ft=v(_.internalFormat,lt,Rt,_.normalized,_.colorSpace,_.isVideoTexture);Ft(H,_);let ht,Ct=_.mipmaps,Pt=_.isVideoTexture!==!0,Vt=ct.__version===void 0||J===!0,N=it.dataReady,ut=M(_,Q);if(_.isDepthTexture)ft=w(_.format===Rn,_.type),Vt&&(Pt?e.texStorage2D(n.TEXTURE_2D,1,ft,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,ft,Q.width,Q.height,0,lt,Rt,null));else if(_.isDataTexture)if(Ct.length>0){Pt&&Vt&&e.texStorage2D(n.TEXTURE_2D,ut,ft,Ct[0].width,Ct[0].height);for(let K=0,dt=Ct.length;K<dt;K++)ht=Ct[K],Pt?N&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,ht.width,ht.height,lt,Rt,ht.data):e.texImage2D(n.TEXTURE_2D,K,ft,ht.width,ht.height,0,lt,Rt,ht.data);_.generateMipmaps=!1}else Pt?(Vt&&e.texStorage2D(n.TEXTURE_2D,ut,ft,Q.width,Q.height),N&&tt(_,Q,lt,Rt)):e.texImage2D(n.TEXTURE_2D,0,ft,Q.width,Q.height,0,lt,Rt,Q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Pt&&Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,ft,Ct[0].width,Ct[0].height,Q.depth);for(let K=0,dt=Ct.length;K<dt;K++)if(ht=Ct[K],_.format!==gr)if(lt!==null)if(Pt){if(N)if(_.layerUpdates.size>0){let yt=$0(ht.width,ht.height,_.format,_.type);for(let rt of _.layerUpdates){let Bt=ht.data.subarray(rt*yt/ht.data.BYTES_PER_ELEMENT,(rt+1)*yt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,rt,ht.width,ht.height,1,lt,Bt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ht.width,ht.height,Q.depth,lt,ht.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,ft,ht.width,ht.height,Q.depth,0,ht.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ht.width,ht.height,Q.depth,lt,Rt,ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,ft,ht.width,ht.height,Q.depth,0,lt,Rt,ht.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Pt&&Vt&&e.texStorage2D(n.TEXTURE_2D,ut,ft,Ct[0].width,Ct[0].height);for(let K=0,dt=Ct.length;K<dt;K++)ht=Ct[K],_.format!==gr?lt!==null?Pt?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,ht.width,ht.height,lt,ht.data):e.compressedTexImage2D(n.TEXTURE_2D,K,ft,ht.width,ht.height,0,ht.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?N&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,ht.width,ht.height,lt,Rt,ht.data):e.texImage2D(n.TEXTURE_2D,K,ft,ht.width,ht.height,0,lt,Rt,ht.data)}else if(_.isDataArrayTexture)if(Pt){if(Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,ft,Q.width,Q.height,Q.depth),N)if(_.layerUpdates.size>0){let K=$0(Q.width,Q.height,_.format,_.type);for(let dt of _.layerUpdates){let yt=Q.data.subarray(dt*K/Q.data.BYTES_PER_ELEMENT,(dt+1)*K/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,Q.width,Q.height,1,lt,Rt,yt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,lt,Rt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,Q.width,Q.height,Q.depth,0,lt,Rt,Q.data);else if(_.isData3DTexture)Pt?(Vt&&e.texStorage3D(n.TEXTURE_3D,ut,ft,Q.width,Q.height,Q.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,lt,Rt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,ft,Q.width,Q.height,Q.depth,0,lt,Rt,Q.data);else if(_.isFramebufferTexture){if(Vt)if(Pt)e.texStorage2D(n.TEXTURE_2D,ut,ft,Q.width,Q.height);else{let K=Q.width,dt=Q.height;for(let yt=0;yt<ut;yt++)e.texImage2D(n.TEXTURE_2D,yt,ft,K,dt,0,lt,Rt,null),K>>=1,dt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let K=n.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),Q.parentNode!==K){K.appendChild(Q),d.add(_),K.onpaint=dt=>{let yt=dt.changedElements;for(let rt of d)yt.includes(rt.image)&&(rt.needsUpdate=!0)},K.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let yt=n.RGBA,rt=n.RGBA,Bt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,yt,rt,Bt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Pt&&Vt){let K=ie(Ct[0]);e.texStorage2D(n.TEXTURE_2D,ut,ft,K.width,K.height)}for(let K=0,dt=Ct.length;K<dt;K++)ht=Ct[K],Pt?N&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,lt,Rt,ht):e.texImage2D(n.TEXTURE_2D,K,ft,lt,Rt,ht);_.generateMipmaps=!1}else if(Pt){if(Vt){let K=ie(Q);e.texStorage2D(n.TEXTURE_2D,ut,ft,K.width,K.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,Rt,Q)}else e.texImage2D(n.TEXTURE_2D,0,ft,lt,Rt,Q);m(_)&&S(H),ct.__version=it.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function kt(A,_,U){if(_.image.length!==6)return;let H=Lt(A,_),J=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+U);let it=r.get(J);if(J.version!==it.__version||H===!0){e.activeTexture(n.TEXTURE0+U);let ct=Jt.getPrimaries(Jt.workingColorSpace),$=_.colorSpace===ln?null:Jt.getPrimaries(_.colorSpace),Q=_.colorSpace===ln||ct===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let lt=_.isCompressedTexture||_.image[0].isCompressedTexture,Rt=_.image[0]&&_.image[0].isDataTexture,ft=[];for(let rt=0;rt<6;rt++)!lt&&!Rt?ft[rt]=f(_.image[rt],!0,i.maxCubemapSize):ft[rt]=Rt?_.image[rt].image:_.image[rt],ft[rt]=Ge(_,ft[rt]);let ht=ft[0],Ct=a.convert(_.format,_.colorSpace),Pt=a.convert(_.type),Vt=v(_.internalFormat,Ct,Pt,_.normalized,_.colorSpace),N=_.isVideoTexture!==!0,ut=it.__version===void 0||H===!0,K=J.dataReady,dt=M(_,ht);Ft(n.TEXTURE_CUBE_MAP,_);let yt;if(lt){N&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Vt,ht.width,ht.height);for(let rt=0;rt<6;rt++){yt=ft[rt].mipmaps;for(let Bt=0;Bt<yt.length;Bt++){let Et=yt[Bt];_.format!==gr?Ct!==null?N?K&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,0,0,Et.width,Et.height,Ct,Et.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,Vt,Et.width,Et.height,0,Et.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,0,0,Et.width,Et.height,Ct,Pt,Et.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,Vt,Et.width,Et.height,0,Ct,Pt,Et.data)}}}else{if(yt=_.mipmaps,N&&ut){yt.length>0&&dt++;let rt=ie(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Vt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Rt){N?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,ft[rt].width,ft[rt].height,Ct,Pt,ft[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Vt,ft[rt].width,ft[rt].height,0,Ct,Pt,ft[rt].data);for(let Bt=0;Bt<yt.length;Bt++){let de=yt[Bt].image[rt].image;N?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,0,0,de.width,de.height,Ct,Pt,de.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,Vt,de.width,de.height,0,Ct,Pt,de.data)}}else{N?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ct,Pt,ft[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Vt,Ct,Pt,ft[rt]);for(let Bt=0;Bt<yt.length;Bt++){let Et=yt[Bt];N?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,0,0,Ct,Pt,Et.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,Vt,Ct,Pt,Et.image[rt])}}}m(_)&&S(n.TEXTURE_CUBE_MAP),it.__version=J.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function bt(A,_,U,H,J,it){let ct=a.convert(U.format,U.colorSpace),$=a.convert(U.type),Q=v(U.internalFormat,ct,$,U.normalized,U.colorSpace),lt=r.get(_),Rt=r.get(U);if(Rt.__renderTarget=_,!lt.__hasExternalTextures){let ft=Math.max(1,_.width>>it),ht=Math.max(1,_.height>>it);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,it,Q,ft,ht,_.depth,0,ct,$,null):e.texImage2D(J,it,Q,ft,ht,0,ct,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),we(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,J,Rt.__webglTexture,0,xe(_)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,J,Rt.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(A,_,U){if(n.bindRenderbuffer(n.RENDERBUFFER,A),_.depthBuffer){let H=_.depthTexture,J=H&&H.isDepthTexture?H.type:null,it=w(_.stencilBuffer,J),ct=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe(_),it,_.width,_.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe(_),it,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,it,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,A)}else{let H=_.textures;for(let J=0;J<H.length;J++){let it=H[J],ct=a.convert(it.format,it.colorSpace),$=a.convert(it.type),Q=v(it.internalFormat,ct,$,it.normalized,it.colorSpace);we(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe(_),Q,_.width,_.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe(_),Q,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Q,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(A,_,U){let H=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=r.get(_.depthTexture);if(J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),H){if(J.__webglInit===void 0&&(J.__webglInit=!0,_.depthTexture.addEventListener("dispose",R)),J.__webglTexture===void 0){J.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,_.depthTexture);let lt=a.convert(_.depthTexture.format),Rt=a.convert(_.depthTexture.type),ft;_.depthTexture.format===Lr?ft=n.DEPTH_COMPONENT24:_.depthTexture.format===Rn&&(ft=n.DEPTH24_STENCIL8);for(let ht=0;ht<6;ht++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ft,_.width,_.height,0,lt,Rt,null)}}else et(_.depthTexture,0);let it=J.__webglTexture,ct=xe(_),$=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,Q=_.depthTexture.format===Rn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Lr)we(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,$,it,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,Q,$,it,0);else if(_.depthTexture.format===Rn)we(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,$,it,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,Q,$,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(A){let _=r.get(A),U=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let H=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),H){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,H.removeEventListener("dispose",J)};H.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=H}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(U)for(let H=0;H<6;H++)Ce(_.__webglFramebuffer[H],A,H);else{let H=A.texture.mipmaps;H&&H.length>0?Ce(_.__webglFramebuffer[0],A,0):Ce(_.__webglFramebuffer,A,0)}else if(U){_.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[H]),_.__webglDepthbuffer[H]===void 0)_.__webglDepthbuffer[H]=n.createRenderbuffer(),Wt(_.__webglDepthbuffer[H],A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=_.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,it)}}else{let H=A.texture.mipmaps;if(H&&H.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Wt(_.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,it)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(A,_,U){let H=r.get(A);_!==void 0&&bt(H.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&jt(A)}function ue(A){let _=A.texture,U=r.get(A),H=r.get(_);A.addEventListener("dispose",y);let J=A.textures,it=A.isWebGLCubeRenderTarget===!0,ct=J.length>1;if(ct||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=_.version,s.memory.textures++),it){U.__webglFramebuffer=[];for(let $=0;$<6;$++)if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer[$]=[];for(let Q=0;Q<_.mipmaps.length;Q++)U.__webglFramebuffer[$][Q]=n.createFramebuffer()}else U.__webglFramebuffer[$]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer=[];for(let $=0;$<_.mipmaps.length;$++)U.__webglFramebuffer[$]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(ct)for(let $=0,Q=J.length;$<Q;$++){let lt=r.get(J[$]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),s.memory.textures++)}if(A.samples>0&&we(A)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let Q=J[$];U.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[$]);let lt=a.convert(Q.format,Q.colorSpace),Rt=a.convert(Q.type),ft=v(Q.internalFormat,lt,Rt,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),ht=xe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,ft,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,U.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Wt(U.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,_);for(let $=0;$<6;$++)if(_.mipmaps&&_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)bt(U.__webglFramebuffer[$][Q],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else bt(U.__webglFramebuffer[$],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);m(_)&&S(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ct){for(let $=0,Q=J.length;$<Q;$++){let lt=J[$],Rt=r.get(lt),ft=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ft=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,Rt.__webglTexture),Ft(ft,lt),bt(U.__webglFramebuffer,A,lt,n.COLOR_ATTACHMENT0+$,ft,0),m(lt)&&S(ft)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,H.__webglTexture),Ft($,_),_.mipmaps&&_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)bt(U.__webglFramebuffer[Q],A,_,n.COLOR_ATTACHMENT0,$,Q);else bt(U.__webglFramebuffer,A,_,n.COLOR_ATTACHMENT0,$,0);m(_)&&S($),e.unbindTexture()}A.depthBuffer&&jt(A)}function Zt(A){let _=A.textures;for(let U=0,H=_.length;U<H;U++){let J=_[U];if(m(J)){let it=E(A),ct=r.get(J).__webglTexture;e.bindTexture(it,ct),S(it),e.unbindTexture()}}}let ge=[],Pe=[];function ir(A){if(A.samples>0){if(we(A)===!1){let _=A.textures,U=A.width,H=A.height,J=n.COLOR_BUFFER_BIT,it=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=r.get(A),$=_.length>1;if($)for(let lt=0;lt<_.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer);let Q=A.texture.mipmaps;Q&&Q.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let lt=0;lt<_.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ct.__webglColorRenderbuffer[lt]);let Rt=r.get(_[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Rt,0)}n.blitFramebuffer(0,0,U,H,0,0,U,H,J,n.NEAREST),l===!0&&(ge.length=0,Pe.length=0,ge.push(n.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&(ge.push(it),Pe.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let lt=0;lt<_.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,ct.__webglColorRenderbuffer[lt]);let Rt=r.get(_[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,Rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let _=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function xe(A){return Math.min(i.maxSamples,A.samples)}function we(A){let _=r.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function D(A){let _=s.render.frame;h.get(A)!==_&&(h.set(A,_),A.update())}function Ge(A,_){let U=A.colorSpace,H=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||U!==Xi&&U!==ln&&(Jt.getTransfer(U)===re?(H!==gr||J!==ar)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",U)),_}function ie(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=O,this.getTextureUnits=B,this.setTextureUnits=k,this.setTexture2D=et,this.setTexture2DArray=j,this.setTexture3D=z,this.setTextureCube=W,this.rebindTextures=Qt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=ir,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=we,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function n1(n,t){function e(r,i=ln){let a,s=Jt.getTransfer(i);if(r===ar)return n.UNSIGNED_BYTE;if(r===Vs)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Gs)return n.UNSIGNED_SHORT_5_5_5_1;if(r===G0)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===H0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(r===k0)return n.BYTE;if(r===V0)return n.SHORT;if(r===Ri)return n.UNSIGNED_SHORT;if(r===ks)return n.INT;if(r===hr)return n.UNSIGNED_INT;if(r===mr)return n.FLOAT;if(r===er)return n.HALF_FLOAT;if(r===W0)return n.ALPHA;if(r===q0)return n.RGB;if(r===gr)return n.RGBA;if(r===Lr)return n.DEPTH_COMPONENT;if(r===Rn)return n.DEPTH_STENCIL;if(r===Hs)return n.RED;if(r===Ws)return n.RED_INTEGER;if(r===Cn)return n.RG;if(r===qs)return n.RG_INTEGER;if(r===Ys)return n.RGBA_INTEGER;if(r===ga||r===_a||r===ya||r===xa)if(s===re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ga)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ga)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_a)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ya)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===xa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===js||r===Xs||r===Zs||r===Js)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===js)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Xs)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Zs)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Js)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===$s||r===Ks||r===Qs||r===to||r===eo||r===ba||r===ro)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===$s||r===Ks)return s===re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Qs)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===to)return a.COMPRESSED_R11_EAC;if(r===eo)return a.COMPRESSED_SIGNED_R11_EAC;if(r===ba)return a.COMPRESSED_RG11_EAC;if(r===ro)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===no||r===io||r===ao||r===so||r===oo||r===co||r===lo||r===ho||r===uo||r===fo||r===po||r===mo||r===go||r===_o)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===no)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===io)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ao)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===so)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===oo)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===co)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===lo)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ho)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===uo)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===fo)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===po)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===mo)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===go)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_o)return s===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===yo||r===xo||r===bo)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===yo)return s===re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===bo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vo||r===Mo||r===va||r===So)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===vo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Mo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===va)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===So)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ci?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:e}}var i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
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

}`,gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let r=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,r=new ke({vertexShader:i1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Ye(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends Dr{constructor(t,e){super();let r=this,i=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",f=new gc,m={},S=e.getContextAttributes(),E=null,v=null,w=[],M=[],R=new Ot,y=null,T=null,C=new De;C.viewport=new _e;let L=new De;L.viewport=new _e;let P=[C,L],O=new Ls,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=w[Y];return tt===void 0&&(tt=new Mi,w[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=w[Y];return tt===void 0&&(tt=new Mi,w[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=w[Y];return tt===void 0&&(tt=new Mi,w[Y]=tt),tt.getHandSpace()};function X(Y){let tt=M.indexOf(Y.inputSource);if(tt===-1)return;let Mt=w[tt];Mt!==void 0&&(Mt.update(Y.inputSource,Y.frame,c||s),Mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Z(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",et);for(let Y=0;Y<w.length;Y++){let tt=M[Y];tt!==null&&(M[Y]=null,w[Y].disconnect(tt))}B=null,k=null,f.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(E),p=null,u=null,d=null,i=null,v=null,Lt.stop(),r.isPresenting=!1,t.setPixelRatio(y),t.setSize(R.width,R.height,!1),T!==null){let Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,r.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,r.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",et),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,kt=null,bt=null;S.depth&&(bt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=S.stencil?Rn:Lr,kt=S.stencil?Ci:hr);let Wt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Wt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Fe(u.textureWidth,u.textureHeight,{format:gr,type:ar,depthTexture:new zr(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Fe(p.framebufferWidth,p.framebufferHeight,{format:gr,type:ar,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await i.requestReferenceSpace(o),Lt.setContext(i),Lt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function et(Y){for(let tt=0;tt<Y.removed.length;tt++){let Mt=Y.removed[tt],kt=M.indexOf(Mt);kt>=0&&(M[kt]=null,w[kt].disconnect(Mt))}for(let tt=0;tt<Y.added.length;tt++){let Mt=Y.added[tt],kt=M.indexOf(Mt);if(kt===-1){for(let Wt=0;Wt<w.length;Wt++)if(Wt>=M.length){M.push(Mt),kt=Wt;break}else if(M[Wt]===null){M[Wt]=Mt,kt=Wt;break}if(kt===-1)break}let bt=w[kt];bt&&bt.connect(Mt)}}let j=new F,z=new F;function W(Y,tt,Mt){j.setFromMatrixPosition(tt.matrixWorld),z.setFromMatrixPosition(Mt.matrixWorld);let kt=j.distanceTo(z),bt=tt.projectionMatrix.elements,Wt=Mt.projectionMatrix.elements,Ce=bt[14]/(bt[10]-1),jt=bt[14]/(bt[10]+1),Qt=(bt[9]+1)/bt[5],ue=(bt[9]-1)/bt[5],Zt=(bt[8]-1)/bt[0],ge=(Wt[8]+1)/Wt[0],Pe=Ce*Zt,ir=Ce*ge,xe=kt/(-Zt+ge),we=xe*-Zt;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(we),Y.translateZ(xe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),bt[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let D=Ce+xe,Ge=jt+xe,ie=Pe-we,A=ir+(kt-we),_=Qt*jt/Ge*D,U=ue*jt/Ge*D;Y.projectionMatrix.makePerspective(ie,A,_,U,D,Ge),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ot(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let tt=Y.near,Mt=Y.far;f.texture!==null&&(f.depthNear>0&&(tt=f.depthNear),f.depthFar>0&&(Mt=f.depthFar)),O.near=L.near=C.near=tt,O.far=L.far=C.far=Mt,(B!==O.near||k!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,k=O.far),O.layers.mask=Y.layers.mask|6,C.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let kt=Y.parent,bt=O.cameras;ot(O,kt);for(let Wt=0;Wt<bt.length;Wt++)ot(bt[Wt],kt);bt.length===2?W(O,C,L):O.projectionMatrix.copy(C.projectionMatrix),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),st(Y,O,kt)};function st(Y,tt,Mt){Mt===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(Mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ki*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(Y){return m[Y]};let Tt=null;function Ft(Y,tt){if(h=tt.getViewerPose(c||s),g=tt,h!==null){let Mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let kt=!1;Mt.length!==O.cameras.length&&(O.cameras.length=0,kt=!0);for(let jt=0;jt<Mt.length;jt++){let Qt=Mt[jt],ue=null;if(p!==null)ue=p.getViewport(Qt);else{let ge=d.getViewSubImage(u,Qt);ue=ge.viewport,jt===0&&(t.setRenderTargetTextures(v,ge.colorTexture,ge.depthStencilTexture),t.setRenderTarget(v))}let Zt=P[jt];Zt===void 0&&(Zt=new De,Zt.layers.enable(jt),Zt.viewport=new _e,P[jt]=Zt),Zt.matrix.fromArray(Qt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Qt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ue.x,ue.y,ue.width,ue.height),jt===0&&(O.matrix.copy(Zt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),kt===!0&&O.cameras.push(Zt)}let bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=r.getBinding();let jt=d.getDepthInformation(Mt[0]);jt&&jt.isValid&&jt.texture&&f.init(jt,i.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),d=r.getBinding();for(let jt=0;jt<Mt.length;jt++){let Qt=Mt[jt].camera;if(Qt){let ue=m[Qt];ue||(ue=new ha,m[Qt]=ue);let Zt=d.getCameraImage(Qt);ue.sourceTexture=Zt}}}}for(let Mt=0;Mt<w.length;Mt++){let kt=M[Mt],bt=w[Mt];kt!==null&&bt!==void 0&&bt.update(kt,tt,c||s)}Tt&&Tt(Y,tt),tt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Lt=new ph;Lt.setAnimationLoop(Ft),this.setAnimationLoop=function(Y){Tt=Y},this.dispose=function(){}}},s1=new qt,bh=new zt;bh.set(-1,0,0,0,1,0,0,0,1);function o1(n,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function r(f,m){m.color.getRGB(f.fogColor.value,X0(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,S,E,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(f,m):m.isMeshLambertMaterial?(a(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(f,m),d(f,m)):m.isMeshPhongMaterial?(a(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,v)):m.isMeshMatcapMaterial?(a(f,m),g(f,m)):m.isMeshDepthMaterial?a(f,m):m.isMeshDistanceMaterial?(a(f,m),x(f,m)):m.isMeshNormalMaterial?a(f,m):m.isLineBasicMaterial?(s(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,S,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Qe&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Qe&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let S=t.get(m),E=S.envMap,v=S.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(s1.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(bh),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function s(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,S,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*S,f.scale.value=E*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,S){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qe&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let S=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function c1(n,t,e,r){let i={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){let M=w.program;r.uniformBlockBinding(v,M)}function c(v,w){let M=i[v.id];M===void 0&&(f(v),M=h(v),i[v.id]=M,v.addEventListener("dispose",S));let R=w.program;r.updateUBOMapping(v,R);let y=t.render.frame;a[v.id]!==y&&(u(v),a[v.id]=y)}function h(v){let w=d();v.__bindingPointIndex=w;let M=n.createBuffer(),R=v.__size,y=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,R,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,M),M}function d(){for(let v=0;v<o;v++)if(s.indexOf(v)===-1)return s.push(v),v;return Dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let w=i[v.id],M=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let y=0,T=M.length;y<T;y++){let C=M[y];if(Array.isArray(C))for(let L=0,P=C.length;L<P;L++)p(C[L],y,L,R);else p(C,y,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,w,M,R){if(x(v,w,M,R)===!0){let y=v.__offset,T=v.value;if(Array.isArray(T)){let C=0;for(let L=0;L<T.length;L++){let P=T[L],O=m(P);g(P,v.__data,C),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(C+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function g(v,w,M){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,M)}function x(v,w,M,R){let y=v.value,T=w+"_"+M;if(R[T]===void 0)return typeof y=="number"||typeof y=="boolean"?R[T]=y:ArrayBuffer.isView(y)?R[T]=y.slice():R[T]=y.clone(),!0;{let C=R[T];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return R[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function f(v){let w=v.uniforms,M=0,R=16;for(let T=0,C=w.length;T<C;T++){let L=Array.isArray(w[T])?w[T]:[w[T]];for(let P=0,O=L.length;P<O;P++){let B=L[P],k=Array.isArray(B.value)?B.value:[B.value];for(let X=0,Z=k.length;X<Z;X++){let et=k[X],j=m(et),z=M%R,W=z%j.boundary,ot=z+W;M+=W,ot!==0&&R-ot<j.storage&&(M+=R-ot),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=j.storage}}}let y=M%R;return y>0&&(M+=R-y),v.__size=M,v.__cache={},this}function m(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",v),w}function S(v){let w=v.target;w.removeEventListener("dispose",S);let M=s.indexOf(w.__bindingPointIndex);s.splice(M,1),n.deleteBuffer(i[w.id]),delete i[w.id],delete a[w.id]}function E(){for(let v in i)n.deleteBuffer(i[v]);s=[],i={},a={}}return{bind:l,update:c,dispose:E}}var l1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wr=null;function h1(){return Wr===null&&(Wr=new sa(l1,16,16,Cn,er),Wr.name="DFG_LUT",Wr.minFilter=ze,Wr.magFilter=ze,Wr.wrapS=Nr,Wr.wrapT=Nr,Wr.generateMipmaps=!1,Wr.needsUpdate=!0),Wr}var Ni=class{constructor(t={}){let{canvas:e=Ol(),context:r=null,depth:i=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ar}=t;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=s;let x=p,f=new Set([Ys,qs,Ws]),m=new Set([ar,hr,Ri,Ci,Vs,Gs]),S=new Uint32Array(4),E=new Int32Array(4),v=new F,w=null,M=null,R=[],y=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,P=null,O=null,B=null,k=null;this._outputColorSpace=Le;let X=0,Z=0,et=null,j=-1,z=null,W=new _e,ot=new _e,st=null,Tt=new It(0),Ft=0,Lt=e.width,Y=e.height,tt=1,Mt=null,kt=null,bt=new _e(0,0,Lt,Y),Wt=new _e(0,0,Lt,Y),Ce=!1,jt=new Si,Qt=!1,ue=!1,Zt=new qt,ge=new F,Pe=new _e,ir={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function we(){return et===null?tt:1}let D=r;function Ge(b,I){return e.getContext(b,I)}let ie,A,_,U,H,J,it,ct,$,Q,lt,Rt,ft,ht,Ct,Pt,Vt,N,ut,K,dt,yt,rt;try{let b={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",xr,!1),D===null){let I="webgl2";if(D=Ge(I,b),D===null)throw Ge(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(b){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",xr,!1),Dt("WebGLRenderer: "+b.message),b}function Bt(){ie=new _p(D),ie.init(),dt=new n1(D,ie),A=new op(D,ie,t,dt),_=new e1(D,ie),A.reversedDepthBuffer&&u&&_.buffers.depth.setReversed(!0),O=D.createFramebuffer(),B=D.createFramebuffer(),k=D.createFramebuffer(),U=new bp(D),H=new Vm,J=new r1(D,ie,_,H,A,dt,U),it=new gp(C),ct=new vu(D),yt=new ap(D,ct),$=new yp(D,ct,U,yt),Q=new Mp(D,$,ct,yt,U),N=new vp(D,A,J),Ct=new cp(H),lt=new km(C,it,ie,A,yt,Ct),Rt=new o1(C,H),ft=new Hm,ht=new Zm(ie),Vt=new ip(C,it,_,Q,g,l),Pt=new t1(C,Q,A),rt=new c1(D,U,A,_),ut=new sp(D,ie,U),K=new xp(D,ie,U),U.programs=lt.programs,C.capabilities=A,C.extensions=ie,C.properties=H,C.renderLists=ft,C.shadowMap=Pt,C.state=_,C.info=U}x!==ar&&(T=new wp(x,e.width,e.height,o,i,a));let Et=new _c(C,D);this.xr=Et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=ie.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ie.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(b){b!==void 0&&(tt=b,this.setSize(Lt,Y,!1))},this.getSize=function(b){return b.set(Lt,Y)},this.setSize=function(b,I,q=!0){if(Et.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=b,Y=I,e.width=Math.floor(b*tt),e.height=Math.floor(I*tt),q===!0&&(e.style.width=b+"px",e.style.height=I+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(Lt*tt,Y*tt).floor()},this.setDrawingBufferSize=function(b,I,q){Lt=b,Y=I,tt=q,e.width=Math.floor(b*q),e.height=Math.floor(I*q),this.setViewport(0,0,b,I)},this.setEffects=function(b){if(x===ar){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let I=0;I<b.length;I++)if(b[I].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(W)},this.getViewport=function(b){return b.copy(bt)},this.setViewport=function(b,I,q,V){b.isVector4?bt.set(b.x,b.y,b.z,b.w):bt.set(b,I,q,V),_.viewport(W.copy(bt).multiplyScalar(tt).round())},this.getScissor=function(b){return b.copy(Wt)},this.setScissor=function(b,I,q,V){b.isVector4?Wt.set(b.x,b.y,b.z,b.w):Wt.set(b,I,q,V),_.scissor(ot.copy(Wt).multiplyScalar(tt).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(b){_.setScissorTest(Ce=b)},this.setOpaqueSort=function(b){Mt=b},this.setTransparentSort=function(b){kt=b},this.getClearColor=function(b){return b.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,q=!0){let V=0;if(b){let G=!1;if(et!==null){let gt=et.texture.format;G=f.has(gt)}if(G){let gt=et.texture.type,vt=m.has(gt),mt=Vt.getClearColor(),St=Vt.getClearAlpha(),At=mt.r,Gt=mt.g,Xt=mt.b;vt?(S[0]=At,S[1]=Gt,S[2]=Xt,S[3]=St,D.clearBufferuiv(D.COLOR,0,S)):(E[0]=At,E[1]=Gt,E[2]=Xt,E[3]=St,D.clearBufferiv(D.COLOR,0,E))}else V|=D.COLOR_BUFFER_BIT}I&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),P=b},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",xr,!1),Vt.dispose(),ft.dispose(),ht.dispose(),H.dispose(),it.dispose(),Q.dispose(),yt.dispose(),rt.dispose(),lt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Sc),Et.removeEventListener("sessionend",wc),Ln.stop()};function de(b){b.preventDefault(),$i("WebGLRenderer: Context Lost."),L=!0}function te(){$i("WebGLRenderer: Context Restored."),L=!1;let b=U.autoReset,I=Pt.enabled,q=Pt.autoUpdate,V=Pt.needsUpdate,G=Pt.type;Bt(),U.autoReset=b,Pt.enabled=I,Pt.autoUpdate=q,Pt.needsUpdate=V,Pt.type=G}function xr(b){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Cr(b){let I=b.target;I.removeEventListener("dispose",Cr),Ih(I)}function Ih(b){Ph(b),H.remove(b)}function Ph(b){let I=H.get(b).programs;I!==void 0&&(I.forEach(function(q){lt.releaseProgram(q)}),b.isShaderMaterial&&lt.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,q,V,G,gt){I===null&&(I=ir);let vt=G.isMesh&&G.matrixWorld.determinantAffine()<0,mt=Dh(b,I,q,V,G);_.setMaterial(V,vt);let St=q.index,At=1;if(V.wireframe===!0){if(St=$.getWireframeAttribute(q),St===void 0)return;At=2}let Gt=q.drawRange,Xt=q.attributes.position,wt=Gt.start*At,ee=(Gt.start+Gt.count)*At;gt!==null&&(wt=Math.max(wt,gt.start*At),ee=Math.min(ee,(gt.start+gt.count)*At)),St!==null?(wt=Math.max(wt,0),ee=Math.min(ee,St.count)):Xt!=null&&(wt=Math.max(wt,0),ee=Math.min(ee,Xt.count));let Ee=ee-wt;if(Ee<0||Ee===1/0)return;yt.setup(G,V,mt,q,St);let pe,ce=ut;if(St!==null&&(pe=ct.get(St),ce=K,ce.setIndex(pe)),G.isMesh)V.wireframe===!0?(_.setLineWidth(V.wireframeLinewidth*we()),ce.setMode(D.LINES)):ce.setMode(D.TRIANGLES);else if(G.isLine){let He=V.linewidth;He===void 0&&(He=1),_.setLineWidth(He*we()),G.isLineSegments?ce.setMode(D.LINES):G.isLineLoop?ce.setMode(D.LINE_LOOP):ce.setMode(D.LINE_STRIP)}else G.isPoints?ce.setMode(D.POINTS):G.isSprite&&ce.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))ce.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let He=G._multiDrawStarts,xt=G._multiDrawCounts,Ze=G._multiDrawCount,Kt=St?ct.get(St).bytesPerElement:1,dr=H.get(V).currentProgram.getUniforms();for(let Br=0;Br<Ze;Br++)dr.setValue(D,"_gl_DrawID",Br),ce.render(He[Br]/Kt,xt[Br])}else if(G.isInstancedMesh)ce.renderInstances(wt,Ee,G.count);else if(q.isInstancedBufferGeometry){let He=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,xt=Math.min(q.instanceCount,He);ce.renderInstances(wt,Ee,xt)}else ce.render(wt,Ee)};function Mc(b,I,q,V){P!==null&&b.isNodeMaterial&&P.setObject(V,b),Qt===!0&&Ct.setState(b,q,!1),b.transparent===!0&&b.side===pr&&b.forceSinglePass===!1?(b.side=Qe,b.needsUpdate=!0,Pa(b,I,V),b.side=Tn,b.needsUpdate=!0,Pa(b,I,V),b.side=pr):Pa(b,I,V)}this.compile=function(b,I,q=null){q===null&&(q=b),P!==null&&P.renderStart(b,I,q),M=ht.get(q),M.init(I),y.push(M),q.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),b!==q&&b.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),ue=this.localClippingEnabled,Qt=Ct.init(this.clippingPlanes,ue),Qt===!0&&Ct.setGlobalState(this.clippingPlanes,I),P!==null&&Pt.render(M.state.shadowsArray,q,I);let V=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let gt=G.material;if(gt)if(Array.isArray(gt))for(let vt=0;vt<gt.length;vt++){let mt=gt[vt];Mc(mt,q,I,G),V.add(mt)}else Mc(gt,q,I,G),V.add(gt)}),M=y.pop(),P!==null&&P.renderEnd(),V},this.compileAsync=function(b,I,q=null){let V=this.compile(b,I,q);return new Promise(G=>{function gt(){if(V.forEach(function(vt){let St=H.get(vt).currentProgram;(St===void 0||St.isReady())&&V.delete(vt)}),V.size===0){G(b);return}setTimeout(gt,10)}ie.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let qo=null;function Nh(b){qo&&qo(b)}function Sc(){Ln.stop()}function wc(){Ln.start()}let Ln=new ph;Ln.setAnimationLoop(Nh),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(b){qo=b,Et.setAnimationLoop(b),b===null?Ln.stop():Ln.start()},Et.addEventListener("sessionstart",Sc),Et.addEventListener("sessionend",wc),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(b,I);let q=Et.enabled===!0&&Et.isPresenting===!0,V=T!==null&&(et===null||q)&&T.begin(C,et);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(I),I=Et.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,I,et),M=ht.get(b,y.length),M.init(I),M.state.textureUnits=J.getTextureUnits(),y.push(M),Zt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),jt.setFromProjectionMatrix(Zt,wr,I.reversedDepth),ue=this.localClippingEnabled,Qt=Ct.init(this.clippingPlanes,ue),w=ft.get(b,R.length),w.init(),R.push(w),Et.enabled===!0&&Et.isPresenting===!0){let vt=C.xr.getDepthSensingMesh();vt!==null&&Yo(vt,I,-1/0,C.sortObjects)}Yo(b,I,0,C.sortObjects),w.finish(),P!==null&&P.updateLights(M.state.lightsArray),C.sortObjects===!0&&w.sort(Mt,kt),xe=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,xe&&Vt.addToRenderList(w,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Qt===!0&&Ct.beginShadows();let G=M.state.shadowsArray;if(Pt.render(G,b,I),Qt===!0&&Ct.endShadows(),(V&&T.hasRenderPass())===!1){let vt=w.opaque,mt=w.transmissive;if(M.setupLights(),I.isArrayCamera){let St=I.cameras;if(mt.length>0)for(let At=0,Gt=St.length;At<Gt;At++){let Xt=St[At];Tc(vt,mt,b,Xt)}xe&&Vt.render(b);for(let At=0,Gt=St.length;At<Gt;At++){let Xt=St[At];Ec(w,b,Xt,Xt.viewport)}}else mt.length>0&&Tc(vt,mt,b,I),xe&&Vt.render(b),Ec(w,b,I)}et!==null&&Z===0&&(J.updateMultisampleRenderTarget(et),J.updateRenderTargetMipmap(et)),V&&T.end(C),b.isScene===!0&&b.onAfterRender(C,b,I),yt.resetDefaultState(),j=-1,z=null,y.pop(),y.length>0?(M=y[y.length-1],J.setTextureUnits(M.state.textureUnits),Qt===!0&&Ct.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,R.pop(),R.length>0?w=R[R.length-1]:w=null,P!==null&&P.renderEnd()};function Yo(b,I,q,V){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLightProbeGrid)M.pushLightProbeGrid(b);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||b.intersectsFrustum(jt)){V&&Pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Zt);let vt=Q.update(b),mt=b.material;mt.visible&&w.push(b,vt,mt,q,Pe.z,null,I)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||b.intersectsFrustum(jt))){let vt=Q.update(b),mt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Pe.copy(b.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Pe.copy(vt.boundingSphere.center)),Pe.applyMatrix4(b.matrixWorld).applyMatrix4(Zt)),Array.isArray(mt)){let St=vt.groups;for(let At=0,Gt=St.length;At<Gt;At++){let Xt=St[At],wt=mt[Xt.materialIndex];wt&&wt.visible&&w.push(b,vt,wt,q,Pe.z,Xt,I)}}else mt.visible&&w.push(b,vt,mt,q,Pe.z,null,I)}}let gt=b.children;for(let vt=0,mt=gt.length;vt<mt;vt++)Yo(gt[vt],I,q,V)}function Ec(b,I,q,V){let{opaque:G,transmissive:gt,transparent:vt}=b;M.setupLightsView(q),Qt===!0&&Ct.setGlobalState(C.clippingPlanes,q),V&&_.viewport(W.copy(V)),G.length>0&&Ia(G,I,q),gt.length>0&&Ia(gt,I,q),vt.length>0&&Ia(vt,I,q),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function Tc(b,I,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let wt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Fe(1,1,{generateMipmaps:!0,type:wt?er:ar,minFilter:Hr,samples:Math.max(4,A.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let gt=M.state.transmissionRenderTarget[V.id],vt=V.viewport||W;gt.setSize(vt.z*C.transmissionResolutionScale,vt.w*C.transmissionResolutionScale);let mt=C.getRenderTarget(),St=C.getActiveCubeFace(),At=C.getActiveMipmapLevel();C.setRenderTarget(gt),C.getClearColor(Tt),Ft=C.getClearAlpha(),Ft<1&&C.setClearColor(16777215,.5),C.clear(),xe&&Vt.render(q);let Gt=C.toneMapping;C.toneMapping=tr;let Xt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),Qt===!0&&Ct.setGlobalState(C.clippingPlanes,V),Ia(b,q,V),J.updateMultisampleRenderTarget(gt),J.updateRenderTargetMipmap(gt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let ee=0,Ee=I.length;ee<Ee;ee++){let pe=I[ee],{object:ce,geometry:He,material:xt,group:Ze}=pe;if(xt.side===pr&&ce.layers.test(V.layers)){let Kt=xt.side;xt.side=Qe,xt.needsUpdate=!0,Ac(ce,q,V,He,xt,Ze),xt.side=Kt,xt.needsUpdate=!0,wt=!0}}wt===!0&&(J.updateMultisampleRenderTarget(gt),J.updateRenderTargetMipmap(gt))}C.setRenderTarget(mt,St,At),C.setClearColor(Tt,Ft),Xt!==void 0&&(V.viewport=Xt),C.toneMapping=Gt}function Ia(b,I,q){let V=I.isScene===!0?I.overrideMaterial:null;for(let G=0,gt=b.length;G<gt;G++){let vt=b[G],{object:mt,geometry:St,group:At}=vt,Gt=vt.material;Gt.allowOverride===!0&&V!==null&&(Gt=V),mt.layers.test(q.layers)&&Ac(mt,I,q,St,Gt,At)}}function Ac(b,I,q,V,G,gt){P!==null&&G.isNodeMaterial&&P.setObject(b,G),b.onBeforeRender(C,I,q,V,G,gt),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(C,I,q,V,b,gt),G.transparent===!0&&G.side===pr&&G.forceSinglePass===!1?(G.side=Qe,G.needsUpdate=!0,C.renderBufferDirect(q,I,V,G,b,gt),G.side=Tn,G.needsUpdate=!0,C.renderBufferDirect(q,I,V,G,b,gt),G.side=pr):C.renderBufferDirect(q,I,V,G,b,gt),b.onAfterRender(C,I,q,V,G,gt)}function Pa(b,I,q){I.isScene!==!0&&(I=ir);let V=H.get(b),G=M.state.lights,gt=M.state.shadowsArray,vt=G.state.version,mt=lt.getParameters(b,G.state,gt,I,q,M.state.lightProbeGridArray),St=lt.getProgramCacheKey(mt),At=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,V.fog=I.fog;let Gt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=it.get(b.envMap||V.environment,Gt),V.envMapRotation=V.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,At===void 0&&(b.addEventListener("dispose",Cr),At=new Map,V.programs=At);let Xt=At.get(St);if(Xt!==void 0){if(V.currentProgram===Xt&&V.lightsStateVersion===vt)return Cc(b,mt),Xt}else mt.uniforms=lt.getUniforms(b),P!==null&&b.isNodeMaterial&&P.build(b,q,mt),b.onBeforeCompile(mt,C),Xt=lt.acquireProgram(mt,St),At.set(St,Xt),V.uniforms=mt.uniforms;let wt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(wt.clippingPlanes=Ct.uniform),Cc(b,mt),V.needsLights=Fh(b),V.lightsStateVersion=vt,V.needsLights&&(wt.ambientLightColor.value=G.state.ambient,wt.lightProbe.value=G.state.probe,wt.sunLights.value=G.state.sun,wt.sunLightShadows.value=G.state.sunShadow,wt.directionalLights.value=G.state.directional,wt.directionalLightShadows.value=G.state.directionalShadow,wt.spotLights.value=G.state.spot,wt.spotLightShadows.value=G.state.spotShadow,wt.rectAreaLights.value=G.state.rectArea,wt.ltc_1.value=G.state.rectAreaLTC1,wt.ltc_2.value=G.state.rectAreaLTC2,wt.pointLights.value=G.state.point,wt.pointLightShadows.value=G.state.pointShadow,wt.hemisphereLights.value=G.state.hemi,wt.sunShadowMatrix.value=G.state.sunShadowMatrix,wt.sunShadowCascade.value=G.state.sunShadowCascade,wt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,wt.spotLightMatrix.value=G.state.spotLightMatrix,wt.spotLightMap.value=G.state.spotLightMap,wt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=M.state.lightProbeGridArray.length>0,V.currentProgram=Xt,V.uniformsList=null,Xt}function Rc(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=Pi.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Cc(b,I){let q=H.get(b);q.outputColorSpace=I.outputColorSpace,q.batching=I.batching,q.batchingColor=I.batchingColor,q.instancing=I.instancing,q.instancingColor=I.instancingColor,q.instancingMorph=I.instancingMorph,q.skinning=I.skinning,q.morphTargets=I.morphTargets,q.morphNormals=I.morphNormals,q.morphColors=I.morphColors,q.morphTargetsCount=I.morphTargetsCount,q.numClippingPlanes=I.numClippingPlanes,q.numIntersection=I.numClipIntersection,q.vertexAlphas=I.vertexAlphas,q.vertexTangents=I.vertexTangents,q.toneMapping=I.toneMapping}function Lh(b,I){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;v.setFromMatrixPosition(I.matrixWorld);for(let q=0,V=b.length;q<V;q++){let G=b[q];if(G.texture!==null&&G.boundingBox.containsPoint(v))return G}return null}function Dh(b,I,q,V,G){I.isScene!==!0&&(I=ir),J.resetTextureUnits();let gt=I.fog,vt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?I.environment:null,mt=et===null?C.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Jt.workingColorSpace,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,At=it.get(V.envMap||vt,St),Gt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),wt=!!q.morphAttributes.position,ee=!!q.morphAttributes.normal,Ee=!!q.morphAttributes.color,pe=tr;V.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(pe=C.toneMapping);let ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,He=ce!==void 0?ce.length:0,xt=H.get(V),Ze=M.state.lights;if(Qt===!0&&(ue===!0||b!==z)){let fe=b===z&&V.id===j;Ct.setState(V,b,fe)}let Kt=!1;V.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==Ze.state.version||xt.outputColorSpace!==mt||G.isBatchedMesh&&xt.batching===!1||!G.isBatchedMesh&&xt.batching===!0||G.isBatchedMesh&&xt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&xt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&xt.instancing===!1||!G.isInstancedMesh&&xt.instancing===!0||G.isSkinnedMesh&&xt.skinning===!1||!G.isSkinnedMesh&&xt.skinning===!0||G.isInstancedMesh&&xt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&xt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&xt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&xt.instancingMorph===!1&&G.morphTexture!==null||xt.envMap!==At||V.fog===!0&&xt.fog!==gt||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==Ct.numPlanes||xt.numIntersection!==Ct.numIntersection)||xt.vertexAlphas!==Gt||xt.vertexTangents!==Xt||xt.morphTargets!==wt||xt.morphNormals!==ee||xt.morphColors!==Ee||xt.toneMapping!==pe||xt.morphTargetsCount!==He||!!xt.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Kt=!0):(Kt=!0,xt.__version=V.version);let dr=xt.currentProgram;Kt===!0&&(dr=Pa(V,I,G),P&&V.isNodeMaterial&&P.onUpdateProgram(V,dr,xt));let Br=!1,un=!1,Jn=!1,se=dr.getUniforms(),Me=xt.uniforms;if(_.useProgram(dr.program)&&(Br=!0,un=!0,Jn=!0),V.id!==j&&(j=V.id,un=!0),xt.needsLights){let fe=Lh(M.state.lightProbeGridArray,G);xt.lightProbeGrid!==fe&&(xt.lightProbeGrid=fe,un=!0)}if(Br||z!==b){_.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),se.setValue(D,"projectionMatrix",b.projectionMatrix),se.setValue(D,"viewMatrix",b.matrixWorldInverse);let fn=se.map.cameraPosition;fn!==void 0&&fn.setValue(D,ge.setFromMatrixPosition(b.matrixWorld)),A.logarithmicDepthBuffer&&se.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&se.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),z!==b&&(z=b,un=!0,Jn=!0)}if(xt.needsLights&&(Ze.state.sunShadowMap.length>0&&se.setValue(D,"sunShadowMap",Ze.state.sunShadowMap,J),Ze.state.directionalShadowMap.length>0&&se.setValue(D,"directionalShadowMap",Ze.state.directionalShadowMap,J),Ze.state.spotShadowMap.length>0&&se.setValue(D,"spotShadowMap",Ze.state.spotShadowMap,J),Ze.state.pointShadowMap.length>0&&se.setValue(D,"pointShadowMap",Ze.state.pointShadowMap,J)),G.isSkinnedMesh){se.setOptional(D,G,"bindMatrix"),se.setOptional(D,G,"bindMatrixInverse");let fe=G.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),se.setValue(D,"boneTexture",fe.boneTexture,J))}G.isBatchedMesh&&(se.setOptional(D,G,"batchingTexture"),se.setValue(D,"batchingTexture",G._matricesTexture,J),se.setOptional(D,G,"batchingIdTexture"),se.setValue(D,"batchingIdTexture",G._indirectTexture,J),se.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&se.setValue(D,"batchingColorTexture",G._colorsTexture,J));let dn=q.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&N.update(G,q,dr),(un||xt.receiveShadow!==G.receiveShadow)&&(xt.receiveShadow=G.receiveShadow,se.setValue(D,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&I.environment!==null&&(Me.envMapIntensity.value=I.environmentIntensity),Me.dfgLUT!==void 0&&(Me.dfgLUT.value=h1()),un){if(se.setValue(D,"toneMappingExposure",C.toneMappingExposure),xt.needsLights&&Uh(Me,Jn),gt&&V.fog===!0&&Rt.refreshFogUniforms(Me,gt),Rt.refreshMaterialUniforms(Me,V,tt,Y,M.state.transmissionRenderTarget[b.id]),xt.needsLights&&xt.lightProbeGrid){let fe=xt.lightProbeGrid;Me.probesSH.value=fe.texture,Me.probesMin.value.copy(fe.boundingBox.min),Me.probesMax.value.copy(fe.boundingBox.max),Me.probesResolution.value.copy(fe.resolution)}Pi.upload(D,Rc(xt),Me,J)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Pi.upload(D,Rc(xt),Me,J),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&se.setValue(D,"center",G.center),se.setValue(D,"modelViewMatrix",G.modelViewMatrix),se.setValue(D,"normalMatrix",G.normalMatrix),se.setValue(D,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let fe=V.uniformsGroups;for(let fn=0,$n=fe.length;fn<$n;fn++){let Ic=fe[fn];rt.update(Ic,dr),rt.bind(Ic,dr)}}return dr}function Uh(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.sunLights.needsUpdate=I,b.sunLightShadows.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Fh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(b,I,q){let V=H.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),H.get(b.texture).__webglTexture=I,H.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){let q=H.get(b);q.__webglFramebuffer=I,q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,q=0){et=b,X=I,Z=q;let V=null,G=!1,gt=!1;if(b){let mt=H.get(b);if(mt.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(D.FRAMEBUFFER,mt.__webglFramebuffer),W.copy(b.viewport),ot.copy(b.scissor),st=b.scissorTest,_.viewport(W),_.scissor(ot),_.setScissorTest(st),j=-1;return}else if(mt.__webglFramebuffer===void 0)J.setupRenderTarget(b);else if(mt.__hasExternalTextures)J.rebindTextures(b,H.get(b.texture).__webglTexture,H.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Gt=b.depthTexture;if(mt.__boundDepthTexture!==Gt){if(Gt!==null&&H.has(Gt)&&(b.width!==Gt.image.width||b.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(b)}}let St=b.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);let At=H.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(At[I])?V=At[I][q]:V=At[I],G=!0):b.samples>0&&J.useMultisampledRTT(b)===!1?V=H.get(b).__webglMultisampledFramebuffer:Array.isArray(At)?V=At[q]:V=At,W.copy(b.viewport),ot.copy(b.scissor),st=b.scissorTest}else W.copy(bt).multiplyScalar(tt).floor(),ot.copy(Wt).multiplyScalar(tt).floor(),st=Ce;if(q!==0&&(V=O),_.bindFramebuffer(D.FRAMEBUFFER,V)&&_.drawBuffers(b,V),_.viewport(W),_.scissor(ot),_.setScissorTest(st),G){let mt=H.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,mt.__webglTexture,q)}else if(gt){let mt=I;for(let St=0;St<b.textures.length;St++){let At=H.get(b.textures[St]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+St,At.__webglTexture,q,mt)}}else if(b!==null&&q!==0){let mt=H.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,q)}j=-1};function Bc(b){let I=H.get(b);return(I.__readFormat!==b.format||I.__readType!==b.type)&&(I.__readFormat=b.format,I.__readType=b.type,I.__formatReadable=A.textureFormatReadable(b.format),I.__typeReadable=A.textureTypeReadable(b.type)),I}this.readRenderTargetPixels=function(b,I,q,V,G,gt,vt,mt=0){if(!(b&&b.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=H.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){_.bindFramebuffer(D.FRAMEBUFFER,St);try{let At=b.textures[mt],Gt=At.format,Xt=At.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt);let wt=Bc(At);if(wt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-V&&q>=0&&q<=b.height-G&&D.readPixels(I,q,V,G,dt.convert(Gt),dt.convert(Xt),gt)}finally{let At=et!==null?H.get(et).__webglFramebuffer:null;_.bindFramebuffer(D.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(b,I,q,V,G,gt,vt,mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=H.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St)if(I>=0&&I<=b.width-V&&q>=0&&q<=b.height-G){_.bindFramebuffer(D.FRAMEBUFFER,St);let At=b.textures[mt],Gt=At.format,Xt=At.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt);let wt=Bc(At);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.bufferData(D.PIXEL_PACK_BUFFER,gt.byteLength,D.STREAM_READ),D.readPixels(I,q,V,G,dt.convert(Gt),dt.convert(Xt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Ee=et!==null?H.get(et).__webglFramebuffer:null;_.bindFramebuffer(D.FRAMEBUFFER,Ee);let pe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await kl(D,pe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,gt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ee),D.deleteSync(pe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,q=0){let V=Math.pow(2,-q),G=Math.floor(b.image.width*V),gt=Math.floor(b.image.height*V),vt=I!==null?I.x:0,mt=I!==null?I.y:0;J.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,vt,mt,G,gt),_.unbindTexture()},this.copyTextureToTexture=function(b,I,q=null,V=null,G=0,gt=0){let vt,mt,St,At,Gt,Xt,wt,ee,Ee,pe=b.isCompressedTexture?b.mipmaps[gt]:b.image;if(q!==null)vt=q.max.x-q.min.x,mt=q.max.y-q.min.y,St=q.isBox3?q.max.z-q.min.z:1,At=q.min.x,Gt=q.min.y,Xt=q.isBox3?q.min.z:0;else{let Me=Math.pow(2,-G);vt=Math.floor(pe.width*Me),mt=Math.floor(pe.height*Me),b.isDataArrayTexture?St=pe.depth:b.isData3DTexture?St=Math.floor(pe.depth*Me):St=1,At=0,Gt=0,Xt=0}V!==null?(wt=V.x,ee=V.y,Ee=V.z):(wt=0,ee=0,Ee=0);let ce=dt.convert(I.format),He=dt.convert(I.type),xt;I.isData3DTexture?(J.setTexture3D(I,0),xt=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(J.setTexture2DArray(I,0),xt=D.TEXTURE_2D_ARRAY):(J.setTexture2D(I,0),xt=D.TEXTURE_2D),_.activeTexture(D.TEXTURE0),_.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),_.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),_.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let Ze=_.getParameter(D.UNPACK_ROW_LENGTH),Kt=_.getParameter(D.UNPACK_IMAGE_HEIGHT),dr=_.getParameter(D.UNPACK_SKIP_PIXELS),Br=_.getParameter(D.UNPACK_SKIP_ROWS),un=_.getParameter(D.UNPACK_SKIP_IMAGES);_.pixelStorei(D.UNPACK_ROW_LENGTH,pe.width),_.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pe.height),_.pixelStorei(D.UNPACK_SKIP_PIXELS,At),_.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),_.pixelStorei(D.UNPACK_SKIP_IMAGES,Xt);let Jn=b.isDataArrayTexture||b.isData3DTexture,se=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){let Me=H.get(b),dn=H.get(I),fe=H.get(Me.__renderTarget),fn=H.get(dn.__renderTarget);_.bindFramebuffer(D.READ_FRAMEBUFFER,fe.__webglFramebuffer),_.bindFramebuffer(D.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let $n=0;$n<St;$n++)Jn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,H.get(b).__webglTexture,G,Xt+$n),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,H.get(I).__webglTexture,gt,Ee+$n)),D.blitFramebuffer(At,Gt,vt,mt,wt,ee,vt,mt,D.DEPTH_BUFFER_BIT,D.NEAREST);_.bindFramebuffer(D.READ_FRAMEBUFFER,null),_.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||H.has(b)){let Me=H.get(b),dn=H.get(I);_.bindFramebuffer(D.READ_FRAMEBUFFER,B),_.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let fe=0;fe<St;fe++)Jn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.__webglTexture,G,Xt+fe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Me.__webglTexture,G),se?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,gt,Ee+fe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,gt),G!==0?D.blitFramebuffer(At,Gt,vt,mt,wt,ee,vt,mt,D.COLOR_BUFFER_BIT,D.NEAREST):se?D.copyTexSubImage3D(xt,gt,wt,ee,Ee+fe,At,Gt,vt,mt):D.copyTexSubImage2D(xt,gt,wt,ee,At,Gt,vt,mt);_.bindFramebuffer(D.READ_FRAMEBUFFER,null),_.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else se?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(xt,gt,wt,ee,Ee,vt,mt,St,ce,He,pe.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(xt,gt,wt,ee,Ee,vt,mt,St,ce,pe.data):D.texSubImage3D(xt,gt,wt,ee,Ee,vt,mt,St,ce,He,pe):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,gt,wt,ee,vt,mt,ce,He,pe.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,gt,wt,ee,pe.width,pe.height,ce,pe.data):D.texSubImage2D(D.TEXTURE_2D,gt,wt,ee,vt,mt,ce,He,pe);_.pixelStorei(D.UNPACK_ROW_LENGTH,Ze),_.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Kt),_.pixelStorei(D.UNPACK_SKIP_PIXELS,dr),_.pixelStorei(D.UNPACK_SKIP_ROWS,Br),_.pixelStorei(D.UNPACK_SKIP_IMAGES,un),gt===0&&I.generateMipmaps&&D.generateMipmap(xt),_.unbindTexture()},this.initRenderTarget=function(b){H.get(b).__webglFramebuffer===void 0&&J.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?J.setTextureCube(b,0):b.isData3DTexture?J.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?J.setTexture2DArray(b,0):J.setTexture2D(b,0),_.unbindTexture()},this.resetState=function(){X=0,Z=0,et=null,_.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var nt=.05,ae=(n,t,e)=>new F(n,t,e),Ta=ae(0,1,0),u1=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Di=new je({vertexColors:!0}),d1={value:0},Ar={mix:{value:0},lo:{value:new It},hi:{value:new It}};Di.onBeforeCompile=n=>{Object.assign(n.uniforms,{lines:d1,tintMix:Ar.mix,tintLo:Ar.lo,tintHi:Ar.hi}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 q; varying vec2 vq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vq = q;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vq; uniform float lines, tintMix; uniform vec3 tintLo, tintHi;`).replace("#include <color_fragment>",`#include <color_fragment>
if (tintMix > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, mix(tintLo, tintHi, smoothstep(0.0, 0.75, sqrt(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))))), tintMix);
{ vec2 e = min(vq, 1.0 - vq) / fwidth(vq); diffuseColor.rgb *= 1.0 - lines * 0.45 * (1.0 - smoothstep(0.4, 1.3, min(e.x, e.y))); }`)};var f1=(n,t)=>{let e=[0,1,2].map(r=>Math.round(t[r]-n.at[r]));return e.some((r,i)=>r<0||r>=n.s[i])?-1:(e[0]*n.s[1]+e[1])*n.s[2]+e[2]},p1=(n,t)=>{let e=f1(n,t);return e<0?".":n.v[e]};var m1=n=>{let t=[],e=0;for(let r=0;r<n.s[0];r++)for(let i=0;i<n.s[1];i++)for(let a=0;a<n.s[2];a++,e++)n.v[e]!=="."&&t.push([[n.at[0]+r,n.at[1]+i,n.at[2]+a],n.v[e]]);return t};function g1(n,t){let e=[],r=[],i=[],a=[],s=[],o=[],l=new It,c=n.n||[...n.at,n.s[0]];for(let[u,p]of m1(n)){let g=Math.imul(Math.round(u[0]-c[0])*73+Math.round(u[1]-c[1])*179+Math.round(u[2]-c[2])*283+c[3]*31+7,374761393);g=((g^g>>>13)>>>0)%100;let x=t[p]||"#ff00ff";l.set(x).multiplyScalar(x==="#14101b"?1:.9+g*.0016);for(let f of u1){if(p1(n,[u[0]+f[0],u[1]+f[1],u[2]+f[2]])!==".")continue;let m=f[0]?[0,1,0]:[1,0,0],S=[f[1]*m[2]-f[2]*m[1],f[2]*m[0]-f[0]*m[2],f[0]*m[1]-f[1]*m[0]],E=e.length/3;for(let[v,w]of[[-1,-1],[1,-1],[1,1],[-1,1]]){for(let M=0;M<3;M++)e.push((u[M]+(f[M]+m[M]*v+S[M]*w)/2)*nt);r.push(...f),i.push(l.r,l.g,l.b),a.push((v+1)/2,(w+1)/2)}s.push(E,E+1,E+2,E,E+2,E+3),o.push([u,f])}}let h=new Re,d=(u,p,g)=>h.setAttribute(u,new Oe(p,g));return d("position",e,3),d("normal",r,3),d("color",i,3),d("q",a,2),h.setIndex(s),h.userData.quads=o,h}var _1={pad:"Shoulder",ua:"Upper arm",fa:"Forearm",hand:"Hand",tl:"Upper leg",sl:"Lower leg",foot:"Foot"},vh={hero:{head:"Head",crest:"Head, sways",torso:"Chest",pelvis:"Hips",clothF:"Cloth, front",clothB:"Cloth, back",skirt:"Long skirt, middle",skirtF:"Long skirt, front",skirtB:"Long skirt, back",cape:"Cloak",capeL:"Cloak, lower half",jaw:"Jaw",armour:"Bone armour (Bone armour move only)",itemR:"Held in right hand",itemL:"Held in left hand",bite:"Jaw of what the right hand holds",prop:"Item in use, in the left hand",rodR:"Scroll, right rod",rodL:"Scroll, left rod",sheet:"Scroll, its sheet",...Object.fromEntries(["R","L"].flatMap(n=>Object.entries(_1).map(([t,e])=>[n+t,e+(n==="R"?", right":", left")])))},still:{base:"On the ground"},rig:{base:"On the ground"}};var y1=.13,Bn=class{constructor(t,e,r={}){this.root=new be,this.body=new be,this.root.add(this.body),this.kind=t,this.dim=e,this.bone={},this.mesh={};for(let a in vh[t])this.bone[a]=new be;let i=this.bone;for(let a in i)(a==="crest"||a==="jaw"?i.head:/^(cloth|skirt)/.test(a)?i.pelvis:a==="cape"||a==="armour"?i.torso:a==="capeL"?i.cape:a==="bite"?i.itemR:this.body).add(i[a]);if(t==="hero"){i.crest.position.y=.02,i.clothF.position.set(3.5*nt,.1,0),i.clothB.position.set(-3.5*nt,.1,0);for(let s of["skirt","skirtF","skirtB"])i[s].position.y=.1;let a=e&&e.cape||[-3.5,9,9];if(i.cape.position.set(a[0]*nt,a[1]*nt,0),i.capeL.position.y=-a[2]*nt,i.bite.position.set(-1.5*nt,4*nt,0),e&&e.k)for(let s of["crest","clothF","clothB"])i[s].position.multiplyScalar(e.k)}this.joints=r;for(let a in r)i[a]=new be;for(let a in r)(i[r[a].up]||this.body).add(i[a]),i[a].position.set(...r[a].p).multiplyScalar(nt)}build(t,e){let r=this.mesh[t.id],i=g1(t,t.pal||e);r?(r.userData.keep||r.geometry.dispose(),r.geometry=i):(r=this.mesh[t.id]=new ne(i,Di),r.castShadow=r.receiveShadow=!0);let a=this.bone[t.bone]||Object.values(this.bone)[0];return r.parent!==a&&a.add(r),r.userData.id=t.id,r.position.set(...t.p).multiplyScalar(nt),r.rotation.set(...t.r.map(s=>s*Math.PI/180)),r.visible=!t.hide,r}drop(t){let e=this.mesh[t];e&&(e.removeFromParent(),e.geometry.dispose(),delete this.mesh[t])}ik(t,e,r,i,a){let s=e.clone().sub(t),o=s.length();s.normalize(),o=Math.min(o,(r+i)*.995);let l=(r*r+o*o-i*i)/(2*o),c=Math.sqrt(Math.max(0,r*r-l*l)),h=a.clone().addScaledVector(s,-a.dot(s)).normalize();return[t.clone().addScaledVector(s,l).addScaledVector(h,c),t.clone().addScaledVector(s,o)]}aimY(t,e,r,i){let a=r.clone().sub(e).normalize(),s=i.clone().addScaledVector(a,-i.dot(a)).normalize(),o=s.clone().cross(a);t.position.copy(e),t.quaternion.setFromRotationMatrix(new qt().makeBasis(s,a,o))}pose(t){for(let e in this.joints){let r=t[e],i=this.joints[e].p,a=this.bone[e];r&&(a.position.set(i[0]+r[0],i[1]+r[1],i[2]+r[2]).multiplyScalar(nt),a.rotation.set(...[3,4,5].map(s=>r[s]*Math.PI/180)),a.scale.set(r[6],r[7],r[8]),a.visible=Math.max(r[6],r[7],r[8])>.02)}this.kind==="hero"&&this.poseBody(t)}poseBody(t){let e=this.dim,r=this.bone,i=(P,O)=>new Se().setFromAxisAngle(P,O),a=ae(1,0,0),s=ae(0,0,1),o=ae(t.x,t.y,0),l=ae(t.x+t.hx,e.hip+t.y-t.dip,0),c=i(Ta,t.tw),h=i(s,-t.lean),d=i(a,t.roll);r.pelvis.position.copy(l),r.pelvis.quaternion.copy(i(s,-t.lean*.35).multiply(i(Ta,t.tw*.4)));let u=h.clone().multiply(d).multiply(c),p=l.clone().add(ae(0,e.waist,0).applyQuaternion(r.pelvis.quaternion));r.torso.position.copy(p),r.torso.quaternion.copy(u),r.head.position.copy(p).add(ae(.02,e.neck,0).applyQuaternion(u)),r.head.quaternion.copy(i(s,-t.lean*.45-t.hp).multiply(i(Ta,t.hy+t.tw*.25))),r.crest.rotation.z=t.wind*7/30,r.clothF.rotation.z=t.cloth+.1+Math.max(0,t.lean*.3),r.clothB.rotation.z=t.cloth-.12;let g=ae(1,0,0),x=[t.S,t.H],f=[t.fS,t.fH],m=[],S=[],E=ae(...t.sd);E.lengthSq()<1e-4&&E.set(0,1,0),E.normalize(),this.body.rotation.y=t.spin||0,["R","L"].forEach((P,O)=>{let B=O?1:-1,k=p.clone().add(ae(0,e.shY,B*e.shZ).applyQuaternion(u)),X=ae(...x[O]).add(o);X.y-=t.dip*.85+y1,O&&t.two&&X.lerp(m[0].clone().addScaledVector(E,t.grip||.3),t.two);let[Z,et]=this.ik(k,X,e.uA,e.fA,ae(-.45,-.75,B*.55).applyQuaternion(c));this.aimY(r[P+"ua"],k,Z,g),this.aimY(r[P+"fa"],Z,et,g),r[P+"hand"].position.copy(et),r[P+"hand"].quaternion.copy(r[P+"fa"].quaternion);let j=et.y>k.y+.05?Math.min(.7,(et.y-k.y)*1.6):0;r[P+"pad"].position.copy(k),r[P+"pad"].quaternion.copy(u).multiply(i(a,-B*j));let z=l.clone().add(ae(0,-.02,B*(e.hz||.115)).applyQuaternion(r.pelvis.quaternion)),W=f[O],ot=ae(t.x+W[0],t.y+.1+W[1],W[2]),[st,Tt]=this.ik(z,ot,e.th,e.sh,ae(1,.1,B*.22));this.aimY(r[P+"tl"],z,st,g),this.aimY(r[P+"sl"],st,Tt,ae(1,0,B*.15)),r[P+"foot"].position.copy(Tt),r[P+"foot"].quaternion.copy(i(Ta,-B*.22).multiply(i(s,t.toe[O]))),m.push(et),S.push(st,Tt)});let v=ae(.15,.1,1),w=E.clone().cross(v).normalize();r.itemR.position.copy(m[0]),r.itemR.quaternion.setFromRotationMatrix(new qt().makeBasis(w,E,w.clone().cross(E)));let M=ae(...t.hn);M.lengthSq()<1e-4&&M.set(0,0,1),M.normalize();let R=ae(...t.hu).addScaledVector(M,-ae(...t.hu).dot(M));if(R.lengthSq()<1e-4&&R.set(-1,0,0),R.normalize(),r.itemL.quaternion.setFromRotationMatrix(new qt().makeBasis(R.clone().cross(M),R,M)),r.itemL.position.copy(m[1]).addScaledVector(M,e.off??.13),r.itemL.visible=!t.noShield,this.held(t,m,p,u),t.drop){let P=ae(.62,.06,-.42).add(o);P.y-=t.y,r.itemR.position.lerp(P,t.drop),r.itemR.quaternion.slerp(new Se().setFromAxisAngle(s,-1.55),t.drop)}r.jaw.rotation.z=-.5*(t.open||0),r.jaw.position.y=-.05*(t.open||0),r.bite.rotation.z=-.75*(t.bite||0),r.armour.visible=t.bones>.5,r.cape.rotation.z=Math.min(-.1,t.lean)-(t.cape||0),r.capeL.rotation.z=-.5*(t.cape||0)+.04;let y=r.pelvis.matrix.compose(r.pelvis.position,r.pelvis.quaternion,r.pelvis.scale).clone().invert(),T=S.map(P=>P.clone().applyMatrix4(y)),C=P=>Math.max(0,...T.map(O=>Math.atan2(O.x*P-.07,.1-O.y)));r.skirtF.rotation.z=Math.min(1.1,C(1)*.85)+Math.max(0,t.cloth),r.skirtB.rotation.z=-Math.min(1.1,C(-1)*.85)+Math.min(0,t.cloth);let L=l.y+.1-t.y;for(let P of["skirt","skirtF","skirtB"])r[P].scale.y=Math.min(1,Math.max(.35,(L-.03)/.7/Math.cos(r[P].rotation.z*.8)));if(e.k)for(let P in vh.hero)r[P].parent===this.body&&r[P].position.multiplyScalar(e.k)}};Bn.prototype.held=function(n,t,e,r){let i=this.bone,a=(f,m)=>{f=ae(...f).normalize();let S=ae(...m).addScaledVector(f,-ae(...m).dot(f));return S.lengthSq()<.001&&S.set(0,1,0).addScaledVector(f,-f.y),S.normalize(),new Se().setFromRotationMatrix(new qt().makeBasis(S,f,S.clone().cross(f)))},s=(f,m,S,E)=>{m&&(f.position.lerp(e.clone().add(ae(-.34,.2,S).applyQuaternion(r)),m),f.quaternion.slerp(r.clone().multiply(E),m))};s(i.itemR,n.stow,.02,new Se().setFromAxisAngle(ae(1,0,0),-.6)),s(i.itemL,n.sling,0,new Se().setFromAxisAngle(ae(1,0,0),.6).multiply(new Se().setFromAxisAngle(Ta,-Math.PI/2)));let o=n.ps||0,l=n.pu||[0,1,0],[c,h]=t,d=h.clone().sub(c),u=Math.max(o,.001);for(let f of["prop","rodR","rodL","sheet"])i[f].visible=o>.02;i.prop.position.copy(h),i.prop.quaternion.copy(a(l,n.pf||[1,0,0])),i.prop.scale.setScalar(u);let p=ae(...l),g=d.clone().normalize();p.addScaledVector(g,-p.dot(g)).normalize();let x=new Se().setFromRotationMatrix(new qt().makeBasis(p.clone().cross(g),p,g));i.rodR.position.copy(c),i.rodL.position.copy(h),i.sheet.position.copy(c).lerp(h,.5);for(let f of["rodR","rodL","sheet"])i[f].quaternion.copy(x),i[f].scale.setScalar(u);i.sheet.scale.z=Math.max(.05,d.length()/(11*nt))};var x1={l:n=>n,i:n=>n*n,o:n=>1-(1-n)**2,io:n=>n*n*(3-2*n)},b1={noShield:1,bones:1};function rr(n,t,e){let r=t.keys,i=h=>({...n,...h[1]});t.loop&&(e=(e%t.len+t.len)%t.len);let a=r.findIndex(h=>h[0]>=e);if(a<0)return i(r.at(-1));if(!a)return i(r[0]);let s=i(r[a-1]),o=i(r[a]),l=x1[r[a][2]]((e-r[a-1][0])/(r[a][0]-r[a-1][0])),c={};for(let h in n)c[h]=b1[h]?(l<.5?s:o)[h]:Array.isArray(n[h])?s[h].map((d,u)=>d+(o[h][u]-d)*l):s[h]+(o[h]-s[h])*l;return c}function Mh(n,t={}){let e=n.bone,r={},i=(a,s,o,l)=>ae(s,o,l).applyQuaternion(e[a].quaternion).add(e[a].position).applyQuaternion(n.body.quaternion);for(let a of["R","L"]){let[s,o]=t[a]||(a==="R"?[.3,.86]:[0,.1]);r[a]=i("item"+a,0,0,0),r["mid"+a]=i("item"+a,0,s,0),r["tip"+a]=i("item"+a,0,o,0)}return r.mouth=i("head",.26,-.14,0),r.head=i("head",0,0,0),e.sheet&&(r.prop=e.sheet.parent&&n.scroll?i("sheet",0,0,0):i("prop",0,.35,0)),r.chest=i("torso",0,.28,0),r.out=i("itemL",0,.35,.05),r.in=i("itemL",0,-.35,.05),r}var Ui={k:"#14101b",w:"#ffffff",W:"#c9cfe0",g:"#87899f",G:"#66537a",y:"#fcce56",Y:"#fdd433",a:"#e39b2d",o:"#ff7a2a",O:"#c8431a",r:"#b93c4e",R:"#862435",q:"#fb384b",Q:"#b10233",l:"#d3f7a6",L:"#4fd64a",m:"#0b7a1f",p:"#b765ad",v:"#dcb0ff",x:"#7f6bf0",V:"#a03bea",c:"#8fd8f0",u:"#0a97e3",U:"#0161b8",A:"#f5fcff",b:"#655446",B:"#936151",S:"#c79a59",d:"#552d34",s:"#e7e0dd",f:"#ff8db1",F:"#d8386f"},Sh=5e3,In=Math.PI*2,jn=n=>Math.max(0,Math.min(1,n)),le=(n,t,e)=>new F(n,t,e),Yr=(n,t=0)=>{let e=Math.imul(n*127+t*911+17,374761393);return e^=e>>>13,(Math.imul(e,1274126177)>>>0)%1e4/1e4},No={};for(let n in Ui)No[n]=new It(Ui[n]);var v1=["..ccccccc..",".ccccccccc.","ccccccccccc","ceeecccceee","ceeecccceee","ccccceccccc",".cccceecccc","..ccccccccc","..c.c.c.c.."],wh=["..c.c.c.c..","..cccccccc.","...cccccc.."],M1=[".x.x.","xxxxx","xxxxx",".xxx.","..x.."],Lo=class{constructor(){this.root=new be;let t=new kr(nt,nt,nt),e=(r,i)=>{let a=new ca(t,r,Sh);return a.count=0,a.frustumCulled=!1,a.setColorAt(0,No.w),a.layers.set(i),this.root.add(a),a};this.litMat=new je,this.solid=e(this.litMat,0),this.solid.castShadow=!0,this.glow=e(new Ke,3),this.ghosts=[],this.ghostMats={},this.look={tint:null,rim:null},this.busy=!1}ghostMat(t){return this.ghostMats[t]||=Object.assign(new Ke({color:Ui[t]}),{onBeforeCompile:e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
gl_Position.z = gl_Position.w * 0.9999;`),e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{ vec2 g = floor(gl_FragCoord.xy / 4.0); if (mod(g.x + g.y, 2.0) > 0.5) discard; }`)}})}clear(){this.begin(),this.end(),this.look={tint:null,rim:null}}begin(){this.cells=[new Map,new Map];for(let t of this.ghosts)t.visible=!1;this.used=0,this.look={tint:null,rim:null}}put(t,e,r=0,i=1){let a=Math.round(t.x/nt),s=Math.round(t.y/nt),o=Math.round(t.z/nt),l=this.cells[r?1:0];s<0||l.size>=Sh||l.set(a+","+s+","+o,[a,s,o,e,i])}end(){let t=new qt;[this.glow,this.solid].forEach((e,r)=>{let i=0;for(let[a,s,o,l,c]of this.cells[r].values())t.makeScale(c,c,c).setPosition(a*nt,s*nt,o*nt),e.setMatrixAt(i,t),e.setColorAt(i++,No[l]||No.w);e.count=i,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}),this.busy=this.glow.count>0||this.used>0}draw(t,e,r,i,a){if(this.begin(),!t||!t.length){this.end();return}let s=new Map,o=c=>{let h=Math.round(c*2);return s.has(h)||(i(c),s.set(h,a())),s.get(h)},l=(c,h=e)=>{if(typeof c[0]=="number")return le(...c);let[d,u]=typeof c=="string"?[c]:c,p=o(h)[d].clone();return u?p.add(le(...u)):p};for(let[c,h]of t.entries()){let[d,u]=h.t;e<d||e>=u||S1[h.k]?.(this,h,{ms:e,q:(e-d)/(u-d),age:e-d,left:u-e,at:o,place:l,seed:h.seed??c,fig:r,pose:i})}i(e),this.end()}ball(t,e,r,i,a=0,s=0){let o=Math.ceil(e+1);for(let l=-o;l<=o;l++)for(let c=-o;c<=o;c++)for(let h=-o;h<=o;h++){let d=Math.hypot(l,c,h)+a*(Yr(l*7+c*31+h*57,s)-.5);if(d>e+.2||d<e-2.4)continue;let u=Yr(l*5+c*3+h*11,s+3);this.put(le(t.x+l*nt,t.y+c*nt,t.z+h*nt),r[Math.min(r.length-1,Math.floor(jn(Math.hypot(l-e*.25,c-e*.2,h-e*.45)/(e*1.45)+(u-.5)*.12)*r.length))],i)}}star(t,e,r,i){for(let a=-e;a<=e;a++){let s=Math.abs(a)<=e/2?r:i,o=a*nt;this.put(le(t.x+o,t.y,t.z),s),this.put(le(t.x,t.y+o,t.z),s),this.put(le(t.x,t.y,t.z+o),s)}if(e>2)for(let a of[-1,1])for(let s of[-1,1])for(let o of[-1,1])this.put(le(t.x+a*nt,t.y+s*nt,t.z+o*nt),i)}circle(t,e,r,i,a,s,o=0){let l=Math.max(8,Math.round(In*e/nt));for(let c=0;c<l;c++){if(a&&Math.floor((c/l+o)%1*a*2)%2)continue;let h=c/l*In,d=Math.cos(h)*e,u=Math.sin(h)*e;this.put(r==="x"?le(t.x,t.y+u,t.z+d):le(t.x+d,t.y,t.z+u),typeof i=="string"?i[c%i.length]:i,s)}}drawing(t,e,r,i=1,a=1){let s=t[0].length,o=t.length;t.forEach((l,c)=>{for(let h=0;h<s;h++){let d=r[l[h]];if(d)for(let u=0;u<i;u++)this.put(le(e.x-u*nt,e.y+(o/2-c)*nt,e.z+(h-(s-1)/2)*nt*a),d)}})}},Eh=(n,t,e)=>{let r=n.findIndex(o=>o[0]>=t);if(r<0&&(r=n.length-1),!r)return[e.place(n[0][1]),n[0][2]];let[i,a]=[n[r-1],n[r]],s=jn((t-i[0])/(a[0]-i[0]));return[e.place(i[1]).lerp(e.place(a[1]),s),i[2]+(a[2]-i[2])*s]},S1={arc(n,t,{ms:e,at:r,left:i}){let a=Math.min(e,t.end??t.t[1]),s=Math.max(t.t[0],e-t.long),o=Math.max(s,t.t[0]);if(a<=o)return;let l=36,c=t.cols||"wWg",[h,d]=t.of==="out"?["out","in"]:["tip"+t.of,(t.deep?"":"mid")+t.of],u=null;for(let p=0;p<=l;p++){let g=p/l,x=r(o+(a-o)*g),f=x[h],m=x[d],S=(t.wide||.75)*(.15+.85*g)*Math.min(1,i/60),E=Math.max(1,Math.ceil(f.distanceTo(m)*S/(nt*.8))),v=u?Math.min(6,Math.ceil(f.distanceTo(u[0])/(nt*.9))):1;for(let w=0;w<v;w++){let M=(w+1)/v,R=u?u[0].clone().lerp(f,M):f,y=u?u[1].clone().lerp(m,M):m;for(let T=0;T<=E;T++){let C=T/E;n.put(R.clone().lerp(y,C*S),g>.55&&C<.65?c[0]:g>.25?c[1]:c[2])}}u=[f,m]}},star(n,t,{q:e,place:r}){n.star(r(t.at),Math.round(t.n*Math.sin(Math.PI*(.25+.7*e))**.8),(t.cols||"wy")[0],(t.cols||"wy")[1])},puff(n,t,e){let r=e.place(t.at,t.stick?e.ms:t.t[0]),i=t.cols;for(let a=0;a<t.n;a++){let s=S=>Yr(a*5+S,e.seed),o=(t.spread||0)*s(4),l=jn((e.q-o)/(1-(t.spread||0)+1e-6));if(e.q<o||l>=1)continue;t.back&&(l=1-l);let c=s(0)*In,h=t.flat?0:(s(1)-.5)*2,d=Math.sqrt(1-h*h*.8),u=1-(1-l)**2,p=t.r*(.45+.55*s(2))*u,g=t.wide||0,x=le(r.x+Math.cos(c)*d*p+(s(5)-.5)*g+(t.go?t.go[0]*u:0),r.y+h*p+(t.up||0)*u*(.5+s(6)*.5)-(t.grav||0)*l*l+(t.go?t.go[1]*u:0)+(s(8)-.5)*(t.tall??g),r.z+Math.sin(c)*d*p+(s(7)-.5)*g);t.floor&&x.y<0&&(x.y=0);let f=i[Math.min(i.length-1,Math.floor((t.back?1-l:l)*i.length*.7+s(3)*i.length*.35))],m=t.size||1;for(let S=0;S<m;S++)for(let E=0;E<(t.long||m);E++)for(let v=0;v<m;v++)(l<.75||(S+E+v)%2===0)&&n.put(le(x.x+S*nt,x.y+E*nt,x.z+v*nt),f,t.solid)}},ring(n,t,{q:e,place:r,ms:i,t:a}){let s=r(t.at),o=1-(1-e)**2,l=t.r[0]+(t.r[1]-t.r[0])*o;for(let c=0;c<(t.w||1);c++)n.circle(s,l-c*nt,t.axis||"y",t.cols[Math.min(t.cols.length-1,t.fade?Math.floor(e*t.cols.length):c)],e>.6&&!t.solid?t.gap||9:t.gap,t.solid,i*(t.spin||0)/1e3)},aim(n,t,{q:e,place:r,ms:i}){let a=r(t.at),s=jn(e*2.2),o=t.r[0]+(t.r[1]-t.r[0])*(1-(1-s)**3),l=t.cols;if(!(e>.75&&Math.floor(i/25)%2)){n.circle(a,o,"x",l[0],0),n.circle(a,o-nt,"x",l[0],0);for(let c of[0,1,2,3])for(let h=0;h<4;h++){let d=o+(h-1)*nt,u=[[0,d],[0,-d],[d,0],[-d,0]][c];n.put(le(a.x,a.y+u[0],a.z+u[1]),l[1]||l[0])}t.skull?n.drawing([".ccc.","ccccc","c.c.c","ccccc",".c.c."],a,{c:l[1]}):n.put(a,"w")}},orb(n,t,e){let[r,i]=Eh(t.path,e.ms,e);if(i<.3)return;if(t.tail)for(let s=9;s>0;s--){let o=e.ms-s*(t.lag||9);if(o<Math.max(t.t[0],t.from??0))continue;let[l,c]=Eh(t.path,o,e);n.ball(l,c*(1-s/10),t.tail[Math.min(t.tail.length-1,Math.floor(s/10*t.tail.length))])}let a=Math.floor(e.ms/45);if(t.fire)for(let s=0;s<i*9;s++){let o=Yr(s,a)*In,l=Math.sqrt(Yr(s,a+50))*i,c=Math.sqrt(Math.max(0,i*i-l*l)),h=Math.round((1-l/i)*i*.9*Yr(s,a+9)+1);for(let d=0;d<h;d++)n.put(le(r.x+Math.cos(o)*l*nt,r.y+(c+d)*nt,r.z+Math.sin(o)*l*nt),(t.lick||"oO")[d>h*.6?1:0])}n.ball(r,i,t.cols,t.solid,t.fire?.9:0,a),t.cork&&(n.put(le(r.x,r.y+(i+1)*nt,r.z),"s",1),n.put(le(r.x,r.y+(i+2)*nt,r.z),"B",1))},ghosts(n,t,e){let r=Object.values(e.fig.mesh);for(let[i,a]of[70,35].entries()){let s=e.ms-a;if(s<0)continue;e.pose(s),e.fig.root.updateMatrixWorld(!0);let o=e.fig.root.matrixWorld.clone().invert();for(let l of r){let c=l.visible;for(let d=l.parent;d&&c;d=d.parent)c=d.visible;if(!c)continue;let h=n.ghosts[n.used];h||(h=n.ghosts[n.used]=new ne(l.geometry,n.ghostMat("g")),h.matrixAutoUpdate=!1,h.layers.set(3),h.frustumCulled=!1,n.root.add(h)),n.used++,h.geometry=l.geometry,h.material=n.ghostMat(t.cols[i]||t.cols[0]),h.matrix.multiplyMatrices(o,l.matrixWorld),h.visible=!0}}},tint(n,t,{age:e,left:r}){n.look.tint={mix:(t.mix??1)*Math.min(1,t.in?e/t.in:1,t.out?r/t.out:1),lo:Ui[t.cols[0]],hi:t.hi||Ui[t.cols[1]]}},rim(n,t,{age:e,left:r,ms:i}){n.look.rim={col:Ui[t.cols[Math.floor(i/60)%t.cols.length]],a:Math.min(1,e/40,r/90)}},spikes(n,t,e){let r=e.place(t.at),i=e.ms<t.peak?(e.ms-t.t[0])/(t.peak-t.t[0]):1-((e.ms-t.peak)/(t.t[1]-t.peak))**1.6;for(let a=0;a<t.n;a++){let s=(a+Yr(a,2)*.5)/t.n*In,o=t.r*(.85+.35*Yr(a,4)),l=Math.round(t.h*(.5+.5*Yr(a,6))*i),c=2.3*(.6+.4*Yr(a,8));for(let h=0;h<l;h++){let d=c*(1-h/l)+.35,u=h/t.h*7;for(let p=-3;p<=3;p++)for(let g=-3;g<=3;g++)Math.abs(p)+Math.abs(g)<=d&&n.put(le(r.x+Math.cos(s)*(o+u*nt)+p*nt,h*nt,r.z+Math.sin(s)*(o+u*nt)+g*nt),t.cols[g>0||h>l-3?0:p+g>=0?1:2],1)}}},wave(n,t,{age:e,place:r}){let i=r(t.at);for(let a=0;a<t.n;a++){let s=(e-a*t.gap)/t.life;if(s<=0||s>=1)continue;let o=1-(1-s)**1.6,l=.1+t.r*o,c=.08+t.r*.46*o,h=Math.ceil(In*c/nt)*2;for(let d=0;d<h;d++){let u=d/h;if(!((u*6+a*.5)%1>.72-s*.25))for(let p=0;p<(s<.6?3:2);p++)n.put(le(i.x+l-p*nt*.6,i.y+Math.sin(u*In)*(c-p*nt),i.z+Math.cos(u*In)*(c-p*nt)),p||s>.6?"W":"w")}}},lines(n,t,{q:e,place:r}){let i=r(t.at);t.rows.forEach(([a,s,o,l],c)=>{let h=Math.round(o*(1-e*.8)),d=Math.round(e*6*(t.back??1));for(let u=0;u<h;u++)n.put(le(i.x-(u+d)*nt,i.y+a,i.z+s),l||t.cols[Math.min(t.cols.length-1,Math.floor(u/o*t.cols.length))])})},heart(n,t,{q:e,place:r,ms:i}){let a=r(t.at),s=Math.sin(i/60)*.03;if(a.y+=t.up*(1-(1-e)**2),a.z+=s,e>.8&&Math.floor(i/25)%2)return;let o=t.big?[".xx.xx.","xwwxxxx","xwxxxxx","xxxxxxx",".xxxxx.","..xxx..","...x..."]:M1;n.cells&&o.forEach((l,c)=>{for(let h=0;h<l.length;h++)if(l[h]!==".")for(let d of[0,1])n.put(le(a.x-d*nt,a.y-c*nt,a.z+(h-(l.length-1)/2)*nt),l[h]==="w"&&!d?"w":d?"Q":"q",1)})},skull(n,t,{ms:e,q:r,place:i}){let a=i(t.at),s=e>t.bite,o=t.cols,l=r>.7,c={c:o[0],e:o[1]},h=6;if(l&&Math.floor(e/22)%2)return;let d=s?0:5*nt,u=(p,g)=>p.forEach((x,f)=>{for(let m=0;m<11;m++)if(x[m]!=="."){let S=Math.min(m,10-m),E=f===0||S===0?h-1:h;for(let v=0;v<=E;v++)(v===0||S<2||f<2||v===E||p===wh)&&n.put(le(a.x-(v+(S===0?1:0))*nt,g-f*nt,a.z+(m-5)*nt),v===0?c[x[m]]:v>3?o[2]:o[0])}});u(v1,a.y+7*nt),u(wh,a.y-2*nt-d)},claw(n,t,{ms:e,place:r}){let i=r(t.at),a=e<t.peak?jn((e-t.t[0])/(t.peak-t.t[0])):1,s=Math.round((1-(1-a)**2)*15)-13,o=e>t.peak?jn((e-t.peak)/90):0,l=(c,h,d,u="s")=>n.put(le(i.x+c*nt,(h+s)*nt,i.z+d*nt),u,1);for(let c=0;c<7;c++)l(0,c,-1,c%3?"s":"W"),l(0,c,1);for(let c=-2;c<=2;c++)for(let h=7;h<10;h++)h===8&&c%2||l(0,h,c,h===9?"W":"s");for(let c=0;c<4;c++)for(let h=0;h<4;h++)l(Math.round(o*h*h*.35),10+h-Math.round(o*(h>2?1:0)),c*1.5-2.25,h===3?"W":"s");for(let c=0;c<3;c++)l(c+1,8+c,-3)},chain(n,t,{ms:e,q:r,place:i}){let a=i(t.at),s=Math.sin(Math.PI*jn(r*1.05))*t.r,o=Math.round(s/nt);for(let c=1;c<=o;c++)n.put(le(a.x+c*nt,a.y,a.z),c%3?"W":"g",1),c%3===0&&(n.put(le(a.x+c*nt,a.y+nt,a.z),"g",1),n.put(le(a.x+c*nt,a.y-nt,a.z),"g",1));let l=[[1,0],[2,1],[3,2],[4,2],[5,1],[5,0],[5,-1],[4,-2]];for(let[c,h]of l)for(let d of[0,1])n.put(le(a.x+(o+c)*nt,a.y+h*nt,a.z+d*nt),"s",1)},guard(n,t,{q:e,place:r}){let i=r(t.at),a=.62+.12*e;for(let s=-.9;s<=.9;s+=.06)for(let o=-.75;o<=.95;o+=.06){let l=Math.max(Math.abs(s)/.9,Math.abs(o-.1)/.85);l<.93&&Math.abs(s+o*.6+1.1-e*2.4)>.05||n.put(le(i.x+Math.cos(s)*Math.cos(o)*a,i.y+Math.sin(o)*a*1.35,i.z+Math.sin(s)*a),l>.93?"c":"A")}}};var jr={pal:{0:"#544246",1:"#35613a",2:"#4f8244",3:"#6d9c50",4:"#e6dfc8",5:"#7a5236",6:"#946845",7:"#5e3d29",8:"#2e1d16",9:"#3b2d31",k:"#14101b",a:"#574b64",b:"#534861",c:"#5c4f6a",d:"#4b4058",j:"#362e43",J:"#2d263a",f:"#ffb04a",F:"#d9622a",e:"#8a3a1e",p:"#6f5950",r:"#7d2434",R:"#983246",q:"#5f1a29",y:"#d8ab45",Y:"#a87b30",w:"#7f7285",W:"#7b6f81",v:"#9887ad",n:"#382f45",N:"#3e364c",m:"#3c3349",o:"#c9a27e",A:"#7a6c8e",B:"#736586",C:"#847497",D:"#6a5d7c",E:"#8a7a9e",t:"#5b4f6d",u:"#564b68",U:"#605371",L:"#9483a9",i:"#5b5766",I:"#8f8b9c",S:"#dcd8e2",x:"#0d0a11",X:"#17111c","!":"#170f12","#":"#8a2a14",$:"#b93c18","%":"#e2641e","&":"#f79a34","*":"#ffd56a","(":"#173c5c",")":"#1f5377","+":"#2d6f97","=":"#4b9abd","~":"#c9efff",P:"#8d9a94",Q:"#667570",M:"#544865"},floor:[{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaaaaaaccccaaaaabbbbjcaaaaaaaaaaaaaaaaccccaaaaaabbbbjcaaEbbbbbbbaaaaaccccbbbaaaaEaaajcaabbbbbbbbaaaaccccbbbbaaaaaaaajcaabbbbbbbbaaaccccabbbbaaaaaaaajcaabbbbbbbbaaccccaabbbbaaaaaaaajcbbaaaaaaaaaccccaaaaaaaaaaabbbbjcbbaaaaaaaaccccaaaaaaaaaaaabbbbjcbbaaaaaaaccccaaaaaaaaaaaaabbbbjcbbaaaaaaccccaaaaaaaaaaaaaabbbbjcaaaaaaaccccaaaaaaabbbbaaaaaaaajcaaaaaaccccaaaaaaaabbbbaaaaaaaajcaaaaaccccaaaaaaaaabbbbaaaaaaaajcaaaaccccaaaaaaaaaabbbbaaaaaaaajcaaaccccaaabbbbaaaaaaaaaaaaaaaajcaaccccaaaabbbbaaaaaaaaaaaaaaaajcaccccaaaaabbbbaaaaaaaaaaaaaaaajcccccaaaaaabbbbaaaaaaaaaaaaaaaajccccaaaaaaaaaaabbbbaaaaaaaaaaaajcccaaaaaaaaaaaabbbbaaaaaaaaaaaajccaaaaaaaaaaaaabbbbaaaaaaaaaaacjcaaaaaaaaaaaaaabbbbaaaaaaaaaaccjcbbaaaaaaaaaaaaaaaabbbbaaaaacccjcbbaaaaaaaaaaaaaaaabbbbaaaaccccjcbbaaaaaaaaaaaaaaaabbbbaaaccccajcbbaaaaaaaaaaaaaaaabbbbaaccccaajcaaEaaaaaaaaaaabbbbaaaabcccEaaajcaaaaaaaaaaaaaabbbbaaaaccccaaaajcaaaaaaaaaaaaaabbbbaaaccccbaaaajcaaaaaaaaaaaaaabbbbaaccccbbaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaccccaaaaaaaaaaaaaajcaaaaaaaaaaaccccaaaaaaaaaaaaaaajcbbEbbbaaaaccccaaaaaaaaaaaaEaaajcbbbbbbaaaccccaaaaaaaaaaaaaaaaajcbbbbbbaaccccaaaaaaaaaaaaaaaaaajcbbbbbbaccccaaajaaaaaaaaaaaaaaajcaaaaaaccccaaajcjaabbbbbbbbaaaajcaaaaaccccaaajcccjabbbbbbbbaaaajcaaaaccccaaajcccccjbbbbbbbbaaaajcaaaccccaaajcccccccjbbbbbbbaaaajcaaccccaaajcccccccccjaaaaaaaaaajcaccccaaajcccccccccccjaaaaaaaaajcccccaaajccccccYccccccjaaaaaaaajccccaaajccccccYYYccccccjaaaaaaajcccaaajccccccYYYYYccccccjaaaaaajccbaaaajccccccYYYccccccjaaaaaacjcbbaaaaajccccccYccccccjaaaaaaccjcbbaaaaaajcccccccccccjbaaaaacccjcaabbbbbbbjcccccccccjaaaaaaccccjcaabbbbbbbbjcccccccjaaaaaaccccajcaabbbbbbbbajcccccjaaaaaaccccaajcaabbbbbbbbaajcccjaaaaaaccccaaajcaabbbbaaaabbbjcjaaaaaaccccaaaajcaabbbbaaaabbbbjaaaaaaccccaaaaajcaabbbbaaaabbbbaaaaaaccccaaaaaajcaabbbbaaaabbbbaaaaaccccaaaaaaajcaaEaaaaaaaaaaaaaaaccccaaaaEaaajcaaaaaaaaaaaaaaaaaccccaaaaaaaaajcaaaaaaaaaaaaaaaaccccaaaaaaaaaajcaaaaaaaaaaaaaaaccccaaaaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000001000000000000000200000000000000101000000000000002000000000000010001000000000000020000000000001000001000000000000200000000000100000001000000000002000000000010000000001000000000020000000001000000000001000000000200000000100000000000001000000002000000010000000000000001000000020000001000000000000000001000000200000001000000000000000100000002000000001000000000000010000000020000000001000000000001000000000200000000001000000000100000000002000000000001000000010000000000020000000000001000001000000000000200000000000001000100000000000002000000000000001010000000000000020000000000000001000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcbbaaaaaccccbbbaaaaaaaaaaaaaaaajcbbaaaaccccbbbbaaaaaaaaaaaaaaaajcbbEaaccccaaaaaaaaaaaaaaaaaEaaajcbbaaccccaaaaaaaaaaaaaaaaaaaaaajcbbaccccaaaaaaaaaaaaaaaaaaaaaaajcbbccccaaaaaaaaaaaaaaaaaaaaaaaajcaccccabbbbaaaaaaaabbbbaaaaaaaajcccccaabbbbaaaaaaaabbbbaaaaaaaajccccaaabbbbaaaaaaaabbbbaaaaaaaajcccaaaabbbbaaaaaaaabbbbaaaaaaaajccaaaaabbbbaaaaaaaaaaaabbbbaaacjcaaaaaabbbbaaaaaaaaaaaabbbbaaccjcaaaaaabbbbaaaaaaaaaaaabbbbacccjcaaaaaabbbbaaaaaaaaaaaabbbbccccjcbbaaaabbbbaaaabbbbaaaabbbccccbjcbbaaaabbbbaaaabbbbaaaabbccccbbjcbbaaaabbbbaaaabbbbaaaabccccbbbjcbbaaaabbbbaaaabbbbaaaaccccbbbbjcaaaaaaaaaaaaaaaaaaaaaccccabbbbjcaaaaaaaaaaaaaaaaaaaaccccaabbbbjcaaaaaaaaaaaaaaaaaaaccccaaabbbbjcaaaaaaaaaaaaaaaaaaccccaaaabbbbjcaaaaaaaaaaaaaaaaaccccabbbbaaaajcaaaaaaaaaaaaaaaaccccaabbbbaaaajcaaaaaaaaaaaaaaaccccaaabbbbaaaajcaaaaaaaaaaaaaaccccaaaabbbbaaaajcaaEaaaaaaaaaaccccabbbbaaaaEaaajcaaaaaaaaaaaaccccaabbbbaaaaaaaajcaaaaaaaaaaaccccaaabbbbaaaaaaaajcaaaaaaaaaaccccaaaabbbbaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaccccaaaaaaaaaaaaaaaaaaaaaaaajcaccccaaaaaaaaaaaaaaaaaaaaaaaaajcccEcbbaaaabbbbaaaaaaaaaaaaEaaajccccbbbaaaabbbbaaaaaaaaaaaaaaaajcccbbbbaaaabbbbaaaaaaaaaaaaaaaajccabbbbaaaabbbbaaaaaaaaaaaaaaacjcaaaaaaaaaaaaaaaaaabbbbaaaaaaccjcaaaaaaaaaaaaaaaaaabbbbaaaaacccjcaaaaaaaaaaaaaaaaaabbbbaaaaccccjcaaaaaaaaaaaaaaaaaabbbbaaaccccajcaaaaaaaaaabbbbaaaaaaaaaaccccaajcaaaaaaaaaabbbbaaaaaaaaaccccaaajcaaaaaaaaaabbbbaaaaaaaaccccaaaajcaaaaaaaaaabbbbaaaaaaaccccaaaaajcaaaaaaaaaaaaaaaaaabbccccbbaaaajcaaaaaaaaaaaaaaaaaabccccbbbaaaajcaaaaaaaaaaaaaaaaaaccccbbbbaaaajcaaaaaaaaaaaaaaaaaccccbbbbbaaaajcaaaaaaaaaaaaaaaaccccaabbbbaaaajcaaaaaaaaaaaaaaaccccaaabbbbaaaajcaaaaaaaaaaaaaaccccaaaabbbbaaaajcaaaaaaaaaaaaaccccaaaaabbbbaaaajcaaaaaaaaaaaaccccbbbbbbaaaaaaaajcaaaaaaaaaaaccccbbbbbbbaaaaaaaajcaaaaaaaaaaccccbbbbbbbbaaaaaaaajcaaaaaaaaaccccabbbbbbbbaaaaaaaajcaaEaaaaaccccaaaaaaaaaaaaaaEaaajcaaaaaaaccccaaaaaaaaaaaaaaaaaaajcaaaaaaccccaaaaaaaaaaaaaaaaaaaajcaaaaaccccaaaaaaaaaaaaaaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjccbaaaaaaaaaaaaaaaabbbbbbbbaaacjcbbaaaaaaaaaaaaaaaabbbbbbbbaaccjcaaEaaaaaaaaaaaaaaabbbbaaaaEcccjcaaaaaaaaaaaaaaaaaabbbbaaaaccccjcaaaaaaaaaaaaaaaaaabbbbaaaccccajcaaaaaaaaaaaaaaaaaabbbbaaccccaajcaaaaaabbbbaaaaaaaabbbbaccccaaajcaaaaaabbbbaaaaaaaabbbbccccaaaajcaaaaaabbbbaaaaaaaabbbccccaaaaajcaaaaaabbbbaaaaaaaabbccccaaaaaajcaaaaaaaaaabbbbbbbbaccccaaabbbbjcaaaaaaaaaabbbbbbbbccccaaaabbbbjcaaaaaaaaaabbbbbbbccccaaaaabbbbjcaaaaaaaaaabbbbbbccccaaaaaabbbbjcaaaaaaaaaaaaaaaccccaaaaaaaaaaajcaaaaaaaaaaaaaaccccaaaaaaaaaaaajcaaaaaaaaaaaaaccccaaaaaaaaaaaaajcaaaaaaaaaaaaccccaaaaaaaaaaaaaajcbbbbbbaaaaaccccaaaaaaaaaaaaaaajcbbbbbbaaaaccccaaaaaaaaaaaaaaaajcbbbbbbaaaccccaaaaaaaaaaaaaaaaajcbbbbbbaaccccaaaaaaaaaaaaaaaaaajcaaaaaaaccccaaaaaaaaaaabbbbaaaajcaaaaaaccccaaaaaaaaaaaabbbbaaaajcaaaaaccccaaaaaaaaaaaaabbbbaaaajcaaaaccccaaaaaaaaaaaaaabbbbaaaajcaaEccccaaaaaaabbbbaaaabbbbEaaajcaaccccaaaaaaaabbbbaaaabbbbaaaajcaccccbaaaaaaaabbbbaaaabbbbaaaajcccccbbaaaaaaaabbbbaaaabbbbaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaabbbbaaaaaaaaaaaaaaccccbbjcaaaaaabbbbaaaaaaaaaaaaaccccbbbjcaaEbbbaaaaaaaaaaaaaaaaccccEaaajcaabbbbaaaaaaaaaaaaaaaccccbaaaajcaabbbbaaaaaaaaaaaaaaccccbbaaaajcaabbbbaaaaaaaajaaaaccccbbbaaaajcaaaaaabbbbbbbjcjaaccccaaaaaaaajcaaaaaabbbbbbjcccjccccaaaaaaaaajcaaaaaabbbbbjcccccjccaaaaaaaaaajcaaaaaabbbbjcccccccjaaaaaaaaaaajcaaaaaabbbjcccccccccjaaaaaabbbbjcaaaaaabbjcccccccccccjaaaaabbbbjcaaaaaabjccccccYccccccjaaaabbbbjcaaaaaajccccccYYYccccccjaaabbbbjcaaaaajccccccYYYYYccccccjaaaaaajcaaaaaajccccccYYYccccccjaaaaaaajcaaaaaaajccccccYccccccjaaaaaaaajcaaaaaaacjcccccccccccjaaaaaaaaajcbbaaaacccjcccccccccjaaaaaaaaaajcbbaaaccccajcccccccjaaaaaaaaaaajcbbaaccccaaajcccccjaaaaaaaaaaaajcbbaccccaaaaajcccjaaaaaaaaaaaaajcaaccccaaaabbbjcjaabbbbaaaaaaaajcaccccaaaaabbbbjaaabbbbaaaaaaaajcccccaaaaaabbbbaaaabbbbaaaaaaaajccccaaaaaaabbbbaaaabbbbaaaaaaaajcccEaaabbbbaaaaaaaabbbbaaaaEaaajccaaaaabbbbaaaaaaaabbbbaaaaaaacjcaaaaaabbbbaaaaaaaabbbbaaaaaaccjcaaaaaabbbbaaaaaaaabbbbaaaaaccc",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000001000000000000000200000000000000101000000000000002000000000000010001000000000000020000000000001000001000000000000200000000000100000001000000000002000000000010000000001000000000020000000001000000000001000000000200000000100000000000001000000002000000010000000000000001000000020000001000000000000000001000000200000001000000000000000100000002000000001000000000000010000000020000000001000000000001000000000200000000001000000000100000000002000000000001000000010000000000020000000000001000001000000000000200000000000001000100000000000002000000000000001010000000000000020000000000000001000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaaaaaaaaccccaaaaaaajcaaaaaaaaaaaaaaaaaaccccaaaaaaaajcaaEaaaaaaaaaaaaaaccccaaaaaEaaajcaaaaaaaaaaaaaaaaccccaaaaaaaaaajcaaaaaaaaaaaaaaaccccaaaaaaaaaaajcaaaaaaaaaaaaaaccccaaaaaaaaaaaajcaaaaaaaaaaaaaccccaaaaaaaaabbbbjcaaaaaaaaaaaaccccaaaaaaaaaabbbbjcaaaaaaaaaaaccccaaaaaaaaaaabbbbjcaaaaaaaaaaccccaaaaaaaaaaaabbbbjcaaaaaabbbccccabbbbaaaaaaaaaaaajcaaaaaabbccccaabbbbaaaaaaaaaaaajcaaaaaabccccaaabbbbaaaaaaaaaaaajcaaaaaaccccaaaabbbbaaaaaaaaaaaajcaabbbccccaaaaaaaaaaaaaaaaaaaaajcaabbccccaaaaaaaaaaaaaaaaaaaaaajcaabccccaaaaaaaaaaaaaaaaaaaaaaajcaaccccaaaaaaaaaaaaaaaaaaaaaaaajcbccccabbbbbbbbaaaaaaaaaaaabbbbjcccccaabbbbbbbbaaaaaaaaaaaabbbbjccccaaabbbbbbbbaaaaaaaaaaaabbbbjcccaaaabbbbbbbbaaaaaaaaaaaabbbbjccabbbbaaaabbbbaaaaaaaaaaaaaaacjcaabbbbaaaabbbbaaaaaaaaaaaaaaccjcaabbbbaaaabbbbaaaaaaaaaaaaacccjcaabbbbaaaabbbbaaaaaaaaaaaaccccjcbbEbbbaaaaaaaaaaaaaaaabbbcEccbjcbbbbbbaaaaaaaaaaaaaaaabbccccbbjcbbbbbbaaaaaaaaaaaaaaaabccccbbbjcbbbbbbaaaaaaaaaaaaaaaaccccbbbb",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaaaccccaaaabbbbbbbbjcaaaaaaaaaaaaaccccaaaaabbbbbbbbjcaaEaaaaaaaaaccccaabbbbbbbbEaaajcaaaaaaaaaaaccccaaabbbbbbbbaaaajcaaaaaaaaaaccccaaaabbbbbbbbaaaajcaaaaaaaaaccccaaaaabbbbbbbbaaaajcbbaaaaaaccccaaaaaaaaaaaaaaaaaajcbbaaaaaccccaaaaaaaaaaaaaaaaaaajcbbaaaaccccaaaaaaaaaaaaaaaaaaaajcbbaaaccccaaaaaaaaaaaaaaaaaaaaajcaaaaccccaaaaaaaaaaaaaabbbbaaaajcaaaccccaaaaaaaaaaaaaaabbbbaaaajcaaccccaaaaaaaaaaaaaaaabbbbaaaajcaccccaaaaaaaaaaaaaaaaabbbbaaaajcccccaabbbbaaaaaaaaaaaabbbbaaaajccccaaabbbbaaaaaaaaaaaabbbbaaaajcccaaaabbbbaaaaaaaaaaaabbbbaaaajccaaaaabbbbaaaaaaaaaaaabbbbaaacjcaabbbbaaaaaaaabbbbaaaaaaaaaaccjcaabbbbaaaaaaaabbbbaaaaaaaaacccjcaabbbbaaaaaaaabbbbaaaaaaaaccccjcaabbbbaaaaaaaabbbbaaaaaaaccccajcaabbbbaaaaaaaaaaaaaaaaaaccccaajcaabbbbaaaaaaaaaaaaaaaaaccccaaajcaabbbbaaaaaaaaaaaaaaaaccccaaaajcaabbbbaaaaaaaaaaaaaaaccccaaaaajcaaEaaaaaaaaaaaaaaaaaccccaaEaaajcaaaaaaaaaaaaaaaaaaaccccaaaaaaajcaaaaaaaaaaaaaaaaaaccccaaaaaaaajcaaaaaaaaaaaaaaaaaccccaaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"}],carpet:{0:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"0000000000000000000000000000000000001010001010101010101010101000000000000000000000000000000000000010100010101010101010101010101000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000001010101010101010101010001010000000000000000000000000000000000000001010101010101010100010100000"},1:{c:"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"1111111111111111111111111111111100001010001010101010101010101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000001010101010101010101010001010000000000000000000000000000000000000001010101010101010100010100000"},2:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrryyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrrYyRqRRrrrrrRrrrrrrrrrrrrrrrrRrrryyRqRrrrrrRrrrrrrrrrrrrrrrrrrRrrYyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRryyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRYyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrryyrqrrRrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrryyRqRrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqRrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrrYyRqrrRrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRyyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRrYyrqRrrrrrRrrrrrrrrrrrrrrrrrrRrryyrqRRrrrrrRrrrrrrrrrrrrrrrrRrrrYyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrryyRqRRRRrrrrrRrrrrrrrrrrrrRrrrrrYyRq",d:"0000000000000000000000000000000100001010001010101010101010100001000000000000000000000000000000010010100010101010101010101010001100000000000000000000000000000001101000101010101010101010101000110000000000000000000000000000000110001010101010101010101010100011000000000000000000000000000000010010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000010000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101000001100000000000000000000000000000001001010101010101010101010001000010000000000000000000000000000000100001010101010101010100010100001"},4:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrryYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"0000000000000000000000000000000000001010001010101010101010101000000000000000000000000000000000000010100010101010101010101010101000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111"},5:{c:"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrryYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"1111111111111111111111111111111100001010001010101010101010101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111"},6:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrryyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrrYyRqRRrrrrrRrrrrrrrrrrrrrrrrRrrryyRqRrrrrrRrrrrrrrrrrrrrrrrrrRrrYyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRryyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRYyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrryyrqrrRrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrryyRqRrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqRrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrrYyRqrrRrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRyyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRrYyrqyYyYyYyYyYyYyYyYyYyYyYyYyYyYyyrqyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"0000000000000000000000000000000100001010001010101010101010100001000000000000000000000000000000010010100010101010101010101010001100000000000000000000000000000001101000101010101010101010101000110000000000000000000000000000000110001010101010101010101010100011000000000000000000000000000000010010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000010000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101000001100000000000000000000000000000001000000000000000000000000000000010000000000000000000000000000000111111111111111111111111111111111"},8:{c:"qRyYrrrrrRrrrrrrrrrrrrRrrrrrRRRRqRyyrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyYrrrRrrrrrrrrrrrrrrrrRrrrrrRRqryyrrRrrrrrrrrrrrrrrrrrrRrrrrrRqryYrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryyRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrRrrqRyYrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrRqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrRqRyyrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryYrrrrrrrrrrrrrrrrrrrrrrrrrRrrqryyrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryYRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryyrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryYrrRrrrrrrrrrrrrrrrrrrRrrrrrRqRyyrrrRrrrrrrrrrrrrrrrrRrrrrrRRqRyYrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyyrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"1000000000000000000000000000000010001010001010101010101010101000100000000000000000000000000000001000100010101010101010101010101010000000000000000000000000000000100000101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010001000000000000000000000000000000010001010101010101010101010100010100000000000000000000000000000001000101010101010101010101000101010000000000000000000000000000000100010101010101010101010001010001000000000000000000000000000000010001010101010101010100010100000"},9:{c:"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyqryyYyYyYyYyYyYyYyYyYyYyYyYyYyYyqryYrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryyRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrRrrqRyYrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrRqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrRqRyyrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryYrrrrrrrrrrrrrrrrrrrrrrrrrRrrqryyrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryYRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryyrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryYrrRrrrrrrrrrrrrrrrrrrRrrrrrRqRyyrrrRrrrrrrrrrrrrrrrrRrrrrrRRqRyYrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyyrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"1111111111111111111111111111111110001010001010101010101010101000100000000000000000000000000000001000000000000000000000000000000010000000000000000000000000000000100000101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010001000000000000000000000000000000010001010101010101010101010100010100000000000000000000000000000001000101010101010101010101000101010000000000000000000000000000000100010101010101010101010001010001000000000000000000000000000000010001010101010101010100010100000"},10:{c:"qRyYrrrrrRrrrrrrrrrrrrRrrrrryyRqqRyyrrrrRrrrrrrrrrrrrrrRrrrrYyRqqRyYrrrRrrrrrrrrrrrrrrrrRrrryyRqqryyrrRrrrrrrrrrrrrrrrrrrRrrYyrqqryYrRrrrrrrrrrrrrrrrrrrrrRryyrqqryyRrrrrrrrrrrrrrrrrrrrrrrRYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqRyYrrrrrrrrrrrrrrrrrrrrrrrryyRqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqRyyrrrrrrrrrrrrrrrrrrrrrrrrYyRqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYRrrrrrrrrrrrrrrrrrrrrrrRyyrqqryyrRrrrrrrrrrrrrrrrrrrrrRrYyrqqryYrrRrrrrrrrrrrrrrrrrrrRrryyrqqRyyrrrRrrrrrrrrrrrrrrrrRrrrYyRqqRyYrrrrRrrrrrrrrrrrrrrRrrrryyRqqRyyrrrrrRrrrrrrrrrrrrRrrrrrYyRq",d:"1000000000000000000000000000000110001010001010101010101010100001100000000000000000000000000000011000100010101010101010101010001110000000000000000000000000000001100000101010101010101010101000111000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101010001110000000000000000000000000000001100010101010101010101010101000111000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101010001110000000000000000000000000000001100010101010101010101010101000111000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101010001110000000000000000000000000000001100010101010101010101010101000011000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101000001110000000000000000000000000000001100010101010101010101010001000011000000000000000000000000000000110001010101010101010100010100001"},12:{c:"qRyYrrrrrRrrrrrrrrrrrrRrrrrrRRRRqRyyrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyYrrrRrrrrrrrrrrrrrrrrRrrrrrRRqryyrrRrrrrrrrrrrrrrrrrrrRrrrrrRqryYrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryyRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrRrrqRyYrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrRqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrRqRyyrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryYrrrrrrrrrrrrrrrrrrrrrrrrrRrrqryyrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryYRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryyrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryYyYyYyYyYyYyYyYyYyYyYyYyYyYyYqRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyqRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"1000000000000000000000000000000010001010001010101010101010101000100000000000000000000000000000001000100010101010101010101010101010000000000000000000000000000000100000101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010001000000000000000000000000000000010001010101010101010101010100010100000000000000000000000000000001000101010101010101010101000101010000000000000000000000000000000100000000000000000000000000000001000000000000000000000000000000011111111111111111111111111111111"}},high:21,wall:[{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNBDDBBBBBBBBBBBBBBCBBBNECAADNBBBNBDDBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBDDDDBBBBBBBBBBCBBBNECAADNBBBNBBBDDDDBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBDDCBBBNECAADNBBBNBBBBBBBBBBBBBBBDDCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBDDCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNDBBBBBBBBBBBBBBBBCBBBNECAADNBBBNDBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBDDBBBBBBBBBBBBCBBBNECAADNBBBNBBBDDBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNDDDBBBBDDBBBBBBBBCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNBDDBBDDBBBBBBBBBBCBBBNECAADNBBBNBDDBBDDBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBDDBBBBCBBBNECAADNBBBNBBBBBBBBBBBDDBBBBCBBBNECAADNBBBNBBBBBBBDDBBBBBBBBCBBBNECAADNBBBNBBBBBBBDDBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBDDBBCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBYBBBBBBBBCBBBNECAADNBBBNBBBBBBBYyYBDDBBBBCBBBNECAADNBBBNBBBBBBYyyyYDDBBBBCBBBNECAADNBBBNBBBBBYyyqyyYBBBBBCBBBNECAADNBBBNBBBBBBYyyyYBBBBBBCBBBNECAADNBBBNBDDBBBBYyYBBBBBBBCBBBNECAADNBBBNBDDBBBBDYBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBDDBBBBBBCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111110111111111000000000000011111111000111111110000000000000111111100000111111100000000000001111110000000111111000000000000011111110000011111110000000000000111111110001111111100000000000001111111110111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"}]};var _t=(n,t,e)=>new F(n,t,e),Xr=32*nt,Zr=.4,Fi=3*Zr,Yt=(n,t,e)=>n+(t-n)*e,w1=n=>n*n*(3-2*n),at=(n,t,e)=>w1(Math.min(1,Math.max(0,(n-t)/(e-t)))),Nt=(n,t=0,e=0,r=1)=>{let i=Math.imul(n*73+t*179+e*283+r*977+11,374761393);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},Th={pan:4e3,hero:6e3,back:7500,bones:9e3,line:9500,rise:10300,end:12600},Xn=10.4,Uo={...jr.pal,k:"#14101b",1:"#2b2438",2:"#3b3250",3:"#4d4266",4:"#655885",5:"#1c1627",g:"#c98a2e",G:"#f0bd45",H:"#ffe08a",h:"#7a4a22",c:"#7a2338",C:"#9a3147",w:"#e4dac6",s:"#b8ab97",e:"#8f6bd8",6:"#6b6f7d",7:"#9aa0ad",8:"#474a56",9:"#fff0a8","!":"#ffc23f","?":"#ff7a2a","/":"#c8431a"},_r=(n,t,e)=>{let r=Nt(n>>1,t>>1,e>>1,5);return r<.14?"1":r>.88?"3":"2"};function ye(n,t,e,r,i,a=[0,0,0]){let s="";for(let o=0;o<t;o++)for(let l=0;l<e;l++)for(let c=0;c<r;c++)s+=i(o,l,c)||".";return{id:n,bone:"base",p:a,r:[0,0,0],s:[t,e,r],at:[-(t-1)/2,.5,-(r-1)/2],v:s}}var ur=(n,t=Uo)=>{let e=new Bn("still");for(let r of n)e.build(r,t);return e.root},E1=()=>ur([ye("back",7,48,34,(n,t,e)=>{let r=Math.abs(e-16.5),i=47-r*.5-(r>6&&r<11?5:0);return t>i?0:r>14.5||t>i-2?t%8===3?"H":n>5?"G":"g":n===6?r<12&&t>14?0:_r(n,t,e):n===5&&r<12&&t>14?(t+(r|0))%8===0&&e%4===1?"g":(e+(t>>2))%5?"c":"C":_r(n,t,e)},[-15,0,0]),ye("backTop",7,24,30,(n,t,e)=>{let r=Math.abs(e-14.5),i=r<2?23:Math.abs(r-7.5)<1.6?15:Math.abs(r-13)<1.4?7:5-r*.3;if(t>i)return 0;let a=t>i-3;return n<1||n>5||a&&(n<2||n>4)?0:a?"H":n===5?"G":"g"},[-15,38,0]),ye("seat",26,11,34,(n,t,e)=>{let r=Math.min(e,33-e);return t>8?r>4&&n>1&&n<25?t===10&&(r===5||n===24)?0:(n+e)%6?"c":"C":0:n===25&&t>5?e%6===2?"H":"G":t===8&&r<1?"g":_r(n,t,e+9)},[0,0,0]),...[-15.5,15.5].map((n,t)=>ye("arm"+t,24,23,5,(e,r,i)=>{let a=i===0||i===4;return r>18?e>16&&!(a&&(r===22||e===23||e===17))?e===23&&r>19&&r<22&&(i===1||i===3)?"k":(e+r+i)%5?"w":"s":r<21?r===20?"G":"g":0:e>19||e<3||r<11?a||e===23?_r(e,r,i):"1":r>16?"g":0},[1,0,n]))]),T1=[0,1,2].map(n=>({x1:2.5+(2-n)*1,z:4+(2-n)*.7,y:n*Zr})),A1=()=>{let n=(r,i)=>(a,s,o)=>{let l=Math.hypot(a-11.5,o-11.5);return l>r(s)||l<r(s)-2.5?0:i(a,s,o,l)},t=(r,i)=>Math.floor((Math.atan2(i-11.5,r-11.5)/6.2832+1)%1*14),e=ye("shaft",24,48,24,n(()=>8.4,(r,i,a,s)=>s<7.6?"1":t(r,a)%2?_r(r,i,a):"3"));return ur([ye("foot",24,12,24,n(r=>r<4?11.8:r<6?10.6:r<9?9.8:9,(r,i,a)=>i===5?"G":i<4?_r(r,i,a):"3")),{...e,p:[0,12,0]},{...e,id:"s2",p:[0,60,0]},{...e,id:"s3",p:[0,108,0]}])},R1=()=>ur([ye("cloth",2,46,22,(n,t,e)=>{let r=Math.abs(e-10.5),i=r<4?8-r*2:r*.4;if(t<i||n&&(e>>2)%2)return 0;let a=Math.hypot((t-28)*.9,e-10.5);return t>43||r>9.5?"g":t>25&&t<28&&r<5||t>27&&t<33&&[0,1,4,5].includes(r|0)&&t<30+(r<1?3:2)?"G":a<9&&a>8?"g":(e+(t>>3))%6===0?"1":"e"})],{...Uo,e:"#3a2670",1:"#2b1b57"}),C1=()=>ur([ye("bowl",16,26,16,(n,t,e)=>{let r=Math.hypot(n-7.5,e-7.5);return t<2?r<5.5?"8":0:t<17?r<1.8?"6":r<3&&t%6===2?"g":0:r<4+(t-17)*.55&&(r>2.6+(t-17)*.55||t<19)?t===25?"7":t===22?"g":"8":t>21&&t<24&&r<6?Nt(n,t,e)<.5?"?":"/":0})]),Ca=n=>ur([ye("fire",11,18,11,(t,e,r)=>{let i=e/18,a=Math.hypot(t-5,r-5)/5.5,s=(i<.25?.8+i*.7:1.05*(1-i)**.8)+(Nt(t,e>>1,r,n)-.5)*.3;return a>s?0:i+a*.55<.4?"9":i+a*.5<.62?"!":i<.72?"?":"/"})]),B1=n=>{let t=a=>a===1||a===2,e=(a,s)=>(Math.atan2(s-10,a-10)/6.2832+1)%1*8,r=ye("bars",21,48,21,(a,s,o)=>{let l=Math.hypot(a-10,o-10),c=e(a,o),h=n&&c>.6&&c<2.4;if(l>10.4)return 0;if(s<2||s===33||s===34)return l>8.4?s===1||s===34?"7":"6":s===0?"5":0;if(s>34){let u=10-(s-34)*1.2;return l<Math.max(1.2,u)&&l>u-2?"8":0}if(h)return 0;let d=(Math.floor(c)+.5)/8*6.2832;return Math.hypot(a-10-9.4*Math.cos(d),o-10-9.4*Math.sin(d))<.8?"6":0}),i=ye("chain",3,48,3,(a,s,o)=>(s%4<3?(s%8<4?a===1:o===1)&&(s%4!==1||a!==1||o!==1):a===1&&o===1)?"8":0,[0,47,0]);return ur([r,i,{...i,id:"c2",p:[0,95,0]},...n?[ye("door",2,32,14,(a,s,o)=>a===0&&(o%4===1||s===0||s===31)?"7":0,[13,1,15])]:[]])};function yc(n,t,e,r=32){let i=document.createElement("canvas"),a=i.getContext("2d"),s=a.createImageData(i.width=n*32,i.height=t*r),o={},l=h=>o[h]=o[h]||[1,3,5].map(d=>parseInt((jr.pal[h]||"#ff00ff").slice(d,d+2),16));for(let h=0;h<i.height;h++)for(let d=0;d<i.width;d++){let[u,p]=e(d/32|0,h/r|0,d%32,h%r),g=+u.d[p],x=(.94+Nt(d,h)*.12)*(1-Math.min(g,4)*.12),f=l(u.c[p]),m=(h*i.width+d)*4;for(let S=0;S<3;S++)s.data[m+S]=f[S]*x;s.data[m+3]=255}a.putImageData(s,0,0);let c=new an(i);return c.colorSpace=Le,c.magFilter=ve,c.minFilter=Hr,c.anisotropy=8,c.wrapS=c.wrapT=yi,c}var Do=(n,t,e)=>{let r=new ne(new Ye(t,e),new je({map:n}));return r.receiveShadow=!0,r},Aa=(()=>{let n;return()=>{if(n)return n;let t=document.createElement("canvas");t.width=t.height=32;let e=t.getContext("2d"),r=e.createRadialGradient(16,16,0,16,16,16);return r.addColorStop(0,"#fff"),r.addColorStop(.35,"rgba(255,255,255,.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,32,32),n=new an(t)}})();window.cubeThrone=(n,t)=>new Ra(n,t);var Ra=class{constructor(t,{look:e,hero:r,caged:i,cages:a,talk:s=1e3,hold:o=1800}){let l=this.gl=new Ni({canvas:t,antialias:!1,powerPreference:"high-performance"}),c=this.scene=new Ur,h=Th.line,d=h+Math.max(800,s*.6);this.talk=s,this.beats={...Th,rise:d,end:Math.max(d+2300,h+s+o)},l.shadowMap.enabled=!0,l.shadowMap.type=on,l.toneMapping=tr,c.background=new It("#07050d"),c.fog=new ea("#07050d",11,27),this.cam=new De(34,1,.3,60);let u=20,p=11,g=(p-1)/2,x=-3,f=yc(u,p,(z,W,ot,st)=>{let Tt=W-g,Ft=31-st,Lt=ot*32+Ft;return Math.abs(Tt)<2?[jr.carpet[Tt===1?8:Tt===-1?2:0],Lt]:[jr.floor[Nt(z,W,0,3)*8|0],Lt]}),m=Do(f,u*Xr,p*Xr);m.rotation.x=-Math.PI/2,m.position.set((x+u/2)*Xr,0,0),c.add(m);let S=yc(u,1,(z,W,ot,st)=>[jr.wall[Nt(z,5)*4|0],st*32+ot],jr.high),E=jr.high*nt,v=new je({color:"#2a2338"}),w=(z,W,ot,st)=>{let Tt=new be,Ft=Do(S,z,E*1.6),Lt=new ne(new Ye(z,9),v);Ft.position.y=E*.8,Lt.position.y=E*1.6+4.5,Tt.add(Ft,Lt),Tt.position.set(W,0,ot),Tt.rotation.y=st,c.add(Tt)},M=p/2*Xr-.6;w(u*Xr,(x+u/2)*Xr,-M,0),w(u*Xr,-2.6,0,Math.PI/2);let R=new je({color:Uo[3]}),y=new je({color:Uo.G}),T=yc(1,3,(z,W,ot,st)=>[jr.carpet[[2,0,8][W]],ot*32+31-st]),C=(z,W,ot,st,Tt,Ft,Lt)=>{let Y=new ne(new kr(z,W,ot),st);return Y.position.set(Tt,Ft,Lt),Y.castShadow=Y.receiveShadow=!0,c.add(Y),Y};for(let z of T1){let ot=z.x1- -2.6;C(ot,Zr,z.z*2,R,-2.6+ot/2,z.y+Zr/2,0),C(.05,.05,z.z*2+.02,y,z.x1,z.y+Zr-.025,0),C(ot,.05,.05,y,-2.6+ot/2,z.y+Zr-.025,-z.z);let st=Do(T,1,3*Xr);st.rotation.x=-Math.PI/2,st.position.set(z.x1-.52,z.y+Zr+.004,0),c.add(st);let Tt=Do(T,Zr,3*Xr);Tt.rotation.set(-Math.PI/2,Math.PI/2,0,"YXZ"),Tt.rotation.set(0,Math.PI/2,0),Tt.geometry=new Ye(3*Xr,Zr),Tt.material=new je({color:jr.pal.r}),Tt.position.set(z.x1+.004,z.y+Zr/2,0),c.add(Tt)}let L=E1();L.position.set(0,Fi,0),c.add(L);let P=A1();for(let z of[2.6,7.4,12.2,17])for(let W of[-5.6,...z>15?[5.6]:[]]){let ot=P.clone();ot.position.set(z,0,W),c.add(ot)}let O=R1();for(let z of[.2,5,9.8,14.6]){let W=O.clone();W.rotation.y=-Math.PI/2,W.position.set(z,3,-M+.12),c.add(W)}for(let z of[-3.4,3.4]){let W=O.clone();W.position.set(-2.5,3.2,z),c.add(W)}this.fires=[];for(let[z,W,ot]of[[2,-3.1,Fi],[2,3.1,Fi],[8.4,-3.6,0],[13,-3.6,0]]){let st=C1(),Tt=Ca(z*7+W),Ft=new Vr("#ff9a4a",13,9,1.6);st.position.set(z,ot,W),Tt.position.set(z,ot+1.05,W),Tt.traverse(Lt=>Lt.isMesh&&(Lt.castShadow=!1)),Ft.position.set(z+.2,ot+1.9,W*.93),c.add(st,Tt,Ft),this.fires.push({f:Tt,l:Ft,s:z+W})}this.sway=[],[[4.6,2.2],[6.2,1.5],[8.7,2.1],[10.6,1.4],[13.6,1.9],[15.2,1.4]].slice(0,a).forEach(([z,W],ot)=>{let st=i[ot],Tt=new be,Ft=B1(!st);if(Tt.add(Ft),Ft.position.y=-7,Tt.position.set(z,W+7,-4.55),c.add(Tt),this.sway.push(Tt),st){let Lt=this.figure(st);Lt.root.position.y=-6.9,Lt.root.rotation.y=-Math.PI/2+(ot%2?.5:-.4),Tt.add(Lt.root),Lt.pose(this.still(st,{hp:.35,lean:.12,noShield:1})),Lt.bone.itemR.visible=Lt.bone.itemL.visible=!1}});let k=this.key=new sn("#e6dcff",125,26,.42,.7,1.7);k.position.set(6.5,10.5,4.5),k.target.position.set(0,2.2,0),k.castShadow=!0;let X=this.low=new sn("#ffe2bd",120,20,.5,.8,1.7);X.position.set(Xn-5,7.5,5),X.target.position.set(Xn,.6,0),X.castShadow=!0;for(let z of[k,X])z.shadow.mapSize.set(1024,1024),z.shadow.bias=-8e-4,z.shadow.normalBias=.03,z.shadow.camera.near=2;c.add(k,k.target,X,X.target,new Gn("#8d80c8",1.05),new da("#a99cff","#3a2030",.45)),this.man=this.figure("king_sit"+e),this.bones=e?this.figure("king_sit0"):this.man,this.hero=this.figure(r),this.heroId=r,this.look=e;for(let z of[this.man,this.bones])z.root.position.set(.05,Fi,0),c.add(z.root);this.hero.root.rotation.y=Math.PI,c.add(this.hero.root);let Z=z=>new kn(new bn({map:Aa(),color:z,blending:cn,depthWrite:!1,transparent:!0}));this.eyes=[-1,1].map(z=>{let W=Z("#b58cff");return W.position.set(8.6*nt,.9*nt,z*3.2*nt),W.scale.setScalar(.3),this.bones.bone.head.add(W),W}),this.eyeLight=new Vr("#a070ff",0,7,1.5),this.eyeLight.position.set(1.4,Fi+2.9,0),c.add(this.eyeLight);let et=160,j=new Float32Array(et*3);this.dust=[...Array(et)].map((z,W)=>[Nt(W,1)*17-1,Nt(W,2)*5,Nt(W,3)*8-4,Nt(W,4)*6.28]),this.motes=new Vn(new Re().setAttribute("position",new Ue(j,3)),new vn({map:Aa(),color:"#cbb6ff",size:.06,transparent:!0,opacity:.55,blending:cn,depthWrite:!1})),this.motes.frustumCulled=!1,c.add(this.motes),this.rt=new Fe(4,4,{type:er,samples:4,depthTexture:new zr(4,4,hr)}),this.quad=new ne(new Ye(2,2),new ke({depthTest:!1,depthWrite:!1,uniforms:{t:{value:this.rt.texture},d:{value:this.rt.depthTexture},px:{value:new Ot},w:{value:2},fade:{value:1},nf:{value:new Ot(this.cam.near,this.cam.far)},tear:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 u; uniform sampler2D t, d; uniform vec2 px, nf; uniform float w, fade;
        float far(vec2 p){ float z = texture2D(d, p).x * 2.0 - 1.0; return 2.0 * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); }
        void main(){
          vec3 c = texture2D(t, u).rgb; float z = far(u), e = 0.0;
          for (int i = 0; i < 12; i++) { float a = float(i) * 0.5236; float q = far(u + vec2(cos(a), sin(a)) * px * w * (6.0 / z + 0.45)); e = max(e, smoothstep(0.22, 0.4, z - q)); }
          c = mix(c, vec3(0.0065, 0.005, 0.011), e * 0.92 * (1.0 - smoothstep(14.0, 24.0, z)));
          vec2 v = u - 0.5; c *= 1.0 - dot(v, v) * 1.05;
          gl_FragColor = vec4(c * fade, 1.0);
          #include <colorspace_fragment>
        }`})),this.quad.frustumCulled=!1,this.flat=new Ur,this.flat.add(this.quad),this.flatCam=new Tr(-1,1,1,-1,0,1)}figure(t){let e=window.CUBE_MODELS[t],r=new Bn(e.kind,e.dim,e.joints);r.model=e;for(let i of e.parts)!i.use&&!i.mail&&r.build(i,e.pal);return r}still(t,e){return{...window.CUBE_MODELS[t].rest,...e}}size(t,e){this.gl.setSize(t,e,!1),this.rt.setSize(t,e),this.cam.aspect=t/e;let r=this.quad.material.uniforms;r.px.value.set(1/t,1/e),r.w.value=Math.max(1,e/520)}king(t){let e=this.beats,r=t>(e.hero+e.back)/2,i=this.man.model.rest,a=Math.sin(t/620),s=d=>[d.x||0,d.y||0,0,0,0,d.rz||0,d.sx??1,d.sy??1,d.sz??1],o=at(t,e.rise,e.rise+1100),l=r?at(t,e.back+300,e.bones):at(t,1700,2900)*.72,c=t>e.line&&t<e.line+this.talk?Math.abs(Math.sin((t-e.line)/95))*15+4:2,h=r?0:at(t,2200,3200)*.25;return{...i,x:.02+o*.42,y:Yt(-.075,0,o),hx:0,dip:0,lean:Yt(Yt(.34,.06,l),.1-o*.08,o)+a*.008,tw:Yt(.05,0,l),hp:Yt(.36,-.02,l)+a*.012,hy:h,S:[Yt(.44,.52,o),Yt(.8,.92,o)+a*.004,-.46],sd:[.02,1,-.03],H:[Yt(.42,.3,o),Yt(.72,.84,o),Yt(.36,.5,o)],fS:[Yt(.5,.05,o),0,-.12],fH:[Yt(.5,-.05,o),0,.12],lap:s({sx:Yt(1,.05,at(o,.1,.8)),sy:Yt(1,.8,o),sz:Yt(1,.9,o)}),fall:o>.75?s({sx:0,sy:0,sz:0}):s({sy:Yt(.8,.9,o),sz:1}),hem:o>.02?s({sy:Math.max(.05,at(o,.05,.7)),sx:Yt(.7,1,o),rz:-7*Math.sin(o*3.1)}):s({sx:0,sy:0,sz:0}),mCape:s({rz:o*-14*Math.sin(o*3.1)-3,sy:Yt(.62,1,o)}),jaw2:[0,-(r?c:2)/14,0,0,0,-(r?c:2),1,1,1],orb:s({sx:1+(r?l:0)*.25,sy:1+(r?l:0)*.25,sz:1})}}camera(t){let e=this.beats,r=Math.min(1,this.cam.aspect/1.5),i=Fi,a=[_t(5.6,i+2,3.6),_t(.1,i+1.55,0)],s=[_t(4.9,i+2.05,2.8),_t(.1,i+2.2,0)],o=[_t(Xn-4,2,3),_t(Xn,.95,0)],l=[_t(Xn-3.5,1.75,2.6),_t(Xn,1,0)],c=[_t(6.2,i+1,2.9),_t(.1,i+1.85,0)],h=[_t(6.7,i+.5,2.6),_t(.45,i+1.95,0)],d,u,p;t<e.pan?[d,u,p]=[a,s,at(t,0,e.pan+300)]:t<e.hero?[d,u,p]=[s,o,at(t,e.pan,e.hero)]:t<e.back?[d,u,p]=[o,l,at(t,e.hero,e.back)]:t<e.bones?[d,u,p]=[l,c,at(t,e.back,e.bones)]:[d,u,p]=[c,h,at(t,e.bones,e.end)];let g=d[0].clone().lerp(u[0],p),x=d[1].clone().lerp(u[1],p);r<1&&g.sub(x).multiplyScalar(1/r).add(x),this.cam.position.copy(g),this.cam.lookAt(x),this.cam.updateProjectionMatrix()}draw(t){let e=this.beats,r=t>(e.hero+e.back)/2,i=this.hero,a=i.model.moves,s=this.king(t);this.man.root.visible=!r,(r||this.bones!==this.man)&&(this.bones.root.visible=r),(r?this.bones:this.man).pose(s);let o=e.hero+150,l=t<o,c=Xn+Math.max(0,o-t)*.0021;i.root.position.set(c,0,0);let h=rr(i.model.rest,l?a.walk:a.idle,t),d=rr(i.model.rest,a.idle,t),u=at(t,o,o+220);for(let f in d)!l&&u<1&&typeof d[f]=="number"&&(d[f]=Yt(rr(i.model.rest,a.walk,o)[f],d[f],u));let p=l?h:d;typeof p.hp=="number"&&(p.hp-=.32*at(t,o+100,o+700)),i.pose(p);for(let{f,l:m,s:S}of this.fires){let E=1+.09*Math.sin(t/70+S)+.06*Math.sin(t/31+S*3);f.scale.set(2-E,E,2-E),f.rotation.y=Math.floor(t/110+S)*1.57,m.intensity=13*E}this.sway.forEach((f,m)=>(f.rotation.x=.022*Math.sin(t/900+m*1.7),f.rotation.z=.03*Math.sin(t/1100+m)));let g=r?at(t,e.back+700,e.bones+200)*(.85+.15*Math.sin(t/90)):0;for(let f of this.eyes)f.material.opacity=g,f.visible=g>0;this.eyeLight.intensity=g*2.2;let x=this.motes.geometry.attributes.position;this.dust.forEach(([f,m,S,E],v)=>x.setXYZ(v,f+.3*Math.sin(t/2600+E),(m+t*12e-5)%5,S+.3*Math.cos(t/3100+E))),x.needsUpdate=!0,this.camera(t),Ar.mix.value=0,this.quad.material.uniforms.fade.value=at(t,0,900)*(1-at(t,e.end-700,e.end)),this.gl.setRenderTarget(this.rt),this.gl.render(this.scene,this.cam),this.gl.setRenderTarget(null),this.gl.render(this.flat,this.flatCam)}free(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material!==Di&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),this.rt.dispose(),this.gl.dispose(),this.gl.forceContextLoss()}};var{PI:Rr,sin:he,cos:Pn,max:sr,min:hn}=Math,Ah=8.6,Ve=7,Zn=12.2,xc=1,Fo=25,Oo=60,zo=n=>1100+n.length*62,yr=n=>[n.x||0,n.y||0,n.z||0,n.rx||0,n.ry||0,n.rz||0,n.s??1,n.s??1,n.sz??n.s??1],nr=(n,t,e)=>{let r={...n};for(let i in t)r[i]=Array.isArray(t[i])?t[i].map((a,s)=>Array.isArray(n[i])?Yt(n[i][s],a,e):a):typeof t[i]=="number"&&typeof n[i]=="number"?Yt(n[i],t[i],e):t[i];return r};function Rh(n){let t=new je({vertexColors:!0}),e=t.userData.u={burn:{value:0},y0:{value:0},y1:{value:3},grey:{value:n||0},inv:{value:new qt}};return t.onBeforeCompile=r=>{Object.assign(r.uniforms,e),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vb; varying float vy; uniform mat4 inv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vb = position / ${nt.toFixed(3)} - normal * 0.5; vy = (inv * modelMatrix * vec4(position, 1.0)).y;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vb; varying float vy; uniform float burn, y0, y1, grey; vec3 hot = vec3(0.0);`).replace("#include <color_fragment>",`#include <color_fragment>
        if (grey > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.155, 0.175) * (0.45 + 1.3 * sqrt(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)))), grey);
        if (burn > 0.0) {
          vec3 b = floor(vb + 0.5); float n = fract(sin(dot(b, vec3(12.99, 78.23, 37.72))) * 43758.55);
          float w = burn * 1.75 - clamp((vy - y0) / (y1 - y0), 0.0, 1.0) - n * 0.3;
          if (w > 0.42) discard;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012, 0.009, 0.012), smoothstep(-0.12, 0.1, w));
          hot = vec3(1.0, 0.26, 0.04) * smoothstep(0.2, 0.4, w) * (0.35 + n) + vec3(0.9, 0.16, 0.02) * smoothstep(-0.12, -0.03, w) * (1.0 - smoothstep(-0.03, 0.08, w)) * step(0.45, n);
        }`).replace("#include <opaque_fragment>",`outgoingLight += hot;
#include <opaque_fragment>`)},t}var Ba=(n,t,e=[])=>n.traverse(r=>{r.isMesh&&!e.includes(r.userData.id)&&(r.material=t)}),ko=new Ke({vertexColors:!0,color:new It(1.15,.95,.85)});function Vo(n,t,e){let r=document.createElement("canvas");r.width=r.height=t;let i=r.getContext("2d"),a=i.createImageData(t,t),s=(h,d,u=255)=>{let p=parseInt(d.slice(1),16);a.data.set([p>>16,p>>8&255,p&255,u],h*4)},o=t/2,l=[...Array(11)].map((h,d)=>({a:d/11*6.283+Nt(d,e)*.4,l:.6+Nt(d,e,1)*.4}));if(n==="pit")for(let h=0;h<t;h++)for(let d=0;d<t;d++){let u=Math.atan2(h-o,d-o),p=Math.hypot(d-o+.5,h-o+.5)/o,g=.8+.1*he(u*5+e)+.07*he(u*11+e*2)+(Nt(d>>1,h>>1,e)-.5)*.08,x=p/g;x<1&&s(h*t+d,x>.93?"#1a0c10":x>.86?"#5a1410":["#fff0a8","#ffc23f","#ff9a30","#ff7a2a","#d8481c"][hn(4,x*3.2+Nt(d>>2,h>>2,e,2)*1.8|0)])}else for(let{a:h,l:d}of l){let u=o,p=o,g=h,x=(f,m,S,E,v)=>{for(let w=0;w<E;w++){S+=(Nt(w>>2,h*100|0,e,3)-.5)*.5,f+=Pn(S),m+=he(S);let M=w/E;for(let R=-2;R<=2;R++)for(let y=-2;y<=2;y++){let T=Math.hypot(R,y),C=v*(1-M*.8),L=f+R|0,P=m+y|0;if(T>C+.8||L<0||P<0||L>=t||P>=t)continue;let O=P*t+L;T<C*.55?s(O,M<.4?"#ffc23f":"#ff7a2a"):a.data[O*4]<200&&s(O,"#4a120e")}w===E*.45|0&&v>1&&x(f,m,S+(Nt(w,e)<.5?.8:-.8),E*.4,v*.6)}};x(u,p,g,o*d*.96,1.9)}i.putImageData(a,0,0);let c=new an(r);return c.colorSpace=Le,c.magFilter=ve,c}var Go=(n,t,e)=>{let r=new ne(new Ye(t,t),new Ke({map:n,alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return r.rotation.x=-Rr/2,r.position.y=e,r},I1=n=>ur([ye("wall",48,40,40,(t,e,r)=>{let i=t<3||t>44||r<3||r>36,a=10+22*Nt(t+r>>4,n,1)+5*Nt(t>>2,r>>2,n);return!i||e>a||r>36&&t>18&&t<29&&e<20||t<3&&r>14&&r<24&&e>9&&e<20?0:e>a-3?"k":e%7===0?"1":(t+r)%13===0?"b":Nt(t>>2,e>>2,r>>2,n)<.4?"k":"a"}),...[0,1,2].map(t=>ye("beam"+t,4,46-t*8,4,(e,r,i)=>r>40-t*8&&Nt(e,r,i)<.5?0:Nt(e,r>>1,i,7)<.05?"e":"b",[-14+t*13,0,-10+t*9]))],{k:"#1c1518",1:"#2c2023",a:"#3b2c2e",b:"#241719",e:"#ff7a2a"}),P1=()=>ur([ye("gold",48,26,48,(n,t,e)=>{let r=Math.hypot(n-23.5,e-23.5),i=24-r*1.05+3*Nt(n>>1,e>>1,3);return t>i||r>23?0:Nt(n,t,e)<.12?"H":Nt(n,t,e,2)<.3?"g":Nt(n>>1,t,e>>1,4)<.015?"!":"G"})]);window.cubeFinale=(n,t)=>new bc(n,t);var bc=class extends Ra{constructor(t,{hero:e,lines:r}){super(t,{look:6,hero:e,caged:[],cages:6});let i=this.scene,a=(S,E=0,v=0,w=0)=>(S.position.set(E,v,w),i.add(S),S);this.man.root.visible=!1,this.motes.material.opacity=.4,this.cam.far=80,this.quad.material.uniforms.nf.value.set(this.cam.near,80);let s=this.t={},o=this.says={start:[],attack:[],accept:[]},l=5300,c=(S,E,v,w=250)=>{o[S].push({t:l,end:l+zo(v),who:E,s:v}),l+=zo(v)+w};s.crack=1300,s.fire=2100,s.lie=2700,r.king.forEach((S,E)=>{E===2&&(s.burn=l-200),c("start","king",S)}),s.ash=l+900,s.crown=s.ash+300,l=s.ash+3e3,s.laugh=l,c("start","satan",r.laugh,0),s.pit=l-500,s.hands=l,s.up=l+1400,s.wings=l+2900,l+=4300,s.talk=l,r.satan.forEach((S,E)=>{E===r.satan.length-1&&(s.last=l),c("start","satan",S)}),s.walk=l,s.pass=l+3500,s.choice=l+5600,l=0,s.hit=0,s.accept=700,l=700,c("accept","satan",r.taken),s.leave=l,s.white=l+2600,s.town=s.white+700,l=s.town+2200,c("accept","town",r.town,600),s.dark=l,l+=1100,c("accept","wake",r.wake,300),s.back=l,this.lines=r,this.pit=a(Go(Vo("pit",72,3),5.4),Ve,.02,0),this.crack=a(Go(Vo("crack",220,5),15),Ve,.012,0),this.pit2=a(Go(Vo("pit",72,8),5.4),0,.022,0),this.crack2=a(Go(Vo("crack",160,9),9),0,.014,0),this.flames=[...Array(46)].map((S,E)=>{let v=E<15,w=E*2.4+Nt(E,1),M=v?1.5+Nt(E,2)*.9:0,R=v?Ve+Pn(w)*(M+.7):-1+Nt(E,3)*23,y=v?he(w)*M:(E%2&&R<2.5?1:-1)*(3.3+Nt(E,4)*3.6),T=Ca(E*5+1);return Ba(T,ko),T.traverse(C=>C.isMesh&&(C.castShadow=C.receiveShadow=!1)),a(T,R,0,y),{f:T,ring:v,s:(v?.9:1.2)+Nt(E,5)*(v?.5:1.6),t:v?s.fire+200+Nt(E,6)*1300:s.fire+500+Math.hypot(R-Ve,y)*330,p:Nt(E,7)*6}}),this.burst=[...Array(12)].map((S,E)=>{let v=Ca(E*7+90);return Ba(v,ko),v.traverse(w=>w.isMesh&&(w.castShadow=w.receiveShadow=!1)),i.add(v),{f:v,a:E/12*6.283,p:Nt(E,8)*6}}),this.glow=[new Vr("#ff6a24",0,16,1.4),new Vr("#ff6a24",0,14,1.4)],this.glow[0].position.set(Ve,1.3,0),i.add(...this.glow),this.back=new sn("#ff8a5a",0,22,.7,.8,1.3),i.add(this.back,this.back.target);let h=260;this.ember=[...Array(h)].map((S,E)=>[Nt(E,11),Nt(E,12),Nt(E,13),Nt(E,14)]),this.embers=new Vn(new Re().setAttribute("position",new Ue(new Float32Array(h*3),3)),new vn({map:Aa(),color:"#ff9a3a",size:.11,transparent:!0,blending:cn,depthWrite:!1})),this.embers.frustumCulled=!1,i.add(this.embers),this.rocks=[...Array(22)].map((S,E)=>{let v=5+(Nt(E,20)*8|0),w=ur([ye("r",v+3,v,v+1,(R,y,T)=>hn(R,v+2-R)+hn(y,v-1-y)+hn(T,v-T)<2&&Nt(R,y,T,E)<.8?0:_r(R+E,y,T))]),M=(E%2?1:-1)*(2.3+Nt(E,21)*4);return i.add(w),{o:w,x:1+Nt(E,22)*20,z:E%5===0?-M:M,t:1e3+Nt(E,23)*4200+(E>14?s.pit-1500:0),r:Nt(E,24)*6}});for(let S of[-5.4,5.4])a(ur([ye("w",14,48,44,_r),ye("w2",14,48,44,_r,[0,48,0]),ye("w3",14,48,44,_r,[0,96,0]),ye("g",16,122,3,(E,v)=>v%9===4?"H":"G",[0,0,S>0?-22:22])]),Fo,0,S).scale.z=1.9;a(ur([ye("l",14,30,48,_r),ye("g",16,3,48,()=>"G",[0,-2,0])]),Fo,6,0).scale.z=3;let d=document.createElement("canvas");d.width=1,d.height=32;let u=d.getContext("2d"),p=u.createLinearGradient(0,0,0,32);p.addColorStop(0,"#7a1f2a"),p.addColorStop(.55,"#d8532e"),p.addColorStop(1,"#ffc47a"),u.fillStyle=p,u.fillRect(0,0,1,32);let g=new an(d);g.colorSpace=Le;let x=a(new ne(new Ye(16,9),new Ke({map:g,fog:!1})),Fo+3,3.4,0);x.rotation.y=-Rr/2,this.sun=a(new Vr("#ff9a5a",26,12,1.3),Fo-1.5,2.6,0);let f=this.king1=this.figure("king_man6");this.burnMat=Rh(),Ba(f.root,this.burnMat,["crown"]),i.add(f.root);for(let S of["beams","shades","souls"])f.bone[S]&&(f.bone[S].visible=!1);this.crown=f.mesh.crown.clone(),this.crown.visible=!1,i.add(this.crown);let m=this.satan=this.figure("satan");i.add(m.root),this.eyes2=[-1,1].map(S=>{let E=new kn(new bn({map:Aa(),color:"#ffb020",blending:cn,depthWrite:!1,transparent:!0}));return E.position.set(9.6*nt,.8*nt,S*4*nt),E.scale.setScalar(.2),m.bone.head.add(E),E}),this.town(e)}figure(t){if(t!=="satan")return super.figure(t);let e=super.figure(t),r=e.model.pal,i=[];for(let a of e.model.parts)a.bone==="blaze"&&i.push(e.mesh[a.id]);return i.forEach(a=>a.material=ko),e}town(t){let e=this.place=new be,r=(h,d,u,p,g=0)=>(h.position.set(d,u,p),h.rotation.y=g,e.add(h),h);e.position.z=Oo,this.scene.add(e);let i=new ne(new Ye(90,90),new je({color:"#4a3436"}));i.rotation.x=-Rr/2,i.receiveShadow=!0,e.add(i);let a=[0,1,2,3].map(I1);[[-7,-5,.3],[-10,3.4,1.4],[-3,-9.5,-.2],[-13,-2.5,.9],[-9,-11,.5],[3.4,-8.4,.2],[-15,-8,0],[-5.5,7,2]].forEach(([h,d,u],p)=>{r(a[p%4].clone(),h,0,d,u).scale.set(1.5,1.6+Nt(p,30)*.6,1.5)});let s=r(ur([ye("b",36,20,36,(h,d,u)=>{let p=d>16||d<3?0:2;return h<p||u<p||h>35-p||u>35-p?0:Nt(h>>1,d>>1,u>>1)<.2?"k":"a"})],{a:"#5b5156",k:"#4a4146"}),-4.2,0,-1),o=this.figure("king_man6");o.root.scale.setScalar(1.15),Ba(o.root,Rh(1));for(let h of["beams","shades","souls"])o.bone[h]&&(o.bone[h].visible=!1);o.pose({...o.model.rest,S:[.36,.8,-.42]}),s.add(o.root),o.root.position.y=20*nt,o.root.rotation.y=0,this.townFire=[...Array(9)].map((h,d)=>{let u=Ca(d+200);return Ba(u,ko),r(u,-14+Nt(d,31)*17,0,-11+Nt(d,32)*8),{f:u,s:1+Nt(d,33)*1.6,p:d}}),this.you=this.figure(t),e.add(this.you.root),this.crowd=[];let l={necro:"thrall",tamer:"hound",dancer:"skel",berserker:"satan"}[t],c=t==="berserker"?1:9;if(l&&window.CUBE_MODELS[l])for(let h=0;h<c;h++){let d=this.figure(l),u=c===1?2.62:1.65+h*4.3/(c-1),p=c===1?3:2.5+h%2*1;d.model.rest&&d.pose(d.model.rest),r(d.root,Pn(u)*p,0,he(u)*p,Rr-u),this.crowd.push(d)}if(t==="rogue"){let h=P1();[[-1.9,1.7,1.2],[-1.6,-2.4,1.5],[1.6,-2.5,1],[-3,-4,1.7],[2.4,1.2,.7]].forEach(([d,u,p])=>r(h.clone(),d,0,u,d).scale.setScalar(p))}this.townSun=new sn("#ff8a5a",0,60,1.3,1,1.1),this.townSun.position.set(9,10,8),this.townSun.target.position.set(-1,.5,0),e.add(this.townSun,this.townSun.target),e.visible=!1}way(t){let e=this.t,r=sr(0,t-e.walk);return hn(21.5,Ve+(r<700?r*r/1400:r-350)*.00165)}side(t){return-1.15*at(t,Ve,Zn-1)}choose(t,e){this.at=e;let r=this.way(e);this.from=r;let i=sr(300,(r-2-Zn)/5.6*1e3),a=this.t;this.run=i,a.hit=i+260;let s=a.hit+1300;return a.turn=a.hit+1e3,this.says.attack=[{t:s+300,end:s+300+zo(this.lines.caught),who:"satan",s:this.lines.caught}],a.grab=a.turn+750,a.lift=a.grab+500,s+=300+zo(this.lines.caught),a.open=s-500,a.sink=s+300,a.end=s+2600,this.says[t]}devil(t,e){let r=this.t,i=this.satan.model.rest,a=he(e/700),s=this.says[t].some(x=>x.who==="satan"&&e>x.t&&e<x.t+x.s.length*32+100)?Math.abs(he(e/95)):0,o=(x,f=1)=>({wingL:yr({ry:-x,rx:-2*a}),wingR:yr({ry:x,rx:2*a})}),l={blaze:yr({s:1+.07*he(e/60)}),tail:yr({ry:9*a}),jaw2:yr({rz:-3-15*s,x:-.3*s})},c={...i,lean:.03+.012*a,S:[.16,.73+.012*a,-.62],H:[.16,.73+.012*a,.62],...o(34),...l},h=Ve,d=0,u=0,p=0,g=(x,f=1)=>({fS:[.27*he(x)*f,sr(0,Pn(x))*.09*f,-.15],fH:[-.27*he(x)*f,sr(0,-Pn(x))*.09*f,.15],S:[.1-.16*he(x)*f,.74,-.6],H:[.1+.16*he(x)*f,.74,.6],dip:.03+.02*Pn(2*x)*f,tw:.08*he(x)*f,lean:.06});if(t==="start"){let x=at(e,r.hands,r.hands+420),f=at(e,r.up,r.up+1300),m=at(e,r.wings,r.wings+260)*(1-at(e,r.wings+1100,r.wings+2e3));d=Yt(-5.6,-2.75,x)+2.75*f;let S={...c,S:[.42,Yt(1.62,1.32,x)-.5*f,-.66],H:[.42,Yt(1.62,1.32,x)-.5*f,.66],lean:.3,hp:-.25,...o(82)};if(e<r.wings?c=S:c=nr(S,c,at(e,r.wings,r.wings+300)),m>0&&(c=nr(c,{S:[.05,.95,-.95],H:[.05,.95,.95],lean:-.14,hp:-.3,...o(2),jaw2:yr({rz:-26,x:-.5})},m)),e>r.talk){let E=at(e,r.talk+600,r.talk+1200)*(1-at(e,r.last-500,r.last));c=nr(c,{S:[.5,1.02,-.5],H:[.12,.75,.6],hy:-.12,hp:.16,lean:.12},E)}if(c=nr(c,{S:[.36,.98,-.8],H:[.36,.98,.8],hp:.14},at(e,r.last,r.last+500)*(1-at(e,r.walk-500,r.walk))),e>r.walk){h=this.way(e);let E=h<21.4?at(e,r.walk,r.walk+500):0;c=nr(c,{...g((h-Ve)*1.9,E),...o(62)},at(e,r.walk,r.walk+500)),p=-.18*at(e,r.walk,r.walk+400)*(1-at(e,r.walk+2600,r.walk+3800)),u=this.side(h)}}else if(h=this.from,u=this.side(h),c={...c,...o(62)},t==="accept"){let x=at(e,100,700)*(1-at(e,r.leave-300,r.leave+200));c=nr(c,{hy:-1,tw:-.45,hp:.1},x),e>r.leave&&(h+=(e-r.leave)*.0024,c={...c,...g(h*1.9)})}else{let x=at(e,r.hit-130,r.hit-10),f=at(e,r.turn,r.turn+600),m=at(e,r.grab,r.grab+200),S=at(e,r.lift,r.lift+600),E=at(e,r.open,r.open+300);c=nr(c,{...o(6),tail:yr({ry:-62})},at(e,0,350)),c=nr(c,{H:[-.56,.84,.34],tw:-.36,lean:.02},x),c=nr(c,{H:[.3,.8,.55],S:[.42,.95,-.3],tw:0,lean:.12,hp:.2,...o(12),tail:yr({ry:40})},f),p=Rr*f,c=nr(c,{S:[.62,Yt(.86,1.2,S),-.12],lean:.1,hp:.12-.12*S},m),c=nr(c,{...o(3),H:[.05,1.1,.95],jaw2:yr({rz:-8-16*s})},E),d=-6*at(e,r.sink,r.sink+1700)**1.4}return this.satan.root.position.set(h,d,u),this.satan.root.rotation.y=p,this.satan.root.visible=t!=="start"||e>r.hands-100,this.satan.pose(c),this.satan.root.updateMatrixWorld(!0),{x:h,y:d,z:u}}fall(t){let e=this.t,r=this.king1,i=r.model.rest,a=he(t/640),s=at(t,e.lie,e.lie+900),o=at(t,e.lie+700,e.lie+1900),l=this.says.start.some(f=>f.who==="king"&&t>f.t&&t<f.t+f.s.length*32+80)?Math.abs(he(t/105))*11+3:1,c={...i,dip:.3,lean:.34+.02*a,hp:.34-.24*at(t,600,1500)+.02*a,tw:.1,S:[.5,1.18,-.2],sd:[.06,1,0],H:[.34,.98,.3],fS:[.26,0,-.14],fH:[-.3,.02,.12],toe:[0,-.7],mCape:yr({rz:-14})};c.hem=[0,5,0,0,0,0,1.12,.45,1.05];let h={...i,dip:0,lean:-.04,hp:.12,tw:0,S:[.36,.98+.006*a,-.05],sd:[-.02,1,.05],H:[.34,.86+.006*a,.06],fS:[0,0,-.09],fH:[0,0,.09],toe:[-.5,-.5],mCape:yr({rz:3})},d=at(t,5e3,5600),u=at(t,e.burn+2500,e.burn+3600),p=nr(c,h,o);p=nr(p,{hp:.45,hy:-.35},d*(1-u)),p.jaw2=yr({rz:-l,y:-l/14}),r.pose(p),r.root.rotation.z=Rr/2*o,r.root.position.set(Yt(Ah-.6,Ah,s),.44*at(o,0,.6),0),r.root.updateMatrixWorld(!0);let g=this.burnMat.userData.u;g.inv.value.copy(r.root.matrixWorld).invert(),g.y1.value=3.1,g.burn.value=t<e.burn?0:at(t,e.burn,e.burn+200)*.02+.98*((t-e.burn)/(e.ash-e.burn)),r.root.visible=t<e.ash+60;let x=this.crown;if(r.mesh.crown.visible=t<e.crown,x.visible=t>=e.crown,x.visible&&!this.crownAt&&this.fallAt(r),x.visible){let[f,m]=this.crownAt,S=(t-e.crown)/1e3,E=hn(1,S/.34),v=S>.34&&S<.62?.1*he((S-.34)/.28*Rr):0;x.position.copy(f).lerp(_t(f.x+.2,.03,.35),E),x.position.y=Yt(f.y,.03,E*E)+v,x.quaternion.copy(m).slerp(new Se().setFromEuler(new Er(0,.6,0)),hn(1,S/.6))}}fallAt(t){let e=t.mesh.crown;e.updateWorldMatrix(!0,!1),this.crownAt=[new F().setFromMatrixPosition(e.matrixWorld),new Se().setFromRotationMatrix(e.matrixWorld)]}yours(t,e){let r=this.t,i=this.hero,a=i.model.moves,s=i.model.rest,o=i.root,l=Zn,c=0,h=0,d=Rr,u=rr(s,a.idle,e),p=0,g=.55*at(e,r.hands,r.hands+350),x=at(e,r.walk+300,r.walk+1100);if(t==="start")l=Zn+g,h=xc*x,(g>0&&g<.55||x>0&&x<1)&&(u=rr(s,a.walk,e)),typeof u.hp=="number"&&(u.hp+=.22*at(e,400,1300)*(1-at(e,r.hands,r.hands+300))-.34*at(e,r.up,r.up+900)*(1-at(e,r.walk+800,r.walk+2e3))),d=Rr+Rr*at(e,r.pass-300,r.pass+900);else if(l=Zn+.55,h=xc,d=0,t==="attack"){let f=hn(1,e/this.run),m=this.satan,S=this.from-1.95;if(l=Yt(l,S,f),h=Yt(xc,this.side(this.from)-.1,at(f,0,.8)),f<1)u=rr(s,a.walk,e*1.1);else{let w=e-this.run;u=rr(s,a.attack,w<260?w/260*78:78)}let E=at(e,r.turn,r.grab);E&&(u=nr(u,{...s,lean:-.12,hp:-.3},E),l+=.1*E);let v=at(e,r.grab,r.grab+200);if(v){let w=new F().setFromMatrixPosition(m.bone.Rhand.matrixWorld),M=he(e/75)*.16*at(e,r.lift,r.lift+300);l=Yt(l,w.x-.12,v),h=Yt(h,w.z,v),c=sr(e>r.sink?-9:0,w.y-1.32)*(e>r.lift?1:0)||0,c=e<r.lift?0:Yt(0,w.y-1.32,at(e,r.lift,r.lift+250)),u=nr(u,{hp:-.45,lean:-.05,fS:[.05+M,.02,-.1],fH:[.02-M,.02,.1],S:[.3,1.22,-.08],H:[.3,1.22,.1],sd:[.3,-1,-.5],cloth:M*.6},v),p=.06*he(e/140)}}return o.position.set(l,c,h),o.rotation.set(p,d,0),i.pose(u),{x:l,y:c,z:h}}shot(t,e,r,i){let a=this.t,s=(g,x,f,m,S=f,E=m)=>({a:g,end:x,p:[f,m,S,E]}),o;t==="start"&&(o=[s(0,a.lie+1900,_t(14.6,2.4,6),_t(9.7,1.45,0),_t(13.6,2.9,5.9),_t(9,1.15,0)),s(a.lie+1900,a.burn,_t(7.4,2.5,3),_t(5.9,.75,0),_t(7.1,2,2.5),_t(5.75,.7,0)),s(a.burn,a.ash-500,_t(8.8,2.9,3.9),_t(6.7,.5,0),_t(7.2,2,2.7),_t(5.9,.55,0)),s(a.ash-500,a.laugh,_t(7,1.5,2.6),_t(5.5,.3,.2),_t(6.6,1.1,2.1),_t(5.6,.25,.3)),s(a.laugh,a.pit,_t(9.4,1.6,2.6),_t(Zn,1.15,0),_t(9.6,1.5,2.3),_t(Zn,1.2,0)),s(a.pit,a.talk,_t(14.6,1.7,2.3),_t(Ve,1.7,0),_t(14.2,1.1,2.1),_t(Ve,2.75,0)),s(a.talk,this.says.start.at(-3).end+120,_t(12.2,2.6,2.9),_t(Ve,3.15,0),_t(11.4,2.7,2.6),_t(Ve,3.25,0)),s(this.says.start.at(-3).end+120,a.last-120,_t(9.2,3.9,2.1),_t(12.6,1.1,0),_t(9,3.6,1.9),_t(12.6,1.2,0)),s(a.last-120,a.walk+500,_t(14.8,1.5,1.9),_t(Ve,2.4,0),_t(14.6,1.4,1.8),_t(Ve,2.5,0))]);let l,c;if(t==="start"&&e<a.walk+500){let g=o.find(f=>e<f.end)||o.at(-1),x=at(e,g.a,g.end);l=g.p[0].clone().lerp(g.p[2],x),c=g.p[1].clone().lerp(g.p[3],x)}else if(t==="start"){let g=at(e,a.walk+500,a.pass+1300);l=_t(14.4,1.5,4.4).lerp(_t(9.2,1.75,2.45),g),c=_t(9.5,1.9,0).lerp(_t(sr(16,r.x),2.05,-.4),g)}else if(t==="accept"){if(l=_t(9.2,1.75,2.45),c=_t(sr(16,this.from),2.05,-.4),e<a.leave){let g=at(e,0,a.leave)*.4;l=_t(this.from+2.6-g,2.35,r.z+4.1),c=_t(this.from-.5,2.75,r.z)}}else{let g=this.from,x=at(e,0,this.run+100),f=at(e,a.turn,a.grab),m=at(e,a.open,a.sink+400);l=_t(9.2,1.75,2.45).lerp(_t(g-2.6,1.9,r.z+6.6),x),c=_t(sr(16,g),2.05,-.4).lerp(_t(g-.9,1.95,r.z),x),l.lerp(_t(g-3.4,1.7,r.z+5.9),f),c.lerp(_t(g-.7,2.2,r.z),f),l.lerp(_t(g-4,3,r.z+6.6),m),c.lerp(_t(g-.4,1.1,r.z),m)}if(t==="accept"&&e>a.town){let g=(e-a.town)/(a.back-a.town);l=_t(Yt(4.6,5.8,g),Yt(1.2,1.9,g),Oo+Yt(3.6,4.6,g)),c=_t(-1.7,Yt(2,2.25,g),Oo-.6)}let h=t==="start"?[[a.crack,1500,.05],[a.fire,900,.08],[a.laugh,2200,.03],[a.pit,1600,.1],[a.wings,700,.07]]:t==="attack"?[[a.hit,260,.1],[a.lift,300,.05],[a.open,1800,.08]]:[],d=0;for(let[g,x,f]of h)e>g&&e<g+x&&(d=sr(d,f*(1-(e-g)/x)));this.calm&&(d=0);let u=g=>(Nt(e/33|0,g)-.5)*d;l.add(_t(u(1),u(2),u(3))),c.add(_t(u(4),u(5),u(6)));let p=hn(1,this.cam.aspect/1.5);p<1&&l.sub(c).multiplyScalar(1/p).add(c),this.cam.position.copy(l),this.cam.lookAt(c),this.cam.updateProjectionMatrix()}draw(t,e){let r=this.t,i=this.scene,a=t==="start"?e:1e7,s=t==="accept"&&e>r.town,o=t==="start"?e:this.at+e,l=this.devil(t,e),c=this.yours(t,e);this.fall(a),a>r.pit+200&&(this.crown.visible=a<r.pit+200);let h=at(a,r.fire,r.fire+700)*.62+.38*at(a,r.pit,r.pit+500);this.crack.scale.setScalar(sr(.001,at(a,r.crack,r.fire+900))),this.pit.scale.setScalar(sr(.001,h)),this.pit.rotation.z=0;let d=(M,R,y,T=o)=>{let C=1+.12*he(T/70+y)+.08*he(T/31+y*3);M.scale.set(R*(2-C),R*C*1.15,R*(2-C)),M.rotation.y=Math.floor(T/110+y)*1.57,M.visible=R>.02};for(let M of this.flames)d(M.f,M.s*at(a,M.t,M.t+600)*(M.ring?.62+.38*at(a,r.burn,r.ash):1),M.p);let u=t==="attack"?at(e,r.open,r.open+500):0,p=u?l.x-.7:Ve,g=u?l.z:0;this.pit2.visible=this.crack2.visible=u>0,this.pit2.scale.setScalar(sr(.001,u)),this.crack2.scale.setScalar(sr(.001,u)),this.pit2.position.x=this.crack2.position.x=p,this.pit2.position.z=this.crack2.position.z=g;let x=u?at(e,r.open,r.open+300):at(a,r.pit,r.pit+300)*(1-at(a,r.wings,r.wings+700)*(t==="start"?.55:1));for(let M of this.burst)M.f.position.set(p+Pn(M.a)*2.35,0,g+he(M.a)*2.35),d(M.f,1.9*x,M.p);for(let{f:M,l:R,s:y}of this.fires)d(M,.9,y),R.intensity=12;let f=at(a,r.fire,r.fire+900),m=1+.12*he(o/80)+.06*he(o/33);this.glow[0].intensity=(22*f+40*at(a,r.pit,r.pit+400)*(1-.4*at(a,r.walk,r.walk+1e3)))*m,this.glow[1].intensity=60*u*m,this.glow[1].position.set(p,1.4,g+.6);let S=t==="start"&&a<r.pit?_t(Ve,.6,0):_t(l.x,2.4,l.z);this.key.color.set("#e6dcff").lerp(new It("#ffb08a"),f*.7),this.key.position.set(S.x+4.5,10,6),this.key.target.position.copy(S),this.key.intensity=135,this.key.angle=.5,this.low.position.set(c.x-3,7,c.z+5.5),this.low.target.position.set(c.x,.8,c.z),this.low.intensity=90,this.back.position.set(l.x-6,6,l.z-4),this.back.target.position.set(l.x,2.4,l.z),this.back.intensity=70*at(a,r.pit,r.pit+600);for(let M of this.eyes2)M.material.opacity=.75+.2*he(o/90);for(let M of this.rocks){let R=(a-M.t)/1e3,y=9-14*R*R,T=R<0;M.o.visible=!T,M.o.position.set(M.x,sr(0,y),M.z),M.o.rotation.set(0,M.r,0)}this.sway.forEach((M,R)=>{let y=.022+.05*f;M.rotation.x=y*he(o/500+R*1.7),M.rotation.z=y*he(o/610+R)});let E=this.embers.geometry.attributes.position,v=s?1:f;this.embers.material.opacity=.9*v,this.ember.forEach(([M,R,y,T],C)=>{let L=(R+o*16e-5*(.5+T))%1;E.setXYZ(C,(s?-8+M*14:-1+M*24)+.5*he(L*9+T*6),L*6,(s?Oo-5+y*10:y*11-5.5)+.4*Pn(L*7+M*6))}),E.needsUpdate=!0,this.motes.visible=!s,this.place.visible=s,this.townSun.intensity=s?150:0;let w=s?"#6e1a1c":"#07050d";if(i.background.set(w),i.fog.color.set(w),i.fog.near=s?9:Yt(11,14,f),i.fog.far=s?30:32,s){for(let T of this.townFire)d(T.f,T.s,T.p);let M=this.you,R=M.model.moves,y=rr(M.model.rest,R.idle,e);typeof y.hp=="number"&&(y.hp+=.3*at(e,r.town+1200,r.town+2600)),M.pose(y),M.root.rotation.y=Rr*.94,this.crowd.forEach((T,C)=>T.model.moves&&T.model.moves.idle&&T.pose(rr(T.model.rest,T.model.moves.idle,e+C*170)))}this.shot(t,e,l,c),Ar.mix.value=0,this.veil=t==="start"?["#000",1-at(e,0,900)]:t==="attack"?e>r.sink+700?["#2a0405",at(e,r.sink+700,r.end-700)]:["#000",0]:e<r.town?["#ffb27a",at(e,r.leave+700,r.white)]:e<r.dark?["#ffb27a",1-at(e,r.town,r.town+1500)]:["#000",at(e,r.dark,r.dark+900)],this.quad.material.uniforms.fade.value=1,this.gl.setRenderTarget(this.rt),this.gl.render(i,this.cam),this.gl.setRenderTarget(null),this.gl.render(this.flat,this.flatCam)}};var Ho=.38,Nn=60,Ch=2,Bh="#14101b",Wo=(n,t,e)=>new F(n,t,e);window.cubeCamera=n=>{let t=typeof OffscreenCanvas<"u",e=t?new OffscreenCanvas(4,4):document.createElement("canvas"),r=e.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!n});return r&&new vc(e,r,t)};var vc=class{constructor(t,e,r){let i=this.gl=new Ni({canvas:t,context:e,alpha:!0,antialias:!1});this.canvas=t,this.off=r,i.shadowMap.enabled=!0,i.shadowMap.type=on,i.toneMapping=tr,i.autoClear=!1,this.scene=new Ur,this.turn=new be,this.fx=new Lo,this.turn.add(this.fx.root),this.key=new Ei("#fff6e6",2.4),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.bias=-.001,this.key.shadow.normalBias=.02;let a=new Ei("#ffd9b0",.7),s=new Gn("#c8c4ff",1.35);a.position.set(4,1,2);for(let l of[this.key,a,s])l.layers.enable(3);this.scene.add(this.turn,this.key,a,s),this.cam=new Tr(-1,1,1,-1,.1,40);let o=l=>new Fe(4,4,{type:er,samples:l});this.rt=o(4),this.small=o(4),this.quad=new ne(new Ye(2,2),new ke({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},r:{value:new Ot},edge:{value:new It(Bh)},mode:{value:0},n:{value:new Ot},rim:{value:new It},rimA:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec2 r, n; uniform vec3 edge, rim; uniform float rimA; uniform int mode;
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
        }`})),this.quad.frustumCulled=!1,this.flat=new Ur,this.flat.add(this.quad),this.flatCam=new Tr(-1,1,1,-1,0,1),this.mask=new Ke({colorWrite:!1}),this.ribbon=new Ke({vertexColors:!0,transparent:!0,side:pr,depthWrite:!1}),this.figs={}}fig(t){if(this.figs[t])return this.figs[t];let e=window.CUBE_MODELS[t],r=new Bn(e.kind,e.dim,e.joints);for(let i of e.parts)r.build(i,e.pal);return this.figs[t]=r}put(t,e,r){let i=this.quad.material.uniforms;i.t.value=t.texture,i.mode.value=e,r&&i.n.value.set(...r),this.gl.setRenderTarget(null),this.gl.render(this.flat,this.flatCam)}shoot(t,e,r,i,a,s,o,l,c,h){let{gl:d,turn:u,cam:p}=this,g=window.CUBE_MODELS[t],x=this.fig(t),f=g.moves&&g.moves[e],[m,S,E,v]=o;this.shown!==x&&(this.shown&&u.remove(this.shown.root),u.add(x.root),this.shown=x);let w=Math.max(1,a/Nn/3.2);this.size!==w&&(this.size=w,this.key.position.set(-1.6,5,4).multiplyScalar(w),Object.assign(this.key.shadow.camera,{left:-2*w,right:2*w,top:2.4*w,bottom:-2*w,far:20*w}),this.key.shadow.camera.updateProjectionMatrix()),Object.assign(p,{left:(m-a/2)/Nn,right:(m+E-a/2)/Nn,top:(a/2-S)/Nn,bottom:(a/2-S-v)/Nn}),p.updateProjectionMatrix();let M=Wo(0,Math.cos(Ho),-Math.sin(Ho)),R=M.clone().multiplyScalar((a/2-s)/Nn);p.up.copy(M),p.position.copy(R).add(Wo(0,Math.sin(Ho),Math.cos(Ho)).multiplyScalar(14)),p.lookAt(R),p.updateMatrixWorld(),x.root.rotation.z=h?Math.PI/2:0,x.root.position.set(h?.8:0,h?.2:0,0),u.rotation.y=-i,u.updateMatrixWorld(!0);let y=P=>{let O=f?rr(g.rest,f,P):g.rest;x.pose(O),x.scroll=/^use_(map|flame|blink)$/.test(e);for(let B of g.parts)B.use&&(x.mesh[B.id].visible=B.use.includes(e));for(let B of g.parts)B.mail&&(x.mesh[B.id].visible=e!=="bonearm"||O.bones>.5)};g.rest&&y(r),this.fx.draw(f&&f.fx,r,x,y,()=>Mh(x,g.reach));let T=this.fx.look,C=this.quad.material.uniforms;if(Ar.mix.value=T.tint?T.tint.mix:0,T.tint&&(Ar.lo.value.set(T.tint.lo),Ar.hi.value.set(T.tint.hi)),C.rimA.value=T.rim?T.rim.a:0,C.rim.value.set(T.rim?T.rim.col:Bh),C.r.value.set(.95*nt*Nn/E,.95*nt*Nn/v),(this.W!==l||this.H!==c)&&(d.setSize(this.W=l,this.H=c,!1),this.rt.setSize(l*Ch,c*Ch)),d.setRenderTarget(null),d.setClearColor(0,0),d.clear(),p.layers.set(0),d.shadowMap.autoUpdate=!0,this.pass(this.rt,this.scene),this.put(this.rt,0),d.shadowMap.autoUpdate=!1,this.fx.busy){let P=[Di,this.fx.litMat];P.forEach(O=>O.colorWrite=!1),p.layers.enable(3),this.pass(this.rt,this.scene),P.forEach(O=>O.colorWrite=!0),this.put(this.rt,1)}if(f&&f.trail&&this.trail(g,x,f,r,E,v),this.off)return this.canvas.transferToImageBitmap();let L=document.createElement("canvas");return L.width=l,L.height=c,L.getContext("2d").drawImage(this.canvas,0,0),L}pass(t,e){this.gl.setRenderTarget(t),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(e,this.cam)}trail(t,e,r,i,a,s){let{joint:o,a:l,b:c,t:[h,d]}=r.trail;if(i<=h||i>=d)return;let u=60,p=40,g=[],x=[],f=[],m=Math.min(1,(d-i)/(d-h-40))**1.3,S=Math.max(h,Math.max(h,Math.min(i,h+60)-u)+(i-h)*.15),E=e.bone[o],v=this.turn.matrixWorld.clone().invert();for(let C=0;C<=p;C++){let L=C/p;e.pose(rr(t.rest,r,S+(Math.min(i,S+u*1.4)-S)*L)),e.root.updateMatrixWorld(!0);let P=E.localToWorld(Wo(0,l*nt,0)).applyMatrix4(v),O=E.localToWorld(Wo(0,c*nt,0)).applyMatrix4(v),B=P.clone().lerp(O,(.25+.75*L)*.8),k=Math.min(1,m*1.7)*Math.min(1,L*2.2);g.push(P.x,P.y,P.z,B.x,B.y,B.z),x.push(1,1,1,k,.6,.78,1,k*.85),C<p&&f.push(C*2,C*2+1,C*2+2,C*2+1,C*2+3,C*2+2)}let w=new Re;w.setAttribute("position",new Oe(g,3)),w.setAttribute("color",new Oe(x,4)),w.setIndex(f);let M=new ne(w,this.ribbon),R=new be,y=new Ur;R.rotation.copy(this.turn.rotation),R.add(M),y.add(R),e.pose(rr(t.rest,r,i));let T=[Math.round(a/3),Math.round(s/3)];this.small.setSize(...T),this.scene.overrideMaterial=this.mask,this.cam.layers.set(0),this.pass(this.small,this.scene),this.scene.overrideMaterial=null,this.gl.render(y,this.cam),this.put(this.small,2,T),w.dispose()}time(t){let e=this.gl.getContext(),r=()=>{let i=performance.now();return this.shoot(t,"idle",0,.74,240,36,[40,30,170,200],170,200),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),performance.now()-i};return r(),r(),Math.min(r(),r(),r())}};})();
