(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Fl=0,J0=1,Ol=2;var bn=1,kl=2,qi=3,Vn=0,Ge=1,wr=2,rn=0,Yi=1,zr=2,$0=3,K0=4,zl=5;var ai=100,Vl=101,Gl=102,Hl=103,Wl=104,ql=200,Yl=201,jl=202,Xl=203,Q0=204,tc=205,Zl=206,Jl=207,$l=208,Kl=209,Ql=210,th=211,eh=212,rh=213,nh=214,Ts=0,Es=1,As=2,Oi=3,Rs=4,Cs=5,Bs=6,Is=7,eo=0,ih=1,ah=2,hr=0,ec=1,rc=2,nc=3,ic=4,ac=5,sc=6,oc=7;var cc=300,Gn=301,si=302,ro=303,no=304,La=306,Nn=1e3,jr=1001,Ps=1002,Se=1003,sh=1004;var Na=1005;var $e=1006,io=1007;var Tr=1008;var fr=1009,lc=1010,hc=1011,ji=1012,ao=1013,yr=1014,Er=1015,ur=1016,so=1017,oo=1018,Xi=1020,uc=35902,dc=35899,fc=1021,pc=1022,Ar=1023,Xr=1026,Hn=1027,co=1028,lo=1029,Wn=1030,ho=1031;var uo=1033,Da=33776,Ua=33777,Fa=33778,Oa=33779,fo=35840,po=35841,mo=35842,go=35843,_o=36196,yo=37492,xo=37496,bo=37488,vo=37489,ka=37490,Mo=37491,So=37808,wo=37809,To=37810,Eo=37811,Ao=37812,Ro=37813,Co=37814,Bo=37815,Io=37816,Po=37817,Lo=37818,No=37819,Do=37820,Uo=37821,Fo=36492,Oo=36494,ko=36495,zo=36283,Vo=36284,za=36285,Go=36286;var ma=2300,Ls=2301,Ss=2302,z0=2303,V0=2400,G0=2401,H0=2402;var oh=3200;var Ho=0,ch=1,vn="",Oe="srgb",ga="srgb-linear",_a="linear",se="srgb";var ws=7680;var lh=519,hh=512,uh=513,dh=514,Wo=515,fh=516,ph=517,qo=518,mh=519,mc=35044;var gc="300 es",Dr=2e3,ki=2001;function Mu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Su(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gh(){let n=ya("canvas");return n.style.display="block",n}var hl={},zi=null;function xa(...n){let t="THREE."+n.shift();zi?zi("log",t,...n):console.log(t,...n)}function _h(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ut(...n){n=_h(n);let t="THREE."+n.shift();if(zi)zi("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Dt(...n){n=_h(n);let t="THREE."+n.shift();if(zi)zi("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Qn(...n){let t=n.join(" ");t in hl||(hl[t]=!0,Ut(...n))}function yh(n,t,e){return new Promise(function(r,i){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:r()}}setTimeout(a,e)})}var xh={[Ts]:Es,[As]:Bs,[Rs]:Is,[Oi]:Cs,[Es]:Ts,[Bs]:As,[Is]:Rs,[Cs]:Oi},Zr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(e)===-1&&r[t].push(e)}hasEventListener(t,e){let r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(e)!==-1}removeEventListener(t,e){let r=this._listeners;if(r===void 0)return;let i=r[t];if(i!==void 0){let a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let r=e[t.type];if(r!==void 0){t.target=this;let i=r.slice(0);for(let a=0,s=i.length;a<s;a++)i[a].call(this,t);t.target=null}}},nr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var g0=Math.PI/180,ba=180/Math.PI;function Ln(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(nr[n&255]+nr[n>>8&255]+nr[n>>16&255]+nr[n>>24&255]+"-"+nr[t&255]+nr[t>>8&255]+"-"+nr[t>>16&15|64]+nr[t>>24&255]+"-"+nr[e&63|128]+nr[e>>8&255]+"-"+nr[e>>16&255]+nr[e>>24&255]+nr[r&255]+nr[r>>8&255]+nr[r>>16&255]+nr[r>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function wu(n,t){return(n%t+t)%t}function _0(n,t,e){return(1-e)*n+e*t}function Yr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ue(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var vc=class vc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,r=this.y,i=t.elements;return this.x=i[0]*e+i[3]*r+i[6],this.y=i[1]*e+i[4]*r+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(te(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(te(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y;return e*e+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let r=Math.cos(e),i=Math.sin(e),a=this.x-t.x,s=this.y-t.y;return this.x=a*r-s*i+t.x,this.y=a*i+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vc.prototype.isVector2=!0;var Ft=vc,Pe=class{constructor(t=0,e=0,r=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=i}static slerpFlat(t,e,r,i,a,s,o){let c=r[i+0],l=r[i+1],u=r[i+2],d=r[i+3],h=a[s+0],m=a[s+1],g=a[s+2],_=a[s+3];if(d!==_||c!==h||l!==m||u!==g){let f=c*h+l*m+u*g+d*_;f<0&&(h=-h,m=-m,g=-g,_=-_,f=-f);let p=1-o;if(f<.9995){let T=Math.acos(f),R=Math.sin(T);p=Math.sin(p*T)/R,o=Math.sin(o*T)/R,c=c*p+h*o,l=l*p+m*o,u=u*p+g*o,d=d*p+_*o}else{c=c*p+h*o,l=l*p+m*o,u=u*p+g*o,d=d*p+_*o;let T=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=T,l*=T,u*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,r,i,a,s){let o=r[i],c=r[i+1],l=r[i+2],u=r[i+3],d=a[s],h=a[s+1],m=a[s+2],g=a[s+3];return t[e]=o*g+u*d+c*m-l*h,t[e+1]=c*g+u*h+l*d-o*m,t[e+2]=l*g+u*m+o*h-c*d,t[e+3]=u*g-o*d-c*h-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,i){return this._x=t,this._y=e,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let r=t._x,i=t._y,a=t._z,s=t._order,o=Math.cos,c=Math.sin,l=o(r/2),u=o(i/2),d=o(a/2),h=c(r/2),m=c(i/2),g=c(a/2);switch(s){case"XYZ":this._x=h*u*d+l*m*g,this._y=l*m*d-h*u*g,this._z=l*u*g+h*m*d,this._w=l*u*d-h*m*g;break;case"YXZ":this._x=h*u*d+l*m*g,this._y=l*m*d-h*u*g,this._z=l*u*g-h*m*d,this._w=l*u*d+h*m*g;break;case"ZXY":this._x=h*u*d-l*m*g,this._y=l*m*d+h*u*g,this._z=l*u*g+h*m*d,this._w=l*u*d-h*m*g;break;case"ZYX":this._x=h*u*d-l*m*g,this._y=l*m*d+h*u*g,this._z=l*u*g-h*m*d,this._w=l*u*d+h*m*g;break;case"YZX":this._x=h*u*d+l*m*g,this._y=l*m*d+h*u*g,this._z=l*u*g-h*m*d,this._w=l*u*d-h*m*g;break;case"XZY":this._x=h*u*d-l*m*g,this._y=l*m*d-h*u*g,this._z=l*u*g+h*m*d,this._w=l*u*d+h*m*g;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let r=e/2,i=Math.sin(r);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,r=e[0],i=e[4],a=e[8],s=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=r+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(a-l)*m,this._z=(s-i)*m}else if(r>o&&r>d){let m=2*Math.sqrt(1+r-o-d);this._w=(u-c)/m,this._x=.25*m,this._y=(i+s)/m,this._z=(a+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-r-d);this._w=(a-l)/m,this._x=(i+s)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-r-o);this._w=(s-i)/m,this._x=(a+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let r=this.angleTo(t);if(r===0)return this;let i=Math.min(1,e/r);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let r=t._x,i=t._y,a=t._z,s=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=r*u+s*o+i*l-a*c,this._y=i*u+s*c+a*o-r*l,this._z=a*u+s*l+r*c-i*o,this._w=s*u-r*o-i*c-a*l,this._onChangeCallback(),this}slerp(t,e){let r=t._x,i=t._y,a=t._z,s=t._w,o=this.dot(t);o<0&&(r=-r,i=-i,a=-a,s=-s,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+r*e,this._y=this._y*c+i*e,this._z=this._z*c+a*e,this._w=this._w*c+s*e,this._onChangeCallback()}else this._x=this._x*c+r*e,this._y=this._y*c+i*e,this._z=this._z*c+a*e,this._w=this._w*c+s*e,this.normalize();return this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mc=class Mc{constructor(t=0,e=0,r=0){this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ul.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ul.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,r=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*r+a[6]*i,this.y=a[1]*e+a[4]*r+a[7]*i,this.z=a[2]*e+a[5]*r+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,r=this.y,i=this.z,a=t.elements,s=1/(a[3]*e+a[7]*r+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*r+a[8]*i+a[12])*s,this.y=(a[1]*e+a[5]*r+a[9]*i+a[13])*s,this.z=(a[2]*e+a[6]*r+a[10]*i+a[14])*s,this}applyQuaternion(t){let e=this.x,r=this.y,i=this.z,a=t.x,s=t.y,o=t.z,c=t.w,l=2*(s*i-o*r),u=2*(o*e-a*i),d=2*(a*r-s*e);return this.x=e+c*l+s*d-o*u,this.y=r+c*u+o*l-a*d,this.z=i+c*d+a*u-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,r=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*r+a[8]*i,this.y=a[1]*e+a[5]*r+a[9]*i,this.z=a[2]*e+a[6]*r+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(te(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let r=t.x,i=t.y,a=t.z,s=e.x,o=e.y,c=e.z;return this.x=i*c-a*o,this.y=a*s-r*c,this.z=r*o-i*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return y0.copy(this).projectOnVector(t),this.sub(y0)}reflect(t){return this.sub(y0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(te(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y,i=this.z-t.z;return e*e+r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){let i=Math.sin(e)*t;return this.x=i*Math.sin(r),this.y=Math.cos(e)*t,this.z=i*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mc.prototype.isVector3=!0;var V=Mc,y0=new V,ul=new Pe,Sc=class Sc{constructor(t,e,r,i,a,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,i,a,s,o,c,l)}set(t,e,r,i,a,s,o,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=a,u[5]=c,u[6]=r,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,i=e.elements,a=this.elements,s=r[0],o=r[3],c=r[6],l=r[1],u=r[4],d=r[7],h=r[2],m=r[5],g=r[8],_=i[0],f=i[3],p=i[6],T=i[1],R=i[4],b=i[7],v=i[2],M=i[5],w=i[8];return a[0]=s*_+o*T+c*v,a[3]=s*f+o*R+c*M,a[6]=s*p+o*b+c*w,a[1]=l*_+u*T+d*v,a[4]=l*f+u*R+d*M,a[7]=l*p+u*b+d*w,a[2]=h*_+m*T+g*v,a[5]=h*f+m*R+g*M,a[8]=h*p+m*b+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*s*u-e*o*l-r*a*u+r*o*c+i*a*l-i*s*c}invert(){let t=this.elements,e=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*s-o*l,h=o*c-u*a,m=l*a-s*c,g=e*d+r*h+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(i*l-u*r)*_,t[2]=(o*r-i*s)*_,t[3]=h*_,t[4]=(u*e-i*c)*_,t[5]=(i*a-o*e)*_,t[6]=m*_,t[7]=(r*c-l*e)*_,t[8]=(s*e-r*a)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,i,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(r*c,r*l,-r*(c*s+l*o)+s+t,-i*l,i*c,-i*(-l*s+c*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(x0.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(x0.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(x0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,r=t.elements;for(let i=0;i<9;i++)if(e[i]!==r[i])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sc.prototype.isMatrix3=!0;var Ot=Sc,x0=new Ot,dl=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fl=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tu(){let n={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(i,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===se&&(i.r=_n(i.r),i.g=_n(i.g),i.b=_n(i.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===se&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vn?_a:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,s){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Qn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Qn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[ga]:{primaries:t,whitePoint:r,transfer:_a,toXYZ:dl,fromXYZ:fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:r,transfer:se,toXYZ:dl,fromXYZ:fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),n}var Qt=Tu();function _n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xi,Ns=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{xi===void 0&&(xi=ya("canvas")),xi.width=t.width,xi.height=t.height;let i=xi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),r=xi}return r.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ya("canvas");e.width=t.width,e.height=t.height;let r=e.getContext("2d");r.drawImage(t,0,0,t.width,t.height);let i=r.getImageData(0,0,t.width,t.height),a=i.data;for(let s=0;s<a.length;s++)a[s]=_n(a[s]/255)*255;return r.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let r=0;r<e.length;r++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[r]=Math.floor(_n(e[r]/255)*255):e[r]=_n(e[r]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Eu=0,Vi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Ln(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?a.push(b0(i[s].image)):a.push(b0(i[s]))}else a=b0(i);r.url=a}return e||(t.images[this.uuid]=r),r}};function b0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ns.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Au=0,v0=new V,lr=class n extends Zr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,r=jr,i=jr,a=$e,s=Tr,o=Ar,c=fr,l=n.DEFAULT_ANISOTROPY,u=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Ln(),this.name="",this.source=new Vi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(v0).x}get height(){return this.source.getSize(v0).y}get depth(){return this.source.getSize(v0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let r=t[e];if(r===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&r&&i.isVector2&&r.isVector2||i&&r&&i.isVector3&&r.isVector3||i&&r&&i.isMatrix3&&r.isMatrix3?i.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),e||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nn:t.x=t.x-Math.floor(t.x);break;case jr:t.x=t.x<0?0:1;break;case Ps:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nn:t.y=t.y-Math.floor(t.y);break;case jr:t.y=t.y<0?0:1;break;case Ps:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};lr.DEFAULT_IMAGE=null;lr.DEFAULT_MAPPING=cc;lr.DEFAULT_ANISOTROPY=1;var wc=class wc{constructor(t=0,e=0,r=0,i=1){this.x=t,this.y=e,this.z=r,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,r,i){return this.x=t,this.y=e,this.z=r,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,r=this.y,i=this.z,a=this.w,s=t.elements;return this.x=s[0]*e+s[4]*r+s[8]*i+s[12]*a,this.y=s[1]*e+s[5]*r+s[9]*i+s[13]*a,this.z=s[2]*e+s[6]*r+s[10]*i+s[14]*a,this.w=s[3]*e+s[7]*r+s[11]*i+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,r,i,a,c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],m=c[5],g=c[9],_=c[2],f=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,b=(m+1)/2,v=(p+1)/2,M=(u+h)/4,w=(d+_)/4,y=(g+f)/4;return R>b&&R>v?R<.01?(r=0,i=.707106781,a=.707106781):(r=Math.sqrt(R),i=M/r,a=w/r):b>v?b<.01?(r=.707106781,i=0,a=.707106781):(i=Math.sqrt(b),r=M/i,a=y/i):v<.01?(r=.707106781,i=.707106781,a=0):(a=Math.sqrt(v),r=w/a,i=y/a),this.set(r,i,a,e),this}let T=Math.sqrt((f-g)*(f-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(f-g)/T,this.y=(d-_)/T,this.z=(h-u)/T,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(te(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this.w=t.w+(e.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wc.prototype.isVector4=!0;var we=wc,Ds=class extends Zr{constructor(t=1,e=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=r.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:r.depth},a=new lr(i),s=r.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,r=1){if(this.width!==t||this.height!==e||this.depth!==r){this.width=t,this.height=e,this.depth=r;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=r,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,r=t.textures.length;e<r;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Vi(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends Ds{constructor(t=1,e=1,r={}){super(t,e,r),this.isWebGLRenderTarget=!0}},va=class extends lr{constructor(t=null,e=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:r,depth:i},this.magFilter=Se,this.minFilter=Se,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Us=class extends lr{constructor(t=null,e=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:r,depth:i},this.magFilter=Se,this.minFilter=Se,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var to=class to{constructor(t,e,r,i,a,s,o,c,l,u,d,h,m,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,r,i,a,s,o,c,l,u,d,h,m,g,_,f)}set(t,e,r,i,a,s,o,c,l,u,d,h,m,g,_,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=r,p[12]=i,p[1]=a,p[5]=s,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=m,p[7]=g,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new to().fromArray(this.elements)}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],e[9]=r[9],e[10]=r[10],e[11]=r[11],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],this}copyPosition(t){let e=this.elements,r=t.elements;return e[12]=r[12],e[13]=r[13],e[14]=r[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,r){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,e,r){return this.set(t.x,e.x,r.x,0,t.y,e.y,r.y,0,t.z,e.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,r=t.elements,i=1/bi.setFromMatrixColumn(t,0).length(),a=1/bi.setFromMatrixColumn(t,1).length(),s=1/bi.setFromMatrixColumn(t,2).length();return e[0]=r[0]*i,e[1]=r[1]*i,e[2]=r[2]*i,e[3]=0,e[4]=r[4]*a,e[5]=r[5]*a,e[6]=r[6]*a,e[7]=0,e[8]=r[8]*s,e[9]=r[9]*s,e[10]=r[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,r=t.x,i=t.y,a=t.z,s=Math.cos(r),o=Math.sin(r),c=Math.cos(i),l=Math.sin(i),u=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let h=s*u,m=s*d,g=o*u,_=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=m+g*l,e[5]=h-_*l,e[9]=-o*c,e[2]=_-h*l,e[6]=g+m*l,e[10]=s*c}else if(t.order==="YXZ"){let h=c*u,m=c*d,g=l*u,_=l*d;e[0]=h+_*o,e[4]=g*o-m,e[8]=s*l,e[1]=s*d,e[5]=s*u,e[9]=-o,e[2]=m*o-g,e[6]=_+h*o,e[10]=s*c}else if(t.order==="ZXY"){let h=c*u,m=c*d,g=l*u,_=l*d;e[0]=h-_*o,e[4]=-s*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=s*u,e[9]=_-h*o,e[2]=-s*l,e[6]=o,e[10]=s*c}else if(t.order==="ZYX"){let h=s*u,m=s*d,g=o*u,_=o*d;e[0]=c*u,e[4]=g*l-m,e[8]=h*l+_,e[1]=c*d,e[5]=_*l+h,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=s*c}else if(t.order==="YZX"){let h=s*c,m=s*l,g=o*c,_=o*l;e[0]=c*u,e[4]=_-h*d,e[8]=g*d+m,e[1]=d,e[5]=s*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*d+g,e[10]=h-_*d}else if(t.order==="XZY"){let h=s*c,m=s*l,g=o*c,_=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+_,e[5]=s*u,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ru,t,Cu)}lookAt(t,e,r){let i=this.elements;return mr.subVectors(t,e),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),Rn.crossVectors(r,mr),Rn.lengthSq()===0&&(Math.abs(r.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),Rn.crossVectors(r,mr)),Rn.normalize(),Ka.crossVectors(mr,Rn),i[0]=Rn.x,i[4]=Ka.x,i[8]=mr.x,i[1]=Rn.y,i[5]=Ka.y,i[9]=mr.y,i[2]=Rn.z,i[6]=Ka.z,i[10]=mr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,i=e.elements,a=this.elements,s=r[0],o=r[4],c=r[8],l=r[12],u=r[1],d=r[5],h=r[9],m=r[13],g=r[2],_=r[6],f=r[10],p=r[14],T=r[3],R=r[7],b=r[11],v=r[15],M=i[0],w=i[4],y=i[8],E=i[12],I=i[1],L=i[5],B=i[9],N=i[13],A=i[2],P=i[6],k=i[10],z=i[14],K=i[3],O=i[7],q=i[11],X=i[15];return a[0]=s*M+o*I+c*A+l*K,a[4]=s*w+o*L+c*P+l*O,a[8]=s*y+o*B+c*k+l*q,a[12]=s*E+o*N+c*z+l*X,a[1]=u*M+d*I+h*A+m*K,a[5]=u*w+d*L+h*P+m*O,a[9]=u*y+d*B+h*k+m*q,a[13]=u*E+d*N+h*z+m*X,a[2]=g*M+_*I+f*A+p*K,a[6]=g*w+_*L+f*P+p*O,a[10]=g*y+_*B+f*k+p*q,a[14]=g*E+_*N+f*z+p*X,a[3]=T*M+R*I+b*A+v*K,a[7]=T*w+R*L+b*P+v*O,a[11]=T*y+R*B+b*k+v*q,a[15]=T*E+R*N+b*z+v*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[4],i=t[8],a=t[12],s=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],m=t[14],g=t[3],_=t[7],f=t[11],p=t[15],T=c*m-l*h,R=o*m-l*d,b=o*h-c*d,v=s*m-l*u,M=s*h-c*u,w=s*d-o*u;return e*(_*T-f*R+p*b)-r*(g*T-f*v+p*M)+i*(g*R-_*v+p*w)-a*(g*b-_*M+f*w)}determinantAffine(){let t=this.elements,e=t[0],r=t[4],i=t[8],a=t[1],s=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(s*u-o*l)-r*(a*u-o*c)+i*(a*l-s*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,r){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=r),this}invert(){let t=this.elements,e=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],m=t[11],g=t[12],_=t[13],f=t[14],p=t[15],T=e*o-r*s,R=e*c-i*s,b=e*l-a*s,v=r*c-i*o,M=r*l-a*o,w=i*l-a*c,y=u*_-d*g,E=u*f-h*g,I=u*p-m*g,L=d*f-h*_,B=d*p-m*_,N=h*p-m*f,A=T*N-R*B+b*L+v*I-M*E+w*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return t[0]=(o*N-c*B+l*L)*P,t[1]=(i*B-r*N-a*L)*P,t[2]=(_*w-f*M+p*v)*P,t[3]=(h*M-d*w-m*v)*P,t[4]=(c*I-s*N-l*E)*P,t[5]=(e*N-i*I+a*E)*P,t[6]=(f*b-g*w-p*R)*P,t[7]=(u*w-h*b+m*R)*P,t[8]=(s*B-o*I+l*y)*P,t[9]=(r*I-e*B-a*y)*P,t[10]=(g*M-_*b+p*T)*P,t[11]=(d*b-u*M-m*T)*P,t[12]=(o*E-s*L-c*y)*P,t[13]=(e*L-r*E+i*y)*P,t[14]=(_*R-g*v-f*T)*P,t[15]=(u*v-d*R+h*T)*P,this}scale(t){let e=this.elements,r=t.x,i=t.y,a=t.z;return e[0]*=r,e[4]*=i,e[8]*=a,e[1]*=r,e[5]*=i,e[9]*=a,e[2]*=r,e[6]*=i,e[10]*=a,e[3]*=r,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,r,i))}makeTranslation(t,e,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,r,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,e,-r,0,0,r,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,0,r,0,0,1,0,0,-r,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,0,r,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let r=Math.cos(e),i=Math.sin(e),a=1-r,s=t.x,o=t.y,c=t.z,l=a*s,u=a*o;return this.set(l*s+r,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+r,u*c-i*s,0,l*c-i*o,u*c+i*s,a*c*c+r,0,0,0,0,1),this}makeScale(t,e,r){return this.set(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,e,r,i,a,s){return this.set(1,r,a,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,r){let i=this.elements,a=e._x,s=e._y,o=e._z,c=e._w,l=a+a,u=s+s,d=o+o,h=a*l,m=a*u,g=a*d,_=s*u,f=s*d,p=o*d,T=c*l,R=c*u,b=c*d,v=r.x,M=r.y,w=r.z;return i[0]=(1-(_+p))*v,i[1]=(m+b)*v,i[2]=(g-R)*v,i[3]=0,i[4]=(m-b)*M,i[5]=(1-(h+p))*M,i[6]=(f+T)*M,i[7]=0,i[8]=(g+R)*w,i[9]=(f-T)*w,i[10]=(1-(h+_))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,r){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let a=this.determinantAffine();if(a===0)return r.set(1,1,1),e.identity(),this;let s=bi.set(i[0],i[1],i[2]).length(),o=bi.set(i[4],i[5],i[6]).length(),c=bi.set(i[8],i[9],i[10]).length();a<0&&(s=-s),Ir.copy(this);let l=1/s,u=1/o,d=1/c;return Ir.elements[0]*=l,Ir.elements[1]*=l,Ir.elements[2]*=l,Ir.elements[4]*=u,Ir.elements[5]*=u,Ir.elements[6]*=u,Ir.elements[8]*=d,Ir.elements[9]*=d,Ir.elements[10]*=d,e.setFromRotationMatrix(Ir),r.x=s,r.y=o,r.z=c,this}makePerspective(t,e,r,i,a,s,o=Dr,c=!1){let l=this.elements,u=2*a/(e-t),d=2*a/(r-i),h=(e+t)/(e-t),m=(r+i)/(r-i),g,_;if(c)g=a/(s-a),_=s*a/(s-a);else if(o===Dr)g=-(s+a)/(s-a),_=-2*s*a/(s-a);else if(o===ki)g=-s/(s-a),_=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,r,i,a,s,o=Dr,c=!1){let l=this.elements,u=2/(e-t),d=2/(r-i),h=-(e+t)/(e-t),m=-(r+i)/(r-i),g,_;if(c)g=1/(s-a),_=s/(s-a);else if(o===Dr)g=-2/(s-a),_=-(s+a)/(s-a);else if(o===ki)g=-1/(s-a),_=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,r=t.elements;for(let i=0;i<16;i++)if(e[i]!==r[i])return!1;return!0}fromArray(t,e=0){for(let r=0;r<16;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t[e+9]=r[9],t[e+10]=r[10],t[e+11]=r[11],t[e+12]=r[12],t[e+13]=r[13],t[e+14]=r[14],t[e+15]=r[15],t}};to.prototype.isMatrix4=!0;var Wt=to,bi=new V,Ir=new Wt,Ru=new V(0,0,0),Cu=new V(1,1,1),Rn=new V,Ka=new V,mr=new V,pl=new Wt,ml=new Pe,Ur=class n{constructor(t=0,e=0,r=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=r,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,r,i=this._order){return this._x=t,this._y=e,this._z=r,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,r=!0){let i=t.elements,a=i[0],s=i[4],o=i[8],c=i[1],l=i[5],u=i[9],d=i[2],h=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-te(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,r){return pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pl,e,r)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ml.setFromEuler(this),this.setFromQuaternion(ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ur.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bu=0,gl=new V,vi=new Pe,un=new Wt,Qa=new V,sa=new V,Iu=new V,Pu=new Pe,_l=new V(1,0,0),yl=new V(0,1,0),xl=new V(0,0,1),bl={type:"added"},Lu={type:"removed"},Mi={type:"childadded",child:null},M0={type:"childremoved",child:null},ze=class n extends Zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Ur,r=new Pe,i=new V(1,1,1);function a(){r.setFromEuler(e,!1)}function s(){e.setFromQuaternion(r,void 0,!1)}e._onChange(a),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Ot}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.multiply(vi),this}rotateOnWorldAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.premultiply(vi),this}rotateX(t){return this.rotateOnAxis(_l,t)}rotateY(t){return this.rotateOnAxis(yl,t)}rotateZ(t){return this.rotateOnAxis(xl,t)}translateOnAxis(t,e){return gl.copy(t).applyQuaternion(this.quaternion),this.position.add(gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_l,t)}translateY(t){return this.translateOnAxis(yl,t)}translateZ(t){return this.translateOnAxis(xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,r){t.isVector3?Qa.copy(t):Qa.set(t,e,r);let i=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(sa,Qa,this.up):un.lookAt(Qa,sa,this.up),this.quaternion.setFromRotationMatrix(un),i&&(un.extractRotation(i.matrixWorld),vi.setFromRotationMatrix(un),this.quaternion.premultiply(vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bl),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lu),M0.child=t,this.dispatchEvent(M0),M0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bl),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let r=0,i=this.children.length;r<i;r++){let s=this.children[r].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,r=[]){this[t]===e&&r.push(this);let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].getObjectsByProperty(t,e,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,Iu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let r=0,i=e.length;r<i;r++)e[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let r=0,i=e.length;r<i;r++)e[r].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,r=t.y,i=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*r-a[8]*i,a[13]+=r-a[1]*e-a[5]*r-a[9]*i,a[14]+=i-a[2]*e-a[6]*r-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let r=0,i=e.length;r<i;r++)e[r].updateMatrixWorld(t)}updateWorldMatrix(t,e,r=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),e===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let e=t===void 0||typeof t=="string",r={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];a(t.shapes,d)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(a(t.animations,c))}}if(e){let o=s(t.geometries),c=s(t.materials),l=s(t.textures),u=s(t.images),d=s(t.shapes),h=s(t.skeletons),m=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),c.length>0&&(r.materials=c),l.length>0&&(r.textures=l),u.length>0&&(r.images=u),d.length>0&&(r.shapes=d),h.length>0&&(r.skeletons=h),m.length>0&&(r.animations=m),g.length>0&&(r.nodes=g)}return r.object=i,r;function s(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let r=0;r<t.children.length;r++){let i=t.children[r];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ze.DEFAULT_UP=new V(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fe=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nu={type:"move"},Gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let r of t.hand.values())this._getHandJoint(e,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,r){let i=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){s=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,r),p=this._getHandJoint(l,_);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&h>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,r),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nu)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let r=new fe;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[e.jointName]=r,t.add(r)}return t.joints[e.jointName]}},bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},ts={h:0,s:0,l:0};function S0(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,r,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=r,Qt.colorSpaceToWorking(this,i),this}setHSL(t,e,r,i=Qt.workingColorSpace){if(t=wu(t,1),e=te(e,0,1),r=te(r,0,1),e===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+e):r+e-r*e,s=2*r-a;this.r=S0(s,a,t+1/3),this.g=S0(s,a,t),this.b=S0(s,a,t-1/3)}return Qt.colorSpaceToWorking(this,i),this}setStyle(t,e=Oe){function r(a){a!==void 0&&parseFloat(a)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=i[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(a,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let r=bh[t.toLowerCase()];return r!==void 0?this.setHex(r,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_n(t.r),this.g=_n(t.g),this.b=_n(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Qt.workingToColorSpace(ir.copy(this),t),Math.round(te(ir.r*255,0,255))*65536+Math.round(te(ir.g*255,0,255))*256+Math.round(te(ir.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(ir.copy(this),e);let r=ir.r,i=ir.g,a=ir.b,s=Math.max(r,i,a),o=Math.min(r,i,a),c,l,u=(o+s)/2;if(o===s)c=0,l=0;else{let d=s-o;switch(l=u<=.5?d/(s+o):d/(2-s-o),s){case r:c=(i-a)/d+(i<a?6:0);break;case i:c=(a-r)/d+2;break;case a:c=(r-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(ir.copy(this),e),t.r=ir.r,t.g=ir.g,t.b=ir.b,t}getStyle(t=Oe){Qt.workingToColorSpace(ir.copy(this),t);let e=ir.r,r=ir.g,i=ir.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(t,e,r){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(ts);let r=_0(Cn.h,ts.h,e),i=_0(Cn.s,ts.s,e),a=_0(Cn.l,ts.l,e);return this.setHSL(r,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,r=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*r+a[6]*i,this.g=a[1]*e+a[4]*r+a[7]*i,this.b=a[2]*e+a[5]*r+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ir=new Et;Et.NAMES=bh;var ti=class n{constructor(t,e=1,r=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=r}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Jr=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ur,this.environmentIntensity=1,this.environmentRotation=new Ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pr=new V,dn=new V,w0=new V,fn=new V,Si=new V,wi=new V,vl=new V,T0=new V,E0=new V,A0=new V,R0=new we,C0=new we,B0=new we,gn=class n{constructor(t=new V,e=new V,r=new V){this.a=t,this.b=e,this.c=r}static getNormal(t,e,r,i){i.subVectors(r,e),Pr.subVectors(t,e),i.cross(Pr);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,r,i,a){Pr.subVectors(i,e),dn.subVectors(r,e),w0.subVectors(t,e);let s=Pr.dot(Pr),o=Pr.dot(dn),c=Pr.dot(w0),l=dn.dot(dn),u=dn.dot(w0),d=s*l-o*o;if(d===0)return a.set(0,0,0),null;let h=1/d,m=(l*c-o*u)*h,g=(s*u-o*c)*h;return a.set(1-m-g,g,m)}static containsPoint(t,e,r,i){return this.getBarycoord(t,e,r,i,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,r,i,a,s,o,c){return this.getBarycoord(t,e,r,i,fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,fn.x),c.addScaledVector(s,fn.y),c.addScaledVector(o,fn.z),c)}static getInterpolatedAttribute(t,e,r,i,a,s){return R0.setScalar(0),C0.setScalar(0),B0.setScalar(0),R0.fromBufferAttribute(t,e),C0.fromBufferAttribute(t,r),B0.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(R0,a.x),s.addScaledVector(C0,a.y),s.addScaledVector(B0,a.z),s}static isFrontFacing(t,e,r,i){return Pr.subVectors(r,e),dn.subVectors(t,e),Pr.cross(dn).dot(i)<0}set(t,e,r){return this.a.copy(t),this.b.copy(e),this.c.copy(r),this}setFromPointsAndIndices(t,e,r,i){return this.a.copy(t[e]),this.b.copy(t[r]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,r,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pr.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),Pr.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,r,i,a){return n.getInterpolation(t,this.a,this.b,this.c,e,r,i,a)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let r=this.a,i=this.b,a=this.c,s,o;Si.subVectors(i,r),wi.subVectors(a,r),T0.subVectors(t,r);let c=Si.dot(T0),l=wi.dot(T0);if(c<=0&&l<=0)return e.copy(r);E0.subVectors(t,i);let u=Si.dot(E0),d=wi.dot(E0);if(u>=0&&d<=u)return e.copy(i);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return s=c/(c-u),e.copy(r).addScaledVector(Si,s);A0.subVectors(t,a);let m=Si.dot(A0),g=wi.dot(A0);if(g>=0&&m<=g)return e.copy(a);let _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(r).addScaledVector(wi,o);let f=u*g-m*d;if(f<=0&&d-u>=0&&m-g>=0)return vl.subVectors(a,i),o=(d-u)/(d-u+(m-g)),e.copy(i).addScaledVector(vl,o);let p=1/(f+_+h);return s=_*p,o=h*p,e.copy(r).addScaledVector(Si,s).addScaledVector(wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$r=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e+=3)this.expandByPoint(Lr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,r=t.count;e<r;e++)this.expandByPoint(Lr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let r=Lr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let r=t.geometry;if(r!==void 0){let a=r.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,Lr):Lr.fromBufferAttribute(a,s),Lr.applyMatrix4(t.matrixWorld),this.expandByPoint(Lr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),es.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),es.copy(r.boundingBox)),es.applyMatrix4(t.matrixWorld),this.union(es)}let i=t.children;for(let a=0,s=i.length;a<s;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Lr),Lr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,r;return t.normal.x>0?(e=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),e<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),rs.subVectors(this.max,oa),Ti.subVectors(t.a,oa),Ei.subVectors(t.b,oa),Ai.subVectors(t.c,oa),Bn.subVectors(Ei,Ti),In.subVectors(Ai,Ei),Zn.subVectors(Ti,Ai);let e=[0,-Bn.z,Bn.y,0,-In.z,In.y,0,-Zn.z,Zn.y,Bn.z,0,-Bn.x,In.z,0,-In.x,Zn.z,0,-Zn.x,-Bn.y,Bn.x,0,-In.y,In.x,0,-Zn.y,Zn.x,0];return!I0(e,Ti,Ei,Ai,rs)||(e=[1,0,0,0,1,0,0,0,1],!I0(e,Ti,Ei,Ai,rs))?!1:(ns.crossVectors(Bn,In),e=[ns.x,ns.y,ns.z],I0(e,Ti,Ei,Ai,rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Lr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Lr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pn=[new V,new V,new V,new V,new V,new V,new V,new V],Lr=new V,es=new $r,Ti=new V,Ei=new V,Ai=new V,Bn=new V,In=new V,Zn=new V,oa=new V,rs=new V,ns=new V,Jn=new V;function I0(n,t,e,r,i){for(let a=0,s=n.length-3;a<=s;a+=3){Jn.fromArray(n,a);let o=i.x*Math.abs(Jn.x)+i.y*Math.abs(Jn.y)+i.z*Math.abs(Jn.z),c=t.dot(Jn),l=e.dot(Jn),u=r.dot(Jn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Fe=new V,is=new Ft,Du=0,Ie=class extends Zr{constructor(t,e,r=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Du++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=r,this.usage=mc,this.updateRanges=[],this.gpuType=Er,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,r){t*=this.itemSize,r*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[r+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,r=this.count;e<r;e++)is.fromBufferAttribute(this,e),is.applyMatrix3(t),this.setXY(e,is.x,is.y);else if(this.itemSize===3)for(let e=0,r=this.count;e<r;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,r=this.count;e<r;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let r=this.array[t*this.itemSize+e];return this.normalized&&(r=Yr(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=ue(r,this.array)),this.array[t*this.itemSize+e]=r,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=r,this}setXYZ(t,e,r,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),r=ue(r,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=i,this}setXYZW(t,e,r,i,a){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),r=ue(r,this.array),i=ue(i,this.array),a=ue(a,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Sa=class extends Ie{constructor(t,e,r){super(new Uint16Array(t),e,r)}};var wa=class extends Ie{constructor(t,e,r){super(new Uint32Array(t),e,r)}};var ke=class extends Ie{constructor(t,e,r){super(new Float32Array(t),e,r)}},Uu=new $r,ca=new V,P0=new V,yn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let r=this.center;e!==void 0?r.copy(e):Uu.setFromPoints(t).getCenter(r);let i=0;for(let a=0,s=t.length;a<s;a++)i=Math.max(i,r.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let r=this.center.distanceToSquared(t);return e.copy(t),r>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);let e=ca.lengthSq();if(e>this.radius*this.radius){let r=Math.sqrt(e),i=(r-this.radius)*.5;this.center.addScaledVector(ca,i/r),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(P0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add(P0)),this.expandByPoint(ca.copy(t.center).sub(P0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fu=0,Mr=new Wt,L0=new ze,Ri=new V,gr=new $r,la=new $r,je=new V,Te=class n extends Zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mu(t)?wa:Sa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,r=0){this.groups.push({start:t,count:e,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new Ot().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mr.makeRotationFromQuaternion(t),this.applyMatrix4(Mr),this}rotateX(t){return Mr.makeRotationX(t),this.applyMatrix4(Mr),this}rotateY(t){return Mr.makeRotationY(t),this.applyMatrix4(Mr),this}rotateZ(t){return Mr.makeRotationZ(t),this.applyMatrix4(Mr),this}translate(t,e,r){return Mr.makeTranslation(t,e,r),this.applyMatrix4(Mr),this}scale(t,e,r){return Mr.makeScale(t,e,r),this.applyMatrix4(Mr),this}lookAt(t){return L0.lookAt(t),L0.updateMatrix(),this.applyMatrix4(L0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let r=[];for(let i=0,a=t.length;i<a;i++){let s=t[i];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ke(r,3))}else{let r=Math.min(t.length,e.count);for(let i=0;i<r;i++){let a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $r);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let r=0,i=e.length;r<i;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,gr.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,gr.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(gr.min),this.boundingBox.expandByPoint(gr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let r=this.boundingSphere.center;if(gr.setFromBufferAttribute(t),e)for(let a=0,s=e.length;a<s;a++){let o=e[a];la.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(gr.min,la.min),gr.expandByPoint(je),je.addVectors(gr.max,la.max),gr.expandByPoint(je)):(gr.expandByPoint(la.min),gr.expandByPoint(la.max))}gr.getCenter(r);let i=0;for(let a=0,s=t.count;a<s;a++)je.fromBufferAttribute(t,a),i=Math.max(i,r.distanceToSquared(je));if(e)for(let a=0,s=e.length;a<s;a++){let o=e[a],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)je.fromBufferAttribute(o,l),c&&(Ri.fromBufferAttribute(t,l),je.add(Ri)),i=Math.max(i,r.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=e.position,i=e.normal,a=e.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Ie(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],c=[];for(let y=0;y<r.count;y++)o[y]=new V,c[y]=new V;let l=new V,u=new V,d=new V,h=new Ft,m=new Ft,g=new Ft,_=new V,f=new V;function p(y,E,I){l.fromBufferAttribute(r,y),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,I),h.fromBufferAttribute(a,y),m.fromBufferAttribute(a,E),g.fromBufferAttribute(a,I),u.sub(l),d.sub(l),m.sub(h),g.sub(h);let L=1/(m.x*g.y-g.x*m.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(L),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(L),o[y].add(_),o[E].add(_),o[I].add(_),c[y].add(f),c[E].add(f),c[I].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let y=0,E=T.length;y<E;++y){let I=T[y],L=I.start,B=I.count;for(let N=L,A=L+B;N<A;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let R=new V,b=new V,v=new V,M=new V;function w(y){v.fromBufferAttribute(i,y),M.copy(v);let E=o[y];R.copy(E),R.sub(v.multiplyScalar(v.dot(E))).normalize(),b.crossVectors(M,E);let L=b.dot(c[y])<0?-1:1;s.setXYZW(y,R.x,R.y,R.z,L)}for(let y=0,E=T.length;y<E;++y){let I=T[y],L=I.start,B=I.count;for(let N=L,A=L+B;N<A;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==e.count)r=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",r);else for(let h=0,m=r.count;h<m;h++)r.setXYZ(h,0,0,0);let i=new V,a=new V,s=new V,o=new V,c=new V,l=new V,u=new V,d=new V;if(t)for(let h=0,m=t.count;h<m;h+=3){let g=t.getX(h+0),_=t.getX(h+1),f=t.getX(h+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,_),s.fromBufferAttribute(e,f),u.subVectors(s,a),d.subVectors(i,a),u.cross(d),o.fromBufferAttribute(r,g),c.fromBufferAttribute(r,_),l.fromBufferAttribute(r,f),o.add(u),c.add(u),l.add(u),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(_,c.x,c.y,c.z),r.setXYZ(f,l.x,l.y,l.z)}else for(let h=0,m=e.count;h<m;h+=3)i.fromBufferAttribute(e,h+0),a.fromBufferAttribute(e,h+1),s.fromBufferAttribute(e,h+2),u.subVectors(s,a),d.subVectors(i,a),u.cross(d),r.setXYZ(h+0,u.x,u.y,u.z),r.setXYZ(h+1,u.x,u.y,u.z),r.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,r=t.count;e<r;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),m=0,g=0;for(let _=0,f=c.length;_<f;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*u;for(let p=0;p<u;p++)h[g++]=l[m++]}return new Ie(h,u,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,r=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,r);e.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],m=t(h,r);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let r=this.attributes;for(let c in r){let l=r[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let m=l[d];u.push(m.toJSON(t.data))}u.length>0&&(i[c]=u,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let a=t.morphAttributes;for(let l in a){let u=[],d=a[l];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let l=0,u=s.length;l<u;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mc,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,r){t*=this.stride,r*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[r+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(e,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},cr=new V,Ta=class n{constructor(t,e,r,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=r,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,r=this.data.count;e<r;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix4(t),this.setXYZ(e,cr.x,cr.y,cr.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)cr.fromBufferAttribute(this,e),cr.applyNormalMatrix(t),this.setXYZ(e,cr.x,cr.y,cr.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)cr.fromBufferAttribute(this,e),cr.transformDirection(t),this.setXYZ(e,cr.x,cr.y,cr.z);return this}getComponent(t,e){let r=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(r=Yr(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=ue(r,this.array)),this.data.array[t*this.data.stride+this.offset+e]=r,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yr(e,this.array)),e}setXY(t,e,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=r,this}setXYZ(t,e,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),r=ue(r,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=r,this.data.array[t+2]=i,this}setXYZW(t,e,r,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),r=ue(r,this.array),i=ue(i,this.array),a=ue(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=r,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let r=0;r<this.count;r++){let i=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let r=0;r<this.count;r++){let i=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},N0=new V,Ou=new V,ku=new Ot,Nr=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,r,i){return this.normal.set(t,e,r),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,r){let i=N0.subVectors(r,e).cross(Ou.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,r=!0){let i=t.delta(N0),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/a;return r===!0&&(s<0||s>1)?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return e<0&&r>0||r<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let r=e||ku.getNormalMatrix(t),i=this.coplanarPoint(N0).applyMatrix4(t),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zu=0,Kr=class extends Zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=Yi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Q0,this.blendDst=tc,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let r=t[e];if(r===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector2&&r&&r.isVector2||i&&i.isEuler&&r&&r.isEuler||i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(e){let a=i(t.textures),s=i(t.images);a.length>0&&(r.textures=a),s.length>0&&(r.images=s)}return r}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(r=>new Nr().fromJSON(r))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ft().fromArray(r)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,r=null;if(e!==null){let i=e.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=e[a].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Dn=class extends Kr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ci,ha=new V,Bi=new V,Ii=new V,Pi=new Ft,ua=new Ft,vh=new Wt,as=new V,da=new V,ss=new V,Ml=new Ft,D0=new Ft,Sl=new Ft,ei=class extends ze{constructor(t=new Dn){if(super(),this.isSprite=!0,this.type="Sprite",Ci===void 0){Ci=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Fs(e,5);Ci.setIndex([0,1,2,0,2,3]),Ci.setAttribute("position",new Ta(r,3,0,!1)),Ci.setAttribute("uv",new Ta(r,2,3,!1))}this.geometry=Ci,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bi.setFromMatrixScale(this.matrixWorld),vh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ii.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bi.multiplyScalar(-Ii.z);let r=this.material.rotation,i,a;r!==0&&(a=Math.cos(r),i=Math.sin(r));let s=this.center;os(as.set(-.5,-.5,0),Ii,s,Bi,i,a),os(da.set(.5,-.5,0),Ii,s,Bi,i,a),os(ss.set(.5,.5,0),Ii,s,Bi,i,a),Ml.set(0,0),D0.set(1,0),Sl.set(1,1);let o=t.ray.intersectTriangle(as,da,ss,!1,ha);if(o===null&&(os(da.set(-.5,.5,0),Ii,s,Bi,i,a),D0.set(0,1),o=t.ray.intersectTriangle(as,ss,da,!1,ha),o===null))return;let c=t.ray.origin.distanceTo(ha);c<t.near||c>t.far||e.push({distance:c,point:ha.clone(),uv:gn.getInterpolation(ha,as,da,ss,Ml,D0,Sl,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function os(n,t,e,r,i,a){Pi.subVectors(n,e).addScalar(.5).multiply(r),i!==void 0?(ua.x=a*Pi.x-i*Pi.y,ua.y=i*Pi.x+a*Pi.y):ua.copy(Pi),n.copy(t),n.x+=ua.x,n.y+=ua.y,n.applyMatrix4(vh)}var mn=new V,U0=new V,cs=new V,ls=new V,Ea=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let r=e.dot(this.direction);return r<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,r,i){U0.copy(t).add(e).multiplyScalar(.5),cs.copy(e).sub(t).normalize(),ls.copy(this.origin).sub(U0);let a=t.distanceTo(e)*.5,s=-this.direction.dot(cs),o=ls.dot(this.direction),c=-ls.dot(cs),l=ls.lengthSq(),u=Math.abs(1-s*s),d,h,m,g;if(u>0)if(d=s*c-o,h=s*o-c,g=a*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,m=d*(d+s*h+2*o)+h*(s*d+h+2*c)+l}else h=a,d=Math.max(0,-(s*h+o)),m=-d*d+h*(h+2*c)+l;else h=-a,d=Math.max(0,-(s*h+o)),m=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-s*a+o)),h=d>0?-a:Math.min(Math.max(-a,-c),a),m=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-a,-c),a),m=h*(h+2*c)+l):(d=Math.max(0,-(s*a+o)),h=d>0?a:Math.min(Math.max(-a,-c),a),m=-d*d+h*(h+2*c)+l);else h=s>0?-a:a,d=Math.max(0,-(s*h+o)),m=-d*d+h*(h+2*c)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(U0).addScaledVector(cs,h),m}intersectSphere(t,e){if(t.radius<0)return null;mn.subVectors(t.center,this.origin);let r=mn.dot(this.direction),i=mn.dot(mn)-r*r,a=t.radius*t.radius;if(i>a)return null;let s=Math.sqrt(a-i),o=r-s,c=r+s;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(t.normal)+t.constant)/e;return r>=0?r:null}intersectPlane(t,e){let r=this.distanceToPlane(t);return r===null?null:this.at(r,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let r,i,a,s,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(r=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(r=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),u>=0?(a=(t.min.y-h.y)*u,s=(t.max.y-h.y)*u):(a=(t.max.y-h.y)*u,s=(t.min.y-h.y)*u),r>s||a>i||((a>r||isNaN(r))&&(r=a),(s<i||isNaN(i))&&(i=s),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),r>c||o>i)||((o>r||r!==r)&&(r=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(r>=0?r:i,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,r,i,a){let s=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=t.x-s.x,h=t.y-s.y,m=t.z-s.z,g=e.x-s.x,_=e.y-s.y,f=e.z-s.z,p=r.x-s.x,T=r.y-s.y,R=r.z-s.z,b=Math.abs(c),v=Math.abs(l),M=Math.abs(u),w,y,E,I,L,B,N,A,P,k,z,K;if(b>=v&&b>=M?(E=c,B=d,P=g,K=p,c>=0?(w=l,y=u,I=h,L=m,N=_,A=f,k=T,z=R):(w=u,y=l,I=m,L=h,N=f,A=_,k=R,z=T)):v>=M?(E=l,B=h,P=_,K=T,l>=0?(w=u,y=c,I=m,L=d,N=f,A=g,k=R,z=p):(w=c,y=u,I=d,L=m,N=g,A=f,k=p,z=R)):(E=u,B=m,P=f,K=R,u>=0?(w=c,y=l,I=d,L=h,N=g,A=_,k=p,z=T):(w=l,y=c,I=h,L=d,N=_,A=g,k=T,z=p)),E===0)return null;let O=w/E,q=y/E,X=1/E,ht=I-O*B,ot=L-q*B,kt=N-O*P,Lt=A-q*P,Zt=k-O*K,Q=z-q*K,nt=Zt*Lt-Q*kt,St=ht*Q-ot*Zt,zt=kt*ot-Lt*ht;if(i){if(nt<0||St<0||zt<0)return null}else if((nt<0||St<0||zt<0)&&(nt>0||St>0||zt>0))return null;let vt=nt+St+zt;if(vt===0)return null;let Yt=X*(nt*B+St*P+zt*K);return(vt>0?Yt<0:Yt>0)?null:this.at(Yt/vt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class extends Kr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.combine=eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wl=new Wt,$n=new Ea,hs=new yn,Tl=new V,us=new V,ds=new V,fs=new V,F0=new V,ps=new V,El=new V,ms=new V,jt=class extends ze{constructor(t=new Te,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let i=e[r[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=i.length;a<s;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){let r=this.geometry,i=r.attributes.position,a=r.morphAttributes.position,s=r.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(a&&o){ps.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let u=o[c],d=a[c];u!==0&&(F0.fromBufferAttribute(d,t),s?ps.addScaledVector(F0,u):ps.addScaledVector(F0.sub(e),u))}e.add(ps)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),hs.copy(r.boundingSphere),hs.applyMatrix4(a),$n.copy(t.ray).recast(t.near),!(hs.containsPoint($n.origin)===!1&&($n.intersectSphere(hs,Tl)===null||$n.origin.distanceToSquared(Tl)>(t.far-t.near)**2))&&(wl.copy(a).invert(),$n.copy(t.ray).applyMatrix4(wl),!(r.boundingBox!==null&&$n.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,r){let i,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,h=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,_=h.length;g<_;g++){let f=h[g],p=s[f.materialIndex],T=Math.max(f.start,m.start),R=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let b=T,v=R;b<v;b+=3){let M=o.getX(b),w=o.getX(b+1),y=o.getX(b+2);i=gs(this,p,t,r,l,u,d,M,w,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){let T=o.getX(f),R=o.getX(f+1),b=o.getX(f+2);i=gs(this,s,t,r,l,u,d,T,R,b),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,_=h.length;g<_;g++){let f=h[g],p=s[f.materialIndex],T=Math.max(f.start,m.start),R=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let b=T,v=R;b<v;b+=3){let M=b,w=b+1,y=b+2;i=gs(this,p,t,r,l,u,d,M,w,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){let T=f,R=f+1,b=f+2;i=gs(this,s,t,r,l,u,d,T,R,b),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}};function Vu(n,t,e,r,i,a,s,o){let c;if(t.side===Ge?c=r.intersectTriangle(s,a,i,!0,o):c=r.intersectTriangle(i,a,s,t.side===Vn,o),c===null)return null;ms.copy(o),ms.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ms);return l<e.near||l>e.far?null:{distance:l,point:ms.clone(),object:n}}function gs(n,t,e,r,i,a,s,o,c,l){n.getVertexPosition(o,us),n.getVertexPosition(c,ds),n.getVertexPosition(l,fs);let u=Vu(n,t,e,r,us,ds,fs,El);if(u){let d=new V;gn.getBarycoord(El,us,ds,fs,d),i&&(u.uv=gn.getInterpolatedAttribute(i,o,c,l,d,new Ft)),a&&(u.uv1=gn.getInterpolatedAttribute(a,o,c,l,d,new Ft)),s&&(u.normal=gn.getInterpolatedAttribute(s,o,c,l,d,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new V,materialIndex:0};gn.getNormal(us,ds,fs,h.normal),u.face=h,u.barycoord=d}return u}var Aa=class extends lr{constructor(t=null,e=1,r=1,i,a,s,o,c,l=Se,u=Se,d,h){super(null,s,o,c,l,u,i,a,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ra=class extends Ie{constructor(t,e,r,i=1){super(t,e,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Li=new Wt,Al=new Wt,_s=[],Rl=new $r,Gu=new Wt,fa=new jt,pa=new yn,ri=class extends jt{constructor(t,e,r){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ra(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<r;i++)this.setMatrixAt(i,Gu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $r),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<e;r++)this.getMatrixAt(r,Li),Rl.copy(t.boundingBox).applyMatrix4(Li),this.boundingBox.union(Rl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<e;r++)this.getMatrixAt(r,Li),pa.copy(t.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let r=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=r.length+1,s=t*a+1;for(let o=0;o<r.length;o++)r[o]=i[s+o]}raycast(t,e){let r=this.matrixWorld,i=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(r),t.ray.intersectsSphere(pa)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Li),Al.multiplyMatrices(r,Li),fa.matrixWorld=Al,fa.raycast(t,_s);for(let s=0,o=_s.length;s<o;s++){let c=_s[s];c.instanceId=a,c.object=this,e.push(c)}_s.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let r=e.morphTargetInfluences,i=r.length+1;this.morphTexture===null&&(this.morphTexture=new Aa(new Float32Array(i*this.count),i,this.count,co,Er));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<r.length;l++)s+=r[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=i*t;return a[c]=o,a.set(r,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Kn=new yn,Hu=new Ft(.5,.5),ys=new V,Hi=class{constructor(t=new Nr,e=new Nr,r=new Nr,i=new Nr,a=new Nr,s=new Nr){this.planes=[t,e,r,i,a,s]}set(t,e,r,i,a,s){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(r),o[3].copy(i),o[4].copy(a),o[5].copy(s),this}copy(t){let e=this.planes;for(let r=0;r<6;r++)e[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,e=Dr,r=!1){let i=this.planes,a=t.elements,s=a[0],o=a[1],c=a[2],l=a[3],u=a[4],d=a[5],h=a[6],m=a[7],g=a[8],_=a[9],f=a[10],p=a[11],T=a[12],R=a[13],b=a[14],v=a[15];if(i[0].setComponents(l-s,m-u,p-g,v-T).normalize(),i[1].setComponents(l+s,m+u,p+g,v+T).normalize(),i[2].setComponents(l+o,m+d,p+_,v+R).normalize(),i[3].setComponents(l-o,m-d,p-_,v-R).normalize(),r)i[4].setComponents(c,h,f,b).normalize(),i[5].setComponents(l-c,m-h,p-f,v-b).normalize();else if(i[4].setComponents(l-c,m-h,p-f,v-b).normalize(),e===Dr)i[5].setComponents(l+c,m+h,p+f,v+b).normalize();else if(e===ki)i[5].setComponents(c,h,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){Kn.center.set(0,0,0);let e=Hu.distanceTo(t.center);return Kn.radius=.7071067811865476+e,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){let e=this.planes,r=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let r=0;r<6;r++){let i=e[r];if(ys.x=i.normal.x>0?t.max.x:t.min.x,ys.y=i.normal.y>0?t.max.y:t.min.y,ys.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ys)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fr=class extends Kr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cl=new Wt,W0=new Ea,xs=new yn,bs=new V,Qr=class extends ze{constructor(t=new Te,e=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let r=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,s=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),xs.copy(r.boundingSphere),xs.applyMatrix4(i),xs.radius+=a,t.ray.intersectsSphere(xs)===!1)return;Cl.copy(i).invert(),W0.copy(t.ray).applyMatrix4(Cl);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=r.index,d=r.attributes.position;if(l!==null){let h=Math.max(0,s.start),m=Math.min(l.count,s.start+s.count);for(let g=h,_=m;g<_;g++){let f=l.getX(g);bs.fromBufferAttribute(d,f),Bl(bs,f,c,i,t,e,this)}}else{let h=Math.max(0,s.start),m=Math.min(d.count,s.start+s.count);for(let g=h,_=m;g<_;g++)bs.fromBufferAttribute(d,g),Bl(bs,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let i=e[r[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=i.length;a<s;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Bl(n,t,e,r,i,a,s){let o=W0.distanceSqToPoint(n);if(o<e){let c=new V;W0.closestPointToPoint(n,c),c.applyMatrix4(r);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Ca=class extends lr{constructor(t=[],e=Gn,r,i,a,s,o,c,l,u){super(t,e,r,i,a,s,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Or=class extends lr{constructor(t,e,r,i,a,s,o,c,l){super(t,e,r,i,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var tn=class extends lr{constructor(t,e,r=yr,i,a,s,o=Se,c=Se,l,u=Xr,d=1){if(u!==Xr&&u!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,a,s,o,c,u,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Os=class extends tn{constructor(t,e=yr,r=Gn,i,a,s=Se,o=Se,c,l=Xr){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,r,i,a,s,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ba=class extends lr{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sr=class n extends Te{constructor(t=1,e=1,r=1,i=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:r,widthSegments:i,heightSegments:a,depthSegments:s};let o=this;i=Math.floor(i),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=0,m=0;g("z","y","x",-1,-1,r,e,t,s,a,0),g("z","y","x",1,-1,r,e,-t,s,a,1),g("x","z","y",1,1,t,r,e,i,s,2),g("x","z","y",1,-1,t,r,-e,i,s,3),g("x","y","z",1,-1,t,e,r,i,a,4),g("x","y","z",-1,-1,t,e,-r,i,a,5),this.setIndex(c),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(d,2));function g(_,f,p,T,R,b,v,M,w,y,E){let I=b/w,L=v/y,B=b/2,N=v/2,A=M/2,P=w+1,k=y+1,z=0,K=0,O=new V;for(let q=0;q<k;q++){let X=q*L-N;for(let ht=0;ht<P;ht++){let ot=ht*I-B;O[_]=ot*T,O[f]=X*R,O[p]=A,l.push(O.x,O.y,O.z),O[_]=0,O[f]=0,O[p]=M>0?1:-1,u.push(O.x,O.y,O.z),d.push(ht/w),d.push(1-q/y),z+=1}}for(let q=0;q<y;q++)for(let X=0;X<w;X++){let ht=h+X+P*q,ot=h+X+P*(q+1),kt=h+(X+1)+P*(q+1),Lt=h+(X+1)+P*q;c.push(ht,ot,Lt),c.push(ot,kt,Lt),K+=6}o.addGroup(m,K,E),m+=K,h+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ce=class n extends Te{constructor(t=1,e=1,r=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:r,heightSegments:i};let a=t/2,s=e/2,o=Math.floor(r),c=Math.floor(i),l=o+1,u=c+1,d=t/o,h=e/c,m=[],g=[],_=[],f=[];for(let p=0;p<u;p++){let T=p*h-s;for(let R=0;R<l;R++){let b=R*d-a;g.push(b,-T,0),_.push(0,0,1),f.push(R/o),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<o;T++){let R=T+l*p,b=T+l*(p+1),v=T+1+l*(p+1),M=T+1+l*p;m.push(R,b,M),m.push(b,v,M)}this.setIndex(m),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ni=class n extends Te{constructor(t=1,e=32,r=16,i=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:r,phiStart:i,phiLength:a,thetaStart:s,thetaLength:o},e=Math.max(3,Math.floor(e)),r=Math.max(2,Math.floor(r));let c=Math.min(s+o,Math.PI),l=0,u=[],d=new V,h=new V,m=[],g=[],_=[],f=[];for(let p=0;p<=r;p++){let T=[],R=p/r,b=s+R*o,v=t*Math.cos(b),M=Math.sqrt(t*t-v*v),w=0;p===0&&s===0?w=.5/e:p===r&&c===Math.PI&&(w=-.5/e);for(let y=0;y<=e;y++){let E=y/e,I=i+E*a;d.x=-M*Math.cos(I),d.y=v,d.z=M*Math.sin(I),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),f.push(E+w,1-R),T.push(l++)}u.push(T)}for(let p=0;p<r;p++)for(let T=0;T<e;T++){let R=u[p][T+1],b=u[p][T],v=u[p+1][T],M=u[p+1][T+1];(p!==0||s>0)&&m.push(R,b,M),(p!==r-1||c<Math.PI)&&m.push(b,v,M)}this.setIndex(m),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function oi(n){let t={};for(let e in n){t[e]={};for(let r in n[e]){let i=n[e][r];if(Il(i))i.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][r]=null):t[e][r]=i.clone();else if(Array.isArray(i))if(Il(i[0])){let a=[];for(let s=0,o=i.length;s<o;s++)a[s]=i[s].clone();t[e][r]=a}else t[e][r]=i.slice();else t[e][r]=i}}return t}function sr(n){let t={};for(let e=0;e<n.length;e++){let r=oi(n[e]);for(let i in r)t[i]=r[i]}return t}function Il(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wu(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _c(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Mh={clone:oi,merge:sr},qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Kr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qu,this.fragmentShader=Yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oi(t.uniforms),this.uniformsGroups=Wu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(e.extensions=r),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let r in t.uniforms){let i=t.uniforms[r];switch(this.uniforms[r]={},i.type){case"t":this.uniforms[r].value=e[i.value]||null;break;case"c":this.uniforms[r].value=new Et().setHex(i.value);break;case"v2":this.uniforms[r].value=new Ft().fromArray(i.value);break;case"v3":this.uniforms[r].value=new V().fromArray(i.value);break;case"v4":this.uniforms[r].value=new we().fromArray(i.value);break;case"m3":this.uniforms[r].value=new Ot().fromArray(i.value);break;case"m4":this.uniforms[r].value=new Wt().fromArray(i.value);break;default:this.uniforms[r].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)this.extensions[r]=t.extensions[r];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ks=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Le=class extends Kr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.combine=eo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zs=class extends Kr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vs=class extends Kr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ni(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function O0(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Un=class{constructor(t,e,r,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(r),this.sampleValues=e,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,r=this._cachedIndex,i=e[r],a=e[r-1];r:{t:{let s;e:{n:if(!(t<i)){for(let o=r+2;;){if(i===void 0){if(t<a)break n;return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===o)break;if(a=i,i=e[++r],t<i)break t}s=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(r=2,a=o);for(let c=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===c)break;if(i=a,a=e[--r-1],t>=a)break t}s=r,r=0;break e}break r}for(;r<s;){let o=r+s>>>1;t<e[o]?s=o:r=o+1}if(i=e[r],a=e[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=t*i;for(let s=0;s!==i;++s)e[s]=r[a+s];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gs=class extends Un{constructor(t,e,r,i){super(t,e,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:V0,endingEnd:V0}}intervalChanged_(t,e,r){let i=this.parameterPositions,a=t-2,s=t+1,o=i[a],c=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case G0:a=t,o=2*e-r;break;case H0:a=i.length-2,o=e+i[a]-i[a+1];break;default:a=t,o=r}if(c===void 0)switch(this.getSettings_().endingEnd){case G0:s=t,c=2*r-e;break;case H0:s=1,c=r+i[1]-i[0];break;default:s=t-1,c=e}let l=(r-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-r),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(t,e,r,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,g=(r-e)/(i-e),_=g*g,f=_*g,p=-h*f+2*h*_-h*g,T=(1+h)*f+(-1.5-2*h)*_+(-.5+h)*g+1,R=(-1-m)*f+(1.5+m)*_+.5*g,b=m*f-m*_;for(let v=0;v!==o;++v)a[v]=p*s[u+v]+T*s[l+v]+R*s[c+v]+b*s[d+v];return a}},Hs=class extends Un{constructor(t,e,r,i){super(t,e,r,i)}interpolate_(t,e,r,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(r-e)/(i-e),d=1-u;for(let h=0;h!==o;++h)a[h]=s[l+h]*d+s[c+h]*u;return a}},Ws=class extends Un{constructor(t,e,r,i){super(t,e,r,i)}interpolate_(t){return this.copySampleValue_(t-1)}},qs=class extends Un{interpolate_(t,e,r,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(r-e)/(i-e),_=1-g;for(let f=0;f!==o;++f)a[f]=s[l+f]*_+s[c+f]*g;return a}let h=o*2,m=t-1;for(let g=0;g!==o;++g){let _=s[l+g],f=s[c+g],p=m*h+g*2,T=d[p],R=d[p+1],b=t*h+g*2,v=u[b],M=u[b+1],w=Xu(r,e,T,v,i);a[g]=Sh(w,_,R,M,f)}return a}};function Sh(n,t,e,r,i){let a=1-n;return a*a*a*t+3*a*a*n*e+3*a*n*n*r+n*n*n*i}function ju(n,t,e,r,i){let a=1-n;return 3*a*a*(e-t)+6*a*n*(r-e)+3*n*n*(i-r)}function Xu(n,t,e,r,i){let a=(n-t)/(i-t);for(let s=0;s<8;s++){let o=Sh(a,t,e,r,i)-n;if(Math.abs(o)<1e-10)break;let c=ju(a,t,e,r,i);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-o/c))}return a}var _r=class{constructor(t,e,r,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ni(e,this.TimeBufferType),this.values=Ni(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,r;if(e.toJSON!==this.toJSON)r=e.toJSON(t);else{r={name:t.name,times:Ni(t.times,Array),values:Ni(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(r.interpolation=i),O0(t.settings)&&(r.settings={inTangents:Ni(t.settings.inTangents,Array),outTangents:Ni(t.settings.outTangents,Array)})}return r.type=t.ValueTypeName,r}InterpolantFactoryMethodDiscrete(t){return new Ws(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qs(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ma:e=this.InterpolantFactoryMethodDiscrete;break;case Ls:e=this.InterpolantFactoryMethodLinear;break;case Ss:e=this.InterpolantFactoryMethodSmooth;break;case z0:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return Ut("KeyframeTrack:",r),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return Ss;case this.InterpolantFactoryMethodBezier:return z0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let r=0,i=e.length;r!==i;++r)e[r]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let r=0,i=e.length;r!==i;++r)e[r]*=t;O0(this.settings)&&(Pl(this.settings.inTangents,t),Pl(this.settings.outTangents,t))}return this}trim(t,e){let r=this.times,i=r.length,a=0,s=i-1;for(;a!==i&&r[a]<t;)++a;for(;s!==-1&&r[s]>e;)--s;if(++s,a!==0||s!==i){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=r.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let r=this.times,i=this.values,a=r.length;a===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==a;o++){let c=r[o];if(typeof c=="number"&&isNaN(c)){Dt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(s!==null&&s>c){Dt("KeyframeTrack: Out of order keys.",this,o,c,s),t=!1;break}s=c}if(i!==void 0&&Su(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Dt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===Ss,a=t.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(i)c=!0;else{let d=o*r,h=d-r,m=d+r;for(let g=0;g!==r;++g){let _=e[d+g];if(_!==e[h+g]||_!==e[m+g]){c=!0;break}}}if(c){if(o!==s){t[s]=t[o];let d=o*r,h=s*r;for(let m=0;m!==r;++m)e[h+m]=e[d+m]}++s}}if(a>0){t[s]=t[a];for(let o=a*r,c=s*r,l=0;l!==r;++l)e[c+l]=e[o+l];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*r)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),r=this.constructor,i=new r(this.name,t,e);return i.createInterpolant=this.createInterpolant,O0(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Pl(n,t){for(let e=0,r=n.length;e!==r;e+=2)n[e]*=t}_r.prototype.ValueTypeName="";_r.prototype.TimeBufferType=Float32Array;_r.prototype.ValueBufferType=Float32Array;_r.prototype.DefaultInterpolation=Ls;var Fn=class extends _r{constructor(t,e,r){super(t,e,r)}};Fn.prototype.ValueTypeName="bool";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=ma;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends _r{constructor(t,e,r,i){super(t,e,r,i)}};Ys.prototype.ValueTypeName="color";var js=class extends _r{constructor(t,e,r,i){super(t,e,r,i)}};js.prototype.ValueTypeName="number";var Xs=class extends Un{constructor(t,e,r,i){super(t,e,r,i)}interpolate_(t,e,r,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(r-e)/(i-e),l=t*o;for(let u=l+o;l!==u;l+=4)Pe.slerpFlat(a,0,s,l-o,s,l,c);return a}},Ia=class extends _r{constructor(t,e,r,i){super(t,e,r,i)}InterpolantFactoryMethodLinear(t){return new Xs(this.times,this.values,this.getValueSize(),t)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var On=class extends _r{constructor(t,e,r){super(t,e,r)}};On.prototype.ValueTypeName="string";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=ma;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends _r{constructor(t,e,r,i){super(t,e,r,i)}};Zs.prototype.ValueTypeName="vector";var Js=class{constructor(t,e,r){let i=this,a=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=r,this._abortController=null,this.itemStart=function(u){o++,a===!1&&i.onStart!==void 0&&i.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,i.onProgress!==void 0&&i.onProgress(u,s,o),s===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let m=l[d],g=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wh=new Js,$s=class{constructor(t){this.manager=t!==void 0?t:wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let r=this;return new Promise(function(i,a){r.load(t,i,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$s.DEFAULT_MATERIAL_NAME="__DEFAULT";var kn=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ii=class extends kn{constructor(t,e,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},k0=new Wt,Ll=new V,Nl=new V,Wi=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=fr,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ll),Nl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,r,i){k0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r.setFromProjectionMatrix(k0,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,s=i?i.z/a.x:1,o=i?i.w/a.y:1,c=i?i.x/a.x:0,l=i?i.y/a.y:0;t.coordinateSystem===ki||t.reversedDepth?e.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(k0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vs=new V,Ms=new Pe,qr=new V,Pa=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Dr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vs,Ms,qr),qr.x===1&&qr.y===1&&qr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vs,Ms,qr.set(1,1,1)).invert()}updateWorldMatrix(t,e,r=!1){super.updateWorldMatrix(t,e,r),this.matrixWorld.decompose(vs,Ms,qr),qr.x===1&&qr.y===1&&qr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vs,Ms,qr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pn=new V,Dl=new Ft,Ul=new Ft,Xe=class extends Pa{constructor(t=50,e=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(g0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(g0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,r){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z)}getViewSize(t,e){return this.getViewBounds(t,Dl,Ul),e.subVectors(Ul,Dl)}setViewOffset(t,e,r,i,a,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(g0*.5*this.fov)/this.zoom,r=2*e,i=this.aspect*r,a=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*i/c,e-=s.offsetY*r/l,i*=s.width/c,r*=s.height/l}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},q0=class extends Wi{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,r=ba*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(r!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=r,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},en=class extends kn{constructor(t,e,r=0,i=Math.PI/3,a=0,s=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.distance=r,this.angle=i,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new q0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Y0=class extends Wi{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0}},ar=class extends kn{constructor(t,e,r=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new Y0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},kr=class extends Pa{constructor(t=-1,e=1,r=1,i=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=r,this.bottom=i,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,r,i,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-t,s=r+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},j0=class extends Wi{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zn=class extends kn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new j0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},xn=class extends kn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Di=-90,Ui=1,Ks=class extends ze{constructor(t,e,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(Di,Ui,t,e);i.layers=this.layers,this.add(i);let a=new Xe(Di,Ui,t,e);a.layers=this.layers,this.add(a);let s=new Xe(Di,Ui,t,e);s.layers=this.layers,this.add(s);let o=new Xe(Di,Ui,t,e);o.layers=this.layers,this.add(o);let c=new Xe(Di,Ui,t,e);c.layers=this.layers,this.add(c);let l=new Xe(Di,Ui,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[r,i,a,s,o,c]=e;for(let l of e)this.remove(l);if(t===Dr)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ki)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(r,0,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(r,1,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(r,2,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(r,3,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(r,4,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),r.texture.generateMipmaps=_,t.setRenderTarget(r,5,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,m),t.xr.enabled=g,r.texture.needsPMREMUpdate=!0}},Qs=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var yc="\\[\\]\\.:\\/",Zu=new RegExp("["+yc+"]","g"),xc="[^"+yc+"]",Ju="[^"+yc.replace("\\.","")+"]",$u=/((?:WC+[\/:])*)/.source.replace("WC",xc),Ku=/(WCOD+)?/.source.replace("WCOD",Ju),Qu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),td=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),ed=new RegExp("^"+$u+Ku+Qu+td+"$"),rd=["material","materials","bones","map"],X0=class{constructor(t,e,r){let i=r||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(t,e)}setValue(t,e){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].unbind()}},ve=class n{constructor(t,e,r){this.path=e,this.parsedPath=r||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,r):new n(t,e,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zu,"")}static parseTrackName(t){let e=ed.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=r.nodeName&&r.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=r.nodeName.substring(i+1);rd.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,i),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(e);if(r!==void 0)return r}if(t.children){let r=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===e||o.uuid===e)return o;let c=r(o.children);if(c)return c}return null},i=r(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)t[e++]=r[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,r=e.objectName,i=e.propertyName,a=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let l=e.objectIndex;switch(r){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(l!==void 0){if(t[l]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let s=t[i];if(s===void 0){let l=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=X0;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bg=new Float32Array(1);var Tc=class Tc{constructor(t,e,r,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,r,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let r=0;r<4;r++)this.elements[r]=t[r+e];return this}set(t,e,r,i){let a=this.elements;return a[0]=t,a[2]=e,a[1]=r,a[3]=i,this}};Tc.prototype.isMatrix2=!0;var Z0=Tc;function bc(n,t,e,r){let i=nd(r);switch(e){case fc:return n*t;case co:return n*t/i.components*i.byteLength;case lo:return n*t/i.components*i.byteLength;case Wn:return n*t*2/i.components*i.byteLength;case ho:return n*t*2/i.components*i.byteLength;case pc:return n*t*3/i.components*i.byteLength;case Ar:return n*t*4/i.components*i.byteLength;case uo:return n*t*4/i.components*i.byteLength;case Da:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case po:case go:return Math.max(n,16)*Math.max(t,8)/4;case fo:case mo:return Math.max(n,8)*Math.max(t,8)/2;case _o:case yo:case bo:case vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xo:case ka:case Mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case To:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Co:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Io:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Po:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Do:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fo:case Oo:case ko:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zo:case Vo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case za:case Go:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nd(n){switch(n){case fr:case lc:return{byteLength:1,components:1};case ji:case hc:case ur:return{byteLength:2,components:1};case so:case oo:return{byteLength:2,components:4};case yr:case ao:case Er:return{byteLength:4,components:1};case uc:case dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yh(){let n=null,t=!1,e=null,r=null;function i(a,s){r=n.requestAnimationFrame(i),e(a,s)}return{start:function(){t!==!0&&e!==null&&n!==null&&(r=n.requestAnimationFrame(i),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function ad(n){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<d.length;m++){let g=d[h],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let m=0,g=d.length;m<g;m++){let _=d[m];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(l.buffer,o,c),l.version=o.version}}return{get:i,remove:a,update:s}}var sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,od=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dd=`#ifdef USE_AOMAP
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
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pd=`#ifdef USE_BATCHING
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
#endif`,md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cd=`#define PI 3.141592653589793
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
} // validated`,Bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Id=`vec3 transformedNormal = objectNormal;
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
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nf=`PhysicalMaterial material;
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
#endif`,af=`uniform sampler2D dfgLUT;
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
}`,sf=`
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lf=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_f=`#if defined( USE_POINTS_UV )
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
#endif`,yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`#ifdef USE_MORPHTARGETS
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
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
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
#endif`,If=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Df=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yf=`float getShadowMask() {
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
}`,jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,Zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,$f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cp=`uniform sampler2D t2D;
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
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
}`,pp=`#if DEPTH_PACKING == 3200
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
}`,mp=`#define DISTANCE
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
}`,gp=`#define DISTANCE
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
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
}`,bp=`uniform vec3 diffuse;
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
}`,vp=`#include <common>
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Sp=`#define LAMBERT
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
}`,wp=`#define LAMBERT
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
}`,Tp=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,Ap=`#define NORMAL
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
}`,Rp=`#define NORMAL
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
}`,Cp=`#define PHONG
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
}`,Bp=`#define PHONG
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
}`,Ip=`#define STANDARD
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
}`,Pp=`#define STANDARD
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
}`,Lp=`#define TOON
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
}`,Np=`#define TOON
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
}`,Dp=`uniform float size;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Op=`uniform vec3 color;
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
}`,kp=`uniform float rotation;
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
}`,zp=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:sd,alphahash_pars_fragment:od,alphamap_fragment:cd,alphamap_pars_fragment:ld,alphatest_fragment:hd,alphatest_pars_fragment:ud,aomap_fragment:dd,aomap_pars_fragment:fd,batching_pars_vertex:pd,batching_vertex:md,begin_vertex:gd,beginnormal_vertex:_d,bsdfs:yd,iridescence_fragment:xd,bumpmap_pars_fragment:bd,clipping_planes_fragment:vd,clipping_planes_pars_fragment:Md,clipping_planes_pars_vertex:Sd,clipping_planes_vertex:wd,color_fragment:Td,color_pars_fragment:Ed,color_pars_vertex:Ad,color_vertex:Rd,common:Cd,cube_uv_reflection_fragment:Bd,defaultnormal_vertex:Id,displacementmap_pars_vertex:Pd,displacementmap_vertex:Ld,emissivemap_fragment:Nd,emissivemap_pars_fragment:Dd,colorspace_fragment:Ud,colorspace_pars_fragment:Fd,envmap_fragment:Od,envmap_common_pars_fragment:kd,envmap_pars_fragment:zd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:Kd,envmap_vertex:Gd,fog_vertex:Hd,fog_pars_vertex:Wd,fog_fragment:qd,fog_pars_fragment:Yd,gradientmap_pars_fragment:jd,lightmap_pars_fragment:Xd,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Jd,lights_pars_begin:$d,lights_toon_fragment:Qd,lights_toon_pars_fragment:tf,lights_phong_fragment:ef,lights_phong_pars_fragment:rf,lights_physical_fragment:nf,lights_physical_pars_fragment:af,lights_fragment_begin:sf,lights_fragment_maps:of,lights_fragment_end:cf,lightprobes_pars_fragment:lf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:df,logdepthbuf_vertex:ff,map_fragment:pf,map_pars_fragment:mf,map_particle_fragment:gf,map_particle_pars_fragment:_f,metalnessmap_fragment:yf,metalnessmap_pars_fragment:xf,morphinstance_vertex:bf,morphcolor_vertex:vf,morphnormal_vertex:Mf,morphtarget_pars_vertex:Sf,morphtarget_vertex:wf,normal_fragment_begin:Tf,normal_fragment_maps:Ef,normal_pars_fragment:Af,normal_pars_vertex:Rf,normal_vertex:Cf,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:If,clearcoat_normal_fragment_maps:Pf,clearcoat_pars_fragment:Lf,iridescence_pars_fragment:Nf,opaque_fragment:Df,packing:Uf,premultiplied_alpha_fragment:Ff,project_vertex:Of,dithering_fragment:kf,dithering_pars_fragment:zf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Gf,shadowmap_pars_fragment:Hf,shadowmap_pars_vertex:Wf,shadowmap_vertex:qf,shadowmask_pars_fragment:Yf,skinbase_vertex:jf,skinning_pars_vertex:Xf,skinning_vertex:Zf,skinnormal_vertex:Jf,specularmap_fragment:$f,specularmap_pars_fragment:Kf,tonemapping_fragment:Qf,tonemapping_pars_fragment:tp,transmission_fragment:ep,transmission_pars_fragment:rp,uv_pars_fragment:np,uv_pars_vertex:ip,uv_vertex:ap,worldpos_vertex:sp,background_vert:op,background_frag:cp,backgroundCube_vert:lp,backgroundCube_frag:hp,cube_vert:up,cube_frag:dp,depth_vert:fp,depth_frag:pp,distance_vert:mp,distance_frag:gp,equirect_vert:_p,equirect_frag:yp,linedashed_vert:xp,linedashed_frag:bp,meshbasic_vert:vp,meshbasic_frag:Mp,meshlambert_vert:Sp,meshlambert_frag:wp,meshmatcap_vert:Tp,meshmatcap_frag:Ep,meshnormal_vert:Ap,meshnormal_frag:Rp,meshphong_vert:Cp,meshphong_frag:Bp,meshphysical_vert:Ip,meshphysical_frag:Pp,meshtoon_vert:Lp,meshtoon_frag:Np,points_vert:Dp,points_frag:Up,shadow_vert:Fp,shadow_frag:Op,sprite_vert:kp,sprite_frag:zp},gt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},an={basic:{uniforms:sr([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:sr([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:sr([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:sr([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:sr([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Et(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:sr([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:sr([gt.points,gt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:sr([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:sr([gt.common,gt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:sr([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:sr([gt.sprite,gt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:sr([gt.common,gt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:sr([gt.lights,gt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};an.physical={uniforms:sr([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Yo={r:0,b:0,g:0},Vp=new Wt,jh=new Ot;jh.set(-1,0,0,0,1,0,0,0,1);function Gp(n,t,e,r,i,a){let s=new Et(0),o=i===!0?0:1,c,l,u=null,d=0,h=null;function m(T){let R=T.isScene===!0?T.background:null;if(R&&R.isTexture){let b=T.backgroundBlurriness>0;R=t.get(R,b)}return R}function g(T){let R=!1,b=m(T);b===null?f(s,o):b&&b.isColor&&(f(b,1),R=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(n.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(T,R){let b=m(R);b&&(b.isCubeTexture||b.mapping===La)?(l===void 0&&(l=new jt(new Sr(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:oi(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(R.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(jh),l.material.toneMapped=Qt.getTransfer(b.colorSpace)!==se,(u!==b||d!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new jt(new Ce(2,2),new Ke({name:"BackgroundMaterial",uniforms:oi(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(b.colorSpace)!==se,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,R){T.getRGB(Yo,_c(n)),e.buffers.color.setClear(Yo.r,Yo.g,Yo.b,R,a)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(T,R=1){s.set(T),o=R,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,f(s,o)},render:g,addToRenderList:_,dispose:p}}function Hp(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},i=h(null),a=i,s=!1;function o(L,B,N,A,P){let k=!1,z=d(L,A,N,B);a!==z&&(a=z,l(a.object)),k=m(L,A,N,P),k&&g(L,A,N,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(k||s)&&(s=!1,b(L,B,N,A),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function d(L,B,N,A){let P=A.wireframe===!0,k=r[B.id];k===void 0&&(k={},r[B.id]=k);let z=L.isInstancedMesh===!0?L.id:0,K=k[z];K===void 0&&(K={},k[z]=K);let O=K[N.id];O===void 0&&(O={},K[N.id]=O);let q=O[P];return q===void 0&&(q=h(c()),O[P]=q),q}function h(L){let B=[],N=[],A=[];for(let P=0;P<e;P++)B[P]=0,N[P]=0,A[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:A,object:L,attributes:{},index:null}}function m(L,B,N,A){let P=a.attributes,k=B.attributes,z=0,K=N.getAttributes();for(let O in K)if(K[O].location>=0){let X=P[O],ht=k[O];if(ht===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(ht=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(ht=L.instanceColor)),X===void 0||X.attribute!==ht||ht&&X.data!==ht.data)return!0;z++}return a.attributesNum!==z||a.index!==A}function g(L,B,N,A){let P={},k=B.attributes,z=0,K=N.getAttributes();for(let O in K)if(K[O].location>=0){let X=k[O];X===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(X=L.instanceColor));let ht={};ht.attribute=X,X&&X.data&&(ht.data=X.data),P[O]=ht,z++}a.attributes=P,a.attributesNum=z,a.index=A}function _(){let L=a.newAttributes;for(let B=0,N=L.length;B<N;B++)L[B]=0}function f(L){p(L,0)}function p(L,B){let N=a.newAttributes,A=a.enabledAttributes,P=a.attributeDivisors;N[L]=1,A[L]===0&&(n.enableVertexAttribArray(L),A[L]=1),P[L]!==B&&(n.vertexAttribDivisor(L,B),P[L]=B)}function T(){let L=a.newAttributes,B=a.enabledAttributes;for(let N=0,A=B.length;N<A;N++)B[N]!==L[N]&&(n.disableVertexAttribArray(N),B[N]=0)}function R(L,B,N,A,P,k,z){z===!0?n.vertexAttribIPointer(L,B,N,P,k):n.vertexAttribPointer(L,B,N,A,P,k)}function b(L,B,N,A){_();let P=A.attributes,k=N.getAttributes(),z=B.defaultAttributeValues;for(let K in k){let O=k[K];if(O.location>=0){let q=P[K];if(q===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let X=q.normalized,ht=q.itemSize,ot=t.get(q);if(ot===void 0)continue;let kt=ot.buffer,Lt=ot.type,Zt=ot.bytesPerElement,Q=Lt===n.INT||Lt===n.UNSIGNED_INT||q.gpuType===ao;if(q.isInterleavedBufferAttribute){let nt=q.data,St=nt.stride,zt=q.offset;if(nt.isInstancedInterleavedBuffer){for(let vt=0;vt<O.locationSize;vt++)p(O.location+vt,nt.meshPerAttribute);L.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let vt=0;vt<O.locationSize;vt++)f(O.location+vt);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let vt=0;vt<O.locationSize;vt++)R(O.location+vt,ht/O.locationSize,Lt,X,St*Zt,(zt+ht/O.locationSize*vt)*Zt,Q)}else{if(q.isInstancedBufferAttribute){for(let nt=0;nt<O.locationSize;nt++)p(O.location+nt,q.meshPerAttribute);L.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let nt=0;nt<O.locationSize;nt++)f(O.location+nt);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let nt=0;nt<O.locationSize;nt++)R(O.location+nt,ht/O.locationSize,Lt,X,ht*Zt,ht/O.locationSize*nt*Zt,Q)}}else if(z!==void 0){let X=z[K];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(O.location,X);break;case 3:n.vertexAttrib3fv(O.location,X);break;case 4:n.vertexAttrib4fv(O.location,X);break;default:n.vertexAttrib1fv(O.location,X)}}}}T()}function v(){E();for(let L in r){let B=r[L];for(let N in B){let A=B[N];for(let P in A){let k=A[P];for(let z in k)u(k[z].object),delete k[z];delete A[P]}}delete r[L]}}function M(L){if(r[L.id]===void 0)return;let B=r[L.id];for(let N in B){let A=B[N];for(let P in A){let k=A[P];for(let z in k)u(k[z].object),delete k[z];delete A[P]}}delete r[L.id]}function w(L){for(let B in r){let N=r[B];for(let A in N){let P=N[A];if(P[L.id]===void 0)continue;let k=P[L.id];for(let z in k)u(k[z].object),delete k[z];delete P[L.id]}}}function y(L){for(let B in r){let N=r[B],A=L.isInstancedMesh===!0?L.id:0,P=N[A];if(P!==void 0){for(let k in P){let z=P[k];for(let K in z)u(z[K].object),delete z[K];delete P[k]}delete N[A],Object.keys(N).length===0&&delete r[B]}}}function E(){I(),s=!0,a!==i&&(a=i,l(a.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:I,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:f,disableUnusedAttributes:T}}function Wp(n,t,e){let r;function i(c){r=c}function a(c,l){n.drawArrays(r,c,l),e.update(l,r,1)}function s(c,l,u){u!==0&&(n.drawArraysInstanced(r,c,l,u),e.update(l,r,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,l,0,u);let h=0;for(let m=0;m<u;m++)h+=l[m];e.update(h,r,1)}this.setMode=i,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function qp(n,t,e,r){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(w){return!(w!==Ar&&r.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let y=w===ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==fr&&w!==Er&&!y&&r.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Ut("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:b,maxSamples:v,samples:M}}function Yp(n){let t=this,e=null,r=0,i=!1,a=!1,s=new Nr,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||r!==0||i;return i=h,r=d.length,m},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,m){let g=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,p=n.get(d);if(!i||g===null||g.length===0||a&&!f)a?u(null):l();else{let T=a?0:r,R=T*4,b=p.clippingState||null;c.value=b,b=u(g,h,R,m);for(let v=0;v!==R;++v)b[v]=e[v];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(d,h,m,g){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=c.value,g!==!0||f===null){let p=m+_*4,T=h.matrixWorldInverse;o.getNormalMatrix(T),(f===null||f.length<p)&&(f=new Float32Array(p));for(let R=0,b=m;R!==_;++R,b+=4)s.copy(d[R]).applyMatrix4(T,o),s.normal.toArray(f,b),f[b+3]=s.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}var Ji=4,jp=6,Xp=20,Zp=256,Va=new kr,Th=new Et,Ec=null,Ac=0,Rc=0,Cc=!1,Jp=new V,ci=new V,Xo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,r=.1,i=100,a={}){let{size:s=256,position:o=Jp}=a;Ec=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,r,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Ec,Ac,Rc),this._renderer.xr.enabled=Cc,t.scissorTest=!1,Zi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gn||t.mapping===si?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ec=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=e||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,r={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:ur,format:Ar,colorSpace:ga,depthBuffer:!1},i=Eh(t,e,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(t,e,r);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=$p(a)),this._blurMaterial=Qp(a,t,e),this._ggxMaterial=Kp(a,t,e)}return i}_compileMaterial(t){let e=new jt(new Te,t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,r,i,a){let c=new Xe(90,1,e,r),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,m=d.toneMapping;d.getClearColor(Th),d.toneMapping=hr,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new jt(new Sr,new Re({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,f=_.material,p=!1,T=t.background;T?T.isColor&&(f.color.copy(T),t.background=null,p=!0):(f.color.copy(Th),p=!0);for(let R=0;R<6;R++){let b=R%3;b===0?(c.up.set(0,l[R],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+u[R],a.y,a.z)):b===1?(c.up.set(0,0,l[R]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+u[R],a.z)):(c.up.set(0,l[R],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+u[R]));let v=this._cubeSize;Zi(i,b*v,R>2?v:0,v,v),d.setRenderTarget(i),p&&d.render(_,c),d.render(t,c)}d.toneMapping=m,d.autoClear=h,t.background=T}_textureToCubeUV(t,e){let r=this._renderer,i=t.mapping===Gn||t.mapping===si;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let a=i?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;let o=a.uniforms;o.envMap.value=t;let c=this._cubeSize;Zi(e,0,0,3*c,2*c),r.setRenderTarget(e),r.render(s,Va)}_applyPMREM(t){let e=this._renderer,r=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=r}_applyGGXFilter(t,e,r){let i=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[r];o.material=s;let c=s.uniforms,l=r/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=l*1.25,m=d*h,{_lodMax:g}=this,_=this._sizeLods[r],f=3*_*(r>g-Ji?r-g+Ji:0),p=4*(this._cubeSize-_);c.envMap.value=t.texture,c.roughness.value=m,c.mipInt.value=g-e,Zi(a,f,p,3*_,2*_),i.setRenderTarget(a),i.render(o,Va),c.envMap.value=a.texture,c.roughness.value=0,c.mipInt.value=g-r,Zi(t,f,p,3*_,2*_),i.setRenderTarget(t),i.render(o,Va)}_blur(t,e,r,i){let a=this._pingPongRenderTarget,s=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,r,s),this._blurPass(a,t,r,r,s)}_blurPass(t,e,r,i,a){let s=this._renderer,o=this._blurMaterial,c=this._lodMeshes[i];c.material=o;let l=o.uniforms;l.envMap.value=t.texture,l.sigma.value=a,l.mipInt.value=this._lodMax-r;let u=this._sizeLods[i],d=3*u*(i>this._lodMax-Ji?i-this._lodMax+Ji:0),h=4*(this._cubeSize-u);Zi(e,d,h,3*u,2*u),s.setRenderTarget(e),s.render(c,Va)}};function $p(n){let t=[],e=[],r=n,i=n-Ji+1+jp;for(let a=0;a<i;a++){let s=Math.pow(2,r);t.push(s);let o=1/(s-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,h=6,m=3,g=new Float32Array(m*h*d),_=new Float32Array(m*h*d);for(let p=0;p<d;p++){let T=p%3*2/3-1,R=p>2?0:-1,b=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];g.set(b,m*h*p);for(let v=0;v<h;v++){let M=u[v*2]*2-1,w=u[v*2+1]*2-1;p===0?ci.set(1,w,M):p===1?ci.set(-M,1,-w):p===2?ci.set(-M,w,1):p===3?ci.set(-1,w,-M):p===4?ci.set(-M,-1,w):ci.set(M,w,-1),ci.toArray(_,(p*h+v)*m)}}let f=new Te;f.setAttribute("position",new Ie(g,m)),f.setAttribute("outputDirection",new Ie(_,m)),e.push(new jt(f,null)),r>Ji&&r--}return{lodMeshes:e,sizeLods:t}}function Eh(n,t,e){let r=new Ze(n,t,e);return r.texture.mapping=La,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Zi(n,t,e,r,i){n.viewport.set(t,e,r,i),n.scissor.set(t,e,r,i)}function Kp(n,t,e){return new Ke({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Zp,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Qp(n,t,e){return new Ke({name:"SphericalGaussianBlur",defines:{SAMPLES:Xp,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Ah(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Rh(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Jo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Zo=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let r={width:t,height:t,depth:1},i=[r,r,r,r,r,r];this.texture=new Ca(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Sr(5,5,5),a=new Ke({name:"CubemapFromEquirect",uniforms:oi(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Ge,blending:rn});a.uniforms.tEquirect.value=e;let s=new jt(i,a),o=e.minFilter;return e.minFilter===Tr&&(e.minFilter=$e),new Ks(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e=!0,r=!0,i=!0){let a=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,r,i);t.setRenderTarget(a)}};function tm(n){let t=new WeakMap,e=new WeakMap,r=null;function i(h,m=!1){return h==null?null:m?s(h):a(h)}function a(h){if(h&&h.isTexture){let m=h.mapping;if(m===ro||m===no)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new Zo(g.height);return _.fromEquirectangularTexture(n,h),t.set(h,_),h.addEventListener("dispose",l),o(_.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture){let m=h.mapping,g=m===ro||m===no,_=m===Gn||m===si;if(g||_){let f=e.get(h),p=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return r===null&&(r=new Xo(n)),f=g?r.fromEquirectangular(h,f):r.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),f.texture;if(f!==void 0)return f.texture;{let T=h.image;return g&&T&&T.height>0||_&&T&&c(T)?(r===null&&(r=new Xo(n)),f=g?r.fromEquirectangular(h):r.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,m){return m===ro?h.mapping=Gn:m===no&&(h.mapping=si),h}function c(h){let m=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&m++;return m===g}function l(h){let m=h.target;m.removeEventListener("dispose",l);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function em(n){let t={};function e(r){if(t[r]!==void 0)return t[r];let i=n.getExtension(r);return t[r]=i,i}return{has:function(r){return e(r)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(r){let i=e(r);return i===null&&Qn("WebGLRenderer: "+r+" extension not supported."),i}}}function rm(n,t,e,r){let i={},a=new WeakMap;function s(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",s),delete i[h.id];let m=a.get(h);m&&(t.remove(m),a.delete(h)),r.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return i[h.id]===!0||(h.addEventListener("dispose",s),i[h.id]=!0,e.memory.geometries++),h}function c(d){let h=d.attributes;for(let m in h)t.update(h[m],n.ARRAY_BUFFER)}function l(d){let h=[],m=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(m!==null){let T=m.array;_=m.version;for(let R=0,b=T.length;R<b;R+=3){let v=T[R+0],M=T[R+1],w=T[R+2];h.push(v,M,M,w,w,v)}}else{let T=g.array;_=g.version;for(let R=0,b=T.length/3-1;R<b;R+=3){let v=R+0,M=R+1,w=R+2;h.push(v,M,M,w,w,v)}}let f=new(g.count>=65535?wa:Sa)(h,1);f.version=_;let p=a.get(d);p&&t.remove(p),a.set(d,f)}function u(d){let h=a.get(d);if(h){let m=d.index;m!==null&&h.version<m.version&&l(d)}else l(d);return a.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function nm(n,t,e){let r;function i(d){r=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function c(d,h){n.drawElements(r,h,a,d*s),e.update(h,r,1)}function l(d,h,m){m!==0&&(n.drawElementsInstanced(r,h,a,d*s,m),e.update(h,r,m))}function u(d,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,h,0,a,d,0,m);let _=0;for(let f=0;f<m;f++)_+=h[f];e.update(_,r,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function im(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,s,o){switch(e.calls++,s){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:Dt("WebGLInfo: Unknown draw mode:",s);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:r}}function am(n,t,e){let r=new WeakMap,i=new we;function a(s,o,c){let l=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=r.get(o);if(h===void 0||h.count!==d){let E=function(){w.dispose(),r.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],R=0;m===!0&&(R=1),g===!0&&(R=2),_===!0&&(R=3);let b=o.attributes.position.count*R,v=1;b>t.maxTextureSize&&(v=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*v*4*d),w=new va(M,b,v,d);w.type=Er,w.needsUpdate=!0;let y=R*4;for(let I=0;I<d;I++){let L=f[I],B=p[I],N=T[I],A=b*v*4*I;for(let P=0;P<L.count;P++){let k=P*y;m===!0&&(i.fromBufferAttribute(L,P),M[A+k+0]=i.x,M[A+k+1]=i.y,M[A+k+2]=i.z,M[A+k+3]=0),g===!0&&(i.fromBufferAttribute(B,P),M[A+k+4]=i.x,M[A+k+5]=i.y,M[A+k+6]=i.z,M[A+k+7]=0),_===!0&&(i.fromBufferAttribute(N,P),M[A+k+8]=i.x,M[A+k+9]=i.y,M[A+k+10]=i.z,M[A+k+11]=N.itemSize===4?i.w:1)}}h={count:d,texture:w,size:new Ft(b,v)},r.set(o,h),o.addEventListener("dispose",E)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function sm(n,t,e,r,i){let a=new WeakMap;function s(l){let u=i.render.frame,d=l.geometry,h=t.get(l,d);if(a.get(h)!==u&&(t.update(h),a.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;a.get(m)!==u&&(m.update(),a.set(m,u))}return h}function o(){a=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),r.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:s,dispose:o}}var om={[ec]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[sc]:"AGX_TONE_MAPPING",[oc]:"NEUTRAL_TONE_MAPPING",[ac]:"CUSTOM_TONE_MAPPING"};function cm(n,t,e,r,i,a){let s=new Ze(t,e,{type:n,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new Te;l.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ke([0,2,0,0,2,0],2));let u=new ks({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new jt(l,u),h=new kr(-1,1,1,-1,0,1),m=null,g=null,_=!1,f,p=null,T=[],R=!1;this.setSize=function(b,v){s.setSize(b,v),o!==null&&o.setSize(b,v),c!==null&&c.setSize(b,v);for(let M=0;M<T.length;M++){let w=T[M];w.setSize&&w.setSize(b,v)}},this.setEffects=function(b){T=b,R=T.length>0&&T[0].isRenderPass===!0;let v=s.width,M=s.height;T.length>0&&o===null&&(o=new Ze(v,M,{type:ur,depthBuffer:!1,stencilBuffer:!1}),c=new Ze(v,M,{type:ur,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<T.length;w++){let y=T[w];y.setSize&&y.setSize(v,M)}},this.begin=function(b,v){if(_||b.toneMapping===hr&&T.length===0)return!1;if(p=v,v!==null){let M=v.width,w=v.height;(s.width!==M||s.height!==w)&&this.setSize(M,w)}return R===!1&&b.setRenderTarget(s),f=b.toneMapping,b.toneMapping=hr,!0},this.hasRenderPass=function(){return R},this.end=function(b,v){b.toneMapping=f,_=!0;let M=s,w=o;for(let y=0;y<T.length;y++){let E=T[y];E.enabled!==!1&&(E.render(b,w,M,v),E.needsSwap!==!1&&(M=w,w=w===o?c:o))}if(m!==b.outputColorSpace||g!==b.toneMapping){m=b.outputColorSpace,g=b.toneMapping,u.defines={},Qt.getTransfer(m)===se&&(u.defines.SRGB_TRANSFER="");let y=om[g];y&&(u.defines[y]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(p),b.render(d,h),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Xh=new lr,Pc=new tn(1,1),Zh=new va,Jh=new Us,$h=new Ca,Ch=[],Bh=[],Ih=new Float32Array(16),Ph=new Float32Array(9),Lh=new Float32Array(4);function Qi(n,t,e){let r=n[0];if(r<=0||r>0)return n;let i=t*e,a=Ch[i];if(a===void 0&&(a=new Float32Array(i),Ch[i]=a),t!==0){r.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=e,n[s].toArray(a,o)}return a}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,r=n.length;e<r;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,r=t.length;e<r;e++)n[e]=t[e]}function $o(n,t){let e=Bh[t];e===void 0&&(e=new Int32Array(t),Bh[t]=e);for(let r=0;r!==t;++r)e[r]=n.allocateTextureUnit();return e}function lm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function dm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function fm(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,r))return;Lh.set(r),n.uniformMatrix2fv(this.addr,!1,Lh),We(e,r)}}function pm(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,r))return;Ph.set(r),n.uniformMatrix3fv(this.addr,!1,Ph),We(e,r)}}function mm(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,r))return;Ih.set(r),n.uniformMatrix4fv(this.addr,!1,Ih),We(e,r)}}function gm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _m(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function ym(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function xm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function bm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function vm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function Mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function Sm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function wm(n,t,e){let r=this.cache,i=e.allocateTextureUnit();r[0]!==i&&(n.uniform1i(this.addr,i),r[0]=i);let a;this.type===n.SAMPLER_2D_SHADOW?(Pc.compareFunction=e.isReversedDepthBuffer()?qo:Wo,a=Pc):a=Xh,e.setTexture2D(t||a,i)}function Tm(n,t,e){let r=this.cache,i=e.allocateTextureUnit();r[0]!==i&&(n.uniform1i(this.addr,i),r[0]=i),e.setTexture3D(t||Jh,i)}function Em(n,t,e){let r=this.cache,i=e.allocateTextureUnit();r[0]!==i&&(n.uniform1i(this.addr,i),r[0]=i),e.setTextureCube(t||$h,i)}function Am(n,t,e){let r=this.cache,i=e.allocateTextureUnit();r[0]!==i&&(n.uniform1i(this.addr,i),r[0]=i),e.setTexture2DArray(t||Zh,i)}function Rm(n){switch(n){case 5126:return lm;case 35664:return hm;case 35665:return um;case 35666:return dm;case 35674:return fm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return _m;case 35668:case 35672:return ym;case 35669:case 35673:return xm;case 5125:return bm;case 36294:return vm;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Am}}function Cm(n,t){n.uniform1fv(this.addr,t)}function Bm(n,t){let e=Qi(t,this.size,2);n.uniform2fv(this.addr,e)}function Im(n,t){let e=Qi(t,this.size,3);n.uniform3fv(this.addr,e)}function Pm(n,t){let e=Qi(t,this.size,4);n.uniform4fv(this.addr,e)}function Lm(n,t){let e=Qi(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Nm(n,t){let e=Qi(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Dm(n,t){let e=Qi(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Um(n,t){n.uniform1iv(this.addr,t)}function Fm(n,t){n.uniform2iv(this.addr,t)}function Om(n,t){n.uniform3iv(this.addr,t)}function km(n,t){n.uniform4iv(this.addr,t)}function zm(n,t){n.uniform1uiv(this.addr,t)}function Vm(n,t){n.uniform2uiv(this.addr,t)}function Gm(n,t){n.uniform3uiv(this.addr,t)}function Hm(n,t){n.uniform4uiv(this.addr,t)}function Wm(n,t,e){let r=this.cache,i=t.length,a=$o(e,i);He(r,a)||(n.uniform1iv(this.addr,a),We(r,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=Pc:s=Xh;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||s,a[o])}function qm(n,t,e){let r=this.cache,i=t.length,a=$o(e,i);He(r,a)||(n.uniform1iv(this.addr,a),We(r,a));for(let s=0;s!==i;++s)e.setTexture3D(t[s]||Jh,a[s])}function Ym(n,t,e){let r=this.cache,i=t.length,a=$o(e,i);He(r,a)||(n.uniform1iv(this.addr,a),We(r,a));for(let s=0;s!==i;++s)e.setTextureCube(t[s]||$h,a[s])}function jm(n,t,e){let r=this.cache,i=t.length,a=$o(e,i);He(r,a)||(n.uniform1iv(this.addr,a),We(r,a));for(let s=0;s!==i;++s)e.setTexture2DArray(t[s]||Zh,a[s])}function Xm(n){switch(n){case 5126:return Cm;case 35664:return Bm;case 35665:return Im;case 35666:return Pm;case 35674:return Lm;case 35675:return Nm;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return km;case 5125:return zm;case 36294:return Vm;case 36295:return Gm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return jm}}var Lc=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.setValue=Rm(e.type)}},Nc=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xm(e.type)}},Dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,r){let i=this.seq;for(let a=0,s=i.length;a!==s;++a){let o=i[a];o.setValue(t,e[o.id],r)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function Nh(n,t){n.seq.push(t),n.map[t.id]=t}function Zm(n,t,e){let r=n.name,i=r.length;for(Bc.lastIndex=0;;){let a=Bc.exec(r),s=Bc.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===i){Nh(e,l===void 0?new Lc(o,n,t):new Nc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Dc(o),Nh(e,d)),e=d}}}var $i=class{constructor(t,e){this.seq=[],this.map={};let r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){let o=t.getActiveUniform(e,s),c=t.getUniformLocation(e,o.name);Zm(o,c,this)}let i=[],a=[];for(let s of this.seq)s.type===t.SAMPLER_2D_SHADOW||s.type===t.SAMPLER_CUBE_SHADOW||s.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(s):a.push(s);i.length>0&&(this.seq=i.concat(a))}setValue(t,e,r,i){let a=this.map[e];a!==void 0&&a.setValue(t,r,i)}setOptional(t,e,r){let i=e[r];i!==void 0&&this.setValue(t,r,i)}static upload(t,e,r,i){for(let a=0,s=e.length;a!==s;++a){let o=e[a],c=r[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let r=[];for(let i=0,a=t.length;i!==a;++i){let s=t[i];s.id in e&&r.push(s)}return r}};function Dh(n,t,e){let r=n.createShader(t);return n.shaderSource(r,e),n.compileShader(r),r}var Jm=37297,$m=0;function Km(n,t){let e=n.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let s=i;s<a;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${e[s]}`)}return r.join(`
`)}var Uh=new Ot;function Qm(n){Qt._getMatrix(Uh,Qt.workingColorSpace,n);let t=`mat3( ${Uh.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case _a:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Fh(n,t,e){let r=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+Km(n.getShaderSource(t),o)}else return a}function t1(n,t){let e=Qm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var e1={[ec]:"Linear",[rc]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[sc]:"AgX",[oc]:"Neutral",[ac]:"Custom"};function r1(n,t){let e=e1[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jo=new V;function n1(){Qt.getLuminanceCoefficients(jo);let n=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function a1(n){let t=[];for(let e in n){let r=n[e];r!==!1&&t.push("#define "+e+" "+r)}return t.join(`
`)}function s1(n,t){let e={},r=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let a=n.getActiveAttrib(t,i),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[s]={type:a.type,location:n.getAttribLocation(t,s),locationSize:o}}return e}function Ha(n){return n!==""}function Oh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(n){return n.replace(o1,l1)}var c1=new Map;function l1(n,t){let e=qt[t];if(e===void 0){let r=c1.get(t);if(r!==void 0)e=qt[r],Ut('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Uc(e)}var h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(n){return n.replace(h1,u1)}function u1(n,t,e,r){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Vh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var d1={[bn]:"SHADOWMAP_TYPE_PCF",[qi]:"SHADOWMAP_TYPE_VSM"};function f1(n){return d1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p1={[Gn]:"ENVMAP_TYPE_CUBE",[si]:"ENVMAP_TYPE_CUBE",[La]:"ENVMAP_TYPE_CUBE_UV"};function m1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":p1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var g1={[si]:"ENVMAP_MODE_REFRACTION"};function _1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":g1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y1={[eo]:"ENVMAP_BLENDING_MULTIPLY",[ih]:"ENVMAP_BLENDING_MIX",[ah]:"ENVMAP_BLENDING_ADD"};function x1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":y1[n.combine]||"ENVMAP_BLENDING_NONE"}function b1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:r,maxMip:e}}function v1(n,t,e,r){let i=n.getContext(),a=e.defines,s=e.vertexShader,o=e.fragmentShader,c=f1(e),l=m1(e),u=_1(e),d=x1(e),h=b1(e),m=i1(e),g=a1(a),_=i.createProgram(),f,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ha).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ha).join(`
`),p.length>0&&(p+=`
`)):(f=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),p=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hr?"#define TONE_MAPPING":"",e.toneMapping!==hr?qt.tonemapping_pars_fragment:"",e.toneMapping!==hr?r1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,t1("linearToOutputTexel",e.outputColorSpace),n1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),s=Uc(s),s=Oh(s,e),s=kh(s,e),o=Uc(o),o=Oh(o,e),o=kh(o,e),s=zh(s),o=zh(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",e.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=T+f+s,b=T+p+o,v=Dh(i,i.VERTEX_SHADER,R),M=Dh(i,i.FRAGMENT_SHADER,b);i.attachShader(_,v),i.attachShader(_,M),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(L){if(n.debug.checkShaderErrors){let B=i.getProgramInfoLog(_)||"",N=i.getShaderInfoLog(v)||"",A=i.getShaderInfoLog(M)||"",P=B.trim(),k=N.trim(),z=A.trim(),K=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,_,v,M);else{let q=Fh(i,v,"vertex"),X=Fh(i,M,"fragment");Dt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+q+`
`+X)}else P!==""?Ut("WebGLProgram: Program Info Log:",P):(k===""||z==="")&&(O=!1);O&&(L.diagnostics={runnable:K,programLog:P,vertexShader:{log:k,prefix:f},fragmentShader:{log:z,prefix:p}})}i.deleteShader(v),i.deleteShader(M),y=new $i(i,_),E=s1(i,_)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(_,Jm)),I},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$m++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=M,this}var M1=0,Fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,r){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(r)===!1&&(i.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let r of e)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,r=e.get(t);return r===void 0&&(r=new Set,e.set(t,r)),r}_getShaderStage(t){let e=this.shaderCache,r=e.get(t);return r===void 0&&(r=new Oc(t),e.set(t,r)),r}},Oc=class{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}};function S1(n){return n===Wn||n===ka||n===za}function w1(n,t,e,r,i,a){let s=new Ma,o=new Fc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,h=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function _(y,E,I,L,B,N){let A=L.fog,P=B.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,K=t.get(y.envMap||k,z),O=K&&K.mapping===La?K.image.height:null,q=m[y.type];y.precision!==null&&(h=r.getMaxPrecision(y.precision),h!==y.precision&&Ut("WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));let X=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ht=X!==void 0?X.length:0,ot=0;P.morphAttributes.position!==void 0&&(ot=1),P.morphAttributes.normal!==void 0&&(ot=2),P.morphAttributes.color!==void 0&&(ot=3);let kt,Lt,Zt,Q;if(q){let ge=an[q];kt=ge.vertexShader,Lt=ge.fragmentShader}else{kt=y.vertexShader,Lt=y.fragmentShader;let ge=o.getVertexShaderStage(y),ie=o.getFragmentShaderStage(y);o.update(y,ge,ie),Zt=ge.id,Q=ie.id}let nt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),zt=B.isInstancedMesh===!0,vt=B.isBatchedMesh===!0,Yt=!!y.map,Ve=!!y.matcap,Jt=!!K,re=!!y.aoMap,me=!!y.lightMap,Kt=!!y.bumpMap&&y.wireframe===!1,Me=!!y.normalMap,Ye=!!y.displacementMap,dr=!!y.emissiveMap,Ae=!!y.metalnessMap,De=!!y.roughnessMap,F=y.anisotropy>0,er=y.clearcoat>0,oe=y.dispersion>0,C=y.retroreflectivity>0,x=y.iridescence>0,G=y.sheen>0,Y=y.transmission>0,$=F&&!!y.anisotropyMap,ct=er&&!!y.clearcoatMap,lt=er&&!!y.clearcoatNormalMap,tt=er&&!!y.clearcoatRoughnessMap,rt=x&&!!y.iridescenceMap,ut=x&&!!y.iridescenceThicknessMap,Bt=G&&!!y.sheenColorMap,mt=G&&!!y.sheenRoughnessMap,dt=!!y.specularMap,It=!!y.specularColorMap,Nt=!!y.specularIntensityMap,Gt=Y&&!!y.transmissionMap,U=Y&&!!y.thicknessMap,ft=!!y.gradientMap,et=!!y.alphaMap,pt=y.alphaTest>0,xt=!!y.alphaHash,at=!!y.extensions,Pt=hr;y.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Pt=n.toneMapping);let At={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:kt,fragmentShader:Lt,defines:y.defines,customVertexShaderID:Zt,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:vt,batchingColor:vt&&B._colorsTexture!==null,instancing:zt,instancingColor:zt&&B.instanceColor!==null,instancingMorph:zt&&B.morphTexture!==null,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Yt,matcap:Ve,envMap:Jt,envMapMode:Jt&&K.mapping,envMapCubeUVHeight:O,aoMap:re,lightMap:me,bumpMap:Kt,normalMap:Me,displacementMap:Ye,emissiveMap:dr,normalMapObjectSpace:Me&&y.normalMapType===ch,normalMapTangentSpace:Me&&y.normalMapType===Ho,packedNormalMap:Me&&y.normalMapType===Ho&&S1(y.normalMap.format),metalnessMap:Ae,roughnessMap:De,anisotropy:F,anisotropyMap:$,clearcoat:er,clearcoatMap:ct,clearcoatNormalMap:lt,clearcoatRoughnessMap:tt,dispersion:oe,retroreflection:C,iridescence:x,iridescenceMap:rt,iridescenceThicknessMap:ut,sheen:G,sheenColorMap:Bt,sheenRoughnessMap:mt,specularMap:dt,specularColorMap:It,specularIntensityMap:Nt,transmission:Y,transmissionMap:Gt,thicknessMap:U,gradientMap:ft,opaque:y.transparent===!1&&y.blending===Yi&&y.alphaToCoverage===!1,alphaMap:et,alphaTest:pt,alphaHash:xt,combine:y.combine,mapUv:Yt&&g(y.map.channel),aoMapUv:re&&g(y.aoMap.channel),lightMapUv:me&&g(y.lightMap.channel),bumpMapUv:Kt&&g(y.bumpMap.channel),normalMapUv:Me&&g(y.normalMap.channel),displacementMapUv:Ye&&g(y.displacementMap.channel),emissiveMapUv:dr&&g(y.emissiveMap.channel),metalnessMapUv:Ae&&g(y.metalnessMap.channel),roughnessMapUv:De&&g(y.roughnessMap.channel),anisotropyMapUv:$&&g(y.anisotropyMap.channel),clearcoatMapUv:ct&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:mt&&g(y.sheenRoughnessMap.channel),specularMapUv:dt&&g(y.specularMap.channel),specularColorMapUv:It&&g(y.specularColorMap.channel),specularIntensityMapUv:Nt&&g(y.specularIntensityMap.channel),transmissionMapUv:Gt&&g(y.transmissionMap.channel),thicknessMapUv:U&&g(y.thicknessMap.channel),alphaMapUv:et&&g(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Me||F),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!P.attributes.uv&&(Yt||et),fog:!!A,useFog:y.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&Me===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:ot,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pt,decodeVideoTexture:Yt&&y.map.isVideoTexture===!0&&Qt.getTransfer(y.map.colorSpace)===se,decodeVideoTextureEmissive:dr&&y.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(y.emissiveMap.colorSpace)===se,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===wr,flipSided:y.side===Ge,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:at&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&y.extensions.multiDraw===!0||vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function f(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)E.push(I),E.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(p(E,y),T(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function p(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function T(y,E){s.disableAll(),E.instancing&&s.enable(0),E.instancingColor&&s.enable(1),E.instancingMorph&&s.enable(2),E.matcap&&s.enable(3),E.envMap&&s.enable(4),E.normalMapObjectSpace&&s.enable(5),E.normalMapTangentSpace&&s.enable(6),E.clearcoat&&s.enable(7),E.iridescence&&s.enable(8),E.alphaTest&&s.enable(9),E.vertexColors&&s.enable(10),E.vertexAlphas&&s.enable(11),E.vertexUv1s&&s.enable(12),E.vertexUv2s&&s.enable(13),E.vertexUv3s&&s.enable(14),E.vertexTangents&&s.enable(15),E.anisotropy&&s.enable(16),E.alphaHash&&s.enable(17),E.batching&&s.enable(18),E.dispersion&&s.enable(19),E.retroreflection&&s.enable(24),E.batchingColor&&s.enable(20),E.gradientMap&&s.enable(21),E.packedNormalMap&&s.enable(22),E.vertexNormals&&s.enable(23),y.push(s.mask),s.disableAll(),E.fog&&s.enable(0),E.useFog&&s.enable(1),E.flatShading&&s.enable(2),E.logarithmicDepthBuffer&&s.enable(3),E.reversedDepthBuffer&&s.enable(4),E.skinning&&s.enable(5),E.morphTargets&&s.enable(6),E.morphNormals&&s.enable(7),E.morphColors&&s.enable(8),E.premultipliedAlpha&&s.enable(9),E.shadowMapEnabled&&s.enable(10),E.doubleSided&&s.enable(11),E.flipSided&&s.enable(12),E.useDepthPacking&&s.enable(13),E.dithering&&s.enable(14),E.transmission&&s.enable(15),E.sheen&&s.enable(16),E.opaque&&s.enable(17),E.pointsUvs&&s.enable(18),E.decodeVideoTexture&&s.enable(19),E.decodeVideoTextureEmissive&&s.enable(20),E.alphaToCoverage&&s.enable(21),E.numLightProbeGrids>0&&s.enable(22),E.hasPositionAttribute&&s.enable(23),y.push(s.mask)}function R(y){let E=m[y.type],I;if(E){let L=an[E];I=Mh.clone(L.uniforms)}else I=y.uniforms;return I}function b(y,E){let I=u.get(E);return I!==void 0?++I.usedTimes:(I=new v1(n,E,y,i),l.push(I),u.set(E,I)),I}function v(y){if(--y.usedTimes===0){let E=l.indexOf(y);l[E]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:R,acquireProgram:b,releaseProgram:v,releaseShaderCache:M,programs:l,dispose:w}}function T1(){let n=new WeakMap;function t(s){return n.has(s)}function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function r(s){n.delete(s)}function i(s,o,c){n.get(s)[o]=c}function a(){n=new WeakMap}return{has:t,get:e,remove:r,update:i,dispose:a}}function E1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Gh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hh(){let n=[],t=0,e=[],r=[],i=[];function a(){t=0,e.length=0,r.length=0,i.length=0}function s(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,g,_,f,p){let T=n[t];return T===void 0?(T={id:h.id,object:h,geometry:m,material:g,materialVariant:s(h),groupOrder:_,renderOrder:h.renderOrder,z:f,group:p},n[t]=T):(T.id=h.id,T.object=h,T.geometry=m,T.material=g,T.materialVariant=s(h),T.groupOrder=_,T.renderOrder=h.renderOrder,T.z=f,T.group=p),t++,T}function c(h,m,g,_,f,p,T){T.reversedDepth===!0&&(f=-f);let R=o(h,m,g,_,f,p);g.transmission>0?r.push(R):g.transparent===!0?i.push(R):e.push(R)}function l(h,m,g,_,f,p){let T=o(h,m,g,_,f,p);g.transmission>0?r.unshift(T):g.transparent===!0?i.unshift(T):e.unshift(T)}function u(h,m){e.length>1&&e.sort(h||E1),r.length>1&&r.sort(m||Gh),i.length>1&&i.sort(m||Gh)}function d(){for(let h=t,m=n.length;h<m;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function A1(){let n=new WeakMap;function t(r,i){let a=n.get(r),s;return a===void 0?(s=new Hh,n.set(r,[s])):i>=a.length?(s=new Hh,a.push(s)):s=a[i],s}function e(){n=new WeakMap}return{get:t,dispose:e}}function R1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Et};break;case"SpotLight":e={position:new V,direction:new V,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function C1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var B1=0;function I1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function P1(n){let t=new R1,e=C1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new V);let i=new V,a=new Wt,s=new Wt;function o(l){let u=0,d=0,h=0;for(let B=0;B<9;B++)r.probe[B].set(0,0,0);let m=0,g=0,_=0,f=0,p=0,T=0,R=0,b=0,v=0,M=0,w=0,y=0,E=0,I=0;l.sort(I1);for(let B=0,N=l.length;B<N;B++){let A=l[B],P=A.color,k=A.intensity,z=A.distance,K=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Wn?K=A.shadow.map.texture:K=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=P.r*k,d+=P.g*k,h+=P.b*k;else if(A.isLightProbe){for(let O=0;O<9;O++)r.probe[O].addScaledVector(A.sh.coefficients[O],k);I++}else if(A.isSunLight){let O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,X=e.get(A);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),r.sunShadow[g]=X,r.sunShadowMap[g]=K;let ht=q.getViewportCount();for(let ot=0;ot<ht;ot++)r.sunShadowMatrix[_+ot]=q.getMatrix(ot),r.sunShadowCascade[_+ot]=q._cascadeData[ot];_+=ht,g++}r.sun[m]=O,m++}else if(A.isDirectionalLight){let O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,X=e.get(A);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,r.directionalShadow[f]=X,r.directionalShadowMap[f]=K,r.directionalShadowMatrix[f]=A.shadow.matrix,v++}r.directional[f]=O,f++}else if(A.isSpotLight){let O=t.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(P).multiplyScalar(k),O.distance=z,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,r.spot[T]=O;let q=A.shadow;if(A.map&&(r.spotLightMap[y]=A.map,y++,q.updateMatrices(A),A.castShadow&&E++),r.spotLightMatrix[T]=q.matrix,A.castShadow){let X=e.get(A);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,r.spotShadow[T]=X,r.spotShadowMap[T]=K,w++}T++}else if(A.isRectAreaLight){let O=t.get(A);O.color.copy(P).multiplyScalar(k),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),r.rectArea[R]=O,R++}else if(A.isPointLight){let O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){let q=A.shadow,X=e.get(A);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,X.shadowCameraNear=q.camera.near,X.shadowCameraFar=q.camera.far,r.pointShadow[p]=X,r.pointShadowMap[p]=K,r.pointShadowMatrix[p]=A.shadow.matrix,M++}r.point[p]=O,p++}else if(A.isHemisphereLight){let O=t.get(A);O.skyColor.copy(A.color).multiplyScalar(k),O.groundColor.copy(A.groundColor).multiplyScalar(k),r.hemi[b]=O,b++}}R>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=gt.LTC_FLOAT_1,r.rectAreaLTC2=gt.LTC_FLOAT_2):(r.rectAreaLTC1=gt.LTC_HALF_1,r.rectAreaLTC2=gt.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=d,r.ambient[2]=h;let L=r.hash;(L.sunLength!==m||L.directionalLength!==f||L.pointLength!==p||L.spotLength!==T||L.rectAreaLength!==R||L.hemiLength!==b||L.numSunShadows!==g||L.numDirectionalShadows!==v||L.numPointShadows!==M||L.numSpotShadows!==w||L.numSpotMaps!==y||L.numLightProbes!==I)&&(r.sun.length=m,r.directional.length=f,r.spot.length=T,r.rectArea.length=R,r.point.length=p,r.hemi.length=b,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=v,r.directionalShadowMap.length=v,r.directionalShadowMatrix.length=v,r.pointShadow.length=M,r.pointShadowMap.length=M,r.pointShadowMatrix.length=M,r.spotShadow.length=w,r.spotShadowMap.length=w,r.spotLightMatrix.length=w+y-E,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=E,r.numLightProbes=I,L.sunLength=m,L.directionalLength=f,L.pointLength=p,L.spotLength=T,L.rectAreaLength=R,L.hemiLength=b,L.numSunShadows=g,L.numDirectionalShadows=v,L.numPointShadows=M,L.numSpotShadows=w,L.numSpotMaps=y,L.numLightProbes=I,r.version=B1++)}function c(l,u){let d=0,h=0,m=0,g=0,_=0,f=0,p=u.matrixWorldInverse;for(let T=0,R=l.length;T<R;T++){let b=l[T];if(b.isSunLight){let v=r.sun[d];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let v=r.directional[h];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),h++}else if(b.isSpotLight){let v=r.spot[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let v=r.rectArea[_];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),s.identity(),a.copy(b.matrixWorld),a.premultiply(p),s.extractRotation(a),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),_++}else if(b.isPointLight){let v=r.point[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){let v=r.hemi[f];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(p),f++}}}return{setup:o,setupView:c,state:r}}function Wh(n){let t=new P1(n),e=[],r=[],i=[];function a(h){d.camera=h,e.length=0,r.length=0,i.length=0}function s(h){e.push(h)}function o(h){r.push(h)}function c(h){i.push(h)}function l(){t.setup(e)}function u(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:s,pushShadow:o,pushLightProbeGrid:c}}function L1(n){let t=new WeakMap;function e(i,a=0){let s=t.get(i),o;return s===void 0?(o=new Wh(n),t.set(i,[o])):a>=s.length?(o=new Wh(n),s.push(o)):o=s[a],o}function r(){t=new WeakMap}return{get:e,dispose:r}}var N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`,U1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],F1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],qh=new Wt,Ga=new V,Ic=new V;function O1(n,t,e){let r=new Hi,i=new Ft,a=new Ft,s=new we,o=new zs,c=new Vs,l={},u=e.maxTextureSize,d={[Vn]:Ge,[Ge]:Vn,[wr]:wr},h=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:N1,fragmentShader:D1}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let g=new Te;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new jt(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bn;let p=this.type;this.render=function(M,w,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===kl&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bn);let E=n.getRenderTarget(),I=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),B=n.state;B.setBlending(rn),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=p!==this.type;N&&w.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(P=>P.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,P=M.length;A<P;A++){let k=M[A],z=k.shadow;if(z===void 0){Ut("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let K=z.getFrameExtents();i.multiply(K),a.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/K.x),i.x=a.x*K.x,z.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/K.y),i.y=a.y*K.y,z.mapSize.y=a.y));let O=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===qi){if(k.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ze(i.x,i.y,{format:Wn,type:ur,minFilter:$e,magFilter:$e,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new tn(i.x,i.y,Er),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=Xr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Se,z.map.depthTexture.magFilter=Se}else k.isPointLight?(z.map=new Zo(i.x),z.map.depthTexture=new Os(i.x,yr)):(z.map=new Ze(i.x,i.y),z.map.depthTexture=new tn(i.x,i.y,yr)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=Xr,this.type===bn?(z.map.depthTexture.compareFunction=O?qo:Wo,z.map.depthTexture.minFilter=$e,z.map.depthTexture.magFilter=$e):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Se,z.map.depthTexture.magFilter=Se);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,y);for(let X=0;X<q;X++){let ht=z.getCamera(X);if(k.isPointLight){let ot=z.camera,kt=z.matrix,Lt=k.distance||ot.far;Lt!==ot.far&&(ot.far=Lt,ot.updateProjectionMatrix()),Ga.setFromMatrixPosition(k.matrixWorld),ot.position.copy(Ga),Ic.copy(ot.position),Ic.add(U1[X]),ot.up.copy(F1[X]),ot.lookAt(Ic),ot.updateMatrixWorld(),kt.makeTranslation(-Ga.x,-Ga.y,-Ga.z),qh.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),z._frustum.setFromProjectionMatrix(qh,ot.coordinateSystem,ot.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,X),n.clear();else{X===0&&(n.setRenderTarget(z.map),n.clear());let ot=z.getViewport(X);s.set(a.x*ot.x,a.y*ot.y,a.x*ot.z,a.y*ot.w),B.viewport(s)}r=z.getFrustum(X),b(w,y,ht,k,this.type)}z.isPointLightShadow!==!0&&this.type===qi&&T(z,y),z.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(E,I,L)};function T(M,w){let y=t.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ze(i.x,i.y,{format:Wn,type:ur}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(w,null,y,h,_,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(w,null,y,m,_,null)}function R(M,w,y,E){let I=null,L=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)I=L;else if(I=y.isPointLight===!0?c:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let B=I.uuid,N=w.uuid,A=l[B];A===void 0&&(A={},l[B]=A);let P=A[N];P===void 0&&(P=I.clone(),A[N]=P,w.addEventListener("dispose",v)),I=P}if(I.visible=w.visible,I.wireframe=w.wireframe,E===qi?I.side=w.shadowSide!==null?w.shadowSide:w.side:I.side=w.shadowSide!==null?w.shadowSide:d[w.side],I.alphaMap=w.alphaMap,I.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,I.map=w.map,I.clipShadows=w.clipShadows,I.clippingPlanes=w.clippingPlanes,I.clipIntersection=w.clipIntersection,I.displacementMap=w.displacementMap,I.displacementScale=w.displacementScale,I.displacementBias=w.displacementBias,I.wireframeLinewidth=w.wireframeLinewidth,I.linewidth=w.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=n.properties.get(I);B.light=y}return I}function b(M,w,y,E,I){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===qi)&&(!M.frustumCulled||M.intersectsFrustum(r))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let N=t.update(M),A=M.material;if(Array.isArray(A)){let P=N.groups;for(let k=0,z=P.length;k<z;k++){let K=P[k],O=A[K.materialIndex];if(O&&O.visible){let q=R(M,O,E,I);M.onBeforeShadow(n,M,w,y,N,q,K),n.renderBufferDirect(y,null,N,q,M,K),M.onAfterShadow(n,M,w,y,N,q,K)}}}else if(A.visible){let P=R(M,A,E,I);M.onBeforeShadow(n,M,w,y,N,P,null),n.renderBufferDirect(y,null,N,P,M,null),M.onAfterShadow(n,M,w,y,N,P,null)}}let B=M.children;for(let N=0,A=B.length;N<A;N++)b(B[N],w,y,E,I)}function v(M){M.target.removeEventListener("dispose",v);for(let y in l){let E=l[y],I=M.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}}function k1(n,t){function e(){let U=!1,ft=new we,et=null,pt=new we(0,0,0,0);return{setMask:function(xt){et!==xt&&!U&&(n.colorMask(xt,xt,xt,xt),et=xt)},setLocked:function(xt){U=xt},setClear:function(xt,at,Pt,At,ge){ge===!0&&(xt*=At,at*=At,Pt*=At),ft.set(xt,at,Pt,At),pt.equals(ft)===!1&&(n.clearColor(xt,at,Pt,At),pt.copy(ft))},reset:function(){U=!1,et=null,pt.set(-1,0,0,0)}}}function r(){let U=!1,ft=!1,et=null,pt=null,xt=null;return{setReversed:function(at){if(ft!==at){let Pt=t.get("EXT_clip_control");at?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ft=at;let At=xt;xt=null,this.setClear(At)}},getReversed:function(){return ft},setTest:function(at){at?nt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(at){et!==at&&!U&&(n.depthMask(at),et=at)},setFunc:function(at){if(ft&&(at=xh[at]),pt!==at){switch(at){case Ts:n.depthFunc(n.NEVER);break;case Es:n.depthFunc(n.ALWAYS);break;case As:n.depthFunc(n.LESS);break;case Oi:n.depthFunc(n.LEQUAL);break;case Rs:n.depthFunc(n.EQUAL);break;case Cs:n.depthFunc(n.GEQUAL);break;case Bs:n.depthFunc(n.GREATER);break;case Is:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=at}},setLocked:function(at){U=at},setClear:function(at){xt!==at&&(xt=at,ft&&(at=1-at),n.clearDepth(at))},reset:function(){U=!1,et=null,pt=null,xt=null,ft=!1}}}function i(){let U=!1,ft=null,et=null,pt=null,xt=null,at=null,Pt=null,At=null,ge=null;return{setTest:function(ie){U||(ie?nt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(ie){ft!==ie&&!U&&(n.stencilMask(ie),ft=ie)},setFunc:function(ie,Br,Hr){(et!==ie||pt!==Br||xt!==Hr)&&(n.stencilFunc(ie,Br,Hr),et=ie,pt=Br,xt=Hr)},setOp:function(ie,Br,Hr){(at!==ie||Pt!==Br||At!==Hr)&&(n.stencilOp(ie,Br,Hr),at=ie,Pt=Br,At=Hr)},setLocked:function(ie){U=ie},setClear:function(ie){ge!==ie&&(n.clearStencil(ie),ge=ie)},reset:function(){U=!1,ft=null,et=null,pt=null,xt=null,at=null,Pt=null,At=null,ge=null}}}let a=new e,s=new r,o=new i,c=new WeakMap,l=new WeakMap,u={},d={},h={},m=new WeakMap,g=[],_=null,f=!1,p=null,T=null,R=null,b=null,v=null,M=null,w=null,y=new Et(0,0,0),E=0,I=!1,L=null,B=null,N=null,A=null,P=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=K>=2);let q=null,X={},ht=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),kt=new we().fromArray(ht),Lt=new we().fromArray(ot);function Zt(U,ft,et,pt){let xt=new Uint8Array(4),at=n.createTexture();n.bindTexture(U,at),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<et;Pt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(ft+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return at}let Q={};Q[n.TEXTURE_2D]=Zt(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=Zt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=Zt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=Zt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),nt(n.DEPTH_TEST),s.setFunc(Oi),Kt(!1),Me(J0),nt(n.CULL_FACE),re(rn);function nt(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function St(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function zt(U,ft){return h[U]!==ft?(n.bindFramebuffer(U,ft),h[U]=ft,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ft),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function vt(U,ft){let et=g,pt=!1;if(U){et=m.get(ft),et===void 0&&(et=[],m.set(ft,et));let xt=U.textures;if(et.length!==xt.length||et[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Pt=xt.length;at<Pt;at++)et[at]=n.COLOR_ATTACHMENT0+at;et.length=xt.length,pt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,pt=!0);pt&&n.drawBuffers(et)}function Yt(U){return _!==U?(n.useProgram(U),_=U,!0):!1}let Ve={[ai]:n.FUNC_ADD,[Vl]:n.FUNC_SUBTRACT,[Gl]:n.FUNC_REVERSE_SUBTRACT};Ve[Hl]=n.MIN,Ve[Wl]=n.MAX;let Jt={[ql]:n.ZERO,[Yl]:n.ONE,[jl]:n.SRC_COLOR,[Q0]:n.SRC_ALPHA,[Ql]:n.SRC_ALPHA_SATURATE,[$l]:n.DST_COLOR,[Zl]:n.DST_ALPHA,[Xl]:n.ONE_MINUS_SRC_COLOR,[tc]:n.ONE_MINUS_SRC_ALPHA,[Kl]:n.ONE_MINUS_DST_COLOR,[Jl]:n.ONE_MINUS_DST_ALPHA,[th]:n.CONSTANT_COLOR,[eh]:n.ONE_MINUS_CONSTANT_COLOR,[rh]:n.CONSTANT_ALPHA,[nh]:n.ONE_MINUS_CONSTANT_ALPHA};function re(U,ft,et,pt,xt,at,Pt,At,ge,ie){if(U===rn){f===!0&&(St(n.BLEND),f=!1);return}if(f===!1&&(nt(n.BLEND),f=!0),U!==zl){if(U!==p||ie!==I){if((T!==ai||v!==ai)&&(n.blendEquation(n.FUNC_ADD),T=ai,v=ai),ie)switch(U){case Yi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zr:n.blendFunc(n.ONE,n.ONE);break;case $0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case K0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Dt("WebGLState: Invalid blending: ",U);break}else switch(U){case Yi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $0:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case K0:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",U);break}R=null,b=null,M=null,w=null,y.set(0,0,0),E=0,p=U,I=ie}return}xt=xt||ft,at=at||et,Pt=Pt||pt,(ft!==T||xt!==v)&&(n.blendEquationSeparate(Ve[ft],Ve[xt]),T=ft,v=xt),(et!==R||pt!==b||at!==M||Pt!==w)&&(n.blendFuncSeparate(Jt[et],Jt[pt],Jt[at],Jt[Pt]),R=et,b=pt,M=at,w=Pt),(At.equals(y)===!1||ge!==E)&&(n.blendColor(At.r,At.g,At.b,ge),y.copy(At),E=ge),p=U,I=!1}function me(U,ft){U.side===wr?St(n.CULL_FACE):nt(n.CULL_FACE);let et=U.side===Ge;ft&&(et=!et),Kt(et),U.blending===Yi&&U.transparent===!1?re(rn):re(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),a.setMask(U.colorWrite);let pt=U.stencilWrite;o.setTest(pt),pt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),dr(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(U){L!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),L=U)}function Me(U){U!==Fl?(nt(n.CULL_FACE),U!==B&&(U===J0?n.cullFace(n.BACK):U===Ol?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),B=U}function Ye(U){U!==N&&(z&&n.lineWidth(U),N=U)}function dr(U,ft,et){U?(nt(n.POLYGON_OFFSET_FILL),(A!==ft||P!==et)&&(A=ft,P=et,s.getReversed()&&(ft=-ft),n.polygonOffset(ft,et))):St(n.POLYGON_OFFSET_FILL)}function Ae(U){U?nt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function De(U){U===void 0&&(U=n.TEXTURE0+k-1),q!==U&&(n.activeTexture(U),q=U)}function F(U,ft,et){et===void 0&&(q===null?et=n.TEXTURE0+k-1:et=q);let pt=X[et];pt===void 0&&(pt={type:void 0,texture:void 0},X[et]=pt),(pt.type!==U||pt.texture!==ft)&&(q!==et&&(n.activeTexture(et),q=et),n.bindTexture(U,ft||Q[U]),pt.type=U,pt.texture=ft)}function er(){let U=X[q];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function oe(){try{n.compressedTexImage2D(...arguments)}catch(U){Dt("WebGLState:",U)}}function C(){try{n.compressedTexImage3D(...arguments)}catch(U){Dt("WebGLState:",U)}}function x(){try{n.texSubImage2D(...arguments)}catch(U){Dt("WebGLState:",U)}}function G(){try{n.texSubImage3D(...arguments)}catch(U){Dt("WebGLState:",U)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Dt("WebGLState:",U)}}function $(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Dt("WebGLState:",U)}}function ct(){try{n.texStorage2D(...arguments)}catch(U){Dt("WebGLState:",U)}}function lt(){try{n.texStorage3D(...arguments)}catch(U){Dt("WebGLState:",U)}}function tt(){try{n.texImage2D(...arguments)}catch(U){Dt("WebGLState:",U)}}function rt(){try{n.texImage3D(...arguments)}catch(U){Dt("WebGLState:",U)}}function ut(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function Bt(U,ft){d[U]!==ft&&(n.pixelStorei(U,ft),d[U]=ft)}function mt(U){kt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),kt.copy(U))}function dt(U){Lt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Lt.copy(U))}function It(U,ft){let et=l.get(ft);et===void 0&&(et=new WeakMap,l.set(ft,et));let pt=et.get(U);pt===void 0&&(pt=n.getUniformBlockIndex(ft,U.name),et.set(U,pt))}function Nt(U,ft){let pt=l.get(ft).get(U);c.get(ft)!==pt&&(n.uniformBlockBinding(ft,pt,U.__bindingPointIndex),c.set(ft,pt))}function Gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},q=null,X={},h={},m=new WeakMap,g=[],_=null,f=!1,p=null,T=null,R=null,b=null,v=null,M=null,w=null,y=new Et(0,0,0),E=0,I=!1,L=null,B=null,N=null,A=null,P=null,kt.set(0,0,n.canvas.width,n.canvas.height),Lt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:nt,disable:St,bindFramebuffer:zt,drawBuffers:vt,useProgram:Yt,setBlending:re,setMaterial:me,setFlipSided:Kt,setCullFace:Me,setLineWidth:Ye,setPolygonOffset:dr,setScissorTest:Ae,activeTexture:De,bindTexture:F,unbindTexture:er,compressedTexImage2D:oe,compressedTexImage3D:C,texImage2D:tt,texImage3D:rt,pixelStorei:Bt,getParameter:ut,updateUBOMapping:It,uniformBlockBinding:Nt,texStorage2D:ct,texStorage3D:lt,texSubImage2D:x,texSubImage3D:G,compressedTexSubImage2D:Y,compressedTexSubImage3D:$,scissor:mt,viewport:dt,reset:Gt}}function z1(n,t,e,r,i,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,u=new WeakMap,d=new Set,h,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,x){return g?new OffscreenCanvas(C,x):ya("canvas")}function f(C,x,G){let Y=1,$=oe(C);if(($.width>G||$.height>G)&&(Y=G/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(Y*$.width),lt=Math.floor(Y*$.height);h===void 0&&(h=_(ct,lt));let tt=x?_(ct,lt):h;return tt.width=ct,tt.height=lt,tt.getContext("2d").drawImage(C,0,0,ct,lt),Ut("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ct+"x"+lt+")."),tt}else return"data"in C&&Ut("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function p(C){return C.generateMipmaps}function T(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,x,G,Y,$,ct=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let lt;Y&&(lt=t.get("EXT_texture_norm16"),lt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=x;if(x===n.RED&&(G===n.FLOAT&&(tt=n.R32F),G===n.HALF_FLOAT&&(tt=n.R16F),G===n.UNSIGNED_BYTE&&(tt=n.R8),G===n.UNSIGNED_SHORT&&lt&&(tt=lt.R16_EXT),G===n.SHORT&&lt&&(tt=lt.R16_SNORM_EXT)),x===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(tt=n.R8UI),G===n.UNSIGNED_SHORT&&(tt=n.R16UI),G===n.UNSIGNED_INT&&(tt=n.R32UI),G===n.BYTE&&(tt=n.R8I),G===n.SHORT&&(tt=n.R16I),G===n.INT&&(tt=n.R32I)),x===n.RG&&(G===n.FLOAT&&(tt=n.RG32F),G===n.HALF_FLOAT&&(tt=n.RG16F),G===n.UNSIGNED_BYTE&&(tt=n.RG8),G===n.UNSIGNED_SHORT&&lt&&(tt=lt.RG16_EXT),G===n.SHORT&&lt&&(tt=lt.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(tt=n.RG8UI),G===n.UNSIGNED_SHORT&&(tt=n.RG16UI),G===n.UNSIGNED_INT&&(tt=n.RG32UI),G===n.BYTE&&(tt=n.RG8I),G===n.SHORT&&(tt=n.RG16I),G===n.INT&&(tt=n.RG32I)),x===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),G===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),G===n.UNSIGNED_INT&&(tt=n.RGB32UI),G===n.BYTE&&(tt=n.RGB8I),G===n.SHORT&&(tt=n.RGB16I),G===n.INT&&(tt=n.RGB32I)),x===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),G===n.UNSIGNED_INT&&(tt=n.RGBA32UI),G===n.BYTE&&(tt=n.RGBA8I),G===n.SHORT&&(tt=n.RGBA16I),G===n.INT&&(tt=n.RGBA32I)),x===n.RGB&&(G===n.UNSIGNED_SHORT&&lt&&(tt=lt.RGB16_EXT),G===n.SHORT&&lt&&(tt=lt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),x===n.RGBA){let rt=ct?_a:Qt.getTransfer($);G===n.FLOAT&&(tt=n.RGBA32F),G===n.HALF_FLOAT&&(tt=n.RGBA16F),G===n.UNSIGNED_BYTE&&(tt=rt===se?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&lt&&(tt=lt.RGBA16_EXT),G===n.SHORT&&lt&&(tt=lt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(C,x){let G;return C?x===null||x===yr||x===Xi?G=n.DEPTH24_STENCIL8:x===Er?G=n.DEPTH32F_STENCIL8:x===ji&&(G=n.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===yr||x===Xi?G=n.DEPTH_COMPONENT24:x===Er?G=n.DEPTH_COMPONENT32F:x===ji&&(G=n.DEPTH_COMPONENT16),G}function M(C,x){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Se&&C.minFilter!==$e?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function w(C){let x=C.target;x.removeEventListener("dispose",w),E(x),x.isVideoTexture&&u.delete(x),x.isHTMLTexture&&d.delete(x)}function y(C){let x=C.target;x.removeEventListener("dispose",y),L(x)}function E(C){let x=r.get(C);if(x.__webglInit===void 0)return;let G=C.source,Y=m.get(G);if(Y){let $=Y[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&I(C),Object.keys(Y).length===0&&m.delete(G)}r.remove(C)}function I(C){let x=r.get(C);n.deleteTexture(x.__webglTexture);let G=C.source,Y=m.get(G);delete Y[x.__cacheKey],s.memory.textures--}function L(C){let x=r.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),r.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let $=0;$<x.__webglFramebuffer[Y].length;$++)n.deleteFramebuffer(x.__webglFramebuffer[Y][$]);else n.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)n.deleteFramebuffer(x.__webglFramebuffer[Y]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let G=C.textures;for(let Y=0,$=G.length;Y<$;Y++){let ct=r.get(G[Y]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),s.memory.textures--),r.remove(G[Y])}r.remove(C)}let B=0;function N(){B=0}function A(){return B}function P(C){B=C}function k(){let C=B;return C>=i.maxTextures&&Ut("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,C}function z(C){let x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function K(C,x){let G=r.get(C);if(C.isVideoTexture&&F(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let Y=C.image;if(Y===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{St(G,C,x);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+x)}function O(C,x){let G=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){St(G,C,x);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+x)}function q(C,x){let G=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){St(G,C,x);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+x)}function X(C,x){let G=r.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&G.__version!==C.version){zt(G,C,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+x)}let ht={[Nn]:n.REPEAT,[jr]:n.CLAMP_TO_EDGE,[Ps]:n.MIRRORED_REPEAT},ot={[Se]:n.NEAREST,[sh]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[$e]:n.LINEAR,[io]:n.LINEAR_MIPMAP_NEAREST,[Tr]:n.LINEAR_MIPMAP_LINEAR},kt={[hh]:n.NEVER,[mh]:n.ALWAYS,[uh]:n.LESS,[Wo]:n.LEQUAL,[dh]:n.EQUAL,[qo]:n.GEQUAL,[fh]:n.GREATER,[ph]:n.NOTEQUAL};function Lt(C,x){if(x.type===Er&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===$e||x.magFilter===io||x.magFilter===Na||x.magFilter===Tr||x.minFilter===$e||x.minFilter===io||x.minFilter===Na||x.minFilter===Tr)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ht[x.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ht[x.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ht[x.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ot[x.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ot[x.minFilter]),x.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,kt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Se||x.minFilter!==Na&&x.minFilter!==Tr||x.type===Er&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||r.get(x).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),r.get(x).__currentAnisotropy=x.anisotropy}}}function Zt(C,x){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",w));let Y=x.source,$=m.get(Y);$===void 0&&($={},m.set(Y,$));let ct=z(x);if(ct!==C.__cacheKey){$[ct]===void 0&&($[ct]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,G=!0),$[ct].usedTimes++;let lt=$[C.__cacheKey];lt!==void 0&&($[C.__cacheKey].usedTimes--,lt.usedTimes===0&&I(x)),C.__cacheKey=ct,C.__webglTexture=$[ct].texture}return G}function Q(C,x,G){return Math.floor(Math.floor(C/G)/x)}function nt(C,x,G,Y){let ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,G,Y,x.data);else{ct.sort((Bt,mt)=>Bt.start-mt.start);let lt=0;for(let Bt=1;Bt<ct.length;Bt++){let mt=ct[lt],dt=ct[Bt],It=mt.start+mt.count,Nt=Q(dt.start,x.width,4),Gt=Q(mt.start,x.width,4);dt.start<=It+1&&Nt===Gt&&Q(dt.start+dt.count-1,x.width,4)===Nt?mt.count=Math.max(mt.count,dt.start+dt.count-mt.start):(++lt,ct[lt]=dt)}ct.length=lt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),rt=e.getParameter(n.UNPACK_SKIP_PIXELS),ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let Bt=0,mt=ct.length;Bt<mt;Bt++){let dt=ct[Bt],It=Math.floor(dt.start/4),Nt=Math.ceil(dt.count/4),Gt=It%x.width,U=Math.floor(It/x.width),ft=Nt,et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Gt,U,ft,et,G,Y,x.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,ut)}}function St(C,x,G){let Y=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=n.TEXTURE_3D);let $=Zt(C,x),ct=x.source;e.bindTexture(Y,C.__webglTexture,n.TEXTURE0+G);let lt=r.get(ct);if(ct.version!==lt.__version||$===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=Qt.getPrimaries(Qt.workingColorSpace),pt=x.colorSpace===vn?null:Qt.getPrimaries(x.colorSpace),xt=x.colorSpace===vn||et===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let rt=f(x.image,!1,i.maxTextureSize);rt=er(x,rt);let ut=a.convert(x.format,x.colorSpace),Bt=a.convert(x.type),mt=b(x.internalFormat,ut,Bt,x.normalized,x.colorSpace,x.isVideoTexture);Lt(Y,x);let dt,It=x.mipmaps,Nt=x.isVideoTexture!==!0,Gt=lt.__version===void 0||$===!0,U=ct.dataReady,ft=M(x,rt);if(x.isDepthTexture)mt=v(x.format===Hn,x.type),Gt&&(Nt?e.texStorage2D(n.TEXTURE_2D,1,mt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,mt,rt.width,rt.height,0,ut,Bt,null));else if(x.isDataTexture)if(It.length>0){Nt&&Gt&&e.texStorage2D(n.TEXTURE_2D,ft,mt,It[0].width,It[0].height);for(let et=0,pt=It.length;et<pt;et++)dt=It[et],Nt?U&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,dt.width,dt.height,ut,Bt,dt.data):e.texImage2D(n.TEXTURE_2D,et,mt,dt.width,dt.height,0,ut,Bt,dt.data);x.generateMipmaps=!1}else Nt?(Gt&&e.texStorage2D(n.TEXTURE_2D,ft,mt,rt.width,rt.height),U&&nt(x,rt,ut,Bt)):e.texImage2D(n.TEXTURE_2D,0,mt,rt.width,rt.height,0,ut,Bt,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Nt&&Gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,mt,It[0].width,It[0].height,rt.depth);for(let et=0,pt=It.length;et<pt;et++)if(dt=It[et],x.format!==Ar)if(ut!==null)if(Nt){if(U)if(x.layerUpdates.size>0){let xt=bc(dt.width,dt.height,x.format,x.type);for(let at of x.layerUpdates){let Pt=dt.data.subarray(at*xt/dt.data.BYTES_PER_ELEMENT,(at+1)*xt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,at,dt.width,dt.height,1,ut,Pt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,dt.width,dt.height,rt.depth,ut,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,mt,dt.width,dt.height,rt.depth,0,dt.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,dt.width,dt.height,rt.depth,ut,Bt,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,mt,dt.width,dt.height,rt.depth,0,ut,Bt,dt.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Nt&&Gt&&e.texStorage2D(n.TEXTURE_2D,ft,mt,It[0].width,It[0].height);for(let et=0,pt=It.length;et<pt;et++)dt=It[et],x.format!==Ar?ut!==null?Nt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,dt.width,dt.height,ut,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,mt,dt.width,dt.height,0,dt.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?U&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,dt.width,dt.height,ut,Bt,dt.data):e.texImage2D(n.TEXTURE_2D,et,mt,dt.width,dt.height,0,ut,Bt,dt.data)}else if(x.isDataArrayTexture)if(Nt){if(Gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,mt,rt.width,rt.height,rt.depth),U)if(x.layerUpdates.size>0){let et=bc(rt.width,rt.height,x.format,x.type);for(let pt of x.layerUpdates){let xt=rt.data.subarray(pt*et/rt.data.BYTES_PER_ELEMENT,(pt+1)*et/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,rt.width,rt.height,1,ut,Bt,xt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,ut,Bt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,mt,rt.width,rt.height,rt.depth,0,ut,Bt,rt.data);else if(x.isData3DTexture)Nt?(Gt&&e.texStorage3D(n.TEXTURE_3D,ft,mt,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,ut,Bt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,mt,rt.width,rt.height,rt.depth,0,ut,Bt,rt.data);else if(x.isFramebufferTexture){if(Gt)if(Nt)e.texStorage2D(n.TEXTURE_2D,ft,mt,rt.width,rt.height);else{let et=rt.width,pt=rt.height;for(let xt=0;xt<ft;xt++)e.texImage2D(n.TEXTURE_2D,xt,mt,et,pt,0,ut,Bt,null),et>>=1,pt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let et=n.canvas;if(et.hasAttribute("layoutsubtree")||et.setAttribute("layoutsubtree","true"),rt.parentNode!==et){et.appendChild(rt),d.add(x),et.onpaint=pt=>{let xt=pt.changedElements;for(let at of d)xt.includes(at.image)&&(at.needsUpdate=!0)},et.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,rt);else{let xt=n.RGBA,at=n.RGBA,Pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,xt,at,Pt,rt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(It.length>0){if(Nt&&Gt){let et=oe(It[0]);e.texStorage2D(n.TEXTURE_2D,ft,mt,et.width,et.height)}for(let et=0,pt=It.length;et<pt;et++)dt=It[et],Nt?U&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ut,Bt,dt):e.texImage2D(n.TEXTURE_2D,et,mt,ut,Bt,dt);x.generateMipmaps=!1}else if(Nt){if(Gt){let et=oe(rt);e.texStorage2D(n.TEXTURE_2D,ft,mt,et.width,et.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,Bt,rt)}else e.texImage2D(n.TEXTURE_2D,0,mt,ut,Bt,rt);p(x)&&T(Y),lt.__version=ct.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function zt(C,x,G){if(x.image.length!==6)return;let Y=Zt(C,x),$=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let ct=r.get($);if($.version!==ct.__version||Y===!0){e.activeTexture(n.TEXTURE0+G);let lt=Qt.getPrimaries(Qt.workingColorSpace),tt=x.colorSpace===vn?null:Qt.getPrimaries(x.colorSpace),rt=x.colorSpace===vn||lt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ut=x.isCompressedTexture||x.image[0].isCompressedTexture,Bt=x.image[0]&&x.image[0].isDataTexture,mt=[];for(let at=0;at<6;at++)!ut&&!Bt?mt[at]=f(x.image[at],!0,i.maxCubemapSize):mt[at]=Bt?x.image[at].image:x.image[at],mt[at]=er(x,mt[at]);let dt=mt[0],It=a.convert(x.format,x.colorSpace),Nt=a.convert(x.type),Gt=b(x.internalFormat,It,Nt,x.normalized,x.colorSpace),U=x.isVideoTexture!==!0,ft=ct.__version===void 0||Y===!0,et=$.dataReady,pt=M(x,dt);Lt(n.TEXTURE_CUBE_MAP,x);let xt;if(ut){U&&ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Gt,dt.width,dt.height);for(let at=0;at<6;at++){xt=mt[at].mipmaps;for(let Pt=0;Pt<xt.length;Pt++){let At=xt[Pt];x.format!==Ar?It!==null?U?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,0,0,At.width,At.height,It,At.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,Gt,At.width,At.height,0,At.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,0,0,At.width,At.height,It,Nt,At.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,Gt,At.width,At.height,0,It,Nt,At.data)}}}else{if(xt=x.mipmaps,U&&ft){xt.length>0&&pt++;let at=oe(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Gt,at.width,at.height)}for(let at=0;at<6;at++)if(Bt){U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,mt[at].width,mt[at].height,It,Nt,mt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Gt,mt[at].width,mt[at].height,0,It,Nt,mt[at].data);for(let Pt=0;Pt<xt.length;Pt++){let ge=xt[Pt].image[at].image;U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,0,0,ge.width,ge.height,It,Nt,ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,Gt,ge.width,ge.height,0,It,Nt,ge.data)}}else{U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,It,Nt,mt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Gt,It,Nt,mt[at]);for(let Pt=0;Pt<xt.length;Pt++){let At=xt[Pt];U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,0,0,It,Nt,At.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,Gt,It,Nt,At.image[at])}}}p(x)&&T(n.TEXTURE_CUBE_MAP),ct.__version=$.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function vt(C,x,G,Y,$,ct){let lt=a.convert(G.format,G.colorSpace),tt=a.convert(G.type),rt=b(G.internalFormat,lt,tt,G.normalized,G.colorSpace),ut=r.get(x),Bt=r.get(G);if(Bt.__renderTarget=x,!ut.__hasExternalTextures){let mt=Math.max(1,x.width>>ct),dt=Math.max(1,x.height>>ct);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,ct,rt,mt,dt,x.depth,0,lt,tt,null):e.texImage2D($,ct,rt,mt,dt,0,lt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),De(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,Bt.__webglTexture,0,Ae(x)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,Bt.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(C,x,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),x.depthBuffer){let Y=x.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,ct=v(x.stencilBuffer,$),lt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;De(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(x),ct,x.width,x.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(x),ct,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ct,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,C)}else{let Y=x.textures;for(let $=0;$<Y.length;$++){let ct=Y[$],lt=a.convert(ct.format,ct.colorSpace),tt=a.convert(ct.type),rt=b(ct.internalFormat,lt,tt,ct.normalized,ct.colorSpace);De(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(x),rt,x.width,x.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(x),rt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,rt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ve(C,x,G){let Y=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=r.get(x.depthTexture);if($.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y){if($.__webglInit===void 0&&($.__webglInit=!0,x.depthTexture.addEventListener("dispose",w)),$.__webglTexture===void 0){$.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,x.depthTexture);let ut=a.convert(x.depthTexture.format),Bt=a.convert(x.depthTexture.type),mt;x.depthTexture.format===Xr?mt=n.DEPTH_COMPONENT24:x.depthTexture.format===Hn&&(mt=n.DEPTH24_STENCIL8);for(let dt=0;dt<6;dt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,mt,x.width,x.height,0,ut,Bt,null)}}else K(x.depthTexture,0);let ct=$.__webglTexture,lt=Ae(x),tt=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,rt=x.depthTexture.format===Hn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Xr)De(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,tt,ct,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,rt,tt,ct,0);else if(x.depthTexture.format===Hn)De(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,tt,ct,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,rt,tt,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(C){let x=r.get(C),G=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=Y}if(C.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let Y=0;Y<6;Y++)Ve(x.__webglFramebuffer[Y],C,Y);else{let Y=C.texture.mipmaps;Y&&Y.length>0?Ve(x.__webglFramebuffer[0],C,0):Ve(x.__webglFramebuffer,C,0)}else if(G){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=n.createRenderbuffer(),Yt(x.__webglDepthbuffer[Y],C,!1);else{let $=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=x.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,ct)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Yt(x.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,ct)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function re(C,x,G){let Y=r.get(C);x!==void 0&&vt(Y.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Jt(C)}function me(C){let x=C.texture,G=r.get(C),Y=r.get(x);C.addEventListener("dispose",y);let $=C.textures,ct=C.isWebGLCubeRenderTarget===!0,lt=$.length>1;if(lt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=x.version,s.memory.textures++),ct){G.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(x.mipmaps&&x.mipmaps.length>0){G.__webglFramebuffer[tt]=[];for(let rt=0;rt<x.mipmaps.length;rt++)G.__webglFramebuffer[tt][rt]=n.createFramebuffer()}else G.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){G.__webglFramebuffer=[];for(let tt=0;tt<x.mipmaps.length;tt++)G.__webglFramebuffer[tt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(lt)for(let tt=0,rt=$.length;tt<rt;tt++){let ut=r.get($[tt]);ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture(),s.memory.textures++)}if(C.samples>0&&De(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let tt=0;tt<$.length;tt++){let rt=$[tt];G.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[tt]);let ut=a.convert(rt.format,rt.colorSpace),Bt=a.convert(rt.type),mt=b(rt.internalFormat,ut,Bt,rt.normalized,rt.colorSpace,C.isXRRenderTarget===!0),dt=Ae(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,mt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,G.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Yt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,x);for(let tt=0;tt<6;tt++)if(x.mipmaps&&x.mipmaps.length>0)for(let rt=0;rt<x.mipmaps.length;rt++)vt(G.__webglFramebuffer[tt][rt],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,rt);else vt(G.__webglFramebuffer[tt],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);p(x)&&T(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let tt=0,rt=$.length;tt<rt;tt++){let ut=$[tt],Bt=r.get(ut),mt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,Bt.__webglTexture),Lt(mt,ut),vt(G.__webglFramebuffer,C,ut,n.COLOR_ATTACHMENT0+tt,mt,0),p(ut)&&T(mt)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,Y.__webglTexture),Lt(tt,x),x.mipmaps&&x.mipmaps.length>0)for(let rt=0;rt<x.mipmaps.length;rt++)vt(G.__webglFramebuffer[rt],C,x,n.COLOR_ATTACHMENT0,tt,rt);else vt(G.__webglFramebuffer,C,x,n.COLOR_ATTACHMENT0,tt,0);p(x)&&T(tt),e.unbindTexture()}C.depthBuffer&&Jt(C)}function Kt(C){let x=C.textures;for(let G=0,Y=x.length;G<Y;G++){let $=x[G];if(p($)){let ct=R(C),lt=r.get($).__webglTexture;e.bindTexture(ct,lt),T(ct),e.unbindTexture()}}}let Me=[],Ye=[];function dr(C){if(C.samples>0){if(De(C)===!1){let x=C.textures,G=C.width,Y=C.height,$=n.COLOR_BUFFER_BIT,ct=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=r.get(C),tt=x.length>1;if(tt)for(let ut=0;ut<x.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer);let rt=C.texture.mipmaps;rt&&rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ut=0;ut<x.length;ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[ut]);let Bt=r.get(x[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Bt,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,$,n.NEAREST),c===!0&&(Me.length=0,Ye.length=0,Me.push(n.COLOR_ATTACHMENT0+ut),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(Me.push(ct),Ye.push(ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ye)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let ut=0;ut<x.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,lt.__webglColorRenderbuffer[ut]);let Bt=r.get(x[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let x=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Ae(C){return Math.min(i.maxSamples,C.samples)}function De(C){let x=r.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function F(C){let x=s.render.frame;u.get(C)!==x&&(u.set(C,x),C.update())}function er(C,x){let G=C.colorSpace,Y=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==ga&&G!==vn&&(Qt.getTransfer(G)===se?(Y!==Ar||$!==fr)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",G)),x}function oe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.getTextureUnits=A,this.setTextureUnits=P,this.setTexture2D=K,this.setTexture2DArray=O,this.setTexture3D=q,this.setTextureCube=X,this.rebindTextures=re,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=dr,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=De,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function V1(n,t){function e(r,i=vn){let a,s=Qt.getTransfer(i);if(r===fr)return n.UNSIGNED_BYTE;if(r===so)return n.UNSIGNED_SHORT_4_4_4_4;if(r===oo)return n.UNSIGNED_SHORT_5_5_5_1;if(r===uc)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===dc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(r===lc)return n.BYTE;if(r===hc)return n.SHORT;if(r===ji)return n.UNSIGNED_SHORT;if(r===ao)return n.INT;if(r===yr)return n.UNSIGNED_INT;if(r===Er)return n.FLOAT;if(r===ur)return n.HALF_FLOAT;if(r===fc)return n.ALPHA;if(r===pc)return n.RGB;if(r===Ar)return n.RGBA;if(r===Xr)return n.DEPTH_COMPONENT;if(r===Hn)return n.DEPTH_STENCIL;if(r===co)return n.RED;if(r===lo)return n.RED_INTEGER;if(r===Wn)return n.RG;if(r===ho)return n.RG_INTEGER;if(r===uo)return n.RGBA_INTEGER;if(r===Da||r===Ua||r===Fa||r===Oa)if(s===se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Da)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Da)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ua)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Fa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Oa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===fo||r===po||r===mo||r===go)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===fo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===po)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===mo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===go)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===_o||r===yo||r===xo||r===bo||r===vo||r===ka||r===Mo)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===_o||r===yo)return s===se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===xo)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===bo)return a.COMPRESSED_R11_EAC;if(r===vo)return a.COMPRESSED_SIGNED_R11_EAC;if(r===ka)return a.COMPRESSED_RG11_EAC;if(r===Mo)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===So||r===wo||r===To||r===Eo||r===Ao||r===Ro||r===Co||r===Bo||r===Io||r===Po||r===Lo||r===No||r===Do||r===Uo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===So)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===wo)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===To)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Eo)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ao)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ro)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Co)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Bo)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Io)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Po)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Lo)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===No)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Do)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Uo)return s===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Fo||r===Oo||r===ko)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Fo)return s===se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Oo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ko)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===zo||r===Vo||r===za||r===Go)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===zo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Vo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===za)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Go)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Xi?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:e}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let r=new Ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,r=new Ke({vertexShader:G1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Ce(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends Zr{constructor(t,e){super();let r=this,i=null,a=1,s=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,m=null,g=null,_=typeof XRWebGLBinding<"u",f=new kc,p={},T=e.getContextAttributes(),R=null,b=null,v=[],M=[],w=new Ft,y=null,E=null,I=new Xe;I.viewport=new we;let L=new Xe;L.viewport=new we;let B=[I,L],N=new Qs,A=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let nt=v[Q];return nt===void 0&&(nt=new Gi,v[Q]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Q){let nt=v[Q];return nt===void 0&&(nt=new Gi,v[Q]=nt),nt.getGripSpace()},this.getHand=function(Q){let nt=v[Q];return nt===void 0&&(nt=new Gi,v[Q]=nt),nt.getHandSpace()};function k(Q){let nt=M.indexOf(Q.inputSource);if(nt===-1)return;let St=v[nt];St!==void 0&&(St.update(Q.inputSource,Q.frame,l||s),St.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",K);for(let Q=0;Q<v.length;Q++){let nt=M[Q];nt!==null&&(M[Q]=null,v[Q].disconnect(nt))}A=null,P=null,f.reset();for(let Q in p)delete p[Q];if(t.setRenderTarget(R),m=null,h=null,d=null,i=null,b=null,Zt.stop(),r.isPresenting=!1,t.setPixelRatio(y),t.setSize(w.width,w.height,!1),E!==null){let Q=E.camera;Q.fov=E.fov,Q.zoom=E.zoom,Q.updateProjectionMatrix(),E=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,r.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,r.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(R=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",z),i.addEventListener("inputsourceschange",K),T.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,zt=null,vt=null;T.depth&&(vt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=T.stencil?Hn:Xr,zt=T.stencil?Xi:yr);let Yt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:a};d=this.getBinding(),h=d.createProjectionLayer(Yt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new Ze(h.textureWidth,h.textureHeight,{format:Ar,type:fr,depthTexture:new tn(h.textureWidth,h.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let St={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Ze(m.framebufferWidth,m.framebufferHeight,{format:Ar,type:fr,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await i.requestReferenceSpace(o),Zt.setContext(i),Zt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(Q){for(let nt=0;nt<Q.removed.length;nt++){let St=Q.removed[nt],zt=M.indexOf(St);zt>=0&&(M[zt]=null,v[zt].disconnect(St))}for(let nt=0;nt<Q.added.length;nt++){let St=Q.added[nt],zt=M.indexOf(St);if(zt===-1){for(let Yt=0;Yt<v.length;Yt++)if(Yt>=M.length){M.push(St),zt=Yt;break}else if(M[Yt]===null){M[Yt]=St,zt=Yt;break}if(zt===-1)break}let vt=v[zt];vt&&vt.connect(St)}}let O=new V,q=new V;function X(Q,nt,St){O.setFromMatrixPosition(nt.matrixWorld),q.setFromMatrixPosition(St.matrixWorld);let zt=O.distanceTo(q),vt=nt.projectionMatrix.elements,Yt=St.projectionMatrix.elements,Ve=vt[14]/(vt[10]-1),Jt=vt[14]/(vt[10]+1),re=(vt[9]+1)/vt[5],me=(vt[9]-1)/vt[5],Kt=(vt[8]-1)/vt[0],Me=(Yt[8]+1)/Yt[0],Ye=Ve*Kt,dr=Ve*Me,Ae=zt/(-Kt+Me),De=Ae*-Kt;if(nt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(De),Q.translateZ(Ae),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),vt[10]===-1)Q.projectionMatrix.copy(nt.projectionMatrix),Q.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let F=Ve+Ae,er=Jt+Ae,oe=Ye-De,C=dr+(zt-De),x=re*Jt/er*F,G=me*Jt/er*F;Q.projectionMatrix.makePerspective(oe,C,x,G,F,er),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ht(Q,nt){nt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(nt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let nt=Q.near,St=Q.far;f.texture!==null&&(f.depthNear>0&&(nt=f.depthNear),f.depthFar>0&&(St=f.depthFar)),N.near=L.near=I.near=nt,N.far=L.far=I.far=St,(A!==N.near||P!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),A=N.near,P=N.far),N.layers.mask=Q.layers.mask|6,I.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let zt=Q.parent,vt=N.cameras;ht(N,zt);for(let Yt=0;Yt<vt.length;Yt++)ht(vt[Yt],zt);vt.length===2?X(N,I,L):N.projectionMatrix.copy(I.projectionMatrix),E===null&&Q.isPerspectiveCamera&&(E={camera:Q,fov:Q.fov,zoom:Q.zoom}),ot(Q,N,zt)};function ot(Q,nt,St){St===null?Q.matrix.copy(nt.matrixWorld):(Q.matrix.copy(St.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(nt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(nt.projectionMatrix),Q.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ba*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(Q){c=Q,h!==null&&(h.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(Q){return p[Q]};let kt=null;function Lt(Q,nt){if(u=nt.getViewerPose(l||s),g=nt,u!==null){let St=u.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let zt=!1;St.length!==N.cameras.length&&(N.cameras.length=0,zt=!0);for(let Jt=0;Jt<St.length;Jt++){let re=St[Jt],me=null;if(m!==null)me=m.getViewport(re);else{let Me=d.getViewSubImage(h,re);me=Me.viewport,Jt===0&&(t.setRenderTargetTextures(b,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(b))}let Kt=B[Jt];Kt===void 0&&(Kt=new Xe,Kt.layers.enable(Jt),Kt.viewport=new we,B[Jt]=Kt),Kt.matrix.fromArray(re.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(re.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(me.x,me.y,me.width,me.height),Jt===0&&(N.matrix.copy(Kt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),zt===!0&&N.cameras.push(Kt)}let vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=r.getBinding();let Jt=d.getDepthInformation(St[0]);Jt&&Jt.isValid&&Jt.texture&&f.init(Jt,i.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),d=r.getBinding();for(let Jt=0;Jt<St.length;Jt++){let re=St[Jt].camera;if(re){let me=p[re];me||(me=new Ba,p[re]=me);let Kt=d.getCameraImage(re);me.sourceTexture=Kt}}}}for(let St=0;St<v.length;St++){let zt=M[St],vt=v[St];zt!==null&&vt!==void 0&&vt.update(zt,nt,l||s)}kt&&kt(Q,nt),nt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Zt=new Yh;Zt.setAnimationLoop(Lt),this.setAnimationLoop=function(Q){kt=Q},this.dispose=function(){}}},W1=new Wt,Kh=new Ot;Kh.set(-1,0,0,0,1,0,0,0,1);function q1(n,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function r(f,p){p.color.getRGB(f.fogColor.value,_c(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function i(f,p,T,R,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(f,p):p.isMeshLambertMaterial?(a(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(f,p),d(f,p)):p.isMeshPhongMaterial?(a(f,p),u(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(f,p),h(f,p),p.isMeshPhysicalMaterial&&m(f,p,b)):p.isMeshMatcapMaterial?(a(f,p),g(f,p)):p.isMeshDepthMaterial?a(f,p):p.isMeshDistanceMaterial?(a(f,p),_(f,p)):p.isMeshNormalMaterial?a(f,p):p.isLineBasicMaterial?(s(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?c(f,p,T,R):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Ge&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Ge&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let T=t.get(p),R=T.envMap,b=T.envMapRotation;R&&(f.envMap.value=R,f.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Kh),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function s(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,T,R){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*T,f.scale.value=R*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function h(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,T){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=T.texture,f.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){let T=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(T.matrixWorld),f.nearDistance.value=T.shadow.camera.near,f.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Y1(n,t,e,r){let i={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){let M=v.program;r.uniformBlockBinding(b,M)}function l(b,v){let M=i[b.id];M===void 0&&(f(b),M=u(b),i[b.id]=M,b.addEventListener("dispose",T));let w=v.program;r.updateUBOMapping(b,w);let y=t.render.frame;a[b.id]!==y&&(h(b),a[b.id]=y)}function u(b){let v=d();b.__bindingPointIndex=v;let M=n.createBuffer(),w=b.__size,y=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function d(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return Dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let v=i[b.id],M=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let y=0,E=M.length;y<E;y++){let I=M[y];if(Array.isArray(I))for(let L=0,B=I.length;L<B;L++)m(I[L],y,L,w);else m(I,y,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(b,v,M,w){if(_(b,v,M,w)===!0){let y=b.__offset,E=b.value;if(Array.isArray(E)){let I=0;for(let L=0;L<E.length;L++){let B=E[L],N=p(B);g(B,b.__data,I),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(I+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,b.__data)}}function g(b,v,M){typeof b=="number"||typeof b=="boolean"?v[0]=b:b.isMatrix3?(v[0]=b.elements[0],v[1]=b.elements[1],v[2]=b.elements[2],v[3]=0,v[4]=b.elements[3],v[5]=b.elements[4],v[6]=b.elements[5],v[7]=0,v[8]=b.elements[6],v[9]=b.elements[7],v[10]=b.elements[8],v[11]=0):ArrayBuffer.isView(b)?v.set(new b.constructor(b.buffer,b.byteOffset,v.length)):b.toArray(v,M)}function _(b,v,M,w){let y=b.value,E=v+"_"+M;if(w[E]===void 0)return typeof y=="number"||typeof y=="boolean"?w[E]=y:ArrayBuffer.isView(y)?w[E]=y.slice():w[E]=y.clone(),!0;{let I=w[E];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return w[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function f(b){let v=b.uniforms,M=0,w=16;for(let E=0,I=v.length;E<I;E++){let L=Array.isArray(v[E])?v[E]:[v[E]];for(let B=0,N=L.length;B<N;B++){let A=L[B],P=Array.isArray(A.value)?A.value:[A.value];for(let k=0,z=P.length;k<z;k++){let K=P[k],O=p(K),q=M%w,X=q%O.boundary,ht=q+X;M+=X,ht!==0&&w-ht<O.storage&&(M+=w-ht),A.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=M,M+=O.storage}}}let y=M%w;return y>0&&(M+=w-y),b.__size=M,b.__cache={},this}function p(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",b),v}function T(b){let v=b.target;v.removeEventListener("dispose",T);let M=s.indexOf(v.__bindingPointIndex);s.splice(M,1),n.deleteBuffer(i[v.id]),delete i[v.id],delete a[v.id]}function R(){for(let b in i)n.deleteBuffer(i[b]);s=[],i={},a={}}return{bind:c,update:l,dispose:R}}var j1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nn=null;function X1(){return nn===null&&(nn=new Aa(j1,16,16,Wn,ur),nn.name="DFG_LUT",nn.minFilter=$e,nn.magFilter=$e,nn.wrapS=jr,nn.wrapT=jr,nn.generateMipmaps=!1,nn.needsUpdate=!0),nn}var Ki=class{constructor(t={}){let{canvas:e=gh(),context:r=null,depth:i=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=fr}=t;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=s;let _=m,f=new Set([uo,ho,lo]),p=new Set([fr,yr,ji,Xi,so,oo]),T=new Uint32Array(4),R=new Int32Array(4),b=new V,v=null,M=null,w=[],y=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,B=null,N=null,A=null,P=null;this._outputColorSpace=Oe;let k=0,z=0,K=null,O=-1,q=null,X=new we,ht=new we,ot=null,kt=new Et(0),Lt=0,Zt=e.width,Q=e.height,nt=1,St=null,zt=null,vt=new we(0,0,Zt,Q),Yt=new we(0,0,Zt,Q),Ve=!1,Jt=new Hi,re=!1,me=!1,Kt=new Wt,Me=new V,Ye=new we,dr={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function De(){return K===null?nt:1}let F=r;function er(S,D){return e.getContext(S,D)}let oe,C,x,G,Y,$,ct,lt,tt,rt,ut,Bt,mt,dt,It,Nt,Gt,U,ft,et,pt,xt,at;try{let S={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Br,!1),F===null){let D="webgl2";if(F=er(D,S),F===null)throw er(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(S){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Br,!1),Dt("WebGLRenderer: "+S.message),S}function Pt(){oe=new em(F),oe.init(),pt=new V1(F,oe),C=new qp(F,oe,t,pt),x=new k1(F,oe),C.reversedDepthBuffer&&h&&x.buffers.depth.setReversed(!0),N=F.createFramebuffer(),A=F.createFramebuffer(),P=F.createFramebuffer(),G=new im(F),Y=new T1,$=new z1(F,oe,x,Y,C,pt,G),ct=new tm(I),lt=new ad(F),xt=new Hp(F,lt),tt=new rm(F,lt,G,xt),rt=new sm(F,tt,lt,xt,G),U=new am(F,C,$),It=new Yp(Y),ut=new w1(I,ct,oe,C,xt,It),Bt=new q1(I,Y),mt=new A1,dt=new L1(oe),Gt=new Gp(I,ct,x,rt,g,c),Nt=new O1(I,rt,C),at=new Y1(F,G,C,x),ft=new Wp(F,oe,G),et=new nm(F,oe,G),G.programs=ut.programs,I.capabilities=C,I.extensions=oe,I.properties=Y,I.renderLists=mt,I.shadowMap=Nt,I.state=x,I.info=G}_!==fr&&(E=new cm(_,e.width,e.height,o,i,a));let At=new zc(I,F);this.xr=At,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=oe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=oe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(S){S!==void 0&&(nt=S,this.setSize(Zt,Q,!1))},this.getSize=function(S){return S.set(Zt,Q)},this.setSize=function(S,D,j=!0){if(At.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Zt=S,Q=D,e.width=Math.floor(S*nt),e.height=Math.floor(D*nt),j===!0&&(e.style.width=S+"px",e.style.height=D+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Zt*nt,Q*nt).floor()},this.setDrawingBufferSize=function(S,D,j){Zt=S,Q=D,nt=j,e.width=Math.floor(S*j),e.height=Math.floor(D*j),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(_===fr){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(X)},this.getViewport=function(S){return S.copy(vt)},this.setViewport=function(S,D,j,H){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,D,j,H),x.viewport(X.copy(vt).multiplyScalar(nt).round())},this.getScissor=function(S){return S.copy(Yt)},this.setScissor=function(S,D,j,H){S.isVector4?Yt.set(S.x,S.y,S.z,S.w):Yt.set(S,D,j,H),x.scissor(ht.copy(Yt).multiplyScalar(nt).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(S){x.setScissorTest(Ve=S)},this.setOpaqueSort=function(S){St=S},this.setTransparentSort=function(S){zt=S},this.getClearColor=function(S){return S.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,j=!0){let H=0;if(S){let W=!1;if(K!==null){let yt=K.texture.format;W=f.has(yt)}if(W){let yt=K.texture.type,Mt=p.has(yt),_t=Gt.getClearColor(),wt=Gt.getClearAlpha(),Rt=_t.r,Ht=_t.g,$t=_t.b;Mt?(T[0]=Rt,T[1]=Ht,T[2]=$t,T[3]=wt,F.clearBufferuiv(F.COLOR,0,T)):(R[0]=Rt,R[1]=Ht,R[2]=$t,R[3]=wt,F.clearBufferiv(F.COLOR,0,R))}else H|=F.COLOR_BUFFER_BIT}D&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Br,!1),Gt.dispose(),mt.dispose(),dt.dispose(),Y.dispose(),ct.dispose(),rt.dispose(),xt.dispose(),at.dispose(),ut.dispose(),At.dispose(),At.removeEventListener("sessionstart",el),At.removeEventListener("sessionend",rl),Xn.stop()};function ge(S){S.preventDefault(),xa("WebGLRenderer: Context Lost."),L=!0}function ie(){xa("WebGLRenderer: Context Restored."),L=!1;let S=G.autoReset,D=Nt.enabled,j=Nt.autoUpdate,H=Nt.needsUpdate,W=Nt.type;Pt(),G.autoReset=S,Nt.enabled=D,Nt.autoUpdate=j,Nt.needsUpdate=H,Nt.type=W}function Br(S){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Hr(S){let D=S.target;D.removeEventListener("dispose",Hr),mu(D)}function mu(S){gu(S),Y.remove(S)}function gu(S){let D=Y.get(S).programs;D!==void 0&&(D.forEach(function(j){ut.releaseProgram(j)}),S.isShaderMaterial&&ut.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,j,H,W,yt){D===null&&(D=dr);let Mt=W.isMesh&&W.matrixWorld.determinantAffine()<0,_t=xu(S,D,j,H,W);x.setMaterial(H,Mt);let wt=j.index,Rt=1;if(H.wireframe===!0){if(wt=tt.getWireframeAttribute(j),wt===void 0)return;Rt=2}let Ht=j.drawRange,$t=j.attributes.position,Tt=Ht.start*Rt,ae=(Ht.start+Ht.count)*Rt;yt!==null&&(Tt=Math.max(Tt,yt.start*Rt),ae=Math.min(ae,(yt.start+yt.count)*Rt)),wt!==null?(Tt=Math.max(Tt,0),ae=Math.min(ae,wt.count)):$t!=null&&(Tt=Math.max(Tt,0),ae=Math.min(ae,$t.count));let Ue=ae-Tt;if(Ue<0||Ue===1/0)return;xt.setup(W,H,_t,j,wt);let be,de=ft;if(wt!==null&&(be=lt.get(wt),de=et,de.setIndex(be)),W.isMesh)H.wireframe===!0?(x.setLineWidth(H.wireframeLinewidth*De()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(W.isLine){let rr=H.linewidth;rr===void 0&&(rr=1),x.setLineWidth(rr*De()),W.isLineSegments?de.setMode(F.LINES):W.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else W.isPoints?de.setMode(F.POINTS):W.isSprite&&de.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))de.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let rr=W._multiDrawStarts,bt=W._multiDrawCounts,or=W._multiDrawCount,ee=wt?lt.get(wt).bytesPerElement:1,vr=Y.get(H).currentProgram.getUniforms();for(let Wr=0;Wr<or;Wr++)vr.setValue(F,"_gl_DrawID",Wr),de.render(rr[Wr]/ee,bt[Wr])}else if(W.isInstancedMesh)de.renderInstances(Tt,Ue,W.count);else if(j.isInstancedBufferGeometry){let rr=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,bt=Math.min(j.instanceCount,rr);de.renderInstances(Tt,Ue,bt)}else de.render(Tt,Ue)};function tl(S,D,j,H){B!==null&&S.isNodeMaterial&&B.setObject(H,S),re===!0&&It.setState(S,j,!1),S.transparent===!0&&S.side===wr&&S.forceSinglePass===!1?(S.side=Ge,S.needsUpdate=!0,$a(S,D,H),S.side=Vn,S.needsUpdate=!0,$a(S,D,H),S.side=wr):$a(S,D,H)}this.compile=function(S,D,j=null){j===null&&(j=S),B!==null&&B.renderStart(S,D,j),M=dt.get(j),M.init(D),y.push(M),j.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),S!==j&&S.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),me=this.localClippingEnabled,re=It.init(this.clippingPlanes,me),re===!0&&It.setGlobalState(this.clippingPlanes,D),B!==null&&Nt.render(M.state.shadowsArray,j,D);let H=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let yt=W.material;if(yt)if(Array.isArray(yt))for(let Mt=0;Mt<yt.length;Mt++){let _t=yt[Mt];tl(_t,j,D,W),H.add(_t)}else tl(yt,j,D,W),H.add(yt)}),M=y.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(S,D,j=null){let H=this.compile(S,D,j);return new Promise(W=>{function yt(){if(H.forEach(function(Mt){let wt=Y.get(Mt).currentProgram;(wt===void 0||wt.isReady())&&H.delete(Mt)}),H.size===0){W(S);return}setTimeout(yt,10)}oe.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let p0=null;function _u(S){p0&&p0(S)}function el(){Xn.stop()}function rl(){Xn.start()}let Xn=new Yh;Xn.setAnimationLoop(_u),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(S){p0=S,At.setAnimationLoop(S),S===null?Xn.stop():Xn.start()},At.addEventListener("sessionstart",el),At.addEventListener("sessionend",rl),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(S,D);let j=At.enabled===!0&&At.isPresenting===!0,H=E!==null&&(K===null||j)&&E.begin(I,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(D),D=At.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,D,K),M=dt.get(S,y.length),M.init(D),M.state.textureUnits=$.getTextureUnits(),y.push(M),Kt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Jt.setFromProjectionMatrix(Kt,Dr,D.reversedDepth),me=this.localClippingEnabled,re=It.init(this.clippingPlanes,me),v=mt.get(S,w.length),v.init(),w.push(v),At.enabled===!0&&At.isPresenting===!0){let Mt=I.xr.getDepthSensingMesh();Mt!==null&&m0(Mt,D,-1/0,I.sortObjects)}m0(S,D,0,I.sortObjects),v.finish(),B!==null&&B.updateLights(M.state.lightsArray),I.sortObjects===!0&&v.sort(St,zt),Ae=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Ae&&Gt.addToRenderList(v,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),re===!0&&It.beginShadows();let W=M.state.shadowsArray;if(Nt.render(W,S,D),re===!0&&It.endShadows(),(H&&E.hasRenderPass())===!1){let Mt=v.opaque,_t=v.transmissive;if(M.setupLights(),D.isArrayCamera){let wt=D.cameras;if(_t.length>0)for(let Rt=0,Ht=wt.length;Rt<Ht;Rt++){let $t=wt[Rt];il(Mt,_t,S,$t)}Ae&&Gt.render(S);for(let Rt=0,Ht=wt.length;Rt<Ht;Rt++){let $t=wt[Rt];nl(v,S,$t,$t.viewport)}}else _t.length>0&&il(Mt,_t,S,D),Ae&&Gt.render(S),nl(v,S,D)}K!==null&&z===0&&($.updateMultisampleRenderTarget(K),$.updateRenderTargetMipmap(K)),H&&E.end(I),S.isScene===!0&&S.onAfterRender(I,S,D),xt.resetDefaultState(),O=-1,q=null,y.pop(),y.length>0?(M=y[y.length-1],$.setTextureUnits(M.state.textureUnits),re===!0&&It.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,w.pop(),w.length>0?v=w[w.length-1]:v=null,B!==null&&B.renderEnd()};function m0(S,D,j,H){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLightProbeGrid)M.pushLightProbeGrid(S);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(Jt)){H&&Ye.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Kt);let Mt=rt.update(S),_t=S.material;_t.visible&&v.push(S,Mt,_t,j,Ye.z,null,D)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(Jt))){let Mt=rt.update(S),_t=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ye.copy(S.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ye.copy(Mt.boundingSphere.center)),Ye.applyMatrix4(S.matrixWorld).applyMatrix4(Kt)),Array.isArray(_t)){let wt=Mt.groups;for(let Rt=0,Ht=wt.length;Rt<Ht;Rt++){let $t=wt[Rt],Tt=_t[$t.materialIndex];Tt&&Tt.visible&&v.push(S,Mt,Tt,j,Ye.z,$t,D)}}else _t.visible&&v.push(S,Mt,_t,j,Ye.z,null,D)}}let yt=S.children;for(let Mt=0,_t=yt.length;Mt<_t;Mt++)m0(yt[Mt],D,j,H)}function nl(S,D,j,H){let{opaque:W,transmissive:yt,transparent:Mt}=S;M.setupLightsView(j),re===!0&&It.setGlobalState(I.clippingPlanes,j),H&&x.viewport(X.copy(H)),W.length>0&&Ja(W,D,j),yt.length>0&&Ja(yt,D,j),Mt.length>0&&Ja(Mt,D,j),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function il(S,D,j,H){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Tt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Ze(1,1,{generateMipmaps:!0,type:Tt?ur:fr,minFilter:Tr,samples:Math.max(4,C.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let yt=M.state.transmissionRenderTarget[H.id],Mt=H.viewport||X;yt.setSize(Mt.z*I.transmissionResolutionScale,Mt.w*I.transmissionResolutionScale);let _t=I.getRenderTarget(),wt=I.getActiveCubeFace(),Rt=I.getActiveMipmapLevel();I.setRenderTarget(yt),I.getClearColor(kt),Lt=I.getClearAlpha(),Lt<1&&I.setClearColor(16777215,.5),I.clear(),Ae&&Gt.render(j);let Ht=I.toneMapping;I.toneMapping=hr;let $t=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),re===!0&&It.setGlobalState(I.clippingPlanes,H),Ja(S,j,H),$.updateMultisampleRenderTarget(yt),$.updateRenderTargetMipmap(yt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ae=0,Ue=D.length;ae<Ue;ae++){let be=D[ae],{object:de,geometry:rr,material:bt,group:or}=be;if(bt.side===wr&&de.layers.test(H.layers)){let ee=bt.side;bt.side=Ge,bt.needsUpdate=!0,al(de,j,H,rr,bt,or),bt.side=ee,bt.needsUpdate=!0,Tt=!0}}Tt===!0&&($.updateMultisampleRenderTarget(yt),$.updateRenderTargetMipmap(yt))}I.setRenderTarget(_t,wt,Rt),I.setClearColor(kt,Lt),$t!==void 0&&(H.viewport=$t),I.toneMapping=Ht}function Ja(S,D,j){let H=D.isScene===!0?D.overrideMaterial:null;for(let W=0,yt=S.length;W<yt;W++){let Mt=S[W],{object:_t,geometry:wt,group:Rt}=Mt,Ht=Mt.material;Ht.allowOverride===!0&&H!==null&&(Ht=H),_t.layers.test(j.layers)&&al(_t,D,j,wt,Ht,Rt)}}function al(S,D,j,H,W,yt){B!==null&&W.isNodeMaterial&&B.setObject(S,W),S.onBeforeRender(I,D,j,H,W,yt),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(I,D,j,H,S,yt),W.transparent===!0&&W.side===wr&&W.forceSinglePass===!1?(W.side=Ge,W.needsUpdate=!0,I.renderBufferDirect(j,D,H,W,S,yt),W.side=Vn,W.needsUpdate=!0,I.renderBufferDirect(j,D,H,W,S,yt),W.side=wr):I.renderBufferDirect(j,D,H,W,S,yt),S.onAfterRender(I,D,j,H,W,yt)}function $a(S,D,j){D.isScene!==!0&&(D=dr);let H=Y.get(S),W=M.state.lights,yt=M.state.shadowsArray,Mt=W.state.version,_t=ut.getParameters(S,W.state,yt,D,j,M.state.lightProbeGridArray),wt=ut.getProgramCacheKey(_t),Rt=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Ht=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=ct.get(S.envMap||H.environment,Ht),H.envMapRotation=H.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Rt===void 0&&(S.addEventListener("dispose",Hr),Rt=new Map,H.programs=Rt);let $t=Rt.get(wt);if($t!==void 0){if(H.currentProgram===$t&&H.lightsStateVersion===Mt)return ol(S,_t),$t}else _t.uniforms=ut.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,j,_t),S.onBeforeCompile(_t,I),$t=ut.acquireProgram(_t,wt),Rt.set(wt,$t),H.uniforms=_t.uniforms;let Tt=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Tt.clippingPlanes=It.uniform),ol(S,_t),H.needsLights=vu(S),H.lightsStateVersion=Mt,H.needsLights&&(Tt.ambientLightColor.value=W.state.ambient,Tt.lightProbe.value=W.state.probe,Tt.sunLights.value=W.state.sun,Tt.sunLightShadows.value=W.state.sunShadow,Tt.directionalLights.value=W.state.directional,Tt.directionalLightShadows.value=W.state.directionalShadow,Tt.spotLights.value=W.state.spot,Tt.spotLightShadows.value=W.state.spotShadow,Tt.rectAreaLights.value=W.state.rectArea,Tt.ltc_1.value=W.state.rectAreaLTC1,Tt.ltc_2.value=W.state.rectAreaLTC2,Tt.pointLights.value=W.state.point,Tt.pointLightShadows.value=W.state.pointShadow,Tt.hemisphereLights.value=W.state.hemi,Tt.sunShadowMatrix.value=W.state.sunShadowMatrix,Tt.sunShadowCascade.value=W.state.sunShadowCascade,Tt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Tt.spotLightMatrix.value=W.state.spotLightMatrix,Tt.spotLightMap.value=W.state.spotLightMap,Tt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.lightProbeGrid=M.state.lightProbeGridArray.length>0,H.currentProgram=$t,H.uniformsList=null,$t}function sl(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=$i.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function ol(S,D){let j=Y.get(S);j.outputColorSpace=D.outputColorSpace,j.batching=D.batching,j.batchingColor=D.batchingColor,j.instancing=D.instancing,j.instancingColor=D.instancingColor,j.instancingMorph=D.instancingMorph,j.skinning=D.skinning,j.morphTargets=D.morphTargets,j.morphNormals=D.morphNormals,j.morphColors=D.morphColors,j.morphTargetsCount=D.morphTargetsCount,j.numClippingPlanes=D.numClippingPlanes,j.numIntersection=D.numClipIntersection,j.vertexAlphas=D.vertexAlphas,j.vertexTangents=D.vertexTangents,j.toneMapping=D.toneMapping}function yu(S,D){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;b.setFromMatrixPosition(D.matrixWorld);for(let j=0,H=S.length;j<H;j++){let W=S[j];if(W.texture!==null&&W.boundingBox.containsPoint(b))return W}return null}function xu(S,D,j,H,W){D.isScene!==!0&&(D=dr),$.resetTextureUnits();let yt=D.fog,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,_t=K===null?I.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Qt.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Rt=ct.get(H.envMap||Mt,wt),Ht=H.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,$t=!!j.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Tt=!!j.morphAttributes.position,ae=!!j.morphAttributes.normal,Ue=!!j.morphAttributes.color,be=hr;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(be=I.toneMapping);let de=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rr=de!==void 0?de.length:0,bt=Y.get(H),or=M.state.lights;if(re===!0&&(me===!0||S!==q)){let _e=S===q&&H.id===O;It.setState(H,S,_e)}let ee=!1;H.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==or.state.version||bt.outputColorSpace!==_t||W.isBatchedMesh&&bt.batching===!1||!W.isBatchedMesh&&bt.batching===!0||W.isBatchedMesh&&bt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&bt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&bt.instancing===!1||!W.isInstancedMesh&&bt.instancing===!0||W.isSkinnedMesh&&bt.skinning===!1||!W.isSkinnedMesh&&bt.skinning===!0||W.isInstancedMesh&&bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&bt.instancingMorph===!1&&W.morphTexture!==null||bt.envMap!==Rt||H.fog===!0&&bt.fog!==yt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==It.numPlanes||bt.numIntersection!==It.numIntersection)||bt.vertexAlphas!==Ht||bt.vertexTangents!==$t||bt.morphTargets!==Tt||bt.morphNormals!==ae||bt.morphColors!==Ue||bt.toneMapping!==be||bt.morphTargetsCount!==rr||!!bt.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(ee=!0):(ee=!0,bt.__version=H.version);let vr=bt.currentProgram;ee===!0&&(vr=$a(H,D,W),B&&H.isNodeMaterial&&B.onUpdateProgram(H,vr,bt));let Wr=!1,Tn=!1,_i=!1,he=vr.getUniforms(),Be=bt.uniforms;if(x.useProgram(vr.program)&&(Wr=!0,Tn=!0,_i=!0),H.id!==O&&(O=H.id,Tn=!0),bt.needsLights){let _e=yu(M.state.lightProbeGridArray,W);bt.lightProbeGrid!==_e&&(bt.lightProbeGrid=_e,Tn=!0)}if(Wr||q!==S){x.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),he.setValue(F,"projectionMatrix",S.projectionMatrix),he.setValue(F,"viewMatrix",S.matrixWorldInverse);let An=he.map.cameraPosition;An!==void 0&&An.setValue(F,Me.setFromMatrixPosition(S.matrixWorld)),C.logarithmicDepthBuffer&&he.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&he.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),q!==S&&(q=S,Tn=!0,_i=!0)}if(bt.needsLights&&(or.state.sunShadowMap.length>0&&he.setValue(F,"sunShadowMap",or.state.sunShadowMap,$),or.state.directionalShadowMap.length>0&&he.setValue(F,"directionalShadowMap",or.state.directionalShadowMap,$),or.state.spotShadowMap.length>0&&he.setValue(F,"spotShadowMap",or.state.spotShadowMap,$),or.state.pointShadowMap.length>0&&he.setValue(F,"pointShadowMap",or.state.pointShadowMap,$)),W.isSkinnedMesh){he.setOptional(F,W,"bindMatrix"),he.setOptional(F,W,"bindMatrixInverse");let _e=W.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),he.setValue(F,"boneTexture",_e.boneTexture,$))}W.isBatchedMesh&&(he.setOptional(F,W,"batchingTexture"),he.setValue(F,"batchingTexture",W._matricesTexture,$),he.setOptional(F,W,"batchingIdTexture"),he.setValue(F,"batchingIdTexture",W._indirectTexture,$),he.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&he.setValue(F,"batchingColorTexture",W._colorsTexture,$));let En=j.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&U.update(W,j,vr),(Tn||bt.receiveShadow!==W.receiveShadow)&&(bt.receiveShadow=W.receiveShadow,he.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(Be.envMapIntensity.value=D.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=X1()),Tn){if(he.setValue(F,"toneMappingExposure",I.toneMappingExposure),bt.needsLights&&bu(Be,_i),yt&&H.fog===!0&&Bt.refreshFogUniforms(Be,yt),Bt.refreshMaterialUniforms(Be,H,nt,Q,M.state.transmissionRenderTarget[S.id]),bt.needsLights&&bt.lightProbeGrid){let _e=bt.lightProbeGrid;Be.probesSH.value=_e.texture,Be.probesMin.value.copy(_e.boundingBox.min),Be.probesMax.value.copy(_e.boundingBox.max),Be.probesResolution.value.copy(_e.resolution)}$i.upload(F,sl(bt),Be,$)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&($i.upload(F,sl(bt),Be,$),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&he.setValue(F,"center",W.center),he.setValue(F,"modelViewMatrix",W.modelViewMatrix),he.setValue(F,"normalMatrix",W.normalMatrix),he.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let _e=H.uniformsGroups;for(let An=0,yi=_e.length;An<yi;An++){let ll=_e[An];at.update(ll,vr),at.bind(ll,vr)}}return vr}function bu(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function vu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,D,j){let H=Y.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Y.get(S.texture).__webglTexture=D,Y.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:j,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let j=Y.get(S);j.__webglFramebuffer=D,j.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,j=0){K=S,k=D,z=j;let H=null,W=!1,yt=!1;if(S){let _t=Y.get(S);if(_t.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),X.copy(S.viewport),ht.copy(S.scissor),ot=S.scissorTest,x.viewport(X),x.scissor(ht),x.setScissorTest(ot),O=-1;return}else if(_t.__webglFramebuffer===void 0)$.setupRenderTarget(S);else if(_t.__hasExternalTextures)$.rebindTextures(S,Y.get(S.texture).__webglTexture,Y.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ht=S.depthTexture;if(_t.__boundDepthTexture!==Ht){if(Ht!==null&&Y.has(Ht)&&(S.width!==Ht.image.width||S.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(S)}}let wt=S.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(yt=!0);let Rt=Y.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Rt[D])?H=Rt[D][j]:H=Rt[D],W=!0):S.samples>0&&$.useMultisampledRTT(S)===!1?H=Y.get(S).__webglMultisampledFramebuffer:Array.isArray(Rt)?H=Rt[j]:H=Rt,X.copy(S.viewport),ht.copy(S.scissor),ot=S.scissorTest}else X.copy(vt).multiplyScalar(nt).floor(),ht.copy(Yt).multiplyScalar(nt).floor(),ot=Ve;if(j!==0&&(H=N),x.bindFramebuffer(F.FRAMEBUFFER,H)&&x.drawBuffers(S,H),x.viewport(X),x.scissor(ht),x.setScissorTest(ot),W){let _t=Y.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,_t.__webglTexture,j)}else if(yt){let _t=D;for(let wt=0;wt<S.textures.length;wt++){let Rt=Y.get(S.textures[wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+wt,Rt.__webglTexture,j,_t)}}else if(S!==null&&j!==0){let _t=Y.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,j)}O=-1};function cl(S){let D=Y.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=C.textureFormatReadable(S.format),D.__typeReadable=C.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,j,H,W,yt,Mt,_t=0){if(!(S&&S.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Y.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(wt=wt[Mt]),wt){x.bindFramebuffer(F.FRAMEBUFFER,wt);try{let Rt=S.textures[_t],Ht=Rt.format,$t=Rt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let Tt=cl(Rt);if(Tt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-H&&j>=0&&j<=S.height-W&&F.readPixels(D,j,H,W,pt.convert(Ht),pt.convert($t),yt)}finally{let Rt=K!==null?Y.get(K).__webglFramebuffer:null;x.bindFramebuffer(F.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(S,D,j,H,W,yt,Mt,_t=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Y.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(wt=wt[Mt]),wt)if(D>=0&&D<=S.width-H&&j>=0&&j<=S.height-W){x.bindFramebuffer(F.FRAMEBUFFER,wt);let Rt=S.textures[_t],Ht=Rt.format,$t=Rt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let Tt=cl(Rt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ae),F.bufferData(F.PIXEL_PACK_BUFFER,yt.byteLength,F.STREAM_READ),F.readPixels(D,j,H,W,pt.convert(Ht),pt.convert($t),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ue=K!==null?Y.get(K).__webglFramebuffer:null;x.bindFramebuffer(F.FRAMEBUFFER,Ue);let be=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yh(F,be,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,yt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ae),F.deleteSync(be),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,j=0){let H=Math.pow(2,-j),W=Math.floor(S.image.width*H),yt=Math.floor(S.image.height*H),Mt=D!==null?D.x:0,_t=D!==null?D.y:0;$.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,Mt,_t,W,yt),x.unbindTexture()},this.copyTextureToTexture=function(S,D,j=null,H=null,W=0,yt=0){let Mt,_t,wt,Rt,Ht,$t,Tt,ae,Ue,be=S.isCompressedTexture?S.mipmaps[yt]:S.image;if(j!==null)Mt=j.max.x-j.min.x,_t=j.max.y-j.min.y,wt=j.isBox3?j.max.z-j.min.z:1,Rt=j.min.x,Ht=j.min.y,$t=j.isBox3?j.min.z:0;else{let Be=Math.pow(2,-W);Mt=Math.floor(be.width*Be),_t=Math.floor(be.height*Be),S.isDataArrayTexture?wt=be.depth:S.isData3DTexture?wt=Math.floor(be.depth*Be):wt=1,Rt=0,Ht=0,$t=0}H!==null?(Tt=H.x,ae=H.y,Ue=H.z):(Tt=0,ae=0,Ue=0);let de=pt.convert(D.format),rr=pt.convert(D.type),bt;D.isData3DTexture?($.setTexture3D(D,0),bt=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?($.setTexture2DArray(D,0),bt=F.TEXTURE_2D_ARRAY):($.setTexture2D(D,0),bt=F.TEXTURE_2D),x.activeTexture(F.TEXTURE0),x.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),x.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),x.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let or=x.getParameter(F.UNPACK_ROW_LENGTH),ee=x.getParameter(F.UNPACK_IMAGE_HEIGHT),vr=x.getParameter(F.UNPACK_SKIP_PIXELS),Wr=x.getParameter(F.UNPACK_SKIP_ROWS),Tn=x.getParameter(F.UNPACK_SKIP_IMAGES);x.pixelStorei(F.UNPACK_ROW_LENGTH,be.width),x.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be.height),x.pixelStorei(F.UNPACK_SKIP_PIXELS,Rt),x.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),x.pixelStorei(F.UNPACK_SKIP_IMAGES,$t);let _i=S.isDataArrayTexture||S.isData3DTexture,he=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let Be=Y.get(S),En=Y.get(D),_e=Y.get(Be.__renderTarget),An=Y.get(En.__renderTarget);x.bindFramebuffer(F.READ_FRAMEBUFFER,_e.__webglFramebuffer),x.bindFramebuffer(F.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let yi=0;yi<wt;yi++)_i&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Y.get(S).__webglTexture,W,$t+yi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Y.get(D).__webglTexture,yt,Ue+yi)),F.blitFramebuffer(Rt,Ht,Mt,_t,Tt,ae,Mt,_t,F.DEPTH_BUFFER_BIT,F.NEAREST);x.bindFramebuffer(F.READ_FRAMEBUFFER,null),x.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||Y.has(S)){let Be=Y.get(S),En=Y.get(D);x.bindFramebuffer(F.READ_FRAMEBUFFER,A),x.bindFramebuffer(F.DRAW_FRAMEBUFFER,P);for(let _e=0;_e<wt;_e++)_i?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.__webglTexture,W,$t+_e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Be.__webglTexture,W),he?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,En.__webglTexture,yt,Ue+_e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,En.__webglTexture,yt),W!==0?F.blitFramebuffer(Rt,Ht,Mt,_t,Tt,ae,Mt,_t,F.COLOR_BUFFER_BIT,F.NEAREST):he?F.copyTexSubImage3D(bt,yt,Tt,ae,Ue+_e,Rt,Ht,Mt,_t):F.copyTexSubImage2D(bt,yt,Tt,ae,Rt,Ht,Mt,_t);x.bindFramebuffer(F.READ_FRAMEBUFFER,null),x.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else he?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(bt,yt,Tt,ae,Ue,Mt,_t,wt,de,rr,be.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(bt,yt,Tt,ae,Ue,Mt,_t,wt,de,be.data):F.texSubImage3D(bt,yt,Tt,ae,Ue,Mt,_t,wt,de,rr,be):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,yt,Tt,ae,Mt,_t,de,rr,be.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,yt,Tt,ae,be.width,be.height,de,be.data):F.texSubImage2D(F.TEXTURE_2D,yt,Tt,ae,Mt,_t,de,rr,be);x.pixelStorei(F.UNPACK_ROW_LENGTH,or),x.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ee),x.pixelStorei(F.UNPACK_SKIP_PIXELS,vr),x.pixelStorei(F.UNPACK_SKIP_ROWS,Wr),x.pixelStorei(F.UNPACK_SKIP_IMAGES,Tn),yt===0&&D.generateMipmaps&&F.generateMipmap(bt),x.unbindTexture()},this.initRenderTarget=function(S){Y.get(S).__webglFramebuffer===void 0&&$.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?$.setTextureCube(S,0):S.isData3DTexture?$.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?$.setTexture2DArray(S,0):$.setTexture2D(S,0),x.unbindTexture()},this.resetState=function(){k=0,z=0,K=null,x.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var st=.05,ce=(n,t,e)=>new V(n,t,e),Wa=ce(0,1,0),Z1=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],ta=new Le({vertexColors:!0}),J1={value:0},xr={mix:{value:0},lo:{value:new Et},hi:{value:new Et}};ta.onBeforeCompile=n=>{Object.assign(n.uniforms,{lines:J1,tintMix:xr.mix,tintLo:xr.lo,tintHi:xr.hi}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 q; varying vec2 vq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vq = q;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vq; uniform float lines, tintMix; uniform vec3 tintLo, tintHi;`).replace("#include <color_fragment>",`#include <color_fragment>
if (tintMix > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, mix(tintLo, tintHi, smoothstep(0.0, 0.75, sqrt(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))))), tintMix);
{ vec2 e = min(vq, 1.0 - vq) / fwidth(vq); diffuseColor.rgb *= 1.0 - lines * 0.45 * (1.0 - smoothstep(0.4, 1.3, min(e.x, e.y))); }`)};var $1=(n,t)=>{let e=[0,1,2].map(r=>Math.round(t[r]-n.at[r]));return e.some((r,i)=>r<0||r>=n.s[i])?-1:(e[0]*n.s[1]+e[1])*n.s[2]+e[2]},K1=(n,t)=>{let e=$1(n,t);return e<0?".":n.v[e]};var Q1=n=>{let t=[],e=0;for(let r=0;r<n.s[0];r++)for(let i=0;i<n.s[1];i++)for(let a=0;a<n.s[2];a++,e++)n.v[e]!=="."&&t.push([[n.at[0]+r,n.at[1]+i,n.at[2]+a],n.v[e]]);return t};function tg(n,t){let e=[],r=[],i=[],a=[],s=[],o=[],c=new Et,l=n.n||[...n.at,n.s[0]];for(let[h,m]of Q1(n)){let g=Math.imul(Math.round(h[0]-l[0])*73+Math.round(h[1]-l[1])*179+Math.round(h[2]-l[2])*283+l[3]*31+7,374761393);g=((g^g>>>13)>>>0)%100;let _=t[m]||"#ff00ff";c.set(_).multiplyScalar(_==="#14101b"?1:.9+g*.0016);for(let f of Z1){if(K1(n,[h[0]+f[0],h[1]+f[1],h[2]+f[2]])!==".")continue;let p=f[0]?[0,1,0]:[1,0,0],T=[f[1]*p[2]-f[2]*p[1],f[2]*p[0]-f[0]*p[2],f[0]*p[1]-f[1]*p[0]],R=e.length/3;for(let[b,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){for(let M=0;M<3;M++)e.push((h[M]+(f[M]+p[M]*b+T[M]*v)/2)*st);r.push(...f),i.push(c.r,c.g,c.b),a.push((b+1)/2,(v+1)/2)}s.push(R,R+1,R+2,R,R+2,R+3),o.push([h,f])}}let u=new Te,d=(h,m,g)=>u.setAttribute(h,new ke(m,g));return d("position",e,3),d("normal",r,3),d("color",i,3),d("q",a,2),u.setIndex(s),u.userData.quads=o,u}var eg={pad:"Shoulder",ua:"Upper arm",fa:"Forearm",hand:"Hand",tl:"Upper leg",sl:"Lower leg",foot:"Foot"},Qh={hero:{head:"Head",crest:"Head, sways",torso:"Chest",pelvis:"Hips",clothF:"Cloth, front",clothB:"Cloth, back",skirt:"Long skirt, middle",skirtF:"Long skirt, front",skirtB:"Long skirt, back",cape:"Cloak",capeL:"Cloak, lower half",jaw:"Jaw",armour:"Bone armour (Bone armour move only)",itemR:"Held in right hand",itemL:"Held in left hand",bite:"Jaw of what the right hand holds",prop:"Item in use, in the left hand",rodR:"Scroll, right rod",rodL:"Scroll, left rod",sheet:"Scroll, its sheet",...Object.fromEntries(["R","L"].flatMap(n=>Object.entries(eg).map(([t,e])=>[n+t,e+(n==="R"?", right":", left")])))},still:{base:"On the ground"},rig:{base:"On the ground"}};var rg=.13,sn=class{constructor(t,e,r={}){this.root=new fe,this.body=new fe,this.root.add(this.body),this.kind=t,this.dim=e,this.bone={},this.mesh={};for(let a in Qh[t])this.bone[a]=new fe;let i=this.bone;for(let a in i)(a==="crest"||a==="jaw"?i.head:/^(cloth|skirt)/.test(a)?i.pelvis:a==="cape"||a==="armour"?i.torso:a==="capeL"?i.cape:a==="bite"?i.itemR:this.body).add(i[a]);if(t==="hero"){i.crest.position.y=.02,i.clothF.position.set(3.5*st,.1,0),i.clothB.position.set(-3.5*st,.1,0);for(let s of["skirt","skirtF","skirtB"])i[s].position.y=.1;let a=e&&e.cape||[-3.5,9,9];if(i.cape.position.set(a[0]*st,a[1]*st,0),i.capeL.position.y=-a[2]*st,i.bite.position.set(-1.5*st,4*st,0),e&&e.k)for(let s of["crest","clothF","clothB"])i[s].position.multiplyScalar(e.k)}this.joints=r;for(let a in r)i[a]=new fe;for(let a in r)(i[r[a].up]||this.body).add(i[a]),i[a].position.set(...r[a].p).multiplyScalar(st)}build(t,e){let r=this.mesh[t.id],i=tg(t,t.pal||e);r?(r.userData.keep||r.geometry.dispose(),r.geometry=i):(r=this.mesh[t.id]=new jt(i,ta),r.castShadow=r.receiveShadow=!0);let a=this.bone[t.bone]||Object.values(this.bone)[0];return r.parent!==a&&a.add(r),r.userData.id=t.id,r.position.set(...t.p).multiplyScalar(st),r.rotation.set(...t.r.map(s=>s*Math.PI/180)),r.visible=!t.hide,r}drop(t){let e=this.mesh[t];e&&(e.removeFromParent(),e.geometry.dispose(),delete this.mesh[t])}ik(t,e,r,i,a){let s=e.clone().sub(t),o=s.length();s.normalize(),o=Math.min(o,(r+i)*.995);let c=(r*r+o*o-i*i)/(2*o),l=Math.sqrt(Math.max(0,r*r-c*c)),u=a.clone().addScaledVector(s,-a.dot(s)).normalize();return[t.clone().addScaledVector(s,c).addScaledVector(u,l),t.clone().addScaledVector(s,o)]}aimY(t,e,r,i){let a=r.clone().sub(e).normalize(),s=i.clone().addScaledVector(a,-i.dot(a)).normalize(),o=s.clone().cross(a);t.position.copy(e),t.quaternion.setFromRotationMatrix(new Wt().makeBasis(s,a,o))}pose(t){for(let e in this.joints){let r=t[e],i=this.joints[e].p,a=this.bone[e];r&&(a.position.set(i[0]+r[0],i[1]+r[1],i[2]+r[2]).multiplyScalar(st),a.rotation.set(...[3,4,5].map(s=>r[s]*Math.PI/180)),a.scale.set(r[6],r[7],r[8]),a.visible=Math.max(r[6],r[7],r[8])>.02)}this.kind==="hero"&&this.poseBody(t)}poseBody(t){let e=this.dim,r=this.bone,i=(B,N)=>new Pe().setFromAxisAngle(B,N),a=ce(1,0,0),s=ce(0,0,1),o=ce(t.x,t.y,0),c=ce(t.x+t.hx,e.hip+t.y-t.dip,0),l=i(Wa,t.tw),u=i(s,-t.lean),d=i(a,t.roll);r.pelvis.position.copy(c),r.pelvis.quaternion.copy(i(s,-t.lean*.35).multiply(i(Wa,t.tw*.4)));let h=u.clone().multiply(d).multiply(l),m=c.clone().add(ce(0,e.waist,0).applyQuaternion(r.pelvis.quaternion));r.torso.position.copy(m),r.torso.quaternion.copy(h),r.head.position.copy(m).add(ce(.02,e.neck,0).applyQuaternion(h)),r.head.quaternion.copy(i(s,-t.lean*.45-t.hp).multiply(i(Wa,t.hy+t.tw*.25))),r.crest.rotation.z=t.wind*7/30,r.clothF.rotation.z=t.cloth+.1+Math.max(0,t.lean*.3),r.clothB.rotation.z=t.cloth-.12;let g=ce(1,0,0),_=[t.S,t.H],f=[t.fS,t.fH],p=[],T=[],R=ce(...t.sd);R.lengthSq()<1e-4&&R.set(0,1,0),R.normalize(),this.body.rotation.y=t.spin||0,["R","L"].forEach((B,N)=>{let A=N?1:-1,P=m.clone().add(ce(0,e.shY,A*e.shZ).applyQuaternion(h)),k=ce(..._[N]).add(o);k.y-=t.dip*.85+rg,N&&t.two&&k.lerp(p[0].clone().addScaledVector(R,t.grip||.3),t.two);let[z,K]=this.ik(P,k,e.uA,e.fA,ce(-.45,-.75,A*.55).applyQuaternion(l));this.aimY(r[B+"ua"],P,z,g),this.aimY(r[B+"fa"],z,K,g),r[B+"hand"].position.copy(K),r[B+"hand"].quaternion.copy(r[B+"fa"].quaternion);let O=K.y>P.y+.05?Math.min(.7,(K.y-P.y)*1.6):0;r[B+"pad"].position.copy(P),r[B+"pad"].quaternion.copy(h).multiply(i(a,-A*O));let q=c.clone().add(ce(0,-.02,A*(e.hz||.115)).applyQuaternion(r.pelvis.quaternion)),X=f[N],ht=ce(t.x+X[0],t.y+.1+X[1],X[2]),[ot,kt]=this.ik(q,ht,e.th,e.sh,ce(1,.1,A*.22));this.aimY(r[B+"tl"],q,ot,g),this.aimY(r[B+"sl"],ot,kt,ce(1,0,A*.15)),r[B+"foot"].position.copy(kt),r[B+"foot"].quaternion.copy(i(Wa,-A*.22).multiply(i(s,t.toe[N]))),p.push(K),T.push(ot,kt)});let b=ce(.15,.1,1),v=R.clone().cross(b).normalize();r.itemR.position.copy(p[0]),r.itemR.quaternion.setFromRotationMatrix(new Wt().makeBasis(v,R,v.clone().cross(R)));let M=ce(...t.hn);M.lengthSq()<1e-4&&M.set(0,0,1),M.normalize();let w=ce(...t.hu).addScaledVector(M,-ce(...t.hu).dot(M));if(w.lengthSq()<1e-4&&w.set(-1,0,0),w.normalize(),r.itemL.quaternion.setFromRotationMatrix(new Wt().makeBasis(w.clone().cross(M),w,M)),r.itemL.position.copy(p[1]).addScaledVector(M,e.off??.13),r.itemL.visible=!t.noShield,this.held(t,p,m,h),t.drop){let B=ce(.62,.06,-.42).add(o);B.y-=t.y,r.itemR.position.lerp(B,t.drop),r.itemR.quaternion.slerp(new Pe().setFromAxisAngle(s,-1.55),t.drop)}r.jaw.rotation.z=-.5*(t.open||0),r.jaw.position.y=-.05*(t.open||0),r.bite.rotation.z=-.75*(t.bite||0),r.armour.visible=t.bones>.5,r.cape.rotation.z=Math.min(-.1,t.lean)-(t.cape||0),r.capeL.rotation.z=-.5*(t.cape||0)+.04;let y=r.pelvis.matrix.compose(r.pelvis.position,r.pelvis.quaternion,r.pelvis.scale).clone().invert(),E=T.map(B=>B.clone().applyMatrix4(y)),I=B=>Math.max(0,...E.map(N=>Math.atan2(N.x*B-.07,.1-N.y)));r.skirtF.rotation.z=Math.min(1.1,I(1)*.85)+Math.max(0,t.cloth),r.skirtB.rotation.z=-Math.min(1.1,I(-1)*.85)+Math.min(0,t.cloth);let L=c.y+.1-t.y;for(let B of["skirt","skirtF","skirtB"])r[B].scale.y=Math.min(1,Math.max(.35,(L-.03)/.7/Math.cos(r[B].rotation.z*.8)));if(e.k)for(let B in Qh.hero)r[B].parent===this.body&&r[B].position.multiplyScalar(e.k)}};sn.prototype.held=function(n,t,e,r){let i=this.bone,a=(f,p)=>{f=ce(...f).normalize();let T=ce(...p).addScaledVector(f,-ce(...p).dot(f));return T.lengthSq()<.001&&T.set(0,1,0).addScaledVector(f,-f.y),T.normalize(),new Pe().setFromRotationMatrix(new Wt().makeBasis(T,f,T.clone().cross(f)))},s=(f,p,T,R)=>{p&&(f.position.lerp(e.clone().add(ce(-.34,.2,T).applyQuaternion(r)),p),f.quaternion.slerp(r.clone().multiply(R),p))};s(i.itemR,n.stow,.02,new Pe().setFromAxisAngle(ce(1,0,0),-.6)),s(i.itemL,n.sling,0,new Pe().setFromAxisAngle(ce(1,0,0),.6).multiply(new Pe().setFromAxisAngle(Wa,-Math.PI/2)));let o=n.ps||0,c=n.pu||[0,1,0],[l,u]=t,d=u.clone().sub(l),h=Math.max(o,.001);for(let f of["prop","rodR","rodL","sheet"])i[f].visible=o>.02;i.prop.position.copy(u),i.prop.quaternion.copy(a(c,n.pf||[1,0,0])),i.prop.scale.setScalar(h);let m=ce(...c),g=d.clone().normalize();m.addScaledVector(g,-m.dot(g)).normalize();let _=new Pe().setFromRotationMatrix(new Wt().makeBasis(m.clone().cross(g),m,g));i.rodR.position.copy(l),i.rodL.position.copy(u),i.sheet.position.copy(l).lerp(u,.5);for(let f of["rodR","rodL","sheet"])i[f].quaternion.copy(_),i[f].scale.setScalar(h);i.sheet.scale.z=Math.max(.05,d.length()/(11*st))};var ng={l:n=>n,i:n=>n*n,o:n=>1-(1-n)**2,io:n=>n*n*(3-2*n)},ig={noShield:1,bones:1};function ne(n,t,e){let r=t.keys,i=u=>({...n,...u[1]});t.loop&&(e=(e%t.len+t.len)%t.len);let a=r.findIndex(u=>u[0]>=e);if(a<0)return i(r.at(-1));if(!a)return i(r[0]);let s=i(r[a-1]),o=i(r[a]),c=ng[r[a][2]]((e-r[a-1][0])/(r[a][0]-r[a-1][0])),l={};for(let u in n)l[u]=ig[u]?(c<.5?s:o)[u]:Array.isArray(n[u])?s[u].map((d,h)=>d+(o[u][h]-d)*c):s[u]+(o[u]-s[u])*c;return l}function Ko(n,t={}){let e=n.bone,r={},i=(a,s,o,c)=>ce(s,o,c).applyQuaternion(e[a].quaternion).add(e[a].position).applyQuaternion(n.body.quaternion);for(let a of["R","L"]){let[s,o]=t[a]||(a==="R"?[.3,.86]:[0,.1]);r[a]=i("item"+a,0,0,0),r["mid"+a]=i("item"+a,0,s,0),r["tip"+a]=i("item"+a,0,o,0)}return r.mouth=i("head",.26,-.14,0),r.head=i("head",0,0,0),e.sheet&&(r.prop=e.sheet.parent&&n.scroll?i("sheet",0,0,0):i("prop",0,.35,0)),r.chest=i("torso",0,.28,0),r.out=i("itemL",0,.35,.05),r.in=i("itemL",0,-.35,.05),r}var ea={k:"#14101b",w:"#ffffff",W:"#c9cfe0",g:"#87899f",G:"#66537a",y:"#fcce56",Y:"#fdd433",a:"#e39b2d",o:"#ff7a2a",O:"#c8431a",r:"#b93c4e",R:"#862435",q:"#fb384b",Q:"#b10233",l:"#d3f7a6",L:"#4fd64a",m:"#0b7a1f",p:"#b765ad",v:"#dcb0ff",x:"#7f6bf0",V:"#a03bea",c:"#8fd8f0",u:"#0a97e3",U:"#0161b8",A:"#f5fcff",b:"#655446",B:"#936151",S:"#c79a59",d:"#552d34",s:"#e7e0dd",f:"#ff8db1",F:"#d8386f"},tu=5e3,qn=Math.PI*2,hi=n=>Math.max(0,Math.min(1,n)),pe=(n,t,e)=>new V(n,t,e),on=(n,t=0)=>{let e=Math.imul(n*127+t*911+17,374761393);return e^=e>>>13,(Math.imul(e,1274126177)>>>0)%1e4/1e4},Qo={};for(let n in ea)Qo[n]=new Et(ea[n]);var ag=["..ccccccc..",".ccccccccc.","ccccccccccc","ceeecccceee","ceeecccceee","ccccceccccc",".cccceecccc","..ccccccccc","..c.c.c.c.."],eu=["..c.c.c.c..","..cccccccc.","...cccccc.."],sg=[".x.x.","xxxxx","xxxxx",".xxx.","..x.."],ui=class{constructor(){this.root=new fe;let t=new Sr(st,st,st),e=(r,i)=>{let a=new ri(t,r,tu);return a.count=0,a.frustumCulled=!1,a.setColorAt(0,Qo.w),a.layers.set(i),this.root.add(a),a};this.litMat=new Le,this.solid=e(this.litMat,0),this.solid.castShadow=!0,this.glow=e(new Re,3),this.ghosts=[],this.ghostMats={},this.look={tint:null,rim:null},this.busy=!1}ghostMat(t){return this.ghostMats[t]||=Object.assign(new Re({color:ea[t]}),{onBeforeCompile:e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
gl_Position.z = gl_Position.w * 0.9999;`),e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{ vec2 g = floor(gl_FragCoord.xy / 4.0); if (mod(g.x + g.y, 2.0) > 0.5) discard; }`)}})}clear(){this.begin(),this.end(),this.look={tint:null,rim:null}}begin(){this.cells=[new Map,new Map];for(let t of this.ghosts)t.visible=!1;this.used=0,this.look={tint:null,rim:null}}put(t,e,r=0,i=1){let a=Math.round(t.x/st),s=Math.round(t.y/st),o=Math.round(t.z/st),c=this.cells[r?1:0];s<0||c.size>=tu||c.set(a+","+s+","+o,[a,s,o,e,i])}end(){let t=new Wt;[this.glow,this.solid].forEach((e,r)=>{let i=0;for(let[a,s,o,c,l]of this.cells[r].values())t.makeScale(l,l,l).setPosition(a*st,s*st,o*st),e.setMatrixAt(i,t),e.setColorAt(i++,Qo[c]||Qo.w);e.count=i,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}),this.busy=this.glow.count>0||this.used>0}draw(t,e,r,i,a){if(this.begin(),!t||!t.length){this.end();return}let s=new Map,o=l=>{let u=Math.round(l*2);return s.has(u)||(i(l),s.set(u,a())),s.get(u)},c=(l,u=e)=>{if(typeof l[0]=="number")return pe(...l);let[d,h]=typeof l=="string"?[l]:l,m=o(u)[d].clone();return h?m.add(pe(...h)):m};for(let[l,u]of t.entries()){let[d,h]=u.t;e<d||e>=h||og[u.k]?.(this,u,{ms:e,q:(e-d)/(h-d),age:e-d,left:h-e,at:o,place:c,seed:u.seed??l,fig:r,pose:i})}i(e),this.end()}ball(t,e,r,i,a=0,s=0){let o=Math.ceil(e+1);for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++)for(let u=-o;u<=o;u++){let d=Math.hypot(c,l,u)+a*(on(c*7+l*31+u*57,s)-.5);if(d>e+.2||d<e-2.4)continue;let h=on(c*5+l*3+u*11,s+3);this.put(pe(t.x+c*st,t.y+l*st,t.z+u*st),r[Math.min(r.length-1,Math.floor(hi(Math.hypot(c-e*.25,l-e*.2,u-e*.45)/(e*1.45)+(h-.5)*.12)*r.length))],i)}}star(t,e,r,i){for(let a=-e;a<=e;a++){let s=Math.abs(a)<=e/2?r:i,o=a*st;this.put(pe(t.x+o,t.y,t.z),s),this.put(pe(t.x,t.y+o,t.z),s),this.put(pe(t.x,t.y,t.z+o),s)}if(e>2)for(let a of[-1,1])for(let s of[-1,1])for(let o of[-1,1])this.put(pe(t.x+a*st,t.y+s*st,t.z+o*st),i)}circle(t,e,r,i,a,s,o=0){let c=Math.max(8,Math.round(qn*e/st));for(let l=0;l<c;l++){if(a&&Math.floor((l/c+o)%1*a*2)%2)continue;let u=l/c*qn,d=Math.cos(u)*e,h=Math.sin(u)*e;this.put(r==="x"?pe(t.x,t.y+h,t.z+d):pe(t.x+d,t.y,t.z+h),typeof i=="string"?i[l%i.length]:i,s)}}drawing(t,e,r,i=1,a=1){let s=t[0].length,o=t.length;t.forEach((c,l)=>{for(let u=0;u<s;u++){let d=r[c[u]];if(d)for(let h=0;h<i;h++)this.put(pe(e.x-h*st,e.y+(o/2-l)*st,e.z+(u-(s-1)/2)*st*a),d)}})}},ru=(n,t,e)=>{let r=n.findIndex(o=>o[0]>=t);if(r<0&&(r=n.length-1),!r)return[e.place(n[0][1]),n[0][2]];let[i,a]=[n[r-1],n[r]],s=hi((t-i[0])/(a[0]-i[0]));return[e.place(i[1]).lerp(e.place(a[1]),s),i[2]+(a[2]-i[2])*s]},og={arc(n,t,{ms:e,at:r,left:i}){let a=Math.min(e,t.end??t.t[1]),s=Math.max(t.t[0],e-t.long),o=Math.max(s,t.t[0]);if(a<=o)return;let c=36,l=t.cols||"wWg",[u,d]=t.of==="out"?["out","in"]:["tip"+t.of,(t.deep?"":"mid")+t.of],h=null;for(let m=0;m<=c;m++){let g=m/c,_=r(o+(a-o)*g),f=_[u],p=_[d],T=(t.wide||.75)*(.15+.85*g)*Math.min(1,i/60),R=Math.max(1,Math.ceil(f.distanceTo(p)*T/(st*.8))),b=h?Math.min(6,Math.ceil(f.distanceTo(h[0])/(st*.9))):1;for(let v=0;v<b;v++){let M=(v+1)/b,w=h?h[0].clone().lerp(f,M):f,y=h?h[1].clone().lerp(p,M):p;for(let E=0;E<=R;E++){let I=E/R;n.put(w.clone().lerp(y,I*T),g>.55&&I<.65?l[0]:g>.25?l[1]:l[2])}}h=[f,p]}},star(n,t,{q:e,place:r}){n.star(r(t.at),Math.round(t.n*Math.sin(Math.PI*(.25+.7*e))**.8),(t.cols||"wy")[0],(t.cols||"wy")[1])},puff(n,t,e){let r=e.place(t.at,t.stick?e.ms:t.t[0]),i=t.cols;for(let a=0;a<t.n;a++){let s=T=>on(a*5+T,e.seed),o=(t.spread||0)*s(4),c=hi((e.q-o)/(1-(t.spread||0)+1e-6));if(e.q<o||c>=1)continue;t.back&&(c=1-c);let l=s(0)*qn,u=t.flat?0:(s(1)-.5)*2,d=Math.sqrt(1-u*u*.8),h=1-(1-c)**2,m=t.r*(.45+.55*s(2))*h,g=t.wide||0,_=pe(r.x+Math.cos(l)*d*m+(s(5)-.5)*g+(t.go?t.go[0]*h:0),r.y+u*m+(t.up||0)*h*(.5+s(6)*.5)-(t.grav||0)*c*c+(t.go?t.go[1]*h:0)+(s(8)-.5)*(t.tall??g),r.z+Math.sin(l)*d*m+(s(7)-.5)*g);t.floor&&_.y<0&&(_.y=0);let f=i[Math.min(i.length-1,Math.floor((t.back?1-c:c)*i.length*.7+s(3)*i.length*.35))],p=t.size||1;for(let T=0;T<p;T++)for(let R=0;R<(t.long||p);R++)for(let b=0;b<p;b++)(c<.75||(T+R+b)%2===0)&&n.put(pe(_.x+T*st,_.y+R*st,_.z+b*st),f,t.solid)}},ring(n,t,{q:e,place:r,ms:i,t:a}){let s=r(t.at),o=1-(1-e)**2,c=t.r[0]+(t.r[1]-t.r[0])*o;for(let l=0;l<(t.w||1);l++)n.circle(s,c-l*st,t.axis||"y",t.cols[Math.min(t.cols.length-1,t.fade?Math.floor(e*t.cols.length):l)],e>.6&&!t.solid?t.gap||9:t.gap,t.solid,i*(t.spin||0)/1e3)},aim(n,t,{q:e,place:r,ms:i}){let a=r(t.at),s=hi(e*2.2),o=t.r[0]+(t.r[1]-t.r[0])*(1-(1-s)**3),c=t.cols;if(!(e>.75&&Math.floor(i/25)%2)){n.circle(a,o,"x",c[0],0),n.circle(a,o-st,"x",c[0],0);for(let l of[0,1,2,3])for(let u=0;u<4;u++){let d=o+(u-1)*st,h=[[0,d],[0,-d],[d,0],[-d,0]][l];n.put(pe(a.x,a.y+h[0],a.z+h[1]),c[1]||c[0])}t.skull?n.drawing([".ccc.","ccccc","c.c.c","ccccc",".c.c."],a,{c:c[1]}):n.put(a,"w")}},orb(n,t,e){let[r,i]=ru(t.path,e.ms,e);if(i<.3)return;if(t.tail)for(let s=9;s>0;s--){let o=e.ms-s*(t.lag||9);if(o<Math.max(t.t[0],t.from??0))continue;let[c,l]=ru(t.path,o,e);n.ball(c,l*(1-s/10),t.tail[Math.min(t.tail.length-1,Math.floor(s/10*t.tail.length))])}let a=Math.floor(e.ms/45);if(t.fire)for(let s=0;s<i*9;s++){let o=on(s,a)*qn,c=Math.sqrt(on(s,a+50))*i,l=Math.sqrt(Math.max(0,i*i-c*c)),u=Math.round((1-c/i)*i*.9*on(s,a+9)+1);for(let d=0;d<u;d++)n.put(pe(r.x+Math.cos(o)*c*st,r.y+(l+d)*st,r.z+Math.sin(o)*c*st),(t.lick||"oO")[d>u*.6?1:0])}n.ball(r,i,t.cols,t.solid,t.fire?.9:0,a),t.cork&&(n.put(pe(r.x,r.y+(i+1)*st,r.z),"s",1),n.put(pe(r.x,r.y+(i+2)*st,r.z),"B",1))},ghosts(n,t,e){let r=Object.values(e.fig.mesh);for(let[i,a]of[70,35].entries()){let s=e.ms-a;if(s<0)continue;e.pose(s),e.fig.root.updateMatrixWorld(!0);let o=e.fig.root.matrixWorld.clone().invert();for(let c of r){let l=c.visible;for(let d=c.parent;d&&l;d=d.parent)l=d.visible;if(!l)continue;let u=n.ghosts[n.used];u||(u=n.ghosts[n.used]=new jt(c.geometry,n.ghostMat("g")),u.matrixAutoUpdate=!1,u.layers.set(3),u.frustumCulled=!1,n.root.add(u)),n.used++,u.geometry=c.geometry,u.material=n.ghostMat(t.cols[i]||t.cols[0]),u.matrix.multiplyMatrices(o,c.matrixWorld),u.visible=!0}}},tint(n,t,{age:e,left:r}){n.look.tint={mix:(t.mix??1)*Math.min(1,t.in?e/t.in:1,t.out?r/t.out:1),lo:ea[t.cols[0]],hi:t.hi||ea[t.cols[1]]}},rim(n,t,{age:e,left:r,ms:i}){n.look.rim={col:ea[t.cols[Math.floor(i/60)%t.cols.length]],a:Math.min(1,e/40,r/90)}},spikes(n,t,e){let r=e.place(t.at),i=e.ms<t.peak?(e.ms-t.t[0])/(t.peak-t.t[0]):1-((e.ms-t.peak)/(t.t[1]-t.peak))**1.6;for(let a=0;a<t.n;a++){let s=(a+on(a,2)*.5)/t.n*qn,o=t.r*(.85+.35*on(a,4)),c=Math.round(t.h*(.5+.5*on(a,6))*i),l=2.3*(.6+.4*on(a,8));for(let u=0;u<c;u++){let d=l*(1-u/c)+.35,h=u/t.h*7;for(let m=-3;m<=3;m++)for(let g=-3;g<=3;g++)Math.abs(m)+Math.abs(g)<=d&&n.put(pe(r.x+Math.cos(s)*(o+h*st)+m*st,u*st,r.z+Math.sin(s)*(o+h*st)+g*st),t.cols[g>0||u>c-3?0:m+g>=0?1:2],1)}}},wave(n,t,{age:e,place:r}){let i=r(t.at);for(let a=0;a<t.n;a++){let s=(e-a*t.gap)/t.life;if(s<=0||s>=1)continue;let o=1-(1-s)**1.6,c=.1+t.r*o,l=.08+t.r*.46*o,u=Math.ceil(qn*l/st)*2;for(let d=0;d<u;d++){let h=d/u;if(!((h*6+a*.5)%1>.72-s*.25))for(let m=0;m<(s<.6?3:2);m++)n.put(pe(i.x+c-m*st*.6,i.y+Math.sin(h*qn)*(l-m*st),i.z+Math.cos(h*qn)*(l-m*st)),m||s>.6?"W":"w")}}},lines(n,t,{q:e,place:r}){let i=r(t.at);t.rows.forEach(([a,s,o,c],l)=>{let u=Math.round(o*(1-e*.8)),d=Math.round(e*6*(t.back??1));for(let h=0;h<u;h++)n.put(pe(i.x-(h+d)*st,i.y+a,i.z+s),c||t.cols[Math.min(t.cols.length-1,Math.floor(h/o*t.cols.length))])})},heart(n,t,{q:e,place:r,ms:i}){let a=r(t.at),s=Math.sin(i/60)*.03;if(a.y+=t.up*(1-(1-e)**2),a.z+=s,e>.8&&Math.floor(i/25)%2)return;let o=t.big?[".xx.xx.","xwwxxxx","xwxxxxx","xxxxxxx",".xxxxx.","..xxx..","...x..."]:sg;n.cells&&o.forEach((c,l)=>{for(let u=0;u<c.length;u++)if(c[u]!==".")for(let d of[0,1])n.put(pe(a.x-d*st,a.y-l*st,a.z+(u-(c.length-1)/2)*st),c[u]==="w"&&!d?"w":d?"Q":"q",1)})},skull(n,t,{ms:e,q:r,place:i}){let a=i(t.at),s=e>t.bite,o=t.cols,c=r>.7,l={c:o[0],e:o[1]},u=6;if(c&&Math.floor(e/22)%2)return;let d=s?0:5*st,h=(m,g)=>m.forEach((_,f)=>{for(let p=0;p<11;p++)if(_[p]!=="."){let T=Math.min(p,10-p),R=f===0||T===0?u-1:u;for(let b=0;b<=R;b++)(b===0||T<2||f<2||b===R||m===eu)&&n.put(pe(a.x-(b+(T===0?1:0))*st,g-f*st,a.z+(p-5)*st),b===0?l[_[p]]:b>3?o[2]:o[0])}});h(ag,a.y+7*st),h(eu,a.y-2*st-d)},claw(n,t,{ms:e,place:r}){let i=r(t.at),a=e<t.peak?hi((e-t.t[0])/(t.peak-t.t[0])):1,s=Math.round((1-(1-a)**2)*15)-13,o=e>t.peak?hi((e-t.peak)/90):0,c=(l,u,d,h="s")=>n.put(pe(i.x+l*st,(u+s)*st,i.z+d*st),h,1);for(let l=0;l<7;l++)c(0,l,-1,l%3?"s":"W"),c(0,l,1);for(let l=-2;l<=2;l++)for(let u=7;u<10;u++)u===8&&l%2||c(0,u,l,u===9?"W":"s");for(let l=0;l<4;l++)for(let u=0;u<4;u++)c(Math.round(o*u*u*.35),10+u-Math.round(o*(u>2?1:0)),l*1.5-2.25,u===3?"W":"s");for(let l=0;l<3;l++)c(l+1,8+l,-3)},chain(n,t,{ms:e,q:r,place:i}){let a=i(t.at),s=Math.sin(Math.PI*hi(r*1.05))*t.r,o=Math.round(s/st);for(let l=1;l<=o;l++)n.put(pe(a.x+l*st,a.y,a.z),l%3?"W":"g",1),l%3===0&&(n.put(pe(a.x+l*st,a.y+st,a.z),"g",1),n.put(pe(a.x+l*st,a.y-st,a.z),"g",1));let c=[[1,0],[2,1],[3,2],[4,2],[5,1],[5,0],[5,-1],[4,-2]];for(let[l,u]of c)for(let d of[0,1])n.put(pe(a.x+(o+l)*st,a.y+u*st,a.z+d*st),"s",1)},guard(n,t,{q:e,place:r}){let i=r(t.at),a=.62+.12*e;for(let s=-.9;s<=.9;s+=.06)for(let o=-.75;o<=.95;o+=.06){let c=Math.max(Math.abs(s)/.9,Math.abs(o-.1)/.85);c<.93&&Math.abs(s+o*.6+1.1-e*2.4)>.05||n.put(pe(i.x+Math.cos(s)*Math.cos(o)*a,i.y+Math.sin(o)*a*1.35,i.z+Math.sin(s)*a),c>.93?"c":"A")}}};var cn={pal:{0:"#544246",1:"#35613a",2:"#4f8244",3:"#6d9c50",4:"#e6dfc8",5:"#7a5236",6:"#946845",7:"#5e3d29",8:"#2e1d16",9:"#3b2d31",k:"#14101b",a:"#574b64",b:"#534861",c:"#5c4f6a",d:"#4b4058",j:"#362e43",J:"#2d263a",f:"#ffb04a",F:"#d9622a",e:"#8a3a1e",p:"#6f5950",r:"#7d2434",R:"#983246",q:"#5f1a29",y:"#d8ab45",Y:"#a87b30",w:"#7f7285",W:"#7b6f81",v:"#9887ad",n:"#382f45",N:"#3e364c",m:"#3c3349",o:"#c9a27e",A:"#7a6c8e",B:"#736586",C:"#847497",D:"#6a5d7c",E:"#8a7a9e",t:"#5b4f6d",u:"#564b68",U:"#605371",L:"#9483a9",i:"#5b5766",I:"#8f8b9c",S:"#dcd8e2",x:"#0d0a11",X:"#17111c","!":"#170f12","#":"#8a2a14",$:"#b93c18","%":"#e2641e","&":"#f79a34","*":"#ffd56a","(":"#173c5c",")":"#1f5377","+":"#2d6f97","=":"#4b9abd","~":"#c9efff",P:"#8d9a94",Q:"#667570",M:"#544865"},floor:[{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaaaaaaccccaaaaabbbbjcaaaaaaaaaaaaaaaaccccaaaaaabbbbjcaaEbbbbbbbaaaaaccccbbbaaaaEaaajcaabbbbbbbbaaaaccccbbbbaaaaaaaajcaabbbbbbbbaaaccccabbbbaaaaaaaajcaabbbbbbbbaaccccaabbbbaaaaaaaajcbbaaaaaaaaaccccaaaaaaaaaaabbbbjcbbaaaaaaaaccccaaaaaaaaaaaabbbbjcbbaaaaaaaccccaaaaaaaaaaaaabbbbjcbbaaaaaaccccaaaaaaaaaaaaaabbbbjcaaaaaaaccccaaaaaaabbbbaaaaaaaajcaaaaaaccccaaaaaaaabbbbaaaaaaaajcaaaaaccccaaaaaaaaabbbbaaaaaaaajcaaaaccccaaaaaaaaaabbbbaaaaaaaajcaaaccccaaabbbbaaaaaaaaaaaaaaaajcaaccccaaaabbbbaaaaaaaaaaaaaaaajcaccccaaaaabbbbaaaaaaaaaaaaaaaajcccccaaaaaabbbbaaaaaaaaaaaaaaaajccccaaaaaaaaaaabbbbaaaaaaaaaaaajcccaaaaaaaaaaaabbbbaaaaaaaaaaaajccaaaaaaaaaaaaabbbbaaaaaaaaaaacjcaaaaaaaaaaaaaabbbbaaaaaaaaaaccjcbbaaaaaaaaaaaaaaaabbbbaaaaacccjcbbaaaaaaaaaaaaaaaabbbbaaaaccccjcbbaaaaaaaaaaaaaaaabbbbaaaccccajcbbaaaaaaaaaaaaaaaabbbbaaccccaajcaaEaaaaaaaaaaabbbbaaaabcccEaaajcaaaaaaaaaaaaaabbbbaaaaccccaaaajcaaaaaaaaaaaaaabbbbaaaccccbaaaajcaaaaaaaaaaaaaabbbbaaccccbbaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaccccaaaaaaaaaaaaaajcaaaaaaaaaaaccccaaaaaaaaaaaaaaajcbbEbbbaaaaccccaaaaaaaaaaaaEaaajcbbbbbbaaaccccaaaaaaaaaaaaaaaaajcbbbbbbaaccccaaaaaaaaaaaaaaaaaajcbbbbbbaccccaaajaaaaaaaaaaaaaaajcaaaaaaccccaaajcjaabbbbbbbbaaaajcaaaaaccccaaajcccjabbbbbbbbaaaajcaaaaccccaaajcccccjbbbbbbbbaaaajcaaaccccaaajcccccccjbbbbbbbaaaajcaaccccaaajcccccccccjaaaaaaaaaajcaccccaaajcccccccccccjaaaaaaaaajcccccaaajccccccYccccccjaaaaaaaajccccaaajccccccYYYccccccjaaaaaaajcccaaajccccccYYYYYccccccjaaaaaajccbaaaajccccccYYYccccccjaaaaaacjcbbaaaaajccccccYccccccjaaaaaaccjcbbaaaaaajcccccccccccjbaaaaacccjcaabbbbbbbjcccccccccjaaaaaaccccjcaabbbbbbbbjcccccccjaaaaaaccccajcaabbbbbbbbajcccccjaaaaaaccccaajcaabbbbbbbbaajcccjaaaaaaccccaaajcaabbbbaaaabbbjcjaaaaaaccccaaaajcaabbbbaaaabbbbjaaaaaaccccaaaaajcaabbbbaaaabbbbaaaaaaccccaaaaaajcaabbbbaaaabbbbaaaaaccccaaaaaaajcaaEaaaaaaaaaaaaaaaccccaaaaEaaajcaaaaaaaaaaaaaaaaaccccaaaaaaaaajcaaaaaaaaaaaaaaaaccccaaaaaaaaaajcaaaaaaaaaaaaaaaccccaaaaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000001000000000000000200000000000000101000000000000002000000000000010001000000000000020000000000001000001000000000000200000000000100000001000000000002000000000010000000001000000000020000000001000000000001000000000200000000100000000000001000000002000000010000000000000001000000020000001000000000000000001000000200000001000000000000000100000002000000001000000000000010000000020000000001000000000001000000000200000000001000000000100000000002000000000001000000010000000000020000000000001000001000000000000200000000000001000100000000000002000000000000001010000000000000020000000000000001000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcbbaaaaaccccbbbaaaaaaaaaaaaaaaajcbbaaaaccccbbbbaaaaaaaaaaaaaaaajcbbEaaccccaaaaaaaaaaaaaaaaaEaaajcbbaaccccaaaaaaaaaaaaaaaaaaaaaajcbbaccccaaaaaaaaaaaaaaaaaaaaaaajcbbccccaaaaaaaaaaaaaaaaaaaaaaaajcaccccabbbbaaaaaaaabbbbaaaaaaaajcccccaabbbbaaaaaaaabbbbaaaaaaaajccccaaabbbbaaaaaaaabbbbaaaaaaaajcccaaaabbbbaaaaaaaabbbbaaaaaaaajccaaaaabbbbaaaaaaaaaaaabbbbaaacjcaaaaaabbbbaaaaaaaaaaaabbbbaaccjcaaaaaabbbbaaaaaaaaaaaabbbbacccjcaaaaaabbbbaaaaaaaaaaaabbbbccccjcbbaaaabbbbaaaabbbbaaaabbbccccbjcbbaaaabbbbaaaabbbbaaaabbccccbbjcbbaaaabbbbaaaabbbbaaaabccccbbbjcbbaaaabbbbaaaabbbbaaaaccccbbbbjcaaaaaaaaaaaaaaaaaaaaaccccabbbbjcaaaaaaaaaaaaaaaaaaaaccccaabbbbjcaaaaaaaaaaaaaaaaaaaccccaaabbbbjcaaaaaaaaaaaaaaaaaaccccaaaabbbbjcaaaaaaaaaaaaaaaaaccccabbbbaaaajcaaaaaaaaaaaaaaaaccccaabbbbaaaajcaaaaaaaaaaaaaaaccccaaabbbbaaaajcaaaaaaaaaaaaaaccccaaaabbbbaaaajcaaEaaaaaaaaaaccccabbbbaaaaEaaajcaaaaaaaaaaaaccccaabbbbaaaaaaaajcaaaaaaaaaaaccccaaabbbbaaaaaaaajcaaaaaaaaaaccccaaaabbbbaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaccccaaaaaaaaaaaaaaaaaaaaaaaajcaccccaaaaaaaaaaaaaaaaaaaaaaaaajcccEcbbaaaabbbbaaaaaaaaaaaaEaaajccccbbbaaaabbbbaaaaaaaaaaaaaaaajcccbbbbaaaabbbbaaaaaaaaaaaaaaaajccabbbbaaaabbbbaaaaaaaaaaaaaaacjcaaaaaaaaaaaaaaaaaabbbbaaaaaaccjcaaaaaaaaaaaaaaaaaabbbbaaaaacccjcaaaaaaaaaaaaaaaaaabbbbaaaaccccjcaaaaaaaaaaaaaaaaaabbbbaaaccccajcaaaaaaaaaabbbbaaaaaaaaaaccccaajcaaaaaaaaaabbbbaaaaaaaaaccccaaajcaaaaaaaaaabbbbaaaaaaaaccccaaaajcaaaaaaaaaabbbbaaaaaaaccccaaaaajcaaaaaaaaaaaaaaaaaabbccccbbaaaajcaaaaaaaaaaaaaaaaaabccccbbbaaaajcaaaaaaaaaaaaaaaaaaccccbbbbaaaajcaaaaaaaaaaaaaaaaaccccbbbbbaaaajcaaaaaaaaaaaaaaaaccccaabbbbaaaajcaaaaaaaaaaaaaaaccccaaabbbbaaaajcaaaaaaaaaaaaaaccccaaaabbbbaaaajcaaaaaaaaaaaaaccccaaaaabbbbaaaajcaaaaaaaaaaaaccccbbbbbbaaaaaaaajcaaaaaaaaaaaccccbbbbbbbaaaaaaaajcaaaaaaaaaaccccbbbbbbbbaaaaaaaajcaaaaaaaaaccccabbbbbbbbaaaaaaaajcaaEaaaaaccccaaaaaaaaaaaaaaEaaajcaaaaaaaccccaaaaaaaaaaaaaaaaaaajcaaaaaaccccaaaaaaaaaaaaaaaaaaaajcaaaaaccccaaaaaaaaaaaaaaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjccbaaaaaaaaaaaaaaaabbbbbbbbaaacjcbbaaaaaaaaaaaaaaaabbbbbbbbaaccjcaaEaaaaaaaaaaaaaaabbbbaaaaEcccjcaaaaaaaaaaaaaaaaaabbbbaaaaccccjcaaaaaaaaaaaaaaaaaabbbbaaaccccajcaaaaaaaaaaaaaaaaaabbbbaaccccaajcaaaaaabbbbaaaaaaaabbbbaccccaaajcaaaaaabbbbaaaaaaaabbbbccccaaaajcaaaaaabbbbaaaaaaaabbbccccaaaaajcaaaaaabbbbaaaaaaaabbccccaaaaaajcaaaaaaaaaabbbbbbbbaccccaaabbbbjcaaaaaaaaaabbbbbbbbccccaaaabbbbjcaaaaaaaaaabbbbbbbccccaaaaabbbbjcaaaaaaaaaabbbbbbccccaaaaaabbbbjcaaaaaaaaaaaaaaaccccaaaaaaaaaaajcaaaaaaaaaaaaaaccccaaaaaaaaaaaajcaaaaaaaaaaaaaccccaaaaaaaaaaaaajcaaaaaaaaaaaaccccaaaaaaaaaaaaaajcbbbbbbaaaaaccccaaaaaaaaaaaaaaajcbbbbbbaaaaccccaaaaaaaaaaaaaaaajcbbbbbbaaaccccaaaaaaaaaaaaaaaaajcbbbbbbaaccccaaaaaaaaaaaaaaaaaajcaaaaaaaccccaaaaaaaaaaabbbbaaaajcaaaaaaccccaaaaaaaaaaaabbbbaaaajcaaaaaccccaaaaaaaaaaaaabbbbaaaajcaaaaccccaaaaaaaaaaaaaabbbbaaaajcaaEccccaaaaaaabbbbaaaabbbbEaaajcaaccccaaaaaaaabbbbaaaabbbbaaaajcaccccbaaaaaaaabbbbaaaabbbbaaaajcccccbbaaaaaaaabbbbaaaabbbbaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaabbbbaaaaaaaaaaaaaaccccbbjcaaaaaabbbbaaaaaaaaaaaaaccccbbbjcaaEbbbaaaaaaaaaaaaaaaaccccEaaajcaabbbbaaaaaaaaaaaaaaaccccbaaaajcaabbbbaaaaaaaaaaaaaaccccbbaaaajcaabbbbaaaaaaaajaaaaccccbbbaaaajcaaaaaabbbbbbbjcjaaccccaaaaaaaajcaaaaaabbbbbbjcccjccccaaaaaaaaajcaaaaaabbbbbjcccccjccaaaaaaaaaajcaaaaaabbbbjcccccccjaaaaaaaaaaajcaaaaaabbbjcccccccccjaaaaaabbbbjcaaaaaabbjcccccccccccjaaaaabbbbjcaaaaaabjccccccYccccccjaaaabbbbjcaaaaaajccccccYYYccccccjaaabbbbjcaaaaajccccccYYYYYccccccjaaaaaajcaaaaaajccccccYYYccccccjaaaaaaajcaaaaaaajccccccYccccccjaaaaaaaajcaaaaaaacjcccccccccccjaaaaaaaaajcbbaaaacccjcccccccccjaaaaaaaaaajcbbaaaccccajcccccccjaaaaaaaaaaajcbbaaccccaaajcccccjaaaaaaaaaaaajcbbaccccaaaaajcccjaaaaaaaaaaaaajcaaccccaaaabbbjcjaabbbbaaaaaaaajcaccccaaaaabbbbjaaabbbbaaaaaaaajcccccaaaaaabbbbaaaabbbbaaaaaaaajccccaaaaaaabbbbaaaabbbbaaaaaaaajcccEaaabbbbaaaaaaaabbbbaaaaEaaajccaaaaabbbbaaaaaaaabbbbaaaaaaacjcaaaaaabbbbaaaaaaaabbbbaaaaaaccjcaaaaaabbbbaaaaaaaabbbbaaaaaccc",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000001000000000000000200000000000000101000000000000002000000000000010001000000000000020000000000001000001000000000000200000000000100000001000000000002000000000010000000001000000000020000000001000000000001000000000200000000100000000000001000000002000000010000000000000001000000020000001000000000000000001000000200000001000000000000000100000002000000001000000000000010000000020000000001000000000001000000000200000000001000000000100000000002000000000001000000010000000000020000000000001000001000000000000200000000000001000100000000000002000000000000001010000000000000020000000000000001000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaaaaaaaaccccaaaaaaajcaaaaaaaaaaaaaaaaaaccccaaaaaaaajcaaEaaaaaaaaaaaaaaccccaaaaaEaaajcaaaaaaaaaaaaaaaaccccaaaaaaaaaajcaaaaaaaaaaaaaaaccccaaaaaaaaaaajcaaaaaaaaaaaaaaccccaaaaaaaaaaaajcaaaaaaaaaaaaaccccaaaaaaaaabbbbjcaaaaaaaaaaaaccccaaaaaaaaaabbbbjcaaaaaaaaaaaccccaaaaaaaaaaabbbbjcaaaaaaaaaaccccaaaaaaaaaaaabbbbjcaaaaaabbbccccabbbbaaaaaaaaaaaajcaaaaaabbccccaabbbbaaaaaaaaaaaajcaaaaaabccccaaabbbbaaaaaaaaaaaajcaaaaaaccccaaaabbbbaaaaaaaaaaaajcaabbbccccaaaaaaaaaaaaaaaaaaaaajcaabbccccaaaaaaaaaaaaaaaaaaaaaajcaabccccaaaaaaaaaaaaaaaaaaaaaaajcaaccccaaaaaaaaaaaaaaaaaaaaaaaajcbccccabbbbbbbbaaaaaaaaaaaabbbbjcccccaabbbbbbbbaaaaaaaaaaaabbbbjccccaaabbbbbbbbaaaaaaaaaaaabbbbjcccaaaabbbbbbbbaaaaaaaaaaaabbbbjccabbbbaaaabbbbaaaaaaaaaaaaaaacjcaabbbbaaaabbbbaaaaaaaaaaaaaaccjcaabbbbaaaabbbbaaaaaaaaaaaaacccjcaabbbbaaaabbbbaaaaaaaaaaaaccccjcbbEbbbaaaaaaaaaaaaaaaabbbcEccbjcbbbbbbaaaaaaaaaaaaaaaabbccccbbjcbbbbbbaaaaaaaaaaaaaaaabccccbbbjcbbbbbbaaaaaaaaaaaaaaaaccccbbbb",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"},{c:"jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjcccccccccccccccccccccccccccccccjcaaaaaaaaaaaaaaccccaaaabbbbbbbbjcaaaaaaaaaaaaaccccaaaaabbbbbbbbjcaaEaaaaaaaaaccccaabbbbbbbbEaaajcaaaaaaaaaaaccccaaabbbbbbbbaaaajcaaaaaaaaaaccccaaaabbbbbbbbaaaajcaaaaaaaaaccccaaaaabbbbbbbbaaaajcbbaaaaaaccccaaaaaaaaaaaaaaaaaajcbbaaaaaccccaaaaaaaaaaaaaaaaaaajcbbaaaaccccaaaaaaaaaaaaaaaaaaaajcbbaaaccccaaaaaaaaaaaaaaaaaaaaajcaaaaccccaaaaaaaaaaaaaabbbbaaaajcaaaccccaaaaaaaaaaaaaaabbbbaaaajcaaccccaaaaaaaaaaaaaaaabbbbaaaajcaccccaaaaaaaaaaaaaaaaabbbbaaaajcccccaabbbbaaaaaaaaaaaabbbbaaaajccccaaabbbbaaaaaaaaaaaabbbbaaaajcccaaaabbbbaaaaaaaaaaaabbbbaaaajccaaaaabbbbaaaaaaaaaaaabbbbaaacjcaabbbbaaaaaaaabbbbaaaaaaaaaaccjcaabbbbaaaaaaaabbbbaaaaaaaaacccjcaabbbbaaaaaaaabbbbaaaaaaaaccccjcaabbbbaaaaaaaabbbbaaaaaaaccccajcaabbbbaaaaaaaaaaaaaaaaaaccccaajcaabbbbaaaaaaaaaaaaaaaaaccccaaajcaabbbbaaaaaaaaaaaaaaaaccccaaaajcaabbbbaaaaaaaaaaaaaaaccccaaaaajcaaEaaaaaaaaaaaaaaaaaccccaaEaaajcaaaaaaaaaaaaaaaaaaaccccaaaaaaajcaaaaaaaaaaaaaaaaaaccccaaaaaaaajcaaaaaaaaaaaaaaaaaccccaaaaaaaaa",d:"2222222222222222222222222222222220000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000200000000000000000000000000000002000000000000000000000000000000020000000000000000000000000000000"}],carpet:{0:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"0000000000000000000000000000000000001010001010101010101010101000000000000000000000000000000000000010100010101010101010101010101000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000001010101010101010101010001010000000000000000000000000000000000000001010101010101010100010100000"},1:{c:"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"1111111111111111111111111111111100001010001010101010101010101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000001010101010101010101010001010000000000000000000000000000000000000001010101010101010100010100000"},2:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrryyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrrYyRqRRrrrrrRrrrrrrrrrrrrrrrrRrrryyRqRrrrrrRrrrrrrrrrrrrrrrrrrRrrYyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRryyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRYyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrryyrqrrRrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrryyRqRrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqRrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrrYyRqrrRrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRyyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRrYyrqRrrrrrRrrrrrrrrrrrrrrrrrrRrryyrqRRrrrrrRrrrrrrrrrrrrrrrrRrrrYyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrryyRqRRRRrrrrrRrrrrrrrrrrrrRrrrrrYyRq",d:"0000000000000000000000000000000100001010001010101010101010100001000000000000000000000000000000010010100010101010101010101010001100000000000000000000000000000001101000101010101010101010101000110000000000000000000000000000000110001010101010101010101010100011000000000000000000000000000000010010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000010000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101000001100000000000000000000000000000001001010101010101010101010001000010000000000000000000000000000000100001010101010101010100010100001"},4:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrrRRRRRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRRRrrrrrRrrrrrrrrrrrrrrrrRrrrrrRRRrrrrrRrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrryYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"0000000000000000000000000000000000001010001010101010101010101000000000000000000000000000000000000010100010101010101010101010101000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111"},5:{c:"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrRrrrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrRrrrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrRrrrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrRrrrrrrrrrrrrrrrrrrrrrrRrrrrrrrrrRrrrrrrrrrrrrrrrrrrrrRrrrrryYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"1111111111111111111111111111111100001010001010101010101010101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000101000101010101010101010101010100000000000000000000000000000000010001010101010101010101010101010000000000000000000000000000000000010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010100000000000000000000000000000000010101010101010101010101010101010000000000000000000000000000000001010101010101010101010101010101000000000000000000000000000000000101010101010101010101010101010000000000000000000000000000000000010101010101010101010101010100010000000000000000000000000000000001010101010101010101010101000101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111"},6:{c:"RRRRrrrrrRrrrrrrrrrrrrRrrrrryyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrrYyRqRRrrrrrRrrrrrrrrrrrrrrrrRrrryyRqRrrrrrRrrrrrrrrrrrrrrrrrrRrrYyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRryyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRYyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrryyrqrrRrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrryyRqRrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrrrrrrrrrrrrrrrrrrrrrrrrrrYyrqRrrrrrrrrrrrrrrrrrrrrrrrrrrryyrqrRrrrrrrrrrrrrrrrrrrrrrrrrrrYyRqrrRrrrrrrrrrrrrrrrrrrrrrrrrryyrqrrrRrrrrrrrrrrrrrrrrrrrrrrrrYyrqrrrrRrrrrrrrrrrrrrrrrrrrrrrRyyrqrrrrrRrrrrrrrrrrrrrrrrrrrrRrYyrqyYyYyYyYyYyYyYyYyYyYyYyYyYyYyyrqyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyRqRRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"0000000000000000000000000000000100001010001010101010101010100001000000000000000000000000000000010010100010101010101010101010001100000000000000000000000000000001101000101010101010101010101000110000000000000000000000000000000110001010101010101010101010100011000000000000000000000000000000010010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000110000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101010001100000000000000000000000000000001101010101010101010101010101000010000000000000000000000000000000110101010101010101010101010100011000000000000000000000000000000011010101010101010101010101000001100000000000000000000000000000001000000000000000000000000000000010000000000000000000000000000000111111111111111111111111111111111"},8:{c:"qRyYrrrrrRrrrrrrrrrrrrRrrrrrRRRRqRyyrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyYrrrRrrrrrrrrrrrrrrrrRrrrrrRRqryyrrRrrrrrrrrrrrrrrrrrrRrrrrrRqryYrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryyRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrRrrqRyYrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrRqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrRqRyyrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryYrrrrrrrrrrrrrrrrrrrrrrrrrRrrqryyrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryYRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryyrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryYrrRrrrrrrrrrrrrrrrrrrRrrrrrRqRyyrrrRrrrrrrrrrrrrrrrrRrrrrrRRqRyYrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyyrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"1000000000000000000000000000000010001010001010101010101010101000100000000000000000000000000000001000100010101010101010101010101010000000000000000000000000000000100000101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010001000000000000000000000000000000010001010101010101010101010100010100000000000000000000000000000001000101010101010101010101000101010000000000000000000000000000000100010101010101010101010001010001000000000000000000000000000000010001010101010101010100010100000"},9:{c:"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyqryyYyYyYyYyYyYyYyYyYyYyYyYyYyYyqryYrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryyRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrRrrqRyYrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrRqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrRqRyyrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryYrrrrrrrrrrrrrrrrrrrrrrrrrRrrqryyrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryYRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryyrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryYrrRrrrrrrrrrrrrrrrrrrRrrrrrRqRyyrrrRrrrrrrrrrrrrrrrrRrrrrrRRqRyYrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyyrrrrrRrrrrrrrrrrrrRrrrrrRRRR",d:"1111111111111111111111111111111110001010001010101010101010101000100000000000000000000000000000001000000000000000000000000000000010000000000000000000000000000000100000101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010001000000000000000000000000000000010001010101010101010101010100010100000000000000000000000000000001000101010101010101010101000101010000000000000000000000000000000100010101010101010101010001010001000000000000000000000000000000010001010101010101010100010100000"},10:{c:"qRyYrrrrrRrrrrrrrrrrrrRrrrrryyRqqRyyrrrrRrrrrrrrrrrrrrrRrrrrYyRqqRyYrrrRrrrrrrrrrrrrrrrrRrrryyRqqryyrrRrrrrrrrrrrrrrrrrrrRrrYyrqqryYrRrrrrrrrrrrrrrrrrrrrrRryyrqqryyRrrrrrrrrrrrrrrrrrrrrrrRYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqRyYrrrrrrrrrrrrrrrrrrrrrrrryyRqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqRyyrrrrrrrrrrrrrrrrrrrrrrrrYyRqqryYrrrrrrrrrrrrrrrrrrrrrrrryyrqqryyrrrrrrrrrrrrrrrrrrrrrrrrYyrqqryYRrrrrrrrrrrrrrrrrrrrrrrRyyrqqryyrRrrrrrrrrrrrrrrrrrrrrRrYyrqqryYrrRrrrrrrrrrrrrrrrrrrRrryyrqqRyyrrrRrrrrrrrrrrrrrrrrRrrrYyRqqRyYrrrrRrrrrrrrrrrrrrrRrrrryyRqqRyyrrrrrRrrrrrrrrrrrrRrrrrrYyRq",d:"1000000000000000000000000000000110001010001010101010101010100001100000000000000000000000000000011000100010101010101010101010001110000000000000000000000000000001100000101010101010101010101000111000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101010001110000000000000000000000000000001100010101010101010101010101000111000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101010001110000000000000000000000000000001100010101010101010101010101000111000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101010001110000000000000000000000000000001100010101010101010101010101000011000000000000000000000000000000110001010101010101010101010100011100000000000000000000000000000011000101010101010101010101000001110000000000000000000000000000001100010101010101010101010001000011000000000000000000000000000000110001010101010101010100010100001"},12:{c:"qRyYrrrrrRrrrrrrrrrrrrRrrrrrRRRRqRyyrrrrRrrrrrrrrrrrrrrRrrrrrRRRqRyYrrrRrrrrrrrrrrrrrrrrRrrrrrRRqryyrrRrrrrrrrrrrrrrrrrrrRrrrrrRqryYrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryyRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrRrrqRyYrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrRqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryyrrrrrrrrrrrrrrrrrrrrrrrrrrrrqryYrrrrrrrrrrrrrrrrrrrrrrrrrrrRqRyyrrrrrrrrrrrrrrrrrrrrrrrrrrRrqryYrrrrrrrrrrrrrrrrrrrrrrrrrRrrqryyrrrrrrrrrrrrrrrrrrrrrrrrRrrrqryYRrrrrrrrrrrrrrrrrrrrrrrRrrrrqryyrRrrrrrrrrrrrrrrrrrrrrRrrrrrqryYyYyYyYyYyYyYyYyYyYyYyYyYyYyYqRyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyqRRrrrrrRrrrrrrrrrrrrrrRrrrrrRRRqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",d:"1000000000000000000000000000000010001010001010101010101010101000100000000000000000000000000000001000100010101010101010101010101010000000000000000000000000000000100000101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010101000000000000000000000000000000010001010101010101010101010101010100000000000000000000000000000001000101010101010101010101010101010000000000000000000000000000000100010101010101010101010101010001000000000000000000000000000000010001010101010101010101010100010100000000000000000000000000000001000101010101010101010101000101010000000000000000000000000000000100000000000000000000000000000001000000000000000000000000000000011111111111111111111111111111111"}},high:21,wall:[{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNBDDBBBBBBBBBBBBBBCBBBNECAADNBBBNBDDBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBDDDDBBBBBBBBBBCBBBNECAADNBBBNBBBDDDDBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBDDCBBBNECAADNBBBNBBBBBBBBBBBBBBBDDCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBDDCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNDBBBBBBBBBBBBBBBBCBBBNECAADNBBBNDBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBDDBBBBBBBBBBBBCBBBNECAADNBBBNBBBDDBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNDDDBBBBDDBBBBBBBBCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNBDDBBDDBBBBBBBBBBCBBBNECAADNBBBNBDDBBDDBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBDDBBBBCBBBNECAADNBBBNBBBBBBBBBBBDDBBBBCBBBNECAADNBBBNBBBBBBBDDBBBBBBBBCBBBNECAADNBBBNBBBBBBBDDBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBBBBBDDBBCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{c:"LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEYyyyYyyyYyyyYyyyYyyyYyyyYyyyYyyyNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBNECAADNBBBNNNNNNNNNNNNNNNNNNNBBBNECAADNBBBNBBBBBBBBBBBBBBBBBCBBBNECAADNBBBNBBBBBBBBYBBBBBBBBCBBBNECAADNBBBNBBBBBBBYyYBDDBBBBCBBBNECAADNBBBNBBBBBBYyyyYDDBBBBCBBBNECAADNBBBNBBBBBYyyqyyYBBBBBCBBBNECAADNBBBNBBBBBBYyyyYBBBBBBCBBBNECAADNBBBNBDDBBBBYyYBBBBBBBCBBBNECAADNBBBNBDDBBBBDYBBBBBBBBCBBBNECAADNBBBNBBBBBBBBBDDBBBBBBCBBBNECAADNBBBNCCCCCCCCCCCCCCCCCCBBBNECAADNBBBBBBBBBBBBBBBBBBBBBBBBBEEEEEEEBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDD",d:"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000111111111111111111100000000000001111111110111111111000000000000011111111000111111110000000000000111111100000111111100000000000001111110000000111111000000000000011111110000011111110000000000000111111110001111111100000000000001111111110111111111000000000000011111111111111111110000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"}]};var J=(n,t,e)=>new V(n,t,e),ln=32*st,hn=.4,ra=3*hn,Ct=(n,t,e)=>n+(t-n)*e,cg=n=>n*n*(3-2*n),Z=(n,t,e)=>cg(Math.min(1,Math.max(0,(n-t)/(e-t)))),it=(n,t=0,e=0,r=1)=>{let i=Math.imul(n*73+t*179+e*283+r*977+11,374761393);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},nu={pan:4e3,hero:6e3,back:7500,bones:9e3,line:9500,rise:10300,end:12600},di=10.4,e0={...cn.pal,k:"#14101b",1:"#2b2438",2:"#3b3250",3:"#4d4266",4:"#655885",5:"#1c1627",g:"#c98a2e",G:"#f0bd45",H:"#ffe08a",h:"#7a4a22",c:"#7a2338",C:"#9a3147",w:"#e4dac6",s:"#b8ab97",e:"#8f6bd8",6:"#6b6f7d",7:"#9aa0ad",8:"#474a56",9:"#fff0a8","!":"#ffc23f","?":"#ff7a2a","/":"#c8431a"},Rr=(n,t,e)=>{let r=it(n>>1,t>>1,e>>1,5);return r<.14?"1":r>.88?"3":"2"};function Vt(n,t,e,r,i,a=[0,0,0]){let s="";for(let o=0;o<t;o++)for(let c=0;c<e;c++)for(let l=0;l<r;l++)s+=i(o,c,l)||".";return{id:n,bone:"base",p:a,r:[0,0,0],s:[t,e,r],at:[-(t-1)/2,.5,-(r-1)/2],v:s}}var Ee=(n,t=e0)=>{let e=new sn("still");for(let r of n)e.build(r,t);return e.root},lg=()=>Ee([Vt("back",7,48,34,(n,t,e)=>{let r=Math.abs(e-16.5),i=47-r*.5-(r>6&&r<11?5:0);return t>i?0:r>14.5||t>i-2?t%8===3?"H":n>5?"G":"g":n===6?r<12&&t>14?0:Rr(n,t,e):n===5&&r<12&&t>14?(t+(r|0))%8===0&&e%4===1?"g":(e+(t>>2))%5?"c":"C":Rr(n,t,e)},[-15,0,0]),Vt("backTop",7,24,30,(n,t,e)=>{let r=Math.abs(e-14.5),i=r<2?23:Math.abs(r-7.5)<1.6?15:Math.abs(r-13)<1.4?7:5-r*.3;if(t>i)return 0;let a=t>i-3;return n<1||n>5||a&&(n<2||n>4)?0:a?"H":n===5?"G":"g"},[-15,38,0]),Vt("seat",26,11,34,(n,t,e)=>{let r=Math.min(e,33-e);return t>8?r>4&&n>1&&n<25?t===10&&(r===5||n===24)?0:(n+e)%6?"c":"C":0:n===25&&t>5?e%6===2?"H":"G":t===8&&r<1?"g":Rr(n,t,e+9)},[0,0,0]),...[-15.5,15.5].map((n,t)=>Vt("arm"+t,24,23,5,(e,r,i)=>{let a=i===0||i===4;return r>18?e>16&&!(a&&(r===22||e===23||e===17))?e===23&&r>19&&r<22&&(i===1||i===3)?"k":(e+r+i)%5?"w":"s":r<21?r===20?"G":"g":0:e>19||e<3||r<11?a||e===23?Rr(e,r,i):"1":r>16?"g":0},[1,0,n]))]),hg=[0,1,2].map(n=>({x1:2.5+(2-n)*1,z:4+(2-n)*.7,y:n*hn})),ug=()=>{let n=(r,i)=>(a,s,o)=>{let c=Math.hypot(a-11.5,o-11.5);return c>r(s)||c<r(s)-2.5?0:i(a,s,o,c)},t=(r,i)=>Math.floor((Math.atan2(i-11.5,r-11.5)/6.2832+1)%1*14),e=Vt("shaft",24,48,24,n(()=>8.4,(r,i,a,s)=>s<7.6?"1":t(r,a)%2?Rr(r,i,a):"3"));return Ee([Vt("foot",24,12,24,n(r=>r<4?11.8:r<6?10.6:r<9?9.8:9,(r,i,a)=>i===5?"G":i<4?Rr(r,i,a):"3")),{...e,p:[0,12,0]},{...e,id:"s2",p:[0,60,0]},{...e,id:"s3",p:[0,108,0]}])},dg=()=>Ee([Vt("cloth",2,46,22,(n,t,e)=>{let r=Math.abs(e-10.5),i=r<4?8-r*2:r*.4;if(t<i||n&&(e>>2)%2)return 0;let a=Math.hypot((t-28)*.9,e-10.5);return t>43||r>9.5?"g":t>25&&t<28&&r<5||t>27&&t<33&&[0,1,4,5].includes(r|0)&&t<30+(r<1?3:2)?"G":a<9&&a>8?"g":(e+(t>>3))%6===0?"1":"e"})],{...e0,e:"#3a2670",1:"#2b1b57"}),fg=()=>Ee([Vt("bowl",16,26,16,(n,t,e)=>{let r=Math.hypot(n-7.5,e-7.5);return t<2?r<5.5?"8":0:t<17?r<1.8?"6":r<3&&t%6===2?"g":0:r<4+(t-17)*.55&&(r>2.6+(t-17)*.55||t<19)?t===25?"7":t===22?"g":"8":t>21&&t<24&&r<6?it(n,t,e)<.5?"?":"/":0})]),Mn=n=>Ee([Vt("fire",11,18,11,(t,e,r)=>{let i=e/18,a=Math.hypot(t-5,r-5)/5.5,s=(i<.25?.8+i*.7:1.05*(1-i)**.8)+(it(t,e>>1,r,n)-.5)*.3;return a>s?0:i+a*.55<.4?"9":i+a*.5<.62?"!":i<.72?"?":"/"})]),pg=n=>{let t=a=>a===1||a===2,e=(a,s)=>(Math.atan2(s-10,a-10)/6.2832+1)%1*8,r=Vt("bars",21,48,21,(a,s,o)=>{let c=Math.hypot(a-10,o-10),l=e(a,o),u=n&&l>.6&&l<2.4;if(c>10.4)return 0;if(s<2||s===33||s===34)return c>8.4?s===1||s===34?"7":"6":s===0?"5":0;if(s>34){let h=10-(s-34)*1.2;return c<Math.max(1.2,h)&&c>h-2?"8":0}if(u)return 0;let d=(Math.floor(l)+.5)/8*6.2832;return Math.hypot(a-10-9.4*Math.cos(d),o-10-9.4*Math.sin(d))<.8?"6":0}),i=Vt("chain",3,48,3,(a,s,o)=>(s%4<3?(s%8<4?a===1:o===1)&&(s%4!==1||a!==1||o!==1):a===1&&o===1)?"8":0,[0,47,0]);return Ee([r,i,{...i,id:"c2",p:[0,95,0]},...n?[Vt("door",2,32,14,(a,s,o)=>a===0&&(o%4===1||s===0||s===31)?"7":0,[13,1,15])]:[]])};function Vc(n,t,e,r=32){let i=document.createElement("canvas"),a=i.getContext("2d"),s=a.createImageData(i.width=n*32,i.height=t*r),o={},c=u=>o[u]=o[u]||[1,3,5].map(d=>parseInt((cn.pal[u]||"#ff00ff").slice(d,d+2),16));for(let u=0;u<i.height;u++)for(let d=0;d<i.width;d++){let[h,m]=e(d/32|0,u/r|0,d%32,u%r),g=+h.d[m],_=(.94+it(d,u)*.12)*(1-Math.min(g,4)*.12),f=c(h.c[m]),p=(u*i.width+d)*4;for(let T=0;T<3;T++)s.data[p+T]=f[T]*_;s.data[p+3]=255}a.putImageData(s,0,0);let l=new Or(i);return l.colorSpace=Oe,l.magFilter=Se,l.minFilter=Tr,l.anisotropy=8,l.wrapS=l.wrapT=Nn,l}var t0=(n,t,e)=>{let r=new jt(new Ce(t,e),new Le({map:n}));return r.receiveShadow=!0,r},fi=(()=>{let n;return()=>{if(n)return n;let t=document.createElement("canvas");t.width=t.height=32;let e=t.getContext("2d"),r=e.createRadialGradient(16,16,0,16,16,16);return r.addColorStop(0,"#fff"),r.addColorStop(.35,"rgba(255,255,255,.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,32,32),n=new Or(t)}})();window.cubeThrone=(n,t)=>new Ya(n,t);var qa=class{constructor(t){let e=this.gl=new Ki({canvas:t,antialias:!1,powerPreference:"high-performance"});this.scene=new Jr,e.shadowMap.enabled=!0,e.shadowMap.type=bn,e.toneMapping=hr,this.cam=new Xe(34,1,.3,60),this.rt=new Ze(4,4,{type:ur,samples:4,depthTexture:new tn(4,4,yr)}),this.quad=new jt(new Ce(2,2),new Ke({depthTest:!1,depthWrite:!1,uniforms:{t:{value:this.rt.texture},d:{value:this.rt.depthTexture},px:{value:new Ft},w:{value:2},fade:{value:1},dream:{value:0},time:{value:0},nf:{value:new Ft(this.cam.near,this.cam.far)}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 u; uniform sampler2D t, d; uniform vec2 px, nf; uniform float w, fade, dream, time;
        float far(vec2 p){ float z = texture2D(d, p).x * 2.0 - 1.0; return 2.0 * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); }
        void main(){
          vec2 m = u - 0.5, s = u + dream * dot(m, m) * 0.022 * vec2(sin(u.y * 14.0 + time * 1.3), cos(u.x * 12.0 + time * 1.1)); // dream: the picture swims at its edges and loses its colours
          vec3 c = texture2D(t, s).rgb; float z = far(s), e = 0.0;
          for (int i = 0; i < 12; i++) { float a = float(i) * 0.5236; float q = far(s + vec2(cos(a), sin(a)) * px * w * (6.0 / z + 0.45)); e = max(e, smoothstep(0.22, 0.4, z - q)); }
          c = mix(c, vec3(0.0065, 0.005, 0.011), e * 0.92 * (1.0 - smoothstep(14.0, 24.0, z)));
          c = mix(c, vec3(0.62, 0.78, 1.25) * pow(dot(c, vec3(0.3, 0.59, 0.11)), 0.88) * 1.25, dream * 0.82);
          c = mix(c * (1.0 - dot(m, m) * 1.05), vec3(0.5, 0.62, 0.95), dream * smoothstep(0.16, 0.5, dot(m, m)) * 0.8);
          gl_FragColor = vec4(c * fade, 1.0);
          #include <colorspace_fragment>
        }`})),this.quad.frustumCulled=!1,this.flat=new Jr,this.flat.add(this.quad),this.flatCam=new kr(-1,1,1,-1,0,1)}figure(t){let e=window.CUBE_MODELS[t],r=new sn(e.kind,e.dim,e.joints);r.model=e;for(let i of e.parts)!i.use&&!i.mail&&r.build(i,e.pal);return r}size(t,e){this.gl.setSize(t,e,!1),this.rt.setSize(t,e),this.cam.aspect=t/e;let r=this.quad.material.uniforms;r.px.value.set(1/t,1/e),r.w.value=Math.max(1,e/520)}show(){this.gl.setRenderTarget(this.rt),this.gl.render(this.scene,this.cam),this.gl.setRenderTarget(null),this.gl.render(this.flat,this.flatCam)}free(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material!==ta&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),this.rt.dispose(),this.gl.dispose(),this.gl.forceContextLoss()}},Ya=class extends qa{constructor(t,{look:e,hero:r,caged:i,cages:a,talk:s=1e3,hold:o=1800}){super(t);let c=this.scene,l=nu.line,u=l+Math.max(800,s*.6);this.talk=s,this.beats={...nu,rise:u,end:Math.max(u+2300,l+s+o)},c.background=new Et("#07050d"),c.fog=new ti("#07050d",11,27);let d=20,h=11,m=(h-1)/2,g=-3,_=Vc(d,h,(O,q,X,ht)=>{let ot=q-m,kt=31-ht,Lt=X*32+kt;return Math.abs(ot)<2?[cn.carpet[ot===1?8:ot===-1?2:0],Lt]:[cn.floor[it(O,q,0,3)*8|0],Lt]}),f=t0(_,d*ln,h*ln);f.rotation.x=-Math.PI/2,f.position.set((g+d/2)*ln,0,0),c.add(f);let p=Vc(d,1,(O,q,X,ht)=>[cn.wall[it(O,5)*4|0],ht*32+X],cn.high),T=cn.high*st,R=new Le({color:"#2a2338"}),b=(O,q,X,ht)=>{let ot=new fe,kt=t0(p,O,T*1.6),Lt=new jt(new Ce(O,9),R);kt.position.y=T*.8,Lt.position.y=T*1.6+4.5,ot.add(kt,Lt),ot.position.set(q,0,X),ot.rotation.y=ht,c.add(ot)},v=h/2*ln-.6;b(d*ln,(g+d/2)*ln,-v,0),b(d*ln,-2.6,0,Math.PI/2);let M=new Le({color:e0[3]}),w=new Le({color:e0.G}),y=Vc(1,3,(O,q,X,ht)=>[cn.carpet[[2,0,8][q]],X*32+31-ht]),E=(O,q,X,ht,ot,kt,Lt)=>{let Zt=new jt(new Sr(O,q,X),ht);return Zt.position.set(ot,kt,Lt),Zt.castShadow=Zt.receiveShadow=!0,c.add(Zt),Zt};for(let O of hg){let X=O.x1- -2.6;E(X,hn,O.z*2,M,-2.6+X/2,O.y+hn/2,0),E(.05,.05,O.z*2+.02,w,O.x1,O.y+hn-.025,0),E(X,.05,.05,w,-2.6+X/2,O.y+hn-.025,-O.z);let ht=t0(y,1,3*ln);ht.rotation.x=-Math.PI/2,ht.position.set(O.x1-.52,O.y+hn+.004,0),c.add(ht);let ot=t0(y,hn,3*ln);ot.rotation.set(-Math.PI/2,Math.PI/2,0,"YXZ"),ot.rotation.set(0,Math.PI/2,0),ot.geometry=new Ce(3*ln,hn),ot.material=new Le({color:cn.pal.r}),ot.position.set(O.x1+.004,O.y+hn/2,0),c.add(ot)}let I=lg();I.position.set(0,ra,0),c.add(I);let L=ug();for(let O of[2.6,7.4,12.2,17])for(let q of[-5.6,...O>15?[5.6]:[]]){let X=L.clone();X.position.set(O,0,q),c.add(X)}let B=dg();for(let O of[.2,5,9.8,14.6]){let q=B.clone();q.rotation.y=-Math.PI/2,q.position.set(O,3,-v+.12),c.add(q)}for(let O of[-3.4,3.4]){let q=B.clone();q.position.set(-2.5,3.2,O),c.add(q)}this.fires=[];for(let[O,q,X]of[[2,-3.1,ra],[2,3.1,ra],[8.4,-3.6,0],[13,-3.6,0]]){let ht=fg(),ot=Mn(O*7+q),kt=new ar("#ff9a4a",13,9,1.6);ht.position.set(O,X,q),ot.position.set(O,X+1.05,q),ot.traverse(Lt=>Lt.isMesh&&(Lt.castShadow=!1)),kt.position.set(O+.2,X+1.9,q*.93),c.add(ht,ot,kt),this.fires.push({f:ot,l:kt,s:O+q})}this.sway=[],[[4.6,2.2],[6.2,1.5],[8.7,2.1],[10.6,1.4],[13.6,1.9],[15.2,1.4]].slice(0,a).forEach(([O,q],X)=>{let ht=i[X],ot=new fe,kt=pg(!ht);if(ot.add(kt),kt.position.y=-7,ot.position.set(O,q+7,-4.55),c.add(ot),this.sway.push(ot),ht){let Lt=this.figure(ht);Lt.root.position.y=-6.9,Lt.root.rotation.y=-Math.PI/2+(X%2?.5:-.4),ot.add(Lt.root),Lt.pose(this.still(ht,{hp:.35,lean:.12,noShield:1})),Lt.bone.itemR.visible=Lt.bone.itemL.visible=!1}});let A=this.key=new en("#e6dcff",125,26,.42,.7,1.7);A.position.set(6.5,10.5,4.5),A.target.position.set(0,2.2,0),A.castShadow=!0;let P=this.low=new en("#ffe2bd",120,20,.5,.8,1.7);P.position.set(di-5,7.5,5),P.target.position.set(di,.6,0),P.castShadow=!0;for(let O of[A,P])O.shadow.mapSize.set(1024,1024),O.shadow.bias=-8e-4,O.shadow.normalBias=.03,O.shadow.camera.near=2;c.add(A,A.target,P,P.target,new xn("#8d80c8",1.05),new ii("#a99cff","#3a2030",.45)),this.man=this.figure("king_sit"+e),this.bones=e?this.figure("king_sit0"):this.man,this.hero=this.figure(r),this.heroId=r,this.look=e;for(let O of[this.man,this.bones])O.root.position.set(.05,ra,0),c.add(O.root);this.hero.root.rotation.y=Math.PI,c.add(this.hero.root);let k=O=>new ei(new Dn({map:fi(),color:O,blending:zr,depthWrite:!1,transparent:!0}));this.eyes=[-1,1].map(O=>{let q=k("#b58cff");return q.position.set(8.6*st,.9*st,O*3.2*st),q.scale.setScalar(.3),this.bones.bone.head.add(q),q}),this.eyeLight=new ar("#a070ff",0,7,1.5),this.eyeLight.position.set(1.4,ra+2.9,0),c.add(this.eyeLight);let z=160,K=new Float32Array(z*3);this.dust=[...Array(z)].map((O,q)=>[it(q,1)*17-1,it(q,2)*5,it(q,3)*8-4,it(q,4)*6.28]),this.motes=new Qr(new Te().setAttribute("position",new Ie(K,3)),new Fr({map:fi(),color:"#cbb6ff",size:.06,transparent:!0,opacity:.55,blending:zr,depthWrite:!1})),this.motes.frustumCulled=!1,c.add(this.motes)}still(t,e){return{...window.CUBE_MODELS[t].rest,...e}}king(t){let e=this.beats,r=t>(e.hero+e.back)/2,i=this.man.model.rest,a=Math.sin(t/620),s=d=>[d.x||0,d.y||0,0,0,0,d.rz||0,d.sx??1,d.sy??1,d.sz??1],o=Z(t,e.rise,e.rise+1100),c=r?Z(t,e.back+300,e.bones):Z(t,1700,2900)*.72,l=t>e.line&&t<e.line+this.talk?Math.abs(Math.sin((t-e.line)/95))*15+4:2,u=r?0:Z(t,2200,3200)*.25;return{...i,x:.02+o*.42,y:Ct(-.075,0,o),hx:0,dip:0,lean:Ct(Ct(.34,.06,c),.1-o*.08,o)+a*.008,tw:Ct(.05,0,c),hp:Ct(.36,-.02,c)+a*.012,hy:u,S:[Ct(.44,.52,o),Ct(.8,.92,o)+a*.004,-.46],sd:[.02,1,-.03],H:[Ct(.42,.3,o),Ct(.72,.84,o),Ct(.36,.5,o)],fS:[Ct(.5,.05,o),0,-.12],fH:[Ct(.5,-.05,o),0,.12],lap:s({sx:Ct(1,.05,Z(o,.1,.8)),sy:Ct(1,.8,o),sz:Ct(1,.9,o)}),fall:o>.75?s({sx:0,sy:0,sz:0}):s({sy:Ct(.8,.9,o),sz:1}),hem:o>.02?s({sy:Math.max(.05,Z(o,.05,.7)),sx:Ct(.7,1,o),rz:-7*Math.sin(o*3.1)}):s({sx:0,sy:0,sz:0}),mCape:s({rz:o*-14*Math.sin(o*3.1)-3,sy:Ct(.62,1,o)}),jaw2:[0,-(r?l:2)/14,0,0,0,-(r?l:2),1,1,1],orb:s({sx:1+(r?c:0)*.25,sy:1+(r?c:0)*.25,sz:1})}}camera(t){let e=this.beats,r=Math.min(1,this.cam.aspect/1.5),i=ra,a=[J(5.6,i+2,3.6),J(.1,i+1.55,0)],s=[J(4.9,i+2.05,2.8),J(.1,i+2.2,0)],o=[J(di-4,2,3),J(di,.95,0)],c=[J(di-3.5,1.75,2.6),J(di,1,0)],l=[J(6.2,i+1,2.9),J(.1,i+1.85,0)],u=[J(6.7,i+.5,2.6),J(.45,i+1.95,0)],d,h,m;t<e.pan?[d,h,m]=[a,s,Z(t,0,e.pan+300)]:t<e.hero?[d,h,m]=[s,o,Z(t,e.pan,e.hero)]:t<e.back?[d,h,m]=[o,c,Z(t,e.hero,e.back)]:t<e.bones?[d,h,m]=[c,l,Z(t,e.back,e.bones)]:[d,h,m]=[l,u,Z(t,e.bones,e.end)];let g=d[0].clone().lerp(h[0],m),_=d[1].clone().lerp(h[1],m);r<1&&g.sub(_).multiplyScalar(1/r).add(_),this.cam.position.copy(g),this.cam.lookAt(_),this.cam.updateProjectionMatrix()}draw(t){let e=this.beats,r=t>(e.hero+e.back)/2,i=this.hero,a=i.model.moves,s=this.king(t);this.man.root.visible=!r,(r||this.bones!==this.man)&&(this.bones.root.visible=r),(r?this.bones:this.man).pose(s);let o=e.hero+150,c=t<o,l=di+Math.max(0,o-t)*.0021;i.root.position.set(l,0,0);let u=ne(i.model.rest,c?a.walk:a.idle,t),d=ne(i.model.rest,a.idle,t),h=Z(t,o,o+220);for(let f in d)!c&&h<1&&typeof d[f]=="number"&&(d[f]=Ct(ne(i.model.rest,a.walk,o)[f],d[f],h));let m=c?u:d;typeof m.hp=="number"&&(m.hp-=.32*Z(t,o+100,o+700)),i.pose(m);for(let{f,l:p,s:T}of this.fires){let R=1+.09*Math.sin(t/70+T)+.06*Math.sin(t/31+T*3);f.scale.set(2-R,R,2-R),f.rotation.y=Math.floor(t/110+T)*1.57,p.intensity=13*R}this.sway.forEach((f,p)=>(f.rotation.x=.022*Math.sin(t/900+p*1.7),f.rotation.z=.03*Math.sin(t/1100+p)));let g=r?Z(t,e.back+700,e.bones+200)*(.85+.15*Math.sin(t/90)):0;for(let f of this.eyes)f.material.opacity=g,f.visible=g>0;this.eyeLight.intensity=g*2.2;let _=this.motes.geometry.attributes.position;this.dust.forEach(([f,p,T,R],b)=>_.setXYZ(b,f+.3*Math.sin(t/2600+R),(p+t*12e-5)%5,T+.3*Math.cos(t/3100+R))),_.needsUpdate=!0,this.camera(t),xr.mix.value=0,this.quad.material.uniforms.fade.value=Z(t,0,900)*(1-Z(t,e.end-700,e.end)),this.show()}};var{PI:na,sin:Vr,cos:ia,max:Gc,min:ja,abs:iu}=Math,Hc=[["#8a5a3a","#6e4630","#4a2f22","#c9a76a",0,1],["#4f6d8a","#3d566e","#2b3d50","#d8d0c0",1,0],["#7a3f4a","#61303a","#452029","#e0c070",2,0],["#5f7a4a","#4b613a","#364629","#b99a62",3,1],["#8a7448","#6e5c38","#4d4027","#7a5a3a",1,1],["#6a5a86","#53466b","#3b314e","#d8c8a0",0,0],["#a0683a","#80522d","#5a391f","#e6d6b0",2,1]];function Wc([n,t,e,r,i,a],s){let o=[["#5b3d2c","#3f2a21","#7f5a40"],["#b98a4a","#94693a","#d2a862"],["#33262b","#241a1f","#473740"],["#9a9298","#7b747c","#b5adb2"]][i],c=window.CUBE_MODELS.king_man6,l=window.CUBE_MODELS.king_man5,u={...c.pal,v:n,V:t,u:e,U:t,x:e,X:e,y:r,Y:r,f:r,F:r,n:o[0],N:o[1],M:o[2],L:o[0],j:c.pal.h},d=new sn(c.kind,c.dim,c.joints);d.model=c;for(let h of c.parts){if(/^(crown|collar|cape|sceptre|orb|beam|shade|souls)/.test(h.id))continue;let m=h.id==="jaw"&&!a?l.parts.find(g=>g.id==="jaw"):h;d.build(m,u)}return d.root.scale.setScalar(.5+it(s,60)*.06-(a?0:.03)),d}var mg=()=>Ee([Vt("gold",48,26,48,(n,t,e)=>{let r=Math.hypot(n-23.5,e-23.5),i=24-r*1.05+3*it(n>>1,e>>1,3);return t>i||r>23?0:it(n,t,e)<.12?"H":it(n,t,e,2)<.3?"g":it(n>>1,t,e>>1,4)<.015?"!":"G"})]),au=[[-1.5,-1.3],[-2.2,.2],[-1.3,1.7],[-.1,-2.1],[-3,-1.1],[-2.7,1.5],[1.3,-2.2]],su=new Et("#f2bd78"),gg=new Et("#6e1a1c"),r0=class{constructor(t,e,r){let i=this.root=new fe,a=(g,_=0,f=0,p=0,T=0)=>(g.position.set(_,f,p),g.rotation.y=T,i.add(g),g);i.position.z=r,t.scene.add(i),this.hero=e,this.far=r;let s=new jt(new Ce(120,120),new Le({color:"#4a3436"}));s.rotation.x=-na/2,s.receiveShadow=!0,i.add(s),this.haze=a(new jt(new ni(13,20,12),new Re({color:su,side:Ge,fog:!1})));let o=this.back=new fe,c=(...g)=>{let _=a(...g);return o.add(_),_};i.add(o);let l=[0,1,2,3].map(n0);[[-7,-5,.3],[-10,3.4,1.4],[-3,-9.5,-.2],[-13,-2.5,.9],[-9,-11,.5],[3.4,-8.4,.2],[-15,-8,0],[-5.5,7,2],[9.5,-7,1],[12,-1,.4]].forEach(([g,_,f],p)=>c(l[p%4].clone(),g,0,_,f).scale.set(1.5,1.6+it(p,30)*.6,1.5));let u=c(Ee([Vt("b",36,20,36,(g,_,f)=>{let p=_>16||_<3?0:2;return g<p||f<p||g>35-p||f>35-p?0:it(g>>1,_>>1,f>>1)<.2?"k":"a"})],{a:"#5b5156",k:"#4a4146"}),-5.2,0,-1.6),d=t.figure("king_man6");d.root.scale.setScalar(1.15),Gr(d.root,pi(1));for(let g of["beams","shades","souls"])d.bone[g]&&(d.bone[g].visible=!1);d.pose({...d.model.rest,S:[.36,.8,-.42]}),u.add(d.root),d.root.position.y=20*st,this.fires=[...Array(12)].map((g,_)=>{let f=Mn(_+200);return Gr(f,Sn),a(f,-14+it(_,31)*24,0,-12+it(_,32)*7),{f,s:1+it(_,33)*1.6,p:_}}),this.you=t.figure(e),i.add(this.you.root);let h=(g,_)=>this.pack=[...Array(_)].map((f,p)=>{let T=t.figure(g);return i.add(T.root),T});if(this.pack=[],this.folk=["knight","pyro","necro","dancer"].includes(e)?Hc.map((g,_)=>{let f=Wc(g,_),p=pi();return Gr(f.root,p),p.userData.u.y1.value=3.1,i.add(f.root),{g:f,u:p.userData.u}}):[],e==="necro"&&h("thrall",7),e==="tamer"&&h("hound",6),e==="berserker"&&(h("satan",1),a(this.pack[0].root,-2.9,0,-.2)),e==="rogue"){let g=mg();[[-1.9,1.7,1.2],[-1.6,-2.4,1.5],[1.6,-2.5,1],[-3,-4.4,1.7],[2.4,1.2,.55],[-3.4,.4,1.3],[.2,2.6,.8]].forEach(([_,f,p])=>a(g.clone(),_,0,f,_).scale.setScalar(p))}this.ring=e==="pyro"?[...Array(10)].map((g,_)=>{let f=Mn(_+300),p=1.45+_/9*4.5;return Gr(f,Sn),a(f,-.6+ia(p)*3.9,0,Vr(p)*3.9),{f,p:_}}):[];let m=this.sun=new en("#ff8a5a",150,60,1.3,1,1.1);m.position.set(9,10,8),m.target.position.set(-1,.5,0),i.add(m,m.target),this.warm=new ar("#ffc070",0,14,1.2),this.warm.position.set(3,3.4,2.6),i.add(this.warm),i.visible=!1}draw(t,e,r){let i=this.hero,a=this.you,s=a.model.moves,o=a.model.rest,c=Z(t,e.reveal,e.reveal+1500),l=t-e.reveal,u=t-e.tries,d=Vr(t/640);for(let v of this.fires)r(v.f,v.s*c,v.p,t);this.sun.color.set("#ffcf90").lerp(new Et("#ff8a5a"),c),this.warm.intensity=30*(1-c),this.haze.visible=!c,this.back.visible=c>0;let h=(v,M=1,w=0)=>{let y=(t-e.town)*M%(v.len+w);return ne(o,v,ja(y,v.len))},m=Z(t,e.tries+1600,e.tries+3e3),g=(v,M)=>typeof v.hp=="number"?{...v,hp:v.hp+.42*M,lean:(v.lean||0)+.12*M}:v,_=ne(o,s.idle,t),f=0,p=0,T=-.25;if(i==="knight")u<0&&(_=ye(_,{S:[.08,1.72,-.34],sd:[.06,1,-.04],hp:-.18,lean:-.05},Z(t,e.town+300,e.town+800)*(1-Z(l,300,1300)))),T=-.25-1.5*Z(u,0,700)+2.9*Z(u,1500,2500)-1.2*Z(u,3300,4100),_=g(_,Z(u,3800,5e3));else if(i==="rogue")T=-.25+1.1*Z(u,0,800)-1.7*Z(u,1500,2400),_=g(_,Z(u,2600,3900));else if(i==="pyro")u<2600&&(_=h(u<0?s.ball:s.missile,.8,u<0?900:300)),_=g(_,Z(u,2600,3800));else if(i==="berserker")T=na,f=-.95*Z(u,0,350),u>350?_=ne(o,s.attack,ja(s.attack.len,(u-350)%760)):u>0&&(_=ne(o,s.walk,t));else if(i==="necro")u>200&&u<2600&&(_=h(s.raise,.5,300)),T=-.25-.9*Z(u,0,600),_=g(_,Z(u,2900,4100));else if(i==="tamer")if(u<0)T=-.25+2.6*Z(l,700,1300);else{let v=this.run(u),M=Z(u,0,500);f=ia(v)*2.7*M,p=Vr(v)*2.7*M,T=-v-na/2,_=ne(o,s.walk,t*1.15)}else if(i==="dancer"){let v=[s.sweep,s.slip,s.finale,s.swap],M=v.reduce((E,I)=>E+I.len+60,0),w=(t-e.town)*.72%M,y=0;for(;w>v[y].len+60;)w-=v[y++].len+60;_=ne(o,v[y],ja(w,v[y].len)),T=-.25-(t-e.town)/2600*na,f=.3*Vr(t/900),p=.3*ia(t/900)}a.root.position.set(f,0,p),a.root.rotation.set(0,T,0),a.pose(_),this.folk.forEach(({g:v,u:M},w)=>{let[y,E]=au[w],I=v.model.rest,L=iu(Vr(t/170+w*1.3)),B=(i==="dancer"?0:1)*Z(t,e.town+200+w*90,e.town+700+w*90)*(1-Z(l,-100,300)),N=(l-250-w*190)/1500,A=i==="dancer"?Z(l,w*130,500+w*130):0,P=1-A,k={...I,lean:.03,hy:.2*Vr(t/1400+w*2)*P,S:[.2,.74,-.36],H:[.2,.74,.36],noShield:1};if(k=ye(k,{S:[.1,1.72+.1*L,-.5],H:[.1,1.72+.1*(1-L),.5],hp:-.16},B),i==="dancer"){let z=.1+.16*iu(Vr(t/150+w*.4))*P;k={...k,S:[.46,1.16,-z],H:[.46,1.16,z]}}v.root.position.set(y,.13*L*B,E),v.root.rotation.y=Math.atan2(E,-y),v.pose(k),v.root.updateMatrixWorld(!0),M.inv.value.copy(v.root.matrixWorld).invert(),M.grey.value=A,M.burn.value=i==="dancer"?0:ja(1,Gc(0,N)),v.root.visible=i==="dancer"||N<1});let R=(v,M,w)=>v.pose(ne(v.model.rest,v.model.moves.walk,t*w+M*170)),b=(v,M)=>v.pose(ne(v.model.rest,v.model.moves.idle,t+M*170));this.pack.forEach((v,M)=>{let w=v.root;if(i==="necro"){let[y,E]=au[M],I=Z(l,500+M*190,1700+M*190),L=Math.atan2(E,y),B=Math.hypot(y,E),N=Gc(0,u+1200),A=Z(N,0,1500),P=L+N*3e-4*A,k=Ct(B,2.2+M%2*.7,A);w.visible=I>0,w.position.set(ia(P)*k,-1.2*(1-I),Vr(P)*k),w.rotation.y=Ct(Math.atan2(E,-y),-P-na/2,A),N>0?R(v,M,1):b(v,M)}else if(i==="tamer"){let y=2.1+M*.75,E=ia(y)*(1.9+M%2*.6),I=Vr(y)*(1.9+M%2*.6);if(u<0){let L=Z(l,200+M*90,700+M*90);w.position.set(E,0,I),w.rotation.y=Ct(-.25,Math.atan2(I,-E),L),b(v,M)}else{let L=this.run(u)-.62-M*.24,B=Z(u,0,700),N=2.7+(M%3-1)*.42;w.position.set(Ct(E,ia(L)*N,B),0,Ct(I,Vr(L)*N,B)),w.rotation.y=-L-na/2,R(v,M,1.5)}}else{let y=v.model.rest;v.pose({...y,lean:.03+.012*d,S:[.16,.73+.012*d,-.62],H:ye({H:[.16,.73,.62]},{H:[.62,1.02,.1]},1-Z(l,300,1e3)).H,hp:.24,wingL:Qe({ry:-62,rx:-2*d}),wingR:Qe({ry:62,rx:2*d}),tail:Qe({ry:9*d}),blaze:Qe({s:1+.07*Vr(t/60)})})}});for(let{f:v,p:M}of this.ring)r(v,1.7*Z(t,e.town+500+M*60,e.town+1300+M*60)*(1-.55*Z(u,2600,3800)),M,t);return[su.clone().lerp(gg,c),c]}run(t){return .4-t*.00125}shot(t,e){let r=this.hero,i=(o,c)=>Gc(0,ja(1,(t-o)/(c-o))),a,s;if(t<e.reveal){let o=i(e.town,e.reveal);a=r==="berserker"?J(3.9-.3*o,1.5,3):J(3.9-.4*o,1.35,1.9-.3*o),s=r==="berserker"?J(-1.5,1.95,0):J(-.5,1.15,-.1)}else if(t<e.tries){let o=i(e.reveal,e.tries);a=J(Ct(4.4,5.9,o),Ct(1.5,2.3,o),Ct(3.2,4.8,o)),s=J(-1.6,Ct(1.5,1.75,o),-.7)}else if(t<e.last){let o=i(e.tries,e.last);a=r==="tamer"?J(5.6,2.7,4.6):r==="berserker"?J(1.5+.4*o,1.8,5):r==="necro"||r==="dancer"?J(4.5-.5*o,1.8,3.2):J(3.4-.6*o,1.5,2.3-.3*o),s=r==="tamer"?J(-.2,.8,0):r==="berserker"?J(-1.7,1.55,0):J(-.2,1.05,0)}else{let o=i(e.last,e.dark+900);a=J(Ct(5.2,8.6,o),Ct(4.2,9.2,o),Ct(5,8.4,o)),s=J(-.6,r==="berserker"?1.5:.6,-.4)}return a.z+=this.far,s.z+=this.far,[a,s]}};var{PI:Yn,sin:xe,cos:gi,max:pr,min:wn}=Math,ou=8.6,tr=7,mi=12.2,qc=1,i0=25,cu=60,a0=n=>1100+n.length*62,Qe=n=>[n.x||0,n.y||0,n.z||0,n.rx||0,n.ry||0,n.rz||0,n.s??1,n.s??1,n.sz??n.s??1],ye=(n,t,e)=>{let r={...n};for(let i in t)r[i]=Array.isArray(t[i])?t[i].map((a,s)=>Array.isArray(n[i])?Ct(n[i][s],a,e):a):typeof t[i]=="number"&&typeof n[i]=="number"?Ct(n[i],t[i],e):t[i];return r};function pi(n){let t=new Le({vertexColors:!0}),e=t.userData.u={burn:{value:0},y0:{value:0},y1:{value:3},grey:{value:n||0},inv:{value:new Wt}};return t.onBeforeCompile=r=>{Object.assign(r.uniforms,e),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vb; varying float vy; uniform mat4 inv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vb = position / ${st.toFixed(3)} - normal * 0.5; vy = (inv * modelMatrix * vec4(position, 1.0)).y;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vb; varying float vy; uniform float burn, y0, y1, grey; vec3 hot = vec3(0.0);`).replace("#include <color_fragment>",`#include <color_fragment>
        if (grey > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.155, 0.175) * (0.45 + 1.3 * sqrt(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)))), grey);
        if (burn > 0.0) {
          vec3 b = floor(vb + 0.5); float n = fract(sin(dot(b, vec3(12.99, 78.23, 37.72))) * 43758.55);
          float w = burn * 1.75 - clamp((vy - y0) / (y1 - y0), 0.0, 1.0) - n * 0.3;
          if (w > 0.42) discard;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012, 0.009, 0.012), smoothstep(-0.12, 0.1, w));
          hot = vec3(1.0, 0.26, 0.04) * smoothstep(0.2, 0.4, w) * (0.35 + n) + vec3(0.9, 0.16, 0.02) * smoothstep(-0.12, -0.03, w) * (1.0 - smoothstep(-0.03, 0.08, w)) * step(0.45, n);
        }`).replace("#include <opaque_fragment>",`outgoingLight += hot;
#include <opaque_fragment>`)},t}var Gr=(n,t,e=[])=>n.traverse(r=>{r.isMesh&&!e.includes(r.userData.id)&&(r.material=t)}),Sn=new Re({vertexColors:!0,color:new Et(1.15,.95,.85)});function s0(n,t,e){let r=document.createElement("canvas");r.width=r.height=t;let i=r.getContext("2d"),a=i.createImageData(t,t),s=(u,d,h=255)=>{let m=parseInt(d.slice(1),16);a.data.set([m>>16,m>>8&255,m&255,h],u*4)},o=t/2,c=[...Array(11)].map((u,d)=>({a:d/11*6.283+it(d,e)*.4,l:.6+it(d,e,1)*.4}));if(n==="pit")for(let u=0;u<t;u++)for(let d=0;d<t;d++){let h=Math.atan2(u-o,d-o),m=Math.hypot(d-o+.5,u-o+.5)/o,g=.8+.1*xe(h*5+e)+.07*xe(h*11+e*2)+(it(d>>1,u>>1,e)-.5)*.08,_=m/g;_<1&&s(u*t+d,_>.93?"#1a0c10":_>.86?"#5a1410":["#fff0a8","#ffc23f","#ff9a30","#ff7a2a","#d8481c"][wn(4,_*3.2+it(d>>2,u>>2,e,2)*1.8|0)])}else for(let{a:u,l:d}of c){let h=o,m=o,g=u,_=(f,p,T,R,b)=>{for(let v=0;v<R;v++){T+=(it(v>>2,u*100|0,e,3)-.5)*.5,f+=gi(T),p+=xe(T);let M=v/R;for(let w=-2;w<=2;w++)for(let y=-2;y<=2;y++){let E=Math.hypot(w,y),I=b*(1-M*.8),L=f+w|0,B=p+y|0;if(E>I+.8||L<0||B<0||L>=t||B>=t)continue;let N=B*t+L;E<I*.55?s(N,M<.4?"#ffc23f":"#ff7a2a"):a.data[N*4]<200&&s(N,"#4a120e")}v===R*.45|0&&b>1&&_(f,p,T+(it(v,e)<.5?.8:-.8),R*.4,b*.6)}};_(h,m,g,o*d*.96,1.9)}i.putImageData(a,0,0);let l=new Or(r);return l.colorSpace=Oe,l.magFilter=Se,l}var o0=(n,t,e)=>{let r=new jt(new Ce(t,t),new Re({map:n,alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return r.rotation.x=-Yn/2,r.position.y=e,r},n0=n=>Ee([Vt("wall",48,40,40,(t,e,r)=>{let i=t<3||t>44||r<3||r>36,a=10+22*it(t+r>>4,n,1)+5*it(t>>2,r>>2,n);return!i||e>a||r>36&&t>18&&t<29&&e<20||t<3&&r>14&&r<24&&e>9&&e<20?0:e>a-3?"k":e%7===0?"1":(t+r)%13===0?"b":it(t>>2,e>>2,r>>2,n)<.4?"k":"a"}),...[0,1,2].map(t=>Vt("beam"+t,4,46-t*8,4,(e,r,i)=>r>40-t*8&&it(e,r,i)<.5?0:it(e,r>>1,i,7)<.05?"e":"b",[-14+t*13,0,-10+t*9]))],{k:"#1c1518",1:"#2c2023",a:"#3b2c2e",b:"#241719",e:"#ff7a2a"});window.cubeFinale=(n,t)=>new Yc(n,t);var Yc=class extends Ya{constructor(t,{hero:e,lines:r}){super(t,{look:6,hero:e,caged:[],cages:6});let i=this.scene,a=(M,w=0,y=0,E=0)=>(M.position.set(w,y,E),i.add(M),M);this.man.root.visible=!1,this.motes.material.opacity=.4,this.cam.far=80,this.quad.material.uniforms.nf.value.set(this.cam.near,80);let s=this.t={},o=this.says={start:[],attack:[],accept:[]},c=5300,l=(M,w,y,E=250)=>{o[M].push({t:c,end:c+a0(y),who:w,s:y}),c+=a0(y)+E};s.crack=1300,s.fire=2100,s.lie=2700,r.king.forEach((M,w)=>{w===2&&(s.burn=c-200),l("start","king",M)}),s.ash=c+900,s.crown=s.ash+300,c=s.ash+3e3,s.laugh=c,l("start","satan",r.laugh,0),s.pit=c-500,s.hands=c,s.up=c+1400,s.wings=c+2900,c+=4300,s.talk=c,r.satan.forEach((M,w)=>{w===r.satan.length-1&&(s.last=c),l("start","satan",M)}),s.walk=c,s.pass=c+3500,s.choice=c+5600,c=0,s.hit=0,s.accept=700,c=700,l("accept","satan",r.taken),s.leave=c,s.white=c+2600,s.town=s.white+700;let[u,d,h,m]=r.got;c=s.town+1500,l("accept","town",u,700),s.reveal=c,c+=1500,l("accept","town",d,700),s.tries=c,c+=900,l("accept","town",h,1900),s.last=c,c+=900,l("accept","satan",m,900),s.dark=c,c+=1500,l("accept","over",r.over,500),s.over=c,this.lines=r,this.pit=a(o0(s0("pit",72,3),5.4),tr,.02,0),this.crack=a(o0(s0("crack",220,5),15),tr,.012,0),this.pit2=a(o0(s0("pit",72,8),5.4),0,.022,0),this.crack2=a(o0(s0("crack",160,9),9),0,.014,0),this.flames=[...Array(46)].map((M,w)=>{let y=w<15,E=w*2.4+it(w,1),I=y?1.5+it(w,2)*.9:0,L=y?tr+gi(E)*(I+.7):-1+it(w,3)*23,B=y?xe(E)*I:(w%2&&L<2.5?1:-1)*(3.3+it(w,4)*3.6),N=Mn(w*5+1);return Gr(N,Sn),N.traverse(A=>A.isMesh&&(A.castShadow=A.receiveShadow=!1)),a(N,L,0,B),{f:N,ring:y,s:(y?.9:1.2)+it(w,5)*(y?.5:1.6),t:y?s.fire+200+it(w,6)*1300:s.fire+500+Math.hypot(L-tr,B)*330,p:it(w,7)*6}}),this.burst=[...Array(12)].map((M,w)=>{let y=Mn(w*7+90);return Gr(y,Sn),y.traverse(E=>E.isMesh&&(E.castShadow=E.receiveShadow=!1)),i.add(y),{f:y,a:w/12*6.283,p:it(w,8)*6}}),this.glow=[new ar("#ff6a24",0,16,1.4),new ar("#ff6a24",0,14,1.4)],this.glow[0].position.set(tr,1.3,0),i.add(...this.glow),this.back=new en("#ff8a5a",0,22,.7,.8,1.3),i.add(this.back,this.back.target);let g=260;this.ember=[...Array(g)].map((M,w)=>[it(w,11),it(w,12),it(w,13),it(w,14)]),this.embers=new Qr(new Te().setAttribute("position",new Ie(new Float32Array(g*3),3)),new Fr({map:fi(),color:"#ff9a3a",size:.11,transparent:!0,blending:zr,depthWrite:!1})),this.embers.frustumCulled=!1,i.add(this.embers),this.rocks=[...Array(22)].map((M,w)=>{let y=5+(it(w,20)*8|0),E=Ee([Vt("r",y+3,y,y+1,(L,B,N)=>wn(L,y+2-L)+wn(B,y-1-B)+wn(N,y-N)<2&&it(L,B,N,w)<.8?0:Rr(L+w,B,N))]),I=(w%2?1:-1)*(2.3+it(w,21)*4);return i.add(E),{o:E,x:1+it(w,22)*20,z:w%5===0?-I:I,t:1e3+it(w,23)*4200+(w>14?s.pit-1500:0),r:it(w,24)*6}});for(let M of[-5.4,5.4])a(Ee([Vt("w",14,48,44,Rr),Vt("w2",14,48,44,Rr,[0,48,0]),Vt("w3",14,48,44,Rr,[0,96,0]),Vt("g",16,122,3,(w,y)=>y%9===4?"H":"G",[0,0,M>0?-22:22])]),i0,0,M).scale.z=1.9;a(Ee([Vt("l",14,30,48,Rr),Vt("g",16,3,48,()=>"G",[0,-2,0])]),i0,6,0).scale.z=3;let _=document.createElement("canvas");_.width=1,_.height=32;let f=_.getContext("2d"),p=f.createLinearGradient(0,0,0,32);p.addColorStop(0,"#7a1f2a"),p.addColorStop(.55,"#d8532e"),p.addColorStop(1,"#ffc47a"),f.fillStyle=p,f.fillRect(0,0,1,32);let T=new Or(_);T.colorSpace=Oe;let R=a(new jt(new Ce(16,9),new Re({map:T,fog:!1})),i0+3,3.4,0);R.rotation.y=-Yn/2,this.sun=a(new ar("#ff9a5a",26,12,1.3),i0-1.5,2.6,0);let b=this.king1=this.figure("king_man6");this.burnMat=pi(),Gr(b.root,this.burnMat,["crown"]),i.add(b.root);for(let M of["beams","shades","souls"])b.bone[M]&&(b.bone[M].visible=!1);this.crown=b.mesh.crown.clone(),this.crown.visible=!1,i.add(this.crown);let v=this.satan=this.figure("satan");i.add(v.root),this.eyes2=[-1,1].map(M=>{let w=new ei(new Dn({map:fi(),color:"#ffb020",blending:zr,depthWrite:!1,transparent:!0}));return w.position.set(9.6*st,.8*st,M*4*st),w.scale.setScalar(.2),v.bone.head.add(w),w}),this.ending=new r0(this,e,cu)}figure(t){if(t!=="satan")return super.figure(t);let e=super.figure(t),r=e.model.pal,i=[];for(let a of e.model.parts)a.bone==="blaze"&&i.push(e.mesh[a.id]);return i.forEach(a=>a.material=Sn),e}way(t){let e=this.t,r=pr(0,t-e.walk);return wn(21.5,tr+(r<700?r*r/1400:r-350)*.00165)}side(t){return-1.15*Z(t,tr,mi-1)}choose(t,e){this.at=e;let r=this.way(e);this.from=r;let i=pr(300,(r-2-mi)/5.6*1e3),a=this.t;this.run=i,a.hit=i+260;let s=a.hit+1300;return a.turn=a.hit+1e3,this.says.attack=[{t:s+300,end:s+300+a0(this.lines.caught),who:"satan",s:this.lines.caught}],a.grab=a.turn+750,a.lift=a.grab+500,s+=300+a0(this.lines.caught),a.open=s-500,a.sink=s+300,a.end=s+2600,this.says[t]}devil(t,e){let r=this.t,i=this.satan.model.rest,a=xe(e/700),s=this.says[t].some(_=>_.who==="satan"&&e>_.t&&e<_.t+_.s.length*32+100)?Math.abs(xe(e/95)):0,o=(_,f=1)=>({wingL:Qe({ry:-_,rx:-2*a}),wingR:Qe({ry:_,rx:2*a})}),c={blaze:Qe({s:1+.07*xe(e/60)}),tail:Qe({ry:9*a}),jaw2:Qe({rz:-3-15*s,x:-.3*s})},l={...i,lean:.03+.012*a,S:[.16,.73+.012*a,-.62],H:[.16,.73+.012*a,.62],...o(34),...c},u=tr,d=0,h=0,m=0,g=(_,f=1)=>({fS:[.27*xe(_)*f,pr(0,gi(_))*.09*f,-.15],fH:[-.27*xe(_)*f,pr(0,-gi(_))*.09*f,.15],S:[.1-.16*xe(_)*f,.74,-.6],H:[.1+.16*xe(_)*f,.74,.6],dip:.03+.02*gi(2*_)*f,tw:.08*xe(_)*f,lean:.06});if(t==="start"){let _=Z(e,r.hands,r.hands+420),f=Z(e,r.up,r.up+1300),p=Z(e,r.wings,r.wings+260)*(1-Z(e,r.wings+1100,r.wings+2e3));d=Ct(-5.6,-2.75,_)+2.75*f;let T={...l,S:[.42,Ct(1.62,1.32,_)-.5*f,-.66],H:[.42,Ct(1.62,1.32,_)-.5*f,.66],lean:.3,hp:-.25,...o(82)};if(e<r.wings?l=T:l=ye(T,l,Z(e,r.wings,r.wings+300)),p>0&&(l=ye(l,{S:[.05,.95,-.95],H:[.05,.95,.95],lean:-.14,hp:-.3,...o(2),jaw2:Qe({rz:-26,x:-.5})},p)),e>r.talk){let R=Z(e,r.talk+600,r.talk+1200)*(1-Z(e,r.last-500,r.last));l=ye(l,{S:[.5,1.02,-.5],H:[.12,.75,.6],hy:-.12,hp:.16,lean:.12},R)}if(l=ye(l,{S:[.36,.98,-.8],H:[.36,.98,.8],hp:.14},Z(e,r.last,r.last+500)*(1-Z(e,r.walk-500,r.walk))),e>r.walk){u=this.way(e);let R=u<21.4?Z(e,r.walk,r.walk+500):0;l=ye(l,{...g((u-tr)*1.9,R),...o(62)},Z(e,r.walk,r.walk+500)),m=-.18*Z(e,r.walk,r.walk+400)*(1-Z(e,r.walk+2600,r.walk+3800)),h=this.side(u)}}else if(u=this.from,h=this.side(u),l={...l,...o(62)},t==="accept"){let _=Z(e,100,700)*(1-Z(e,r.leave-300,r.leave+200));l=ye(l,{hy:-1,tw:-.45,hp:.1},_),e>r.leave&&(u+=(e-r.leave)*.0024,l={...l,...g(u*1.9)})}else{let _=Z(e,r.hit-130,r.hit-10),f=Z(e,r.turn,r.turn+600),p=Z(e,r.grab,r.grab+200),T=Z(e,r.lift,r.lift+600),R=Z(e,r.open,r.open+300);l=ye(l,{...o(6),tail:Qe({ry:-62})},Z(e,0,350)),l=ye(l,{H:[-.56,.84,.34],tw:-.36,lean:.02},_),l=ye(l,{H:[.3,.8,.55],S:[.42,.95,-.3],tw:0,lean:.12,hp:.2,...o(12),tail:Qe({ry:40})},f),m=Yn*f,l=ye(l,{S:[.62,Ct(.86,1.2,T),-.12],lean:.1,hp:.12-.12*T},p),l=ye(l,{...o(3),H:[.05,1.1,.95],jaw2:Qe({rz:-8-16*s})},R),d=-6*Z(e,r.sink,r.sink+1700)**1.4}return this.satan.root.position.set(u,d,h),this.satan.root.rotation.y=m,this.satan.root.visible=t!=="start"||e>r.hands-100,this.satan.pose(l),this.satan.root.updateMatrixWorld(!0),{x:u,y:d,z:h}}fall(t){let e=this.t,r=this.king1,i=r.model.rest,a=xe(t/640),s=Z(t,e.lie,e.lie+900),o=Z(t,e.lie+700,e.lie+1900),c=this.says.start.some(f=>f.who==="king"&&t>f.t&&t<f.t+f.s.length*32+80)?Math.abs(xe(t/105))*11+3:1,l={...i,dip:.3,lean:.34+.02*a,hp:.34-.24*Z(t,600,1500)+.02*a,tw:.1,S:[.5,1.18,-.2],sd:[.06,1,0],H:[.34,.98,.3],fS:[.26,0,-.14],fH:[-.3,.02,.12],toe:[0,-.7],mCape:Qe({rz:-14})};l.hem=[0,5,0,0,0,0,1.12,.45,1.05];let u={...i,dip:0,lean:-.04,hp:.12,tw:0,S:[.36,.98+.006*a,-.05],sd:[-.02,1,.05],H:[.34,.86+.006*a,.06],fS:[0,0,-.09],fH:[0,0,.09],toe:[-.5,-.5],mCape:Qe({rz:3})},d=Z(t,5e3,5600),h=Z(t,e.burn+2500,e.burn+3600),m=ye(l,u,o);m=ye(m,{hp:.45,hy:-.35},d*(1-h)),m.jaw2=Qe({rz:-c,y:-c/14}),r.pose(m),r.root.rotation.z=Yn/2*o,r.root.position.set(Ct(ou-.6,ou,s),.44*Z(o,0,.6),0),r.root.updateMatrixWorld(!0);let g=this.burnMat.userData.u;g.inv.value.copy(r.root.matrixWorld).invert(),g.y1.value=3.1,g.burn.value=t<e.burn?0:Z(t,e.burn,e.burn+200)*.02+.98*((t-e.burn)/(e.ash-e.burn)),r.root.visible=t<e.ash+60;let _=this.crown;if(r.mesh.crown.visible=t<e.crown,_.visible=t>=e.crown,_.visible&&!this.crownAt&&this.fallAt(r),_.visible){let[f,p]=this.crownAt,T=(t-e.crown)/1e3,R=wn(1,T/.34),b=T>.34&&T<.62?.1*xe((T-.34)/.28*Yn):0;_.position.copy(f).lerp(J(f.x+.2,.03,.35),R),_.position.y=Ct(f.y,.03,R*R)+b,_.quaternion.copy(p).slerp(new Pe().setFromEuler(new Ur(0,.6,0)),wn(1,T/.6))}}fallAt(t){let e=t.mesh.crown;e.updateWorldMatrix(!0,!1),this.crownAt=[new V().setFromMatrixPosition(e.matrixWorld),new Pe().setFromRotationMatrix(e.matrixWorld)]}yours(t,e){let r=this.t,i=this.hero,a=i.model.moves,s=i.model.rest,o=i.root,c=mi,l=0,u=0,d=Yn,h=ne(s,a.idle,e),m=0,g=.55*Z(e,r.hands,r.hands+350),_=Z(e,r.walk+300,r.walk+1100);if(t==="start")c=mi+g,u=qc*_,(g>0&&g<.55||_>0&&_<1)&&(h=ne(s,a.walk,e)),typeof h.hp=="number"&&(h.hp+=.22*Z(e,400,1300)*(1-Z(e,r.hands,r.hands+300))-.34*Z(e,r.up,r.up+900)*(1-Z(e,r.walk+800,r.walk+2e3))),d=Yn+Yn*Z(e,r.pass-300,r.pass+900);else if(c=mi+.55,u=qc,d=0,t==="attack"){let f=wn(1,e/this.run),p=this.satan,T=this.from-1.95;if(c=Ct(c,T,f),u=Ct(qc,this.side(this.from)-.1,Z(f,0,.8)),f<1)h=ne(s,a.walk,e*1.1);else{let v=e-this.run;h=ne(s,a.attack,v<260?v/260*78:78)}let R=Z(e,r.turn,r.grab);R&&(h=ye(h,{...s,lean:-.12,hp:-.3},R),c+=.1*R);let b=Z(e,r.grab,r.grab+200);if(b){let v=new V().setFromMatrixPosition(p.bone.Rhand.matrixWorld),M=xe(e/75)*.16*Z(e,r.lift,r.lift+300);c=Ct(c,v.x-.12,b),u=Ct(u,v.z,b),l=pr(e>r.sink?-9:0,v.y-1.32)*(e>r.lift?1:0)||0,l=e<r.lift?0:Ct(0,v.y-1.32,Z(e,r.lift,r.lift+250)),h=ye(h,{hp:-.45,lean:-.05,fS:[.05+M,.02,-.1],fH:[.02-M,.02,.1],S:[.3,1.22,-.08],H:[.3,1.22,.1],sd:[.3,-1,-.5],cloth:M*.6},b),m=.06*xe(e/140)}}return o.position.set(c,l,u),o.rotation.set(m,d,0),i.pose(h),{x:c,y:l,z:u}}shot(t,e,r,i){let a=this.t,s=(g,_,f,p,T=f,R=p)=>({a:g,end:_,p:[f,p,T,R]}),o;t==="start"&&(o=[s(0,a.lie+1900,J(14.6,2.4,6),J(9.7,1.45,0),J(13.6,2.9,5.9),J(9,1.15,0)),s(a.lie+1900,a.burn,J(7.4,2.5,3),J(5.9,.75,0),J(7.1,2,2.5),J(5.75,.7,0)),s(a.burn,a.ash-500,J(8.8,2.9,3.9),J(6.7,.5,0),J(7.2,2,2.7),J(5.9,.55,0)),s(a.ash-500,a.laugh,J(7,1.5,2.6),J(5.5,.3,.2),J(6.6,1.1,2.1),J(5.6,.25,.3)),s(a.laugh,a.pit,J(9.4,1.6,2.6),J(mi,1.15,0),J(9.6,1.5,2.3),J(mi,1.2,0)),s(a.pit,a.talk,J(14.6,1.7,2.3),J(tr,1.7,0),J(14.2,1.1,2.1),J(tr,2.75,0)),s(a.talk,this.says.start.at(-3).end+120,J(12.2,2.6,2.9),J(tr,3.15,0),J(11.4,2.7,2.6),J(tr,3.25,0)),s(this.says.start.at(-3).end+120,a.last-120,J(9.2,3.9,2.1),J(12.6,1.1,0),J(9,3.6,1.9),J(12.6,1.2,0)),s(a.last-120,a.walk+500,J(14.8,1.5,1.9),J(tr,2.4,0),J(14.6,1.4,1.8),J(tr,2.5,0))]);let c,l;if(t==="start"&&e<a.walk+500){let g=o.find(f=>e<f.end)||o.at(-1),_=Z(e,g.a,g.end);c=g.p[0].clone().lerp(g.p[2],_),l=g.p[1].clone().lerp(g.p[3],_)}else if(t==="start"){let g=Z(e,a.walk+500,a.pass+1300);c=J(14.4,1.5,4.4).lerp(J(9.2,1.75,2.45),g),l=J(9.5,1.9,0).lerp(J(pr(16,r.x),2.05,-.4),g)}else if(t==="accept"){if(c=J(9.2,1.75,2.45),l=J(pr(16,this.from),2.05,-.4),e<a.leave){let g=Z(e,0,a.leave)*.4;c=J(this.from+2.6-g,2.35,r.z+4.1),l=J(this.from-.5,2.75,r.z)}}else{let g=this.from,_=Z(e,0,this.run+100),f=Z(e,a.turn,a.grab),p=Z(e,a.open,a.sink+400);c=J(9.2,1.75,2.45).lerp(J(g-2.6,1.9,r.z+6.6),_),l=J(pr(16,g),2.05,-.4).lerp(J(g-.9,1.95,r.z),_),c.lerp(J(g-3.4,1.7,r.z+5.9),f),l.lerp(J(g-.7,2.2,r.z),f),c.lerp(J(g-4,3,r.z+6.6),p),l.lerp(J(g-.4,1.1,r.z),p)}t==="accept"&&e>a.town&&([c,l]=this.ending.shot(e,a));let u=t==="start"?[[a.crack,1500,.05],[a.fire,900,.08],[a.laugh,2200,.03],[a.pit,1600,.1],[a.wings,700,.07]]:t==="attack"?[[a.hit,260,.1],[a.lift,300,.05],[a.open,1800,.08]]:[],d=0;for(let[g,_,f]of u)e>g&&e<g+_&&(d=pr(d,f*(1-(e-g)/_)));this.calm&&(d=0);let h=g=>(it(e/33|0,g)-.5)*d;c.add(J(h(1),h(2),h(3))),l.add(J(h(4),h(5),h(6)));let m=wn(1,this.cam.aspect/1.5);m<1&&c.sub(l).multiplyScalar(1/m).add(l),this.cam.position.copy(c),this.cam.lookAt(l),this.cam.updateProjectionMatrix()}draw(t,e){let r=this.t,i=this.scene,a=t==="start"?e:1e7,s=t==="accept"&&e>r.town,o=t==="start"?e:this.at+e,c=this.devil(t,e),l=this.yours(t,e);this.fall(a),a>r.pit+200&&(this.crown.visible=a<r.pit+200);let u=Z(a,r.fire,r.fire+700)*.62+.38*Z(a,r.pit,r.pit+500);this.crack.scale.setScalar(pr(.001,Z(a,r.crack,r.fire+900))),this.pit.scale.setScalar(pr(.001,u)),this.pit.rotation.z=0;let d=(w,y,E,I=o)=>{let L=1+.12*xe(I/70+E)+.08*xe(I/31+E*3);w.scale.set(y*(2-L),y*L*1.15,y*(2-L)),w.rotation.y=Math.floor(I/110+E)*1.57,w.visible=y>.02};for(let w of this.flames)d(w.f,w.s*Z(a,w.t,w.t+600)*(w.ring?.62+.38*Z(a,r.burn,r.ash):1),w.p);let h=t==="attack"?Z(e,r.open,r.open+500):0,m=h?c.x-.7:tr,g=h?c.z:0;this.pit2.visible=this.crack2.visible=h>0,this.pit2.scale.setScalar(pr(.001,h)),this.crack2.scale.setScalar(pr(.001,h)),this.pit2.position.x=this.crack2.position.x=m,this.pit2.position.z=this.crack2.position.z=g;let _=h?Z(e,r.open,r.open+300):Z(a,r.pit,r.pit+300)*(1-Z(a,r.wings,r.wings+700)*(t==="start"?.55:1));for(let w of this.burst)w.f.position.set(m+gi(w.a)*2.35,0,g+xe(w.a)*2.35),d(w.f,1.9*_,w.p);for(let{f:w,l:y,s:E}of this.fires)d(w,.9,E),y.intensity=12;let f=Z(a,r.fire,r.fire+900),p=1+.12*xe(o/80)+.06*xe(o/33);this.glow[0].intensity=(22*f+40*Z(a,r.pit,r.pit+400)*(1-.4*Z(a,r.walk,r.walk+1e3)))*p,this.glow[1].intensity=60*h*p,this.glow[1].position.set(m,1.4,g+.6);let T=t==="start"&&a<r.pit?J(tr,.6,0):J(c.x,2.4,c.z);this.key.color.set("#e6dcff").lerp(new Et("#ffb08a"),f*.7),this.key.position.set(T.x+4.5,10,6),this.key.target.position.copy(T),this.key.intensity=135,this.key.angle=.5,this.low.position.set(l.x-3,7,l.z+5.5),this.low.target.position.set(l.x,.8,l.z),this.low.intensity=90,this.back.position.set(c.x-6,6,c.z-4),this.back.target.position.set(c.x,2.4,c.z),this.back.intensity=70*Z(a,r.pit,r.pit+600);for(let w of this.eyes2)w.material.opacity=.75+.2*xe(o/90);for(let w of this.rocks){let y=(a-w.t)/1e3,E=9-14*y*y,I=y<0;w.o.visible=!I,w.o.position.set(w.x,pr(0,E),w.z),w.o.rotation.set(0,w.r,0)}this.sway.forEach((w,y)=>{let E=.022+.05*f;w.rotation.x=E*xe(o/500+y*1.7),w.rotation.z=E*xe(o/610+y)});let R=this.embers.geometry.attributes.position,b=s&&this.ending.draw(e,r,d),v=s?b[1]:f;this.embers.material.opacity=.9*v,this.ember.forEach(([w,y,E,I],L)=>{let B=(y+o*16e-5*(.5+I))%1;R.setXYZ(L,(s?-8+w*14:-1+w*24)+.5*xe(B*9+I*6),B*6,(s?cu-5+E*10:E*11-5.5)+.4*gi(B*7+w*6))}),R.needsUpdate=!0,this.motes.visible=!s,this.ending.root.visible=s;let M=s?b[0]:"#07050d";i.background.set(M),i.fog.color.set(M),i.fog.near=s?Ct(3.6,9,b[1]):Ct(11,14,f),i.fog.far=s?Ct(this.ending.hero==="berserker"?14:9,32,b[1]):32,this.shot(t,e,c,l),xr.mix.value=0,this.veil=t==="start"?["#000",1-Z(e,0,900)]:t==="attack"?e>r.sink+700?["#2a0405",Z(e,r.sink+700,r.end-700)]:["#000",0]:e<r.town?["#ffb27a",Z(e,r.leave+700,r.white)]:e<r.dark?["#ffb27a",1-Z(e,r.town,r.town+1500)]:["#000",Z(e,r.dark,r.dark+900)],this.quad.material.uniforms.fade.value=1,this.gl.setRenderTarget(this.rt),this.gl.render(i,this.cam),this.gl.setRenderTarget(null),this.gl.render(this.flat,this.flatCam)}};var{PI:Ne,sin:le,cos:aa,max:qe,min:Je,floor:Xa,hypot:Cr}=Math,Xt=4.2,br=-34.7,c0=170,lu=n=>1100+n.length*54,hu=5600,l0=[1e3,2650,4330],Za={b:"#5a3b2a",B:"#6e4a33",d:"#3f2a20",i:"#8b6a48"},uu=[["#d9c6a0","#cbb58c"],["#c9b7a6","#b9a592"],["#d2b48a","#c2a177"],["#bfc0b4","#aeb0a4"]],jc=[["#9a4a3a","#7f3a30","#b05a45"],["#5d6478","#4c5266","#6d7489"],["#7d5a3c","#694a32","#8e6a48"],["#86404a","#6e323d","#9a4e58"]],Kc=new Re({vertexColors:!0}),_g=n=>{let i=(h,m,g)=>{for(let _=9;_<g-8;_+=14)if(h>=_&&h<_+7&&m>11&&m<21)return h===_||h===_+6||m===12||m===20||h===_+3||m===16?"i":"*";return 0},a=(h,m)=>h>18&&h<28&&m<18&&(h===19||h===27||m===17?"d":h===25&&m===8?"G":h%3?"B":"b"),s=(h,m,g)=>{if(!(h<1||h>44||g<1||g>34))return 0;let _=h<1||h>44,f=_?g:h,p=_?36:46;if(g>34&&a(h,m))return a(h,m);let T=!(g>34&&h>15&&h<31)&&i(f,m,p);return T||(m<4?it(f>>2,m>>1,_,3)<.4?"s":"S":f<2||f>p-3||m>27||m===9||f%14===1?it(f,m,n)<.3?"B":"b":it(f>>1,m>>1,_,n)<.22?"q":"p")},o=(h,m,g)=>{let _=Math.abs(g-22),f=25-_*1.12,p=f-m;return p<0?0:p<3?m<1&&h%4===0?0:(m+(h>>2)*3)%5===0?"Q":it(h>>2,m>>1,g>>2,n)<.25?"T":"R":(h===4||h===49)&&_<19?_<1||m===1||Math.abs(_-8)<1?"b":"p":0},c={...Za,p:uu[n%4][0],q:uu[n%4][1],R:jc[n%4][0],Q:jc[n%4][1],T:jc[n%4][2],s:"#6b6672",S:"#7d7884",G:"#f0bd45","*":"#ffffff"},l=(h,m,g)=>s(h,m,g)==="*"?"*":0,d=Ee([Vt("wall",46,30,36,(h,m,g)=>{let _=s(h,m,g);return _==="*"?0:_}),Vt("win",46,30,36,l),Vt("roof",54,26,45,o,[0,27,0]),Vt("chim",7,22,7,(h,m,g)=>(h===0||h===6||g===0||g===6)&&!(m===21&&(h+g)%2)?it(h>>1,m>>1,g>>1)<.4?"s":"S":0,[12,38,-8])],c);return d.traverse(h=>{h.isMesh&&h.userData.id==="win"&&(h.material=Kc,h.castShadow=!1)}),d},yg=()=>{let n=Ee([Vt("post",5,44,5,(t,e,r)=>e<3||t>0&&t<4&&r>0&&r<4&&!((t===1||t===3)&&(r===1||r===3))?e%7?"b":"B":0),Vt("arm",13,3,3,(t,e,r)=>r===1&&e===1?"b":0,[5,41,0]),Vt("cage",7,10,7,(t,e,r)=>{let i=+(t===0||t===6)+ +(r===0||r===6);return e===0||e===8?"k":e===9?Cr(t-3,r-3)<1.5?"k":0:i===2?"k":0},[9,31,0]),Vt("win",5,7,5,()=>"*",[9,32,0])],{...Za,k:"#2a2430","*":"#ffffff"});return n.traverse(t=>{t.isMesh&&t.userData.id==="win"&&(t.material=Kc,t.castShadow=!1)}),n},xg=n=>{let t=58+(it(n,3)*14|0);return Ee([Vt("t",33,t,33,(e,r,i)=>{let a=Cr(e-16,i-16);if(r<12)return a<2.6?"b":0;let s=(t-r)/(t-12),o=(t-r)%13/13,c=15.5*s*(.62+.45*o)+it(e,r>>1,i,n)*1.8;return a>c||a<c-3.4?0:it(e>>1,r>>1,i>>1,n)<.3?"n":o>.8?"N":"m"})],{...Za,m:"#3d6a45",n:"#4c7d50",N:"#2d5139"})},bg=n=>Ee([Vt("t",9,40,9,(t,e,r)=>{let i=Cr(t-4,r-4),a=20+18*it(n,2)-i*2;return i<3.1-e*.03&&e<a?e>a-3&&it(t,e,r)<.35?"e":it(t,e>>1,r)<.3?"a":"k":0}),Vt("arm",12,9,3,(t,e,r)=>Math.abs(e-t*.6)<1.3&&r===1?"k":0,[6,14,0])],{k:"#1c1518",a:"#2c2023",e:"#ff7a2a"}),vg=()=>Ee([Vt("f",48,14,3,(n,t,e)=>n%12<3?t<13||n%12===1?"b":0:e===1&&(t===5||t===6||t===10||t===11)?"B":0)],Za),Mg=()=>Ee([Vt("b",13,17,13,(n,t,e)=>{let r=Cr(n-6,e-6),i=5.4+le(t/16*Ne)*1.1;return r>i||r<i-2&&t<15||t>15?0:t===3||t===12?"k":Math.atan2(e-6,n-6)*5%2<.6?"b":"B"})],{...Za,k:"#4a4a55"}),Sg=()=>Ee([Vt("p",44,26,44,(n,t,e)=>{let r=t<5?0:t>21?2:4,i=Je(n,e,43-n,43-e);return i<r||i>r+3&&t!==25&&t!==4?0:n===43-r&&t>9&&t<18&&e>12&&e<31?t===10||t===17||e===13||e===30?"g":t%3===0&&e*7%5>1?"d":"y":it(n>>2,t>>2,e>>2)<.22?"k":"a"})],{a:"#857f8a",k:"#736d79",g:"#c98a2e",y:"#e0ac45",d:"#7a4a22"}),wg=n=>{let t=Ee([Vt("c",48,10,26,(e,r,i)=>qe(...[0,1,2,3].map(s=>1-Cr((e-8-s*10.5)/(8+6*it(n,s)),(r-2)/(4+5*it(n,s,1)),(i-13)/(7+5*it(n,s,2)))))>0?r<3||r<5&&it(e>>2,i>>2,n)<.5?"g":"w":0)],{w:"#ffffff",g:"#d3dbe8"});return t.traverse(e=>e.isMesh&&(e.material=Jc,e.castShadow=e.receiveShadow=!1)),t},Jc=new Re({vertexColors:!0,color:"#fff",transparent:!0,opacity:.85,fog:!1}),u0=(n,t,e)=>{let r=document.createElement("canvas");r.width=n,r.height=t;let i=r.getContext("2d"),a=i.createImageData(n,t),s={};for(let c=0;c<t;c++)for(let l=0;l<n;l++){let u=e(l,c);if(!u)continue;let d=s[u]??=parseInt(u.slice(1),16),h=(c*n+l)*4;a.data[h]=d>>16,a.data[h+1]=d>>8&255,a.data[h+2]=d&255,a.data[h+3]=255}i.putImageData(a,0,0);let o=new Or(r);return o.colorSpace=Oe,o.magFilter=Se,o.minFilter=Tr,o.anisotropy=8,o},du=n=>{let t=u0(256,256,(e,r)=>{let i=le(e*.0736)*aa(r*.0491)+le((e+r)*.0491);return it(e,r>>1,0,2)<.07?n[3]:it(e>>1,r>>2,0,4)<.14?n[2]:i+(it(e>>2,r>>2)-.5)>.35?n[1]:n[0]});return t.wrapS=t.wrapT=Nn,t.repeat.set(200/12.8,90/12.8),t},h0=16;function Tg(){let n=58*h0,t=15*h0,e=(r,i)=>{let a=Xa(i/8),s=r+a%2*5,o=Xa(s/10),c=s%10,l=i%8,u=it(o,a,1);return c===0||l===0||(c===1||c===9)&&(l===1||l===7)?"#5d5148":l<3?u<.3?"#a2978d":u<.7?"#978b81":"#aba096":u<.3?"#8c8178":u<.7?"#81766d":"#958a80"};return u0(n,t,(r,i)=>{let a=r/h0+br-2,s=i/h0-7.5,o=(it(r>>3,i>>3)-.5)*.9,c=Cr((a-1.8)/7.6,s/5.6)+o*.12,l=1.45+.35*le(a*.5)+o*.5,u=s-.5*le(a*.28)*Z(-a,6,12)*Z(a,br+1,br+8);return c<1?e(r,i):Math.abs(u)>l?0:a>-9&&it(r>>3,i>>3,2)<Z(a,-12,-5)?e(r,i):Math.abs(Math.abs(u)-.7)<.2?"#6b5341":it(r>>1,i>>1,5)<.2?"#8b7055":"#7d634b"})}var Eg=()=>u0(12,12,(n,t)=>{let e=(r,i,a)=>Cr(n-r,t-i)<a;return e(4,5.5,3)||e(9,2,1.4)||e(10,5.5,1.4)||e(9,9,1.4)?"#ffffff":0});function Ag(){let i=new Float32Array(14280),a=(h,m,g,_,f,p)=>f*qe(0,1-Cr((h-g)/p,(m-_)/(p*1.25)))**1.12,s=(h,m)=>2.2*le(h*.55+m*.3)*aa(m*.45)+1.3*le(m*1.1+h*.7);for(let h=0;h<84;h++)for(let m=0;m<170;m++){let g=-35-h*.55,_=(m-170/2)*.55,f=Z(-g,35-.5,35+3.5),p=qe(a(g,_,-64,1,35,36),a(g,_,-66,-26,24,27),a(g,_,-64,27,20,26))+s(g,_)*.75+(it(h>>1,m>>1,3)-.5)*1.8;p=qe(p,4.8*f*qe(0,1-Math.abs(_)/15)),i[h*170+m]=qe(0,Xa(p/.55))}let o=(h,m)=>h<0||m<0||h>=84||m>=170?0:i[h*170+m],c=[];for(let h=0;h<84;h++)for(let m=0;m<170;m++){let g=o(h,m);if(!g)continue;let _=qe(0,Je(g-1,o(h-1,m),o(h,m-1),o(h,m+1))),f=Math.abs((m-170/2)*.55)<1.5&&h<5?6:0;for(let p=qe(f,f&&h<1?0:_);p<g;p++)c.push([-35-h*.55,p,(m-170/2)*.55,g,h,m])}let l=new ri(new Sr(.55,.55,.55),new Le,c.length),u=new Wt,d=new Et;return c.forEach(([h,m,g,_,f,p],T)=>{l.setMatrixAt(T,u.makeTranslation(h,(m+.5)*.55,g));let R=m>34+7*it(f>>2,p>>2,7)&&m>_-3,b=m<7&&m===_-1&&it(f>>1,p>>1,9)<.55,v=it(f>>1,m>>1,p>>1,8);l.setColorAt(T,d.set(R?"#e4e8f4":b?"#4d6b48":v<.3?"#5d5868":v<.7?"#6b6576":"#777083"))}),l.castShadow=!1,l.receiveShadow=!0,l.frustumCulled=!1,l}var Rg=()=>{let n=(t,e,r)=>{let i=it(t>>2,e+(r>>3)>>2,r>>2,5);return e%6===0&&it(t,e,r)<.6?"d":i<.25?"1":i>.8?"3":"2"};return Ee([Vt("arch",12,74,92,(t,e,r)=>{let i=Math.abs(r-45.5);return(e<38?i<23:Cr((e-38)*.95,i)<23)||e>73-qe(0,i-26)*1.3-(r>>3)%2*2?0:(e<38?i<28:Cr((e-38)*.95,i)<28)?t>9&&!((e<38?e:Xa(Math.atan2(e-38,r-45.5)*22))%7)?"d":"4":t>9&&it(e>>2,r>>2,3)<.2?0:n(t,e,r)}),Vt("skull",8,15,15,(t,e,r)=>{let i=Math.abs(r-7),a=Cr((e-9)/6.2,i/7.3);return e<4?i<4.5&&t<7&&!(e<2&&r%2)?"w":0:a>1||t>7-a*2.5?0:t>4&&Cr(e-8,i-3.2)<2.1||e<6&&i<1?"k":"w"},[8,58,0])],{1:"#4a4356",2:"#585065",3:"#665e74",4:"#756c80",d:"#37313f",w:"#d9d2c4",k:"#120d18"})},Xc=n=>new Et(n),Zc={day:{sky:["#4f8fd0","#8dbfe0","#f3dcae"],fog:["#cfd6cf",34,135],sun:["#ffe9c0",2.6,[14,15,11]],amb:["#cfd6ff",1.15],hemi:[.5],win:"#4a5a72",lamp:0,stars:0,cloud:["#ffffff",.9],grey:1},burn:{sky:["#1c0709","#6e1614","#ff6a2c"],fog:["#7a2015",9,62],sun:["#ff7a3c",2.3,[-14,7,-7]],amb:["#c06a70",.85],hemi:[.35],win:"#000000",lamp:0,stars:0,cloud:["#3a1212",.8],burnt:1,grey:1},dream:{sky:["#2b3a63","#5a76ab","#b9cdec"],fog:["#8ea6cf",10,55],sun:["#e4ecff",2.5,[7,15,9]],amb:["#b8c6ff",1.25],hemi:[.5],win:"#ffffff",lamp:.5,stars:1,cloud:["#ffffff",.35],grey:1},night:{sky:["#070b1c","#152042","#34406a"],fog:["#1b2444",14,80],sun:["#9db4ff",1.45,[8,15,10]],amb:["#6f7ec4",.95],hemi:[.35],win:"#ffc765",lamp:1,stars:1,cloud:["#4a5680",.35],grey:1},dawn:{sky:["#4a4a86","#c0708a","#ffc58a"],fog:["#c99093",20,105],sun:["#ffc094",2.3,[16,8,9]],amb:["#a99cd8",1],hemi:[.45],win:"#d99a55",lamp:.25,stars:0,cloud:["#ffc9b8",.75],grey:1}},Cg=n=>u0(1,128,(t,e)=>{let r=1-e/127,i=(r-.5)*2,a=Xc(n.sky[2]),s=Xc(n.sky[1]),o=Xc(n.sky[0]);return"#"+(i<.16?a.lerp(s,Z(i,-.02,.16)):s.lerp(o,Z(i,.16,.6))).getHexString()});window.cubeIntro=(n,t)=>new $c(n,t);var $c=class extends qa{constructor(t,{lines:e}){super(t);let r=this.scene,i=this.t={},a=this.says=[],s=this.cuts=[],o=(A,P=0,k=0,z=0,K=0,O=r)=>(A.position.set(P,k,z),A.rotation.y=K,O.add(A),A),c=(A,P,k="")=>(a.push({t:A,end:A+lu(P),s:P,who:k}),A+lu(P));this.cam.far=c0,this.quad.material.uniforms.nf.value.set(this.cam.near,c0),this.cam.layers.enable(3);let l=900;s.push(["statue",0]),l=c(l,e.old)+250,i.square=l-100,s.push(["square",i.square]),l=c(l+500,e.gone)+700,i.burn=l,s.push(["burn",l]),l=c(l+700,e.burn)+900,i.wake=l,l+=350,i.dream=l,s.push(["dream",l]),l=c(l+500,e.turn)+200,i.fight1=l-300,s.push(["dreamfight",i.fight1]),c(l,e.see),l=i.fight1+hu+100,i.wake2=l,l+=350,i.come=l,s.push(["come",l]),l=c(l+500,e.come)+300,i.fight2=l,s.push(["fight",l]);for(let[A,P]of[["left",0],["behind",1],["now",2]]){let k=l+l0[P]-850;a.push({t:k,end:k+1150,s:e[A],who:"dream"})}l+=hu,i.cheer=l,s.push(["cheer",l]),l=c(l+500,e.won)+500,i.road=l,s.push(["road",l]),l=c(l+700,e.tracks)+500,i.gate=l,s.push(["gate",l]),l=c(l+1500,e.only,"dream")+200,i.dark=l,i.end=l+1700,this.sky=o(new jt(new ni(c0*.9,24,32),new Re({side:Ge,fog:!1,depthWrite:!1}))),this.sky.renderOrder=-2,this.skies={};for(let A in Zc)this.skies[A]=Cg(Zc[A]);let u=new Float32Array(420*3);for(let A=0;A<420;A++){let P=it(A,1)*6.283,k=.08+it(A,2)*.85,z=c0*.86;u.set([aa(P)*z*Math.sqrt(1-k*k),k*z,le(P)*z*Math.sqrt(1-k*k)],A*3)}this.stars=o(new Qr(new Te().setAttribute("position",new Ie(u,3)),new Fr({color:"#dfe8ff",size:2.4,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8,depthWrite:!1}))),this.stars.frustumCulled=!1,this.clouds=[0,1,2,3,4,5].map(A=>{let P=o(wg(A),-30-it(A,5)*60,30+it(A,6)*16,-62+A*25);return P.scale.setScalar(4+it(A,7)*3),P.rotation.y=Ne/2,P});let d=o(new jt(new Ce(200,90),new Le({map:du(["#5c7f45","#678b4b","#4f7040","#83a35a"])})),-35);d.rotation.x=-Ne/2,d.receiveShadow=!0,this.earth=d,this.green=d.material.map,this.ash=du(["#3d2f30","#463537","#322627","#6b4a3c"]);let h=o(new jt(new Ce(58,15),new Le({map:Tg(),alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),br-2+29,.012,0);h.rotation.x=-Ne/2,h.receiveShadow=!0,this.way=h,this.prints=new fe,r.add(this.prints);let m=new Re({map:Eg(),color:"#26120e",alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),g=new Ce(.42,.42);for(let A=0;A<96;A++){let P=-3.5-A*.34,k=(A%3-1)*.62+.5*le(P*.28)*Z(-P,6,12)+(A%2?.14:-.14),z=new jt(g,m);z.rotation.set(-Ne/2,0,Ne+(it(A,4)-.5)*.5),z.position.set(P,.02,k),this.prints.add(z)}let _=this.whole=new fe,f=this.burnt=new fe;r.add(_,f);let p=[[-9.5,-7.6,.12],[-3.4,-8.8,-.06],[2.6,-8.6,.05],[8.4,-7.8,-.1],[-15.5,-9.4,.3],[-9.4,8.6,Ne-.15],[-15.8,9.2,Ne-.3],[-3.2,10.2,Ne],[14.4,-8.4,-.25],[9,11,Ne+.1]],T=[0,1,2,3].map(_g),R=[0,1,2,3].map(n0);p.forEach(([A,P,k],z)=>{let K=1.55+it(z,30)*.25;o(T[z%4].clone(),A,0,P,k,_).scale.set(K,K*(.95+it(z,31)*.2),K),o(R[(z+1)%4].clone(),A,0,P,k,f).scale.set(1.55,1.7+it(z,32)*.6,1.55)});let b=[0,1,2].map(xg),v=[0,1,2].map(bg);for(let A=0;A<46;A++){let P=A%2?1:-1,k=12-it(A,40)*44,z=P*((k>-19?14.5:4.6)+it(A,41)*14),K=1.5+it(A,42)*.9;z>0&&k>3||(o(b[A%3].clone(),k,0,z,A,_).scale.setScalar(K),o(v[A%3].clone(),k,0,z,A,f).scale.setScalar(K))}let M=vg(),w=Mg();for(let[A,P,k]of[[-6.4,-5.2,0],[-12.6,-5.6,.1],[-6.6,5.7,0],[-12.4,6,-.1]])o(M.clone(),A,0,P,k,_);for(let[A,P]of[[5.4,-5.6],[6.2,-5.3],[5.8,-4.8],[-.6,-6]])o(w.clone(),A,0,P,A,_);let y=yg();this.lamps=[[-1.2,-4.6,.9],[7.6,-4.4,2.2],[-8.2,3,-.7]].map(([A,P,k])=>{o(y.clone(),A,0,P,-k,_);let z=new ar("#ffb25a",0,11,1.5);return z.position.set(A+aa(k)*.45,1.8,P+le(k)*.45+.3),r.add(z),z}),r.add(Ag()),o(Rg(),br,0,0);let E=o(new jt(new Ce(3,3.3),new Re({color:"#030207",fog:!1})),br-.25,1.65,0);E.rotation.y=Ne/2,this.gateLight=o(new ar("#ff5a2a",0,9,1.4),br+.1,.7,0),o(Sg(),0,0,0).scale.setScalar(1.15);let L=this.statue=this.figure("king_man6");Gr(L.root,pi(1));for(let A of["beams","shades","souls","orb"])L.bone[A]&&(L.bone[A].visible=!1);L.build({id:"neck",bone:"torso",p:[0,8,0],r:[0,0,0],s:[11,16,11],at:[-5,0,-5],v:"a".repeat(1936)},{a:"#8a8290"}).material=L.mesh.chest.material,L.pose({...L.model.rest,S:[.42,.84,-.4],hp:.1,lean:0}),L.root.scale.setScalar(1.12),o(L.root,0,26*st*1.15,0),this.you=this.figure("knight"),this.fx=new ui,this.you.root.add(this.fx.root),r.add(this.you.root),this.reach=this.you.model.reach||{},this.folk=Hc.map((A,P)=>{let k=Wc(A,P);return r.add(k.root),k}),this.foes=[["hound",1.2],["imp",1.6],["wraith",1.9]].map(([A,P])=>{let k=this.figure(A),z=pi();return k.root.traverse(K=>{K.isMesh&&(K.material=/^fire/.test(K.userData.id)?Sn:z)}),z.userData.u.y1.value=P,r.add(k.root),{id:A,g:k,m:z,u:z.userData.u}}),this.pack=[...Array(9)].map((A,P)=>{let k=["hound","imp","hound","wraith","imp"][P%5],z=this.figure(k);return r.add(z.root),{id:k,g:z,i:P}}),this.bits=new ui,r.add(this.bits.root),this.flames=[...Array(30)].map((A,P)=>{let k=Mn(P*5+3);Gr(k,Sn),k.traverse(K=>K.isMesh&&(K.castShadow=K.receiveShadow=!1));let z=p[P%p.length];return o(k,z[0]+(it(P,50)-.5)*4.6,P%3?0:1.4+it(P,51),z[1]+(z[1]>0?-1:1)*(1.2+it(P,52)*1.6)),{g:k,s:1.1+it(P,53)*1.7,p:it(P,54)*6}});let B=300;this.spark=[...Array(B)].map((A,P)=>[it(P,11),it(P,12),it(P,13),it(P,14)]),this.motes=new Qr(new Te().setAttribute("position",new Ie(new Float32Array(B*3),3)),new Fr({map:fi(),size:.1,transparent:!0,blending:zr,depthWrite:!1})),this.motes.frustumCulled=!1,r.add(this.motes);let N=this.sun=new zn("#fff",1);N.castShadow=!0,N.shadow.mapSize.set(2048,2048),N.shadow.bias=-6e-4,N.shadow.normalBias=.04,this.amb=new xn("#fff",1),this.hemi=new ii("#fff2dc","#4a4238",.5),this.rim=new ar("#ff7a3a",0,16,1.2),r.add(N,N.target,this.amb,this.hemi,this.rim),this.hits=l0}battle(t,e){let r=this.you,i=r.model.moves,a=r.model.rest,[s,o,c]=l0,l=Xt,u=-.35,d=null,h=0,m=ne(a,i.idle,t);if(u=Ct(u,-Ne,Z(t,s-520,s-230)),u=Ct(u,-2*Ne,Z(t,o-480,o-230)),u=Ct(u,-2*Ne,Z(t,c-700,c-400)),t>s-84&&t<s+346)[d,h]=["attack",t-s+84];else if(t>o-215&&t<o+640)[d,h]=["bash",t-o+215];else if(t>c-190&&t<c+560){d="charge";let b=t-c+190;h=b<85?b:b<700?85+(b-85)*.27:250+(b-700)*3.6}l+=1.6*Z(t,c-110,c+60);let g=b=>r.pose(d?ne(a,i[d],b):m);if(r.root.position.set(l,0,0),r.root.rotation.set(0,u,0),d?this.fx.draw(i[d].fx,h,r,g,()=>Ko(r,this.reach)):(this.fx.clear(),g(0)),!d){let b=Z(t,s-700,s-300)*(1-Z(t,c+700,c+1e3));r.pose(ye(m,{dip:.1,lean:.14,H:[.24,1.05,.3],hn:[1,.05,.6],fS:[.2,0,-.14],fH:[-.2,0,.14]},b))}let _=(b,v,M,w,y,E)=>{b.g.root.position.set(M,w,y),b.g.root.rotation.y=E,b.g.root.visible=e&&v<1,b.g.root.updateMatrixWorld(!0),b.u.inv.value.copy(b.g.root.matrixWorld).invert(),b.u.burn.value=v},[f,p,T]=this.foes,R=(b,v=750)=>qe(0,(t-b)/v);{let b=f.g.model,v=Je(1,qe(0,(t+100)/(s-180))),M=Je(1,qe(0,(t-s+300)/300)),w=R(s),y=t<s?Ct(Xt-9.5,Xt-3.4,v)+1.8*M:Xt-1.6-1.7*(1-(1-Je(1,w*1.6))**2);f.g.pose(ne(b.rest,M>0?b.moves.attack:b.moves.walk,M>0?Je(190,M*190):t*1.3)),_(f,w,y,.75*le(Ne*Je(1,M*.62))*(w?qe(0,1-w*2.4):1),0,0),f.g.root.rotation.z=w?.9*Je(1,w*2):.25*(M?1-M*1.4:0)}{let b=p.g.model,v=Je(1,qe(0,(t-s+250)/(o-s+100))),M=R(o),w=t<o?Ct(Xt+8.5,Xt+1.35,v):Xt+1.35+2.4*(1-(1-Je(1,M*1.3))**2),y=t>o-190;p.g.pose(ne(b.rest,y?b.moves.attack:b.moves.walk,y?Je(200,t-o+190):t*1.2)),_(p,M,w,M?.7*le(Ne*Je(1,M*1.5)):.12*Math.abs(le(t/90)),0,Ne),p.g.root.rotation.z=-.8*Je(1,M*2)}{let b=T.g.model,v=Z(t,o+100,c+120),M=R(c+60,900);T.g.pose(ne(b.rest,t>c-150&&!M?b.moves.attack:b.moves.walk,t>c-150&&!M?Je(150,t-c+150):t)),_(T,M,Xt+Ct(8.5,2.95,v)+.4*Je(1,M),Ct(4.6,.12,v),Ct(-3.2,0,v),Ne),T.g.root.rotation.z=0}if(t<0||!e)for(let b of this.foes)b.g.root.visible=!1;return this.bits.root.position.set(0,0,0),this.bits.draw([[s,[Xt-1,.95,.2]],[o,[Xt+.9,1,.2]],[c+40,[Xt+2.75,1.05,.2]]].flatMap(([b,v])=>[{k:"star",t:[b-10,b+130],at:v,n:9},{k:"puff",t:[b,b+620],at:v,n:46,r:1.15,grav:.7,cols:"wyoOR"}]),t,r,()=>{},()=>({})),r.root.updateMatrixWorld(!0),l}shot(t,e,r){let i={statue:[J(5,1.6,3.6),J(.1,2.4,0),J(4.9,3.6,3.1),J(.1,3.95,0)],square:[J(8.6,1.5,3.3),J(0,3.5,.1),J(12.2,2,3.9),J(-6,4.6,-.6)],burn:[J(12.2,2,3.9),J(-6,4.6,-.6),J(8.7,1.5,2.6),J(-1,2.15,.1)],dream:[J(Xt+3.4,1.25,2.6),J(Xt-.3,1.25,0),J(Xt+2.9,1.45,3.3),J(Xt-.3,1.25,0)],dreamfight:[J(Xt+.4,5.4,7.2),J(Xt+.3,.8,0),J(Xt-1.4,4.4,7.4),J(Xt+.8,.8,0)],come:[J(-1.6,.8,1.7),J(-10,1.35,-.2),J(-2.4,.7,1.5),J(-10,1.35,-.2)],fight:[J(Xt-.6,1.25,6.9),J(Xt-.1,1.15,0),J(Xt+.9,1.1,5.9),J(Xt+.9,1.15,0)],cheer:[J(Xt+6.2,1,3.2),J(Xt+1.4,1.5,0),J(Xt+5.4,.9,2.6),J(Xt+1.4,1.6,0)],road:[J(-1.3,1.25,1.75),J(-8,1.15,-.1),J(-3.9,2.5,1.95),J(-15,2.35,-.2)],gate:[J(br+13,1.7,3),J(br,3.6,0),J(br+8.6,1.35,1.4),J(br,2.3,0)]}[t],a=t==="fight"||t==="dreamfight"?e:Z(e,0,1)*.5+e*.5,s=i[0].clone().lerp(i[2],a),o=i[1].clone().lerp(i[3],a);if(t==="fight"&&!this.calm){let l=r-this.t.fight2,u=0;l0.forEach((h,m)=>{l>h&&l<h+260&&(u=(.05+m*.025)*(1-(l-h)/260))});let d=h=>(it(r/33|0,h)-.5)*2*u;s.add(J(d(1),d(2),0)),o.add(J(d(4),d(5),0))}let c=Je(1,this.cam.aspect/1.5);return c<1&&s.sub(o).multiplyScalar(1/c).add(o),s.y=qe(s.y,.6),this.cam.position.copy(s),this.cam.lookAt(o),this.cam.updateProjectionMatrix(),o}mood(t,e,r){let i=Zc[t],a=this.scene;this.now!==t&&(this.now=t,this.sky.material.map=this.skies[t],this.sky.material.needsUpdate=!0,a.fog=a.fog||new ti("#000",1,2),a.fog.color.set(i.fog[0]),a.fog.near=i.fog[1],a.fog.far=i.fog[2],this.sun.color.set(i.sun[0]),this.sun.intensity=i.sun[1],this.amb.color.set(i.amb[0]),this.amb.intensity=i.amb[1],this.hemi.intensity=i.hemi[0],Kc.color.set(i.win),Jc.color.set(i.cloud[0]),Jc.opacity=i.cloud[1],this.stars.visible=!!i.stars,this.whole.visible=!i.burnt,this.burnt.visible=!!i.burnt,this.earth.material.map=i.burnt?this.ash:this.green,this.way.material.color.set(i.burnt?"#6a5452":"#ffffff"));let s=this.sun.shadow.camera,o=13;s.right!==o&&(Object.assign(s,{left:-o,right:o,top:o,bottom:-o,near:1,far:60}),s.updateProjectionMatrix()),this.sun.target.position.set(e.x,0,e.z),this.sun.position.set(e.x+i.sun[2][0]*1.6,i.sun[2][1]*1.6,e.z+i.sun[2][2]*1.6),this.lamps.forEach((c,l)=>c.intensity=15*i.lamp*(1+.06*le(r/90+l*2))),this.sky.position.copy(this.cam.position),this.stars.position.copy(this.cam.position),this.clouds.forEach((c,l)=>c.position.x=-30-it(l,5)*60+r*25e-5)}people(t,e,r){let i=[[2.2,-3.1,2.4],[3.1,-2.5,2.7],[-2.6,3,-.7],[5.6,-3.6,3],[-3.2,-3.4,.6],[-6.4,1.2,.1],[-7.2,.6,.2]],a=[[Xt-2,-1.7,-.75],[Xt-.7,-2.5,-1.1],[Xt+.9,-2.7,-1.5],[Xt-2.7,.6,.2],[Xt-1.9,1.8,.7],[Xt+2.6,-2.6,-2],[Xt-3.5,-.8,-.15]],s=[[-4.6,-2.5],[-5.7,-2.9],[-6.9,-2.6],[-8.2,-2.7],[-8.6,2.7],[-9.8,2.6],[-11,-2.5]];this.folk.forEach((o,c)=>{let l=t==="square"||t==="statue"||t==="cheer"||t==="road";if(o.root.visible=l,!l)return;let u=o.model.rest,d=le(e/520+c*1.7),[h,m,g=0]=t==="cheer"?a[c]:t==="road"?s[c]:i[c],_=0,f={...u,lean:.03+.01*d,hp:.04*d,hy:.2*le(e/1400+c*2),S:[.2,.74,-.36],H:[.2,.74+.01*d,.36],noShield:1};if(t==="cheer"){let p=qe(0,1-r/(650+c*110)),T=Z(r,500+c*110,900+c*110),R=Math.abs(le(e/170+c*1.3));h-=aa(g)*p*3,m+=le(g)*p*3,_=.13*R*T,f=ye(f,{S:[.1,1.72+.1*R,-.5],H:[.1,1.72+.1*(1-R),.5],hp:-.16},T),p>0&&(f={...f,fS:[.2*le(e/60+c),0,-.1],fH:[-.2*le(e/60+c),0,.1],lean:.12})}if(t==="road"){g=m>0?1.2:-1.2;let p=le(e/150+c);f=ye(f,{S:[.1,1.7,-.5+.12*p],hp:-.05},c%2?1:0)}o.root.position.set(h,_,m),o.root.rotation.y=g,o.pose(f)})}draw(t){let e=this.t,r=qe(0,this.cuts.findLastIndex(B=>t>=B[1])),[i,a]=this.cuts[r],s=this.cuts[r+1]?this.cuts[r+1][1]:e.end,o=t-a,c=Je(1,o/(s-a)),l={statue:"day",square:"day",burn:"burn",dream:"dream",dreamfight:"dream",come:"night",fight:"night",cheer:"night",road:"dawn",gate:"dawn"}[i],u=this.shot(i,c,t),d={statue:J(0,0,0),square:J(2,0,0),burn:J(2,0,0),come:J(-3,0,0),road:J(-9,0,0),gate:J(br+5,0,0)}[i]||J(Xt,0,0);this.mood(l,d,t),this.people(i,t,o);let h=this.you,m=h.model.moves,g=h.model.rest,_=ne(g,m.idle,t),f=Xt,p=0,T=Ne,R=null;if(h.root.visible=i!=="statue"&&i!=="come",this.rim.intensity=0,i==="dreamfight"&&(R=t-e.fight1),i==="fight"&&(R=t-e.fight2),R!==null)this.battle(R,!0);else{for(let B of this.foes)B.g.root.visible=!1;if(this.bits.clear(),this.fx.clear(),i==="square"&&(_={..._,hp:-.42,tw:.05}),i==="burn"&&(_=ye(_,{hp:.42,lean:.22,dip:.08,S:[.24,.82,-.3],sd:[.75,-.6,-.1],H:[.1,.82,.36]},Z(o,500,1700)),this.rim.position.set(Xt-3,2.4,-2.4),this.rim.intensity=26*(1+.12*le(t/70))),i==="dream"&&(T=-.35,_=ye(_,{hp:-.3*(1-Z(o,700,1900)),hy:.5*le(o/700)*Z(o,900,1500)},1)),i==="cheer"){let B=Z(o,700,1250);f=Xt+1.6,T=Ct(0,-.25,B),_=ye(_,{S:[.08,1.72,-.34],sd:[.06,1,-.04],tw:-.1,hp:-.18,lean:-.05},B)}if(i==="road"&&(f=-4.2-o*.0012,_=ne(g,m.walk,t*.36),p=.5*le(f*.28)*Z(-f,6,12)),i==="gate"){let B=qe(0,t-(e.dark-900));f=br+5.6-Je(o,1100)*.0012-B*.0014,_=o<1100||B>0?ne(g,m.walk,t*.36):{..._,hp:-.12}}h.root.position.set(f,0,p),h.root.rotation.set(0,T,0),h.pose(_)}this.pack.forEach(({g:B,id:N,i:A})=>{let P=i==="come"||i==="burn";if(B.root.visible=P,!P)return;let k=B.model,z=k.moves.walk,K,O,q;if(i==="come"){let X=.0034+it(A,70)*9e-4;K=-18-A*.95+o*X,O=-.6+(it(A,71)-.5)*3.6,q=0}else{let X=A%2?1:-1;K=-3-A*2.3,O=X*(1.6+it(A,72)*2.2)-X*o*4e-4,q=X>0?Ne*.4:-Ne*.4,A>5&&(B.root.visible=!1)}B.root.position.set(K,N==="wraith"?.35+.1*le(t/300):0,O),B.root.rotation.set(0,q,0),B.pose(ne(k.rest,z,t*1.15+A*130))}),this.prints.visible=i==="road"||i==="gate",this.gateLight.intensity=i==="gate"?7*Z(o,900,2400)*(1+.15*le(t/110)):0;let b=i==="burn";for(let{g:B,s:N,p:A}of this.flames){if(B.visible=b,!b)continue;let P=1+.12*le(t/70+A)+.08*le(t/31+A*3);B.scale.set(N*(2-P),N*P*1.25,N*(2-P)),B.rotation.y=Xa(t/110+A)*1.57}let v=this.motes.geometry.attributes.position,M=this.motes.material;M.color.set(b?"#ff9a3a":l==="dream"?"#e8f0ff":l==="day"?"#fff0c0":"#ffcf8a"),M.opacity=b?.95:l==="dream"?.7:.35,M.size=b?.13:.08;let w=this.cam.position.x*.5+u.x*.5;this.spark.forEach(([B,N,A,P],k)=>{let z=(N+t*(b?16e-5:3e-5)*(.5+P))%1;v.setXYZ(k,qe(-14,w)+(B-.5)*22+.6*le(z*9+P*6),z*6.5,(A-.5)*13+.5*aa(z*7+B*6))}),v.needsUpdate=!0;let y=(B,N,A)=>t<B?Z(t,B-N,B):1-Z(t,B,B+A),E=(B,N,A)=>["#000",y(B,N,A)],I=(B,N,A)=>["#e8f0ff",y(B,N,A)];this.veil=[["#000",1-Z(t,0,1e3)],["#fff",t>=e.burn&&t<e.burn+260?1-(t-e.burn)/260:0],E(e.dream,700,10),I(e.dream,10,900),I(e.come,380,10),E(e.come,10,700),E(e.road,450,600),["#000",Z(t,e.dark,e.dark+1300)]].sort((B,N)=>N[1]-B[1])[0],this.calm&&this.veil[0]==="#fff"&&(this.veil=["#fff",0]),xr.mix.value=0;let L=this.quad.material.uniforms;L.dream.value=l==="dream"?1:0,L.time.value=this.calm?0:t/1e3,this.show()}};var d0=.38,jn=60,fu=2,pu="#14101b",f0=(n,t,e)=>new V(n,t,e);window.cubeCamera=n=>{let t=typeof OffscreenCanvas<"u",e=t?new OffscreenCanvas(4,4):document.createElement("canvas"),r=e.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!n});return r&&new Qc(e,r,t)};var Qc=class{constructor(t,e,r){let i=this.gl=new Ki({canvas:t,context:e,alpha:!0,antialias:!1});this.canvas=t,this.off=r,i.shadowMap.enabled=!0,i.shadowMap.type=bn,i.toneMapping=hr,i.autoClear=!1,this.scene=new Jr,this.turn=new fe,this.fx=new ui,this.turn.add(this.fx.root),this.key=new zn("#fff6e6",2.4),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.bias=-.001,this.key.shadow.normalBias=.02;let a=new zn("#ffd9b0",.7),s=new xn("#c8c4ff",1.35);a.position.set(4,1,2);for(let c of[this.key,a,s])c.layers.enable(3);this.scene.add(this.turn,this.key,a,s),this.cam=new kr(-1,1,1,-1,.1,40);let o=c=>new Ze(4,4,{type:ur,samples:c});this.rt=o(4),this.small=o(4),this.quad=new jt(new Ce(2,2),new Ke({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},r:{value:new Ft},edge:{value:new Et(pu)},mode:{value:0},n:{value:new Ft},rim:{value:new Et},rimA:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec2 r, n; uniform vec3 edge, rim; uniform float rimA; uniform int mode;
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
        }`})),this.quad.frustumCulled=!1,this.flat=new Jr,this.flat.add(this.quad),this.flatCam=new kr(-1,1,1,-1,0,1),this.mask=new Re({colorWrite:!1}),this.ribbon=new Re({vertexColors:!0,transparent:!0,side:wr,depthWrite:!1}),this.figs={}}fig(t){if(this.figs[t])return this.figs[t];let e=window.CUBE_MODELS[t],r=new sn(e.kind,e.dim,e.joints);for(let i of e.parts)r.build(i,e.pal);return this.figs[t]=r}put(t,e,r){let i=this.quad.material.uniforms;i.t.value=t.texture,i.mode.value=e,r&&i.n.value.set(...r),this.gl.setRenderTarget(null),this.gl.render(this.flat,this.flatCam)}shoot(t,e,r,i,a,s,o,c,l,u){let{gl:d,turn:h,cam:m}=this,g=window.CUBE_MODELS[t],_=this.fig(t),f=g.moves&&g.moves[e],[p,T,R,b]=o;this.shown!==_&&(this.shown&&h.remove(this.shown.root),h.add(_.root),this.shown=_);let v=Math.max(1,a/jn/3.2);this.size!==v&&(this.size=v,this.key.position.set(-1.6,5,4).multiplyScalar(v),Object.assign(this.key.shadow.camera,{left:-2*v,right:2*v,top:2.4*v,bottom:-2*v,far:20*v}),this.key.shadow.camera.updateProjectionMatrix()),Object.assign(m,{left:(p-a/2)/jn,right:(p+R-a/2)/jn,top:(a/2-T)/jn,bottom:(a/2-T-b)/jn}),m.updateProjectionMatrix();let M=f0(0,Math.cos(d0),-Math.sin(d0)),w=M.clone().multiplyScalar((a/2-s)/jn);m.up.copy(M),m.position.copy(w).add(f0(0,Math.sin(d0),Math.cos(d0)).multiplyScalar(14)),m.lookAt(w),m.updateMatrixWorld(),_.root.rotation.z=u?Math.PI/2:0,_.root.position.set(u?.8:0,u?.2:0,0),h.rotation.y=-i,h.updateMatrixWorld(!0);let y=B=>{let N=f?ne(g.rest,f,B):g.rest;_.pose(N),_.scroll=/^use_(map|flame|blink)$/.test(e);for(let A of g.parts)A.use&&(_.mesh[A.id].visible=A.use.includes(e));for(let A of g.parts)A.mail&&(_.mesh[A.id].visible=e!=="bonearm"||N.bones>.5)};g.rest&&y(r),this.fx.draw(f&&f.fx,r,_,y,()=>Ko(_,g.reach));let E=this.fx.look,I=this.quad.material.uniforms;if(xr.mix.value=E.tint?E.tint.mix:0,E.tint&&(xr.lo.value.set(E.tint.lo),xr.hi.value.set(E.tint.hi)),I.rimA.value=E.rim?E.rim.a:0,I.rim.value.set(E.rim?E.rim.col:pu),I.r.value.set(.95*st*jn/R,.95*st*jn/b),(this.W!==c||this.H!==l)&&(d.setSize(this.W=c,this.H=l,!1),this.rt.setSize(c*fu,l*fu)),d.setRenderTarget(null),d.setClearColor(0,0),d.clear(),m.layers.set(0),d.shadowMap.autoUpdate=!0,this.pass(this.rt,this.scene),this.put(this.rt,0),d.shadowMap.autoUpdate=!1,this.fx.busy){let B=[ta,this.fx.litMat];B.forEach(N=>N.colorWrite=!1),m.layers.enable(3),this.pass(this.rt,this.scene),B.forEach(N=>N.colorWrite=!0),this.put(this.rt,1)}if(f&&f.trail&&this.trail(g,_,f,r,R,b),this.off)return this.canvas.transferToImageBitmap();let L=document.createElement("canvas");return L.width=c,L.height=l,L.getContext("2d").drawImage(this.canvas,0,0),L}pass(t,e){this.gl.setRenderTarget(t),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(e,this.cam)}trail(t,e,r,i,a,s){let{joint:o,a:c,b:l,t:[u,d]}=r.trail;if(i<=u||i>=d)return;let h=60,m=40,g=[],_=[],f=[],p=Math.min(1,(d-i)/(d-u-40))**1.3,T=Math.max(u,Math.max(u,Math.min(i,u+60)-h)+(i-u)*.15),R=e.bone[o],b=this.turn.matrixWorld.clone().invert();for(let I=0;I<=m;I++){let L=I/m;e.pose(ne(t.rest,r,T+(Math.min(i,T+h*1.4)-T)*L)),e.root.updateMatrixWorld(!0);let B=R.localToWorld(f0(0,c*st,0)).applyMatrix4(b),N=R.localToWorld(f0(0,l*st,0)).applyMatrix4(b),A=B.clone().lerp(N,(.25+.75*L)*.8),P=Math.min(1,p*1.7)*Math.min(1,L*2.2);g.push(B.x,B.y,B.z,A.x,A.y,A.z),_.push(1,1,1,P,.6,.78,1,P*.85),I<m&&f.push(I*2,I*2+1,I*2+2,I*2+1,I*2+3,I*2+2)}let v=new Te;v.setAttribute("position",new ke(g,3)),v.setAttribute("color",new ke(_,4)),v.setIndex(f);let M=new jt(v,this.ribbon),w=new fe,y=new Jr;w.rotation.copy(this.turn.rotation),w.add(M),y.add(w),e.pose(ne(t.rest,r,i));let E=[Math.round(a/3),Math.round(s/3)];this.small.setSize(...E),this.scene.overrideMaterial=this.mask,this.cam.layers.set(0),this.pass(this.small,this.scene),this.scene.overrideMaterial=null,this.gl.render(y,this.cam),this.put(this.small,2,E),v.dispose()}time(t){let e=this.gl.getContext(),r=()=>{let i=performance.now();return this.shoot(t,"idle",0,.74,240,36,[40,30,170,200],170,200),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),performance.now()-i};return r(),r(),Math.min(r(),r(),r())}};})();
