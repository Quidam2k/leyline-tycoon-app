var vu=Object.defineProperty;var xu=(i,t,e)=>t in i?vu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Zt=(i,t,e)=>xu(i,typeof t!="symbol"?t+"":t,e);import{m as ii,J as dc}from"./location-7iveFPiv.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ol="186",Mu=0,hc=1,Su=2,to=1,yu=2,zs=3,Ii=0,je=1,an=2,Kn=0,Pi=1,Xs=2,uc=3,fc=4,wu=5,is=100,Eu=101,bu=102,Tu=103,Au=104,Ru=200,Cu=201,Pu=202,Lu=203,uh=204,fh=205,Iu=206,Du=207,Nu=208,Uu=209,Fu=210,Ou=211,Bu=212,zu=213,ku=214,Va=0,Wa=1,Xa=2,qs=3,qa=4,Ya=5,$a=6,Ka=7,ph=0,Gu=1,Hu=2,Fn=0,mh=1,gh=2,_h=3,vh=4,xh=5,Mh=6,Sh=7,yh=300,Di=301,cs=302,Ro=303,Co=304,yo=306,Za=1e3,Yn=1001,Ja=1002,ke=1003,Vu=1004,ur=1005,Ge=1006,Po=1007,Ri=1008,ln=1009,wh=1010,Eh=1011,Ys=1012,Bl=1013,On=1014,bn=1015,Bn=1016,zl=1017,kl=1018,$s=1020,bh=35902,Th=35899,Ah=1021,Rh=1022,Tn=1023,Jn=1026,Ci=1027,Gl=1028,Hl=1029,Ni=1030,Vl=1031,Wl=1033,eo=33776,no=33777,io=33778,so=33779,Qa=35840,ja=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,ol=37489,ao=37490,al=37491,ll=37808,cl=37809,dl=37810,hl=37811,ul=37812,fl=37813,pl=37814,ml=37815,gl=37816,_l=37817,vl=37818,xl=37819,Ml=37820,Sl=37821,yl=36492,wl=36494,El=36495,bl=36283,Tl=36284,lo=36285,Al=36286,Wu=3200,Rl=0,Xu=1,fi="",on="srgb",co="srgb-linear",ho="linear",ye="srgb",Lo=7680,qu=519,Yu=512,$u=513,Ku=514,Xl=515,Zu=516,Ju=517,ql=518,Qu=519,ju=35044,Li=35048,pc="300 es",Un=2e3,Ks=2001;function tf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){const i=uo("canvas");return i.style.display="block",i}const mc={};function gc(...i){const t="THREE."+i.shift();console.log(t,...i)}function Ch(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=Ch(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function _e(...i){i=Ch(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function as(...i){const t=i.join(" ");t in mc||(mc[t]=!0,Qt(...i))}function nf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const sf={[Va]:Wa,[Xa]:$a,[qa]:Ka,[qs]:Ya,[Wa]:Va,[$a]:Xa,[Ka]:qa,[Ya]:qs};class Fi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Io=Math.PI/180,Cl=180/Math.PI;function fs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function rf(i,t){return(i%t+t)%t}function Do(i,t,e){return(1-e)*i+e*t}function ws(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ec=class ec{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ec.prototype.isVector2=!0;let Mt=ec;class zn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],f=n[s+3],h=r[o+0],u=r[o+1],_=r[o+2],v=r[o+3];if(f!==v||l!==h||c!==u||d!==_){let g=l*h+c*u+d*_+f*v;g<0&&(h=-h,u=-u,_=-_,v=-v,g=-g);let m=1-a;if(g<.9995){const y=Math.acos(g),b=Math.sin(y);m=Math.sin(m*y)/b,a=Math.sin(a*y)/b,l=l*m+h*a,c=c*m+u*a,d=d*m+_*a,f=f*m+v*a}else{l=l*m+h*a,c=c*m+u*a,d=d*m+_*a,f=f*m+v*a;const y=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=y,c*=y,d*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],f=r[o],h=r[o+1],u=r[o+2],_=r[o+3];return t[e]=a*_+d*f+l*u-c*h,t[e+1]=l*_+d*h+c*f-a*u,t[e+2]=c*_+d*u+a*h-l*f,t[e+3]=d*_-a*f-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),f=a(r/2),h=l(n/2),u=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=h*d*f+c*u*_,this._y=c*u*f-h*d*_,this._z=c*d*_+h*u*f,this._w=c*d*f-h*u*_;break;case"YXZ":this._x=h*d*f+c*u*_,this._y=c*u*f-h*d*_,this._z=c*d*_-h*u*f,this._w=c*d*f+h*u*_;break;case"ZXY":this._x=h*d*f-c*u*_,this._y=c*u*f+h*d*_,this._z=c*d*_+h*u*f,this._w=c*d*f-h*u*_;break;case"ZYX":this._x=h*d*f-c*u*_,this._y=c*u*f+h*d*_,this._z=c*d*_-h*u*f,this._w=c*d*f+h*u*_;break;case"YZX":this._x=h*d*f+c*u*_,this._y=c*u*f+h*d*_,this._z=c*d*_-h*u*f,this._w=c*d*f-h*u*_;break;case"XZY":this._x=h*d*f-c*u*_,this._y=c*u*f-h*d*_,this._z=c*d*_+h*u*f,this._w=c*d*f+h*u*_;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],f=e[10],h=n+a+f;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){const u=2*Math.sqrt(1+n-a-f);this._w=(d-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){const u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+d)/u}else{const u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nc=class nc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),d=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*d,this.y=n+l*d+a*c-r*f,this.z=s+l*f+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return No.copy(this).projectOnVector(t),this.sub(No)}reflect(t){return this.sub(No.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nc.prototype.isVector3=!0;let U=nc;const No=new U,_c=new zn,ic=class ic{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],f=n[7],h=n[2],u=n[5],_=n[8],v=s[0],g=s[3],m=s[6],y=s[1],b=s[4],M=s[7],T=s[2],E=s[5],I=s[8];return r[0]=o*v+a*y+l*T,r[3]=o*g+a*b+l*E,r[6]=o*m+a*M+l*I,r[1]=c*v+d*y+f*T,r[4]=c*g+d*b+f*E,r[7]=c*m+d*M+f*I,r[2]=h*v+u*y+_*T,r[5]=h*g+u*b+_*E,r[8]=h*m+u*M+_*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],f=d*o-a*c,h=a*l-d*r,u=c*r-o*l,_=e*f+n*h+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=f*v,t[1]=(s*c-d*n)*v,t[2]=(a*n-s*o)*v,t[3]=h*v,t[4]=(d*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return as("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uo.makeScale(t,e)),this}rotate(t){return as("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uo.makeRotation(-t)),this}translate(t,e){return as("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ic.prototype.isMatrix3=!0;let te=ic;const Uo=new te,vc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function of(){const i={enabled:!0,workingColorSpace:co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return as("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return as("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[co]:{primaries:t,whitePoint:n,transfer:ho,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}const de=of();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ki;class af{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ki===void 0&&(ki=uo("canvas")),ki.width=t.width,ki.height=t.height;const s=ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=uo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lf=0;class Yl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fo(s[o].image)):r.push(Fo(s[o]))}else r=Fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?af.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}let cf=0;const Oo=new U;class Ye extends Fi{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=Yn,s=Yn,r=Ge,o=Ri,a=Tn,l=ln,c=Ye.DEFAULT_ANISOTROPY,d=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=fs(),this.name="",this.source=new Yl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Za:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Za:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=yh;Ye.DEFAULT_ANISOTROPY=1;const sc=class sc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],d=l[4],f=l[8],h=l[1],u=l[5],_=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+v)<.1&&Math.abs(_+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(u+1)/2,T=(m+1)/2,E=(d+h)/4,I=(f+v)/4,S=(_+g)/4;return b>M&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=I/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=I/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-_)*(g-_)+(f-v)*(f-v)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(f-v)/y,this.z=(h-d)/y,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sc.prototype.isVector4=!0;let Ae=sc;class df extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},r=new Ye(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends df{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ph extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hf extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const So=class So{constructor(t,e,n,s,r,o,a,l,c,d,f,h,u,_,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,d,f,h,u,_,v,g)}set(t,e,n,s,r,o,a,l,c,d,f,h,u,_,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=f,m[14]=h,m[3]=u,m[7]=_,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new So().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),o=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=o*d,u=o*f,_=a*d,v=a*f;e[0]=l*d,e[4]=-l*f,e[8]=c,e[1]=u+_*c,e[5]=h-v*c,e[9]=-a*l,e[2]=v-h*c,e[6]=_+u*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*d,u=l*f,_=c*d,v=c*f;e[0]=h+v*a,e[4]=_*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*d,e[9]=-a,e[2]=u*a-_,e[6]=v+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*d,u=l*f,_=c*d,v=c*f;e[0]=h-v*a,e[4]=-o*f,e[8]=_+u*a,e[1]=u+_*a,e[5]=o*d,e[9]=v-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*d,u=o*f,_=a*d,v=a*f;e[0]=l*d,e[4]=_*c-u,e[8]=h*c+v,e[1]=l*f,e[5]=v*c+h,e[9]=u*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,u=o*c,_=a*l,v=a*c;e[0]=l*d,e[4]=v-h*f,e[8]=_*f+u,e[1]=f,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=u*f+_,e[10]=h-v*f}else if(t.order==="XZY"){const h=o*l,u=o*c,_=a*l,v=a*c;e[0]=l*d,e[4]=-f,e[8]=c*d,e[1]=h*f+v,e[5]=o*d,e[9]=u*f-_,e[2]=_*f-u,e[6]=a*d,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uf,t,ff)}lookAt(t,e,n){const s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),si.crossVectors(n,sn),si.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),si.crossVectors(n,sn)),si.normalize(),fr.crossVectors(sn,si),s[0]=si.x,s[4]=fr.x,s[8]=sn.x,s[1]=si.y,s[5]=fr.y,s[9]=sn.y,s[2]=si.z,s[6]=fr.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],f=n[5],h=n[9],u=n[13],_=n[2],v=n[6],g=n[10],m=n[14],y=n[3],b=n[7],M=n[11],T=n[15],E=s[0],I=s[4],S=s[8],A=s[12],D=s[1],O=s[5],k=s[9],V=s[13],B=s[2],H=s[6],$=s[10],K=s[14],dt=s[3],J=s[7],ot=s[11],at=s[15];return r[0]=o*E+a*D+l*B+c*dt,r[4]=o*I+a*O+l*H+c*J,r[8]=o*S+a*k+l*$+c*ot,r[12]=o*A+a*V+l*K+c*at,r[1]=d*E+f*D+h*B+u*dt,r[5]=d*I+f*O+h*H+u*J,r[9]=d*S+f*k+h*$+u*ot,r[13]=d*A+f*V+h*K+u*at,r[2]=_*E+v*D+g*B+m*dt,r[6]=_*I+v*O+g*H+m*J,r[10]=_*S+v*k+g*$+m*ot,r[14]=_*A+v*V+g*K+m*at,r[3]=y*E+b*D+M*B+T*dt,r[7]=y*I+b*O+M*H+T*J,r[11]=y*S+b*k+M*$+T*ot,r[15]=y*A+b*V+M*K+T*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],f=t[6],h=t[10],u=t[14],_=t[3],v=t[7],g=t[11],m=t[15],y=l*u-c*h,b=a*u-c*f,M=a*h-l*f,T=o*u-c*d,E=o*h-l*d,I=o*f-a*d;return e*(v*y-g*b+m*M)-n*(_*y-g*T+m*E)+s*(_*b-v*T+m*I)-r*(_*M-v*E+g*I)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],d=t[10];return e*(o*d-a*c)-n*(r*d-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],f=t[9],h=t[10],u=t[11],_=t[12],v=t[13],g=t[14],m=t[15],y=e*a-n*o,b=e*l-s*o,M=e*c-r*o,T=n*l-s*a,E=n*c-r*a,I=s*c-r*l,S=d*v-f*_,A=d*g-h*_,D=d*m-u*_,O=f*g-h*v,k=f*m-u*v,V=h*m-u*g,B=y*V-b*k+M*O+T*D-E*A+I*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/B;return t[0]=(a*V-l*k+c*O)*H,t[1]=(s*k-n*V-r*O)*H,t[2]=(v*I-g*E+m*T)*H,t[3]=(h*E-f*I-u*T)*H,t[4]=(l*D-o*V-c*A)*H,t[5]=(e*V-s*D+r*A)*H,t[6]=(g*M-_*I-m*b)*H,t[7]=(d*I-h*M+u*b)*H,t[8]=(o*k-a*D+c*S)*H,t[9]=(n*D-e*k-r*S)*H,t[10]=(_*E-v*M+m*y)*H,t[11]=(f*M-d*E-u*y)*H,t[12]=(a*A-o*O-l*S)*H,t[13]=(e*O-n*A+s*S)*H,t[14]=(v*b-_*T-g*y)*H,t[15]=(d*T-f*b+h*y)*H,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,f=a+a,h=r*c,u=r*d,_=r*f,v=o*d,g=o*f,m=a*f,y=l*c,b=l*d,M=l*f,T=n.x,E=n.y,I=n.z;return s[0]=(1-(v+m))*T,s[1]=(u+M)*T,s[2]=(_-b)*T,s[3]=0,s[4]=(u-M)*E,s[5]=(1-(h+m))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(_+b)*I,s[9]=(g-y)*I,s[10]=(1-(h+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Gi.set(s[0],s[1],s[2]).length();const a=Gi.set(s[4],s[5],s[6]).length(),l=Gi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xn.copy(this);const c=1/o,d=1/a,f=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=d,xn.elements[5]*=d,xn.elements[6]*=d,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,e.setFromRotationMatrix(xn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Un,l=!1){const c=this.elements,d=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let _,v;if(l)_=r/(o-r),v=o*r/(o-r);else if(a===Un)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ks)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Un,l=!1){const c=this.elements,d=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s);let _,v;if(l)_=1/(o-r),v=o/(o-r);else if(a===Un)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ks)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};So.prototype.isMatrix4=!0;let he=So;const Gi=new U,xn=new he,uf=new U(0,0,0),ff=new U(1,1,1),si=new U,fr=new U,sn=new U,Mc=new he,Sc=new zn;class mn{constructor(t=0,e=0,n=0,s=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],f=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Lh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pf=0;const yc=new U,Hi=new zn,Gn=new he,pr=new U,Es=new U,mf=new U,gf=new zn,wc=new U(1,0,0),Ec=new U(0,1,0),bc=new U(0,0,1),Tc={type:"added"},_f={type:"removed"},Vi={type:"childadded",child:null},Bo={type:"childremoved",child:null};class He extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new U,e=new mn,n=new zn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new te}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(wc,t)}rotateY(t){return this.rotateOnAxis(Ec,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return yc.copy(t).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wc,t)}translateY(t){return this.translateOnAxis(Ec,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pr.copy(t):pr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Es,pr,this.up):Gn.lookAt(pr,Es,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_f),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),f=o(t.shapes),h=o(t.skeletons),u=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}He.DEFAULT_UP=new U(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ss extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vf={type:"move"};class zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=d.position.distanceTo(f.position),u=.02,_=.005;c.inputState.pinching&&h>u+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ss;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},mr={h:0,s:0,l:0};function ko(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=rf(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ko(o,r,t+1/3),this.g=ko(o,r,t),this.b=ko(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){const n=Ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return de.workingToColorSpace(Xe.copy(this),t),Math.round(re(Xe.r*255,0,255))*65536+Math.round(re(Xe.g*255,0,255))*256+Math.round(re(Xe.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=on){de.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(mr);const n=Do(ri.h,mr.h,e),s=Do(ri.s,mr.s,e),r=Do(ri.l,mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new Wt;Wt.NAMES=Ih;class xf extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Mn=new U,Hn=new U,Go=new U,Vn=new U,Wi=new U,Xi=new U,Ac=new U,Ho=new U,Vo=new U,Wo=new U,Xo=new Ae,qo=new Ae,Yo=new Ae;class En{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Hn.subVectors(n,e),Go.subVectors(t,e);const o=Mn.dot(Mn),a=Mn.dot(Hn),l=Mn.dot(Go),c=Hn.dot(Hn),d=Hn.dot(Go),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,u=(c*l-a*d)*h,_=(o*d-a*l)*h;return r.set(1-u-_,_,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xo.setScalar(0),qo.setScalar(0),Yo.setScalar(0),Xo.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,n),Yo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xo,r.x),o.addScaledVector(qo,r.y),o.addScaledVector(Yo,r.z),o}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Hn.subVectors(t,e),Mn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Mn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return En.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Wi.subVectors(s,n),Xi.subVectors(r,n),Ho.subVectors(t,n);const l=Wi.dot(Ho),c=Xi.dot(Ho);if(l<=0&&c<=0)return e.copy(n);Vo.subVectors(t,s);const d=Wi.dot(Vo),f=Xi.dot(Vo);if(d>=0&&f<=d)return e.copy(s);const h=l*f-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Wi,o);Wo.subVectors(t,r);const u=Wi.dot(Wo),_=Xi.dot(Wo);if(_>=0&&u<=_)return e.copy(r);const v=u*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Xi,a);const g=d*_-u*f;if(g<=0&&f-d>=0&&u-_>=0)return Ac.subVectors(r,s),a=(f-d)/(f-d+(u-_)),e.copy(s).addScaledVector(Ac,a);const m=1/(g+v+h);return o=v*m,a=h*m,e.copy(n).addScaledVector(Wi,o).addScaledVector(Xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Oi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),_r.subVectors(this.max,bs),qi.subVectors(t.a,bs),Yi.subVectors(t.b,bs),$i.subVectors(t.c,bs),oi.subVectors(Yi,qi),ai.subVectors($i,Yi),xi.subVectors(qi,$i);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-xi.z,xi.y,oi.z,0,-oi.x,ai.z,0,-ai.x,xi.z,0,-xi.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-xi.y,xi.x,0];return!$o(e,qi,Yi,$i,_r)||(e=[1,0,0,0,1,0,0,0,1],!$o(e,qi,Yi,$i,_r))?!1:(vr.crossVectors(oi,ai),e=[vr.x,vr.y,vr.z],$o(e,qi,Yi,$i,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wn=[new U,new U,new U,new U,new U,new U,new U,new U],Sn=new U,gr=new Oi,qi=new U,Yi=new U,$i=new U,oi=new U,ai=new U,xi=new U,bs=new U,_r=new U,vr=new U,Mi=new U;function $o(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mi.fromArray(i,r);const a=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),d=n.dot(Mi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Ie=new U,xr=new Mt;let Mf=0;class Ve extends Fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ju,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class Dh extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nh extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Sf=new Oi,Ts=new U,Ko=new U;class ir{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Sf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(Ko)),this.expandByPoint(Ts.copy(t.center).sub(Ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let yf=0;const fn=new he,Zo=new He,Ki=new U,rn=new Oi,As=new Oi,Be=new U;class Ne extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tf(t)?Nh:Dh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Zo.lookAt(t),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(rn.min,As.min),rn.expandByPoint(Be),Be.addVectors(rn.max,As.max),rn.expandByPoint(Be)):(rn.expandByPoint(As.min),rn.expandByPoint(As.max))}rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Be.fromBufferAttribute(a,c),l&&(Ki.fromBufferAttribute(t,c),Be.add(Ki)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new U,l[S]=new U;const c=new U,d=new U,f=new U,h=new Mt,u=new Mt,_=new Mt,v=new U,g=new U;function m(S,A,D){c.fromBufferAttribute(n,S),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,D),h.fromBufferAttribute(r,S),u.fromBufferAttribute(r,A),_.fromBufferAttribute(r,D),d.sub(c),f.sub(c),u.sub(h),_.sub(h);const O=1/(u.x*_.y-_.x*u.y);isFinite(O)&&(v.copy(d).multiplyScalar(_.y).addScaledVector(f,-u.y).multiplyScalar(O),g.copy(f).multiplyScalar(u.x).addScaledVector(d,-_.x).multiplyScalar(O),a[S].add(v),a[A].add(v),a[D].add(v),l[S].add(g),l[A].add(g),l[D].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let S=0,A=y.length;S<A;++S){const D=y[S],O=D.start,k=D.count;for(let V=O,B=O+k;V<B;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const b=new U,M=new U,T=new U,E=new U;function I(S){T.fromBufferAttribute(s,S),E.copy(T);const A=a[S];b.copy(A),b.sub(T.multiplyScalar(T.dot(A))).normalize(),M.crossVectors(E,A);const O=M.dot(l[S])<0?-1:1;o.setXYZW(S,b.x,b.y,b.z,O)}for(let S=0,A=y.length;S<A;++S){const D=y[S],O=D.start,k=D.count;for(let V=O,B=O+k;V<B;V+=3)I(t.getX(V+0)),I(t.getX(V+1)),I(t.getX(V+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,d=new U,f=new U;if(t)for(let h=0,u=t.count;h<u;h+=3){const _=t.getX(h+0),v=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(d),l.add(d),c.add(d),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,f=a.normalized,h=new c.constructor(l.length*d);let u=0,_=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*d;for(let m=0;m<d;m++)h[_++]=c[u++]}return new Ve(h,d,f)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,f=c.length;d<f;d++){const h=c[d],u=t(h,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,h=c.length;f<h;f++){const u=c[f];d.push(u.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],f=r[c];for(let h=0,u=f.length;h<u;h++)d.push(f[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jo=new U,wf=new U,Ef=new te;class di{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Jo.subVectors(n,e).cross(wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Jo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ef.getNormalMatrix(t),s=this.coplanarPoint(Jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let bf=0;class sr extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Pi,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=fh,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Xn=new U,Qo=new U,Mr=new U,Sr=new U;class Tf{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qo.copy(t).add(e).multiplyScalar(.5),Mr.copy(e).sub(t).normalize(),Sr.copy(this.origin).sub(Qo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Mr),a=Sr.dot(this.direction),l=-Sr.dot(Mr),c=Sr.lengthSq(),d=Math.abs(1-o*o);let f,h,u,_;if(d>0)if(f=o*l-a,h=o*a-l,_=r*d,f>=0)if(h>=-_)if(h<=_){const v=1/d;f*=v,h*=v,u=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Qo).addScaledVector(Mr,h),u}intersectSphere(t,e){if(t.radius<0)return null;Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,f=t.x-o.x,h=t.y-o.y,u=t.z-o.z,_=e.x-o.x,v=e.y-o.y,g=e.z-o.z,m=n.x-o.x,y=n.y-o.y,b=n.z-o.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(d);let I,S,A,D,O,k,V,B,H,$,K,dt;if(M>=T&&M>=E?(A=l,k=f,H=_,dt=m,l>=0?(I=c,S=d,D=h,O=u,V=v,B=g,$=y,K=b):(I=d,S=c,D=u,O=h,V=g,B=v,$=b,K=y)):T>=E?(A=c,k=h,H=v,dt=y,c>=0?(I=d,S=l,D=u,O=f,V=g,B=_,$=b,K=m):(I=l,S=d,D=f,O=u,V=_,B=g,$=m,K=b)):(A=d,k=u,H=g,dt=b,d>=0?(I=l,S=c,D=f,O=h,V=_,B=v,$=m,K=y):(I=c,S=l,D=h,O=f,V=v,B=_,$=y,K=m)),A===0)return null;const J=I/A,ot=S/A,at=1/A,Ot=D-J*k,Ut=O-ot*k,ee=V-J*H,ie=B-ot*H,ae=$-J*dt,Q=K-ot*dt,et=ae*ie-Q*ee,Et=Ot*Q-Ut*ae,Xt=ee*Ut-ie*Ot;if(s){if(et<0||Et<0||Xt<0)return null}else if((et<0||Et<0||Xt<0)&&(et>0||Et>0||Xt>0))return null;const Dt=et+Et+Xt;if(Dt===0)return null;const Yt=at*(et*k+Et*H+Xt*dt);return(Dt>0?Yt<0:Yt>0)?null:this.at(Yt/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fo extends sr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Rc=new he,Si=new Tf,yr=new ir,Cc=new U,wr=new U,Er=new U,br=new U,jo=new U,Tr=new U,Pc=new U,Ar=new U;class cn extends He{constructor(t=new Ne,e=new fo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],f=r[l];d!==0&&(jo.fromBufferAttribute(f,t),o?Tr.addScaledVector(jo,d):Tr.addScaledVector(jo.sub(e),d))}e.add(Tr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(yr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(yr,Cc)===null||Si.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Rc.copy(r).invert(),Si.copy(t.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const g=h[_],m=o[g.materialIndex],y=Math.max(g.start,u.start),b=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let M=y,T=b;M<T;M+=3){const E=a.getX(M),I=a.getX(M+1),S=a.getX(M+2);s=Rr(this,m,t,n,c,d,f,E,I,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let g=_,m=v;g<m;g+=3){const y=a.getX(g),b=a.getX(g+1),M=a.getX(g+2);s=Rr(this,o,t,n,c,d,f,y,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const g=h[_],m=o[g.materialIndex],y=Math.max(g.start,u.start),b=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=y,T=b;M<T;M+=3){const E=M,I=M+1,S=M+2;s=Rr(this,m,t,n,c,d,f,E,I,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=_,m=v;g<m;g+=3){const y=g,b=g+1,M=g+2;s=Rr(this,o,t,n,c,d,f,y,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Af(i,t,e,n,s,r,o,a){let l;if(t.side===je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ii,a),l===null)return null;Ar.copy(a),Ar.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ar);return c<e.near||c>e.far?null:{distance:c,point:Ar.clone(),object:i}}function Rr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,wr),i.getVertexPosition(l,Er),i.getVertexPosition(c,br);const d=Af(i,t,e,n,wr,Er,br,Pc);if(d){const f=new U;En.getBarycoord(Pc,wr,Er,br,f),s&&(d.uv=En.getInterpolatedAttribute(s,a,l,c,f,new Mt)),r&&(d.uv1=En.getInterpolatedAttribute(r,a,l,c,f,new Mt)),o&&(d.normal=En.getInterpolatedAttribute(o,a,l,c,f,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new U,materialIndex:0};En.getNormal(wr,Er,br,h.normal),d.face=h,d.barycoord=f}return d}class Uh extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ke,d=ke,f,h){super(null,o,a,l,c,d,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zs extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zi=new he,Lc=new he,Cr=[],Ic=new Oi,Rf=new he,Rs=new cn,Cs=new ir;class po extends cn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Ic.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(Ic)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Cs.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),Lc.multiplyMatrices(n,Zi),Rs.matrixWorld=Lc,Rs.raycast(t,Cr);for(let o=0,a=Cr.length;o<a;o++){const l=Cr[o];l.instanceId=r,l.object=this,e.push(l)}Cr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uh(new Float32Array(s*this.count),s,this.count,Gl,bn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const yi=new ir,Cf=new Mt(.5,.5),Pr=new U;class $l{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],f=r[5],h=r[6],u=r[7],_=r[8],v=r[9],g=r[10],m=r[11],y=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,u-d,m-_,T-y).normalize(),s[1].setComponents(c+o,u+d,m+_,T+y).normalize(),s[2].setComponents(c+a,u+f,m+v,T+b).normalize(),s[3].setComponents(c-a,u-f,m-v,T-b).normalize(),n)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,u-h,m-g,T-M).normalize();else if(s[4].setComponents(c-l,u-h,m-g,T-M).normalize(),e===Un)s[5].setComponents(c+l,u+h,m+g,T+M).normalize();else if(e===Ks)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);const e=Cf.distanceTo(t.center);return yi.radius=.7071067811865476+e,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Pr.x=s.normal.x>0?t.max.x:t.min.x,Pr.y=s.normal.y>0?t.max.y:t.min.y,Pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fh extends Ye{constructor(t=[],e=Di,n,s,r,o,a,l,c,d){super(t,e,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pf extends Ye{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Js extends Ye{constructor(t,e,n=On,s,r,o,a=ke,l=ke,c,d=Jn,f=1){if(d!==Jn&&d!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Lf extends Js{constructor(t,e=On,n=Di,s,r,o=ke,a=ke,l,c=Jn){const d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Oh extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class X extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],f=[];let h=0,u=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function _(v,g,m,y,b,M,T,E,I,S,A){const D=M/I,O=T/S,k=M/2,V=T/2,B=E/2,H=I+1,$=S+1;let K=0,dt=0;const J=new U;for(let ot=0;ot<$;ot++){const at=ot*O-V;for(let Ot=0;Ot<H;Ot++){const Ut=Ot*D-k;J[v]=Ut*y,J[g]=at*b,J[m]=B,c.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[m]=E>0?1:-1,d.push(J.x,J.y,J.z),f.push(Ot/I),f.push(1-ot/S),K+=1}}for(let ot=0;ot<S;ot++)for(let at=0;at<I;at++){const Ot=h+at+H*ot,Ut=h+at+H*(ot+1),ee=h+(at+1)+H*(ot+1),ie=h+(at+1)+H*ot;l.push(Ot,Ut,ie),l.push(Ut,ee,ie),dt+=6}a.addGroup(u,dt,A),u+=dt,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new X(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ht extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],h=[],u=[];let _=0;const v=[],g=n/2;let m=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function y(){const M=new U,T=new U;let E=0;const I=(e-t)/n;for(let S=0;S<=r;S++){const A=[],D=S/r,O=D*(e-t)+t;for(let k=0;k<=s;k++){const V=k/s,B=V*l+a,H=Math.sin(B),$=Math.cos(B);T.x=O*H,T.y=-D*n+g,T.z=O*$,f.push(T.x,T.y,T.z),M.set(H,I,$).normalize(),h.push(M.x,M.y,M.z),u.push(V,1-D),A.push(_++)}v.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){const D=v[A][S],O=v[A+1][S],k=v[A+1][S+1],V=v[A][S+1];(t>0||A!==0)&&(d.push(D,O,V),E+=3),(e>0||A!==r-1)&&(d.push(O,k,V),E+=3)}c.addGroup(m,E,0),m+=E}function b(M){const T=_,E=new Mt,I=new U;let S=0;const A=M===!0?t:e,D=M===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,g*D,0),h.push(0,D,0),u.push(.5,.5),_++;const O=_;for(let k=0;k<=s;k++){const B=k/s*l+a,H=Math.cos(B),$=Math.sin(B);I.x=A*$,I.y=g*D,I.z=A*H,f.push(I.x,I.y,I.z),h.push(0,D,0),E.x=H*.5+.5,E.y=$*.5*D+.5,u.push(E.x,E.y),_++}for(let k=0;k<s;k++){const V=T+k,B=O+k;M===!0?d.push(B,B+1,V):d.push(B+1,B,V),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ht(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ve extends ht{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ve(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ps extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const b=new U,M=new U,T=new U;for(let E=0;E<e.length;E+=3)u(e[E+0],b),u(e[E+1],M),u(e[E+2],T),l(b,M,T,y)}function l(y,b,M,T){const E=T+1,I=[];for(let S=0;S<=E;S++){I[S]=[];const A=y.clone().lerp(M,S/E),D=b.clone().lerp(M,S/E),O=E-S;for(let k=0;k<=O;k++)k===0&&S===E?I[S][k]=A:I[S][k]=A.clone().lerp(D,k/O)}for(let S=0;S<E;S++)for(let A=0;A<2*(E-S)-1;A++){const D=Math.floor(A/2);A%2===0?(h(I[S][D+1]),h(I[S+1][D]),h(I[S][D])):(h(I[S][D+1]),h(I[S+1][D+1]),h(I[S+1][D]))}}function c(y){const b=new U;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function d(){const y=new U;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const M=g(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;o.push(M,1-T)}_(),f()}function f(){for(let y=0;y<o.length;y+=6){const b=o[y+0],M=o[y+2],T=o[y+4],E=Math.max(b,M,T),I=Math.min(b,M,T);E>.9&&I<.1&&(b<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function u(y,b){const M=y*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function _(){const y=new U,b=new U,M=new U,T=new U,E=new Mt,I=new Mt,S=new Mt;for(let A=0,D=0;A<r.length;A+=9,D+=6){y.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),E.set(o[D+0],o[D+1]),I.set(o[D+2],o[D+3]),S.set(o[D+4],o[D+5]),T.copy(y).add(b).add(M).divideScalar(3);const O=g(T);v(E,D+0,y,O),v(I,D+2,b,O),v(S,D+4,M,O)}}function v(y,b,M,T){T<0&&y.x===1&&(o[b]=y.x-1),M.x===0&&M.z===0&&(o[b]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.vertices,t.indices,t.radius,t.detail)}}class Qn extends ps{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qn(t.radius,t.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const d=n[s],h=n[s+1]-d,u=(o-d)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Mt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,s=[],r=[],o=[],a=new U,l=new he;for(let u=0;u<=t;u++){const _=u/t;s[u]=this.getTangentAt(_,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(re(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,_))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(re(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],u*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kl extends kn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*d-u*f+this.aX,c=h*f+u*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class If extends Kl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Zl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,f){let h=(o-r)/c-(a-r)/(c+d)+(a-o)/d,u=(a-o)/d-(l-o)/(d+f)+(l-a)/f;h*=d,u*=d,s(o,a,h,u)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Dc=new U,Nc=new U,ta=new Zl,ea=new Zl,na=new Zl;class Df extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(Nc.subVectors(s[0],s[1]).add(s[0]),c=Nc);const f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Dc.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Dc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u);v<1e-4&&(v=1),_<1e-4&&(_=v),g<1e-4&&(g=v),ta.initNonuniformCatmullRom(c.x,f.x,h.x,d.x,_,v,g),ea.initNonuniformCatmullRom(c.y,f.y,h.y,d.y,_,v,g),na.initNonuniformCatmullRom(c.z,f.z,h.z,d.z,_,v,g)}else this.curveType==="catmullrom"&&(ta.initCatmullRom(c.x,f.x,h.x,d.x,this.tension),ea.initCatmullRom(c.y,f.y,h.y,d.y,this.tension),na.initCatmullRom(c.z,f.z,h.z,d.z,this.tension));return n.set(ta.calc(l),ea.calc(l),na.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Nf(i,t){const e=1-i;return e*e*t}function Uf(i,t){return 2*(1-i)*i*t}function Ff(i,t){return i*i*t}function Hs(i,t,e,n){return Nf(i,t)+Uf(i,e)+Ff(i,n)}function Of(i,t){const e=1-i;return e*e*e*t}function Bf(i,t){const e=1-i;return 3*e*e*i*t}function zf(i,t){return 3*(1-i)*i*i*t}function kf(i,t){return i*i*i*t}function Vs(i,t,e,n,s){return Of(i,t)+Bf(i,e)+zf(i,n)+kf(i,s)}class Bh extends kn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vs(t,s.x,r.x,o.x,a.x),Vs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gf extends kn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vs(t,s.x,r.x,o.x,a.x),Vs(t,s.y,r.y,o.y,a.y),Vs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zh extends kn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hf extends kn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kh extends kn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Hs(t,s.x,r.x,o.x),Hs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vf extends kn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Hs(t,s.x,r.x,o.x),Hs(t,s.y,r.y,o.y),Hs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gh extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Uc(a,l.x,c.x,d.x,f.x),Uc(a,l.y,c.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}}var Pl=Object.freeze({__proto__:null,ArcCurve:If,CatmullRomCurve3:Df,CubicBezierCurve:Bh,CubicBezierCurve3:Gf,EllipseCurve:Kl,LineCurve:zh,LineCurve3:Hf,QuadraticBezierCurve:kh,QuadraticBezierCurve3:Vf,SplineCurve:Gh});class Wf extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Pl[s.type]().fromJSON(s))}return this}}class mo extends Wf{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new zh(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new kh(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Bh(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Gh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Kl(t,e,n,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class gn extends mo{constructor(t){super(t),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new mo().fromJSON(s))}return this}}function Xf(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Hh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Zf(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let d=a,f=l;for(let h=e;h<s;h+=e){const u=i[h],_=i[h+1];u<a&&(a=u),_<l&&(l=_),u>d&&(d=u),_>f&&(f=_)}c=Math.max(d-a,f-l),c=c!==0?32767/c:0}return Qs(r,o,e,a,l,c,0),o}function Hh(i,t,e,n,s){let r;if(s===a0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Fc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Fc(o/n|0,i[o],i[o+1],r);return r&&ds(r,r.next)&&(tr(r),r=r.next),r}function Ui(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ds(e,e.next)||Re(e.prev,e,e.next)===0)){if(tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&e0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Yf(i,n,s,r):qf(i)){t.push(l.i,i.i,c.i),tr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$f(Ui(i),t),Qs(i,t,e,n,s,r,2)):o===2&&Kf(i,t,e,n,s,r):Qs(Ui(i),t,e,n,s,r,1);break}}}function qf(i){const t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,d=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),u=Math.max(a,l,c);let _=n.next;for(;_!==t;){if(_.x>=d&&_.x<=h&&_.y>=f&&_.y<=u&&ks(s,a,r,l,o,c,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Yf(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,d=s.y,f=r.y,h=o.y,u=Math.min(a,l,c),_=Math.min(d,f,h),v=Math.max(a,l,c),g=Math.max(d,f,h),m=Ll(u,_,t,e,n),y=Ll(v,g,t,e,n);let b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=y;){if(b.x>=u&&b.x<=v&&b.y>=_&&b.y<=g&&b!==s&&b!==o&&ks(a,d,l,f,c,h,b.x,b.y)&&Re(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=u&&M.x<=v&&M.y>=_&&M.y<=g&&M!==s&&M!==o&&ks(a,d,l,f,c,h,M.x,M.y)&&Re(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=u&&b.x<=v&&b.y>=_&&b.y<=g&&b!==s&&b!==o&&ks(a,d,l,f,c,h,b.x,b.y)&&Re(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=u&&M.x<=v&&M.y>=_&&M.y<=g&&M!==s&&M!==o&&ks(a,d,l,f,c,h,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function $f(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ds(n,s)&&Wh(n,e,e.next,s)&&js(n,s)&&js(s,n)&&(t.push(n.i,e.i,s.i),tr(e),tr(e.next),e=i=s),e=e.next}while(e!==i);return Ui(e)}function Kf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&s0(o,a)){let l=Xh(o,a);o=Ui(o,o.next),l=Ui(l,l.next),Qs(o,t,e,n,s,r,0),Qs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Zf(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Hh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(i0(c))}s.sort(Jf);for(let r=0;r<s.length;r++)e=Qf(s[r],e);return e}function Jf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Qf(i,t){const e=jf(i,t);if(!e)return t;const n=Xh(e,i);return Ui(n,n.next),Ui(e,e.next)}function jf(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(ds(i,e))return e;do{if(ds(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let d=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);js(e,i)&&(f<d||f===d&&(e.x>o.x||e.x===o.x&&t0(o,e)))&&(o=e,d=f)}e=e.next}while(e!==a);return o}function t0(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function e0(i,t,e,n){let s=i;do s.z===0&&(s.z=Ll(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,n0(s)}function n0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ll(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function i0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ks(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Vh(i,t,e,n,s,r,o,a)}function s0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!r0(i,t)&&(js(i,t)&&js(t,i)&&o0(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||ds(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ds(i,t){return i.x===t.x&&i.y===t.y}function Wh(i,t,e,n){const s=Ir(Re(i,t,e)),r=Ir(Re(i,t,n)),o=Ir(Re(e,n,i)),a=Ir(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&Lr(i,e,t)||r===0&&Lr(i,n,t)||o===0&&Lr(e,i,n)||a===0&&Lr(e,t,n))}function Lr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ir(i){return i>0?1:i<0?-1:0}function r0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function js(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function o0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xh(i,t){const e=Il(i.i,i.x,i.y),n=Il(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fc(i,t,e,n){const s=Il(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Il(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function a0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class l0{static triangulate(t,e,n=2){return Xf(t,e,n)}}class $n{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return $n.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Oc(t),Bc(n,t);let o=t.length;e.forEach(Oc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Bc(n,e[l]);const a=l0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Oc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ms extends Ne{constructor(t=new gn([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:c0;let b,M=!1,T,E,I,S;if(m){b=m.getSpacedPoints(d),M=!0,h=!1;const it=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(d,it),E=new U,I=new U,S=new U}h||(g=0,u=0,_=0,v=0);const A=a.extractPoints(c);let D=A.shape;const O=A.holes;if(!$n.isClockWise(D)){D=D.reverse();for(let it=0,ut=O.length;it<ut;it++){const gt=O[it];$n.isClockWise(gt)&&(O[it]=gt.reverse())}}function V(it){const gt=10000000000000001e-36;let mt=it[0];for(let St=1;St<=it.length;St++){const Vt=St%it.length,Gt=it[Vt],$t=Gt.x-mt.x,Kt=Gt.y-mt.y,F=$t*$t+Kt*Kt,pe=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(mt.x),Math.abs(mt.y)),se=gt*pe*pe;if(F<=se){it.splice(Vt,1),St--;continue}mt=Gt}}V(D),O.forEach(V);const B=O.length,H=D;for(let it=0;it<B;it++){const ut=O[it];D=D.concat(ut)}function $(it,ut,gt){return ut||_e("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ut,gt)}const K=D.length;function dt(it,ut,gt){let mt,St,Vt;const Gt=it.x-ut.x,$t=it.y-ut.y,Kt=gt.x-it.x,F=gt.y-it.y,pe=Gt*Gt+$t*$t,se=Gt*F-$t*Kt;if(Math.abs(se)>Number.EPSILON){const R=Math.sqrt(pe),x=Math.sqrt(Kt*Kt+F*F),G=ut.x-$t/R,W=ut.y+Gt/R,Z=gt.x-F/x,vt=gt.y+Kt/x,yt=((Z-G)*F-(vt-W)*Kt)/(Gt*F-$t*Kt);mt=G+Gt*yt-it.x,St=W+$t*yt-it.y;const j=mt*mt+St*St;if(j<=2)return new Mt(mt,St);Vt=Math.sqrt(j/2)}else{let R=!1;Gt>Number.EPSILON?Kt>Number.EPSILON&&(R=!0):Gt<-Number.EPSILON?Kt<-Number.EPSILON&&(R=!0):Math.sign($t)===Math.sign(F)&&(R=!0),R?(mt=-$t,St=Gt,Vt=Math.sqrt(pe)):(mt=Gt,St=$t,Vt=Math.sqrt(pe/2))}return new Mt(mt/Vt,St/Vt)}const J=[];for(let it=0,ut=H.length,gt=ut-1,mt=it+1;it<ut;it++,gt++,mt++)gt===ut&&(gt=0),mt===ut&&(mt=0),J[it]=dt(H[it],H[gt],H[mt]);const ot=[];let at,Ot=J.concat();for(let it=0,ut=B;it<ut;it++){const gt=O[it];at=[];for(let mt=0,St=gt.length,Vt=St-1,Gt=mt+1;mt<St;mt++,Vt++,Gt++)Vt===St&&(Vt=0),Gt===St&&(Gt=0),at[mt]=dt(gt[mt],gt[Vt],gt[Gt]);ot.push(at),Ot=Ot.concat(at)}let Ut;if(g===0)Ut=$n.triangulateShape(H,O);else{const it=[],ut=[];for(let gt=0;gt<g;gt++){const mt=gt/g,St=u*Math.cos(mt*Math.PI/2),Vt=_*Math.sin(mt*Math.PI/2)+v;for(let Gt=0,$t=H.length;Gt<$t;Gt++){const Kt=$(H[Gt],J[Gt],Vt);Et(Kt.x,Kt.y,-St),mt===0&&it.push(Kt)}for(let Gt=0,$t=B;Gt<$t;Gt++){const Kt=O[Gt];at=ot[Gt];const F=[];for(let pe=0,se=Kt.length;pe<se;pe++){const R=$(Kt[pe],at[pe],Vt);Et(R.x,R.y,-St),mt===0&&F.push(R)}mt===0&&ut.push(F)}}Ut=$n.triangulateShape(it,ut)}const ee=Ut.length,ie=_+v;for(let it=0;it<K;it++){const ut=h?$(D[it],Ot[it],ie):D[it];M?(I.copy(T.normals[0]).multiplyScalar(ut.x),E.copy(T.binormals[0]).multiplyScalar(ut.y),S.copy(b[0]).add(I).add(E),Et(S.x,S.y,S.z)):Et(ut.x,ut.y,0)}for(let it=1;it<=d;it++)for(let ut=0;ut<K;ut++){const gt=h?$(D[ut],Ot[ut],ie):D[ut];M?(I.copy(T.normals[it]).multiplyScalar(gt.x),E.copy(T.binormals[it]).multiplyScalar(gt.y),S.copy(b[it]).add(I).add(E),Et(S.x,S.y,S.z)):Et(gt.x,gt.y,f/d*it)}for(let it=g-1;it>=0;it--){const ut=it/g,gt=u*Math.cos(ut*Math.PI/2),mt=_*Math.sin(ut*Math.PI/2)+v;for(let St=0,Vt=H.length;St<Vt;St++){const Gt=$(H[St],J[St],mt);Et(Gt.x,Gt.y,f+gt)}for(let St=0,Vt=O.length;St<Vt;St++){const Gt=O[St];at=ot[St];for(let $t=0,Kt=Gt.length;$t<Kt;$t++){const F=$(Gt[$t],at[$t],mt);M?Et(F.x,F.y+b[d-1].y,b[d-1].x+gt):Et(F.x,F.y,f+gt)}}}ae(),Q();function ae(){const it=s.length/3;if(h){let ut=0,gt=K*ut;for(let mt=0;mt<ee;mt++){const St=Ut[mt];Xt(St[2]+gt,St[1]+gt,St[0]+gt)}ut=d+g*2,gt=K*ut;for(let mt=0;mt<ee;mt++){const St=Ut[mt];Xt(St[0]+gt,St[1]+gt,St[2]+gt)}}else{for(let ut=0;ut<ee;ut++){const gt=Ut[ut];Xt(gt[2],gt[1],gt[0])}for(let ut=0;ut<ee;ut++){const gt=Ut[ut];Xt(gt[0]+K*d,gt[1]+K*d,gt[2]+K*d)}}n.addGroup(it,s.length/3-it,0)}function Q(){const it=s.length/3;let ut=0;et(H,ut),ut+=H.length;for(let gt=0,mt=O.length;gt<mt;gt++){const St=O[gt];et(St,ut),ut+=St.length}n.addGroup(it,s.length/3-it,1)}function et(it,ut){let gt=it.length;for(;--gt>=0;){const mt=gt;let St=gt-1;St<0&&(St=it.length-1);for(let Vt=0,Gt=d+g*2;Vt<Gt;Vt++){const $t=K*Vt,Kt=K*(Vt+1),F=ut+mt+$t,pe=ut+St+$t,se=ut+St+Kt,R=ut+mt+Kt;Dt(F,pe,se,R)}}}function Et(it,ut,gt){l.push(it),l.push(ut),l.push(gt)}function Xt(it,ut,gt){Yt(it),Yt(ut),Yt(gt);const mt=s.length/3,St=y.generateTopUV(n,s,mt-3,mt-2,mt-1);Me(St[0]),Me(St[1]),Me(St[2])}function Dt(it,ut,gt,mt){Yt(it),Yt(ut),Yt(mt),Yt(ut),Yt(gt),Yt(mt);const St=s.length/3,Vt=y.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);Me(Vt[0]),Me(Vt[1]),Me(Vt[3]),Me(Vt[1]),Me(Vt[2]),Me(Vt[3])}function Yt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function Me(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return d0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pl[s.type]().fromJSON(s)),new ms(n,t.options)}}const c0={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],d=t[s*3+1];return[new Mt(r,o),new Mt(a,l),new Mt(c,d)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],f=t[n*3+2],h=t[s*3],u=t[s*3+1],_=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new Mt(o,1-l),new Mt(c,1-f),new Mt(h,1-_),new Mt(v,1-m)]:[new Mt(a,1-l),new Mt(d,1-f),new Mt(u,1-_),new Mt(g,1-m)]}};function d0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ze extends ps{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ze(t.radius,t.detail)}}class Jl extends Ne{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],d=1/e,f=new U,h=new Mt,u=new U,_=new U,v=new U;let g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,u.x=m*1,u.y=-g,u.z=m*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,u.x=m*1,u.y=-g,u.z=m*0,_.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(_)}for(let y=0;y<=e;y++){const b=n+y*d*s,M=Math.sin(b),T=Math.cos(b);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*M,f.y=t[E].y,f.z=t[E].x*T,o.push(f.x,f.y,f.z),h.x=y/e,h.y=E/(t.length-1),a.push(h.x,h.y);const I=l[3*E+0]*M,S=l[3*E+1],A=l[3*E+0]*T;c.push(I,S,A)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){const M=b+y*t.length,T=M,E=M+t.length,I=M+t.length+1,S=M+1;r.push(T,E,S),r.push(I,S,E)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jl(t.points,t.segments,t.phiStart,t.phiLength)}}class ue extends ps{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ue(t.radius,t.detail)}}class rr extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,f=t/a,h=e/l,u=[],_=[],v=[],g=[];for(let m=0;m<d;m++){const y=m*h-o;for(let b=0;b<c;b++){const M=b*f-r;_.push(M,-y,0),v.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const b=y+c*m,M=y+c*(m+1),T=y+1+c*(m+1),E=y+1+c*m;u.push(b,M,E),u.push(M,T,E)}this.setIndex(u),this.setAttribute("position",new fe(_,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ql extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],d=[];let f=t;const h=(e-t)/s,u=new U,_=new Mt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const m=r+g/n*o;u.x=f*Math.cos(m),u.y=f*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),_.x=(u.x/e+1)/2,_.y=(u.y/e+1)/2,d.push(_.x,_.y)}f+=h}for(let v=0;v<s;v++){const g=v*(n+1);for(let m=0;m<n;m++){const y=m+g,b=y,M=y+n+1,T=y+n+2,E=y+1;a.push(b,M,E),a.push(M,T,E)}}this.setIndex(a),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ql(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pi extends Ne{constructor(t=new gn([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function c(d){const f=s.length/3,h=d.extractPoints(e);let u=h.shape;const _=h.holes;$n.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,m=_.length;g<m;g++){const y=_[g];$n.isClockWise(y)===!0&&(_[g]=y.reverse())}const v=$n.triangulateShape(u,_);for(let g=0,m=_.length;g<m;g++){const y=_[g];u=u.concat(y)}for(let g=0,m=u.length;g<m;g++){const y=u[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,m=v.length;g<m;g++){const y=v[g],b=y[0]+f,M=y[1]+f,T=y[2]+f;n.push(b,M,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return h0(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new pi(n,t.curveSegments)}}function h0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Qe extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],f=new U,h=new U,u=[],_=[],v=[],g=[];for(let m=0;m<=n;m++){const y=[],b=m/n,M=o+b*a,T=t*Math.cos(M),E=Math.sqrt(t*t-T*T);let I=0;m===0&&o===0?I=.5/e:m===n&&l===Math.PI&&(I=-.5/e);for(let S=0;S<=e;S++){const A=S/e,D=s+A*r;f.x=-E*Math.cos(D),f.y=T,f.z=E*Math.sin(D),_.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),g.push(A+I,1-b),y.push(c++)}d.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const b=d[m][y+1],M=d[m][y],T=d[m+1][y],E=d[m+1][y+1];(m!==0||o>0)&&u.push(b,M,E),(m!==n-1||l<Math.PI)&&u.push(M,T,E)}this.setIndex(u),this.setAttribute("position",new fe(_,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _n extends ps{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _n(t.radius,t.detail)}}class jt extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],f=[],h=new U,u=new U,_=new U;for(let v=0;v<=n;v++){const g=o+v/n*a;for(let m=0;m<=s;m++){const y=m/s*r;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),_.subVectors(u,h).normalize(),d.push(_.x,_.y,_.z),f.push(m/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){const m=(s+1)*v+g-1,y=(s+1)*(v-1)+g-1,b=(s+1)*(v-1)+g,M=(s+1)*v+g;l.push(m,y,M),l.push(y,b,M)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function hs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(zc(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=hs(i[e]);for(const s in n)t[s]=n[s]}return t}function zc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function u0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const f0={clone:hs,merge:$e};var p0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends sr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p0,this.fragmentShader=m0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=u0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class g0 extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _0 extends sr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class v0 extends sr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class x0 extends sr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Yh extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class M0 extends Yh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ia=new he,kc=new U,Gc=new U;class S0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $l,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;kc.setFromMatrixPosition(t.matrixWorld),e.position.copy(kc),Gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ia.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ia,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ks||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Dr=new U,Nr=new zn,Pn=new U;class jl extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Dr,Nr,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dr,Nr,Pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Dr,Nr,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dr,Nr,Pn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const li=new U,Hc=new Mt,Vc=new Mt;class wn extends jl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,Hc,Vc),e.subVectors(Vc,Hc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class tc extends jl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class y0 extends S0{constructor(){super(new tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wc extends Yh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new y0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ji=-90,Qi=1;class w0 extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wn(Ji,Qi,t,e);s.layers=this.layers,this.add(s);const r=new wn(Ji,Qi,t,e);r.layers=this.layers,this.add(r);const o=new wn(Ji,Qi,t,e);o.layers=this.layers,this.add(o);const a=new wn(Ji,Qi,t,e);a.layers=this.layers,this.add(a);const l=new wn(Ji,Qi,t,e);l.layers=this.layers,this.add(l);const c=new wn(Ji,Qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,h,u),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class E0 extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const rc=class rc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){const r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};rc.prototype.isMatrix2=!0;let Xc=rc;function qc(i,t,e,n){const s=b0(n);switch(e){case Ah:return i*t;case Gl:return i*t/s.components*s.byteLength;case Hl:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case Vl:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case Wl:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:case el:return Math.max(i,16)*Math.max(t,8)/4;case Qa:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:case rl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:case ao:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yl:case wl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lo:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function b0(i){switch(i){case ln:case wh:return{byteLength:1,components:1};case Ys:case Eh:case Bn:return{byteLength:2,components:1};case zl:case kl:return{byteLength:2,components:4};case On:case Bl:case bn:return{byteLength:4,components:1};case bh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ol}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ol);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $h(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function T0(i){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const d=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,d);else{f.sort((u,_)=>u.start-_.start);let h=0;for(let u=1;u<f.length;u++){const _=f[h],v=f[u];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++h,f[h]=v)}f.length=h+1;for(let u=0,_=f.length;u<_;u++){const v=f[u];i.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var A0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R0=`#ifdef USE_ALPHAHASH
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
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,J0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,up=`#ifdef USE_FOG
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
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
#endif`,bp=`uniform sampler2D dfgLUT;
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
}`,Tp=`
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
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,Bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zp=`#ifdef USE_NORMALMAP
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
#endif`,Jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,um=`float getShadowMask() {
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
}`,fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rm=`uniform sampler2D t2D;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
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
}`,Nm=`#if DEPTH_PACKING == 3200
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
}`,Um=`#define DISTANCE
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
}`,Fm=`#define DISTANCE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#define LAMBERT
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,Km=`#define PHONG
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
}`,Zm=`#define PHONG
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
}`,Jm=`#define STANDARD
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
}`,Qm=`#define STANDARD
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
}`,jm=`#define TOON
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
}`,tg=`#define TOON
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
}`,eg=`uniform float size;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 color;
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
}`,rg=`uniform float rotation;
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
}`,og=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:A0,alphahash_pars_fragment:R0,alphamap_fragment:C0,alphamap_pars_fragment:P0,alphatest_fragment:L0,alphatest_pars_fragment:I0,aomap_fragment:D0,aomap_pars_fragment:N0,batching_pars_vertex:U0,batching_vertex:F0,begin_vertex:O0,beginnormal_vertex:B0,bsdfs:z0,iridescence_fragment:k0,bumpmap_pars_fragment:G0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:W0,clipping_planes_vertex:X0,color_fragment:q0,color_pars_fragment:Y0,color_pars_vertex:$0,color_vertex:K0,common:Z0,cube_uv_reflection_fragment:J0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:j0,displacementmap_vertex:tp,emissivemap_fragment:ep,emissivemap_pars_fragment:np,colorspace_fragment:ip,colorspace_pars_fragment:sp,envmap_fragment:rp,envmap_common_pars_fragment:op,envmap_pars_fragment:ap,envmap_pars_vertex:lp,envmap_physical_pars_fragment:xp,envmap_vertex:cp,fog_vertex:dp,fog_pars_vertex:hp,fog_fragment:up,fog_pars_fragment:fp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:gp,lights_lambert_pars_fragment:_p,lights_pars_begin:vp,lights_toon_fragment:Mp,lights_toon_pars_fragment:Sp,lights_phong_fragment:yp,lights_phong_pars_fragment:wp,lights_physical_fragment:Ep,lights_physical_pars_fragment:bp,lights_fragment_begin:Tp,lights_fragment_maps:Ap,lights_fragment_end:Rp,lightprobes_pars_fragment:Cp,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Dp,map_fragment:Np,map_pars_fragment:Up,map_particle_fragment:Fp,map_particle_pars_fragment:Op,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:zp,morphinstance_vertex:kp,morphcolor_vertex:Gp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Wp,normal_fragment_begin:Xp,normal_fragment_maps:qp,normal_pars_fragment:Yp,normal_pars_vertex:$p,normal_vertex:Kp,normalmap_pars_fragment:Zp,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:tm,opaque_fragment:em,packing:nm,premultiplied_alpha_fragment:im,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:om,roughnessmap_fragment:am,roughnessmap_pars_fragment:lm,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:dm,shadowmap_vertex:hm,shadowmask_pars_fragment:um,skinbase_vertex:fm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:_m,specularmap_pars_fragment:vm,tonemapping_fragment:xm,tonemapping_pars_fragment:Mm,transmission_fragment:Sm,transmission_pars_fragment:ym,uv_pars_fragment:wm,uv_pars_vertex:Em,uv_vertex:bm,worldpos_vertex:Tm,background_vert:Am,background_frag:Rm,backgroundCube_vert:Cm,backgroundCube_frag:Pm,cube_vert:Lm,cube_frag:Im,depth_vert:Dm,depth_frag:Nm,distance_vert:Um,distance_frag:Fm,equirect_vert:Om,equirect_frag:Bm,linedashed_vert:zm,linedashed_frag:km,meshbasic_vert:Gm,meshbasic_frag:Hm,meshlambert_vert:Vm,meshlambert_frag:Wm,meshmatcap_vert:Xm,meshmatcap_frag:qm,meshnormal_vert:Ym,meshnormal_frag:$m,meshphong_vert:Km,meshphong_frag:Zm,meshphysical_vert:Jm,meshphysical_frag:Qm,meshtoon_vert:jm,meshtoon_frag:tg,points_vert:eg,points_frag:ng,shadow_vert:ig,shadow_frag:sg,sprite_vert:rg,sprite_frag:og},Lt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Dn={basic:{uniforms:$e([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:$e([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:$e([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:$e([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:$e([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:$e([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:$e([Lt.points,Lt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:$e([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:$e([Lt.common,Lt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:$e([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:$e([Lt.sprite,Lt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:$e([Lt.common,Lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:$e([Lt.lights,Lt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Dn.physical={uniforms:$e([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const Ur={r:0,b:0,g:0},ag=new he,Kh=new te;Kh.set(-1,0,0,0,1,0,0,0,1);function lg(i,t,e,n,s,r){const o=new Wt(0);let a=s===!0?0:1,l,c,d=null,f=0,h=null;function u(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){const M=y.backgroundBlurriness>0;b=t.get(b,M)}return b}function _(y){let b=!1;const M=u(y);M===null?g(o,a):M&&M.isColor&&(g(M,1),b=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,b){const M=u(b);M&&(M.isCubeTexture||M.mapping===yo)?(c===void 0&&(c=new cn(new X(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:hs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kh),c.material.toneMapped=de.getTransfer(M.colorSpace)!==ye,(d!==M||f!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,f=M.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new cn(new rr(2,2),new dn({name:"BackgroundMaterial",uniforms:hs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=de.getTransfer(M.colorSpace)!==ye,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,f=M.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,b){y.getRGB(Ur,qh(i)),e.buffers.color.setClear(Ur.r,Ur.g,Ur.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:_,addToRenderList:v,dispose:m}}function cg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(O,k,V,B,H){let $=!1;const K=f(O,B,V,k);r!==K&&(r=K,c(r.object)),$=u(O,B,V,H),$&&_(O,B,V,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(O,k,V,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function d(O){return i.deleteVertexArray(O)}function f(O,k,V,B){const H=B.wireframe===!0;let $=n[k.id];$===void 0&&($={},n[k.id]=$);const K=O.isInstancedMesh===!0?O.id:0;let dt=$[K];dt===void 0&&(dt={},$[K]=dt);let J=dt[V.id];J===void 0&&(J={},dt[V.id]=J);let ot=J[H];return ot===void 0&&(ot=h(l()),J[H]=ot),ot}function h(O){const k=[],V=[],B=[];for(let H=0;H<e;H++)k[H]=0,V[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:B,object:O,attributes:{},index:null}}function u(O,k,V,B){const H=r.attributes,$=k.attributes;let K=0;const dt=V.getAttributes();for(const J in dt)if(dt[J].location>=0){const at=H[J];let Ot=$[J];if(Ot===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(Ot=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(Ot=O.instanceColor)),at===void 0||at.attribute!==Ot||Ot&&at.data!==Ot.data)return!0;K++}return r.attributesNum!==K||r.index!==B}function _(O,k,V,B){const H={},$=k.attributes;let K=0;const dt=V.getAttributes();for(const J in dt)if(dt[J].location>=0){let at=$[J];at===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(at=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(at=O.instanceColor));const Ot={};Ot.attribute=at,at&&at.data&&(Ot.data=at.data),H[J]=Ot,K++}r.attributes=H,r.attributesNum=K,r.index=B}function v(){const O=r.newAttributes;for(let k=0,V=O.length;k<V;k++)O[k]=0}function g(O){m(O,0)}function m(O,k){const V=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;V[O]=1,B[O]===0&&(i.enableVertexAttribArray(O),B[O]=1),H[O]!==k&&(i.vertexAttribDivisor(O,k),H[O]=k)}function y(){const O=r.newAttributes,k=r.enabledAttributes;for(let V=0,B=k.length;V<B;V++)k[V]!==O[V]&&(i.disableVertexAttribArray(V),k[V]=0)}function b(O,k,V,B,H,$,K){K===!0?i.vertexAttribIPointer(O,k,V,H,$):i.vertexAttribPointer(O,k,V,B,H,$)}function M(O,k,V,B){v();const H=B.attributes,$=V.getAttributes(),K=k.defaultAttributeValues;for(const dt in $){const J=$[dt];if(J.location>=0){let ot=H[dt];if(ot===void 0&&(dt==="instanceMatrix"&&O.instanceMatrix&&(ot=O.instanceMatrix),dt==="instanceColor"&&O.instanceColor&&(ot=O.instanceColor)),ot!==void 0){const at=ot.normalized,Ot=ot.itemSize,Ut=t.get(ot);if(Ut===void 0)continue;const ee=Ut.buffer,ie=Ut.type,ae=Ut.bytesPerElement,Q=ie===i.INT||ie===i.UNSIGNED_INT||ot.gpuType===Bl;if(ot.isInterleavedBufferAttribute){const et=ot.data,Et=et.stride,Xt=ot.offset;if(et.isInstancedInterleavedBuffer){for(let Dt=0;Dt<J.locationSize;Dt++)m(J.location+Dt,et.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Dt=0;Dt<J.locationSize;Dt++)g(J.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Dt=0;Dt<J.locationSize;Dt++)b(J.location+Dt,Ot/J.locationSize,ie,at,Et*ae,(Xt+Ot/J.locationSize*Dt)*ae,Q)}else{if(ot.isInstancedBufferAttribute){for(let et=0;et<J.locationSize;et++)m(J.location+et,ot.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let et=0;et<J.locationSize;et++)g(J.location+et);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let et=0;et<J.locationSize;et++)b(J.location+et,Ot/J.locationSize,ie,at,Ot*ae,Ot/J.locationSize*et*ae,Q)}}else if(K!==void 0){const at=K[dt];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(J.location,at);break;case 3:i.vertexAttrib3fv(J.location,at);break;case 4:i.vertexAttrib4fv(J.location,at);break;default:i.vertexAttrib1fv(J.location,at)}}}}y()}function T(){A();for(const O in n){const k=n[O];for(const V in k){const B=k[V];for(const H in B){const $=B[H];for(const K in $)d($[K].object),delete $[K];delete B[H]}}delete n[O]}}function E(O){if(n[O.id]===void 0)return;const k=n[O.id];for(const V in k){const B=k[V];for(const H in B){const $=B[H];for(const K in $)d($[K].object),delete $[K];delete B[H]}}delete n[O.id]}function I(O){for(const k in n){const V=n[k];for(const B in V){const H=V[B];if(H[O.id]===void 0)continue;const $=H[O.id];for(const K in $)d($[K].object),delete $[K];delete H[O.id]}}}function S(O){for(const k in n){const V=n[k],B=O.isInstancedMesh===!0?O.id:0,H=V[B];if(H!==void 0){for(const $ in H){const K=H[$];for(const dt in K)d(K[dt].object),delete K[dt];delete H[$]}delete V[B],Object.keys(V).length===0&&delete n[k]}}}function A(){D(),o=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function dg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function a(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let u=0;u<d;u++)h+=c[u];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Tn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const S=I===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==ln&&I!==bn&&!S&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(Qt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:E}}function ug(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new di,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const u=f.length!==0||h||n!==0||s;return s=h,n=f.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=d(f,h,0)},this.setState=function(f,h,u){const _=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||_===null||_.length===0||r&&!g)r?d(null):c();else{const y=r?0:n,b=y*4;let M=m.clippingState||null;l.value=M,M=d(_,h,b,u);for(let T=0;T!==b;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,h,u,_){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,_!==!0||g===null){const m=u+v*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,M=u;b!==v;++b,M+=4)o.copy(f[b]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}const rs=4,fg=6,pg=20,mg=256,Ps=new tc,Yc=new Wt;let sa=null,ra=0,oa=0,aa=!1;const gg=new U,wi=new U;class $c{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=gg}=r;sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(sa,ra,oa),this._renderer.xr.enabled=aa,t.scissorTest=!1,ji(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Di||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Bn,format:Tn,colorSpace:co,depthBuffer:!1},s=Kc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kc(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=_g(r)),this._blurMaterial=xg(r,t,e),this._ggxMaterial=vg(r,t,e)}return s}_compileMaterial(t){const e=new cn(new Ne,t);this._renderer.compile(e,Ps)}_sceneToCubeUV(t,e,n,s,r){const l=new wn(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(Yc),f.toneMapping=Fn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new cn(new X,new fo({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,g=v.material;let m=!1;const y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,m=!0):(g.color.copy(Yc),m=!0);for(let b=0;b<6;b++){const M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[b]));const T=this._cubeSize;ji(s,M*T,b>2?T:0,T,T),f.setRenderTarget(s),m&&f.render(v,l),f.render(t,l)}f.toneMapping=u,f.autoClear=h,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Di||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ji(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ps)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const l=o.uniforms,c=n/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-d*d),h=c*1.25,u=f*h,{_lodMax:_}=this,v=this._sizeLods[n],g=3*v*(n>_-rs?n-_+rs:0),m=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=_-e,ji(r,g,m,3*v,2*v),s.setRenderTarget(r),s.render(a,Ps),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-n,ji(t,g,m,3*v,2*v),s.setRenderTarget(t),s.render(a,Ps)}_blur(t,e,n,s){const r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,o),this._blurPass(r,t,n,n,o)}_blurPass(t,e,n,s,r){const o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;const d=this._sizeLods[s],f=3*d*(s>this._lodMax-rs?s-this._lodMax+rs:0),h=4*(this._cubeSize-d);ji(e,f,h,3*d,2*d),o.setRenderTarget(e),o.render(l,Ps)}}function _g(i){const t=[],e=[];let n=i;const s=i-rs+1+fg;for(let r=0;r<s;r++){const o=Math.pow(2,n);t.push(o);const a=1/(o-2),l=-a,c=1+a,d=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,h=6,u=3,_=new Float32Array(u*h*f),v=new Float32Array(u*h*f);for(let m=0;m<f;m++){const y=m%3*2/3-1,b=m>2?0:-1,M=[y,b,0,y+2/3,b,0,y+2/3,b+1,0,y,b,0,y+2/3,b+1,0,y,b+1,0];_.set(M,u*h*m);for(let T=0;T<h;T++){const E=d[T*2]*2-1,I=d[T*2+1]*2-1;m===0?wi.set(1,I,E):m===1?wi.set(-E,1,-I):m===2?wi.set(-E,I,1):m===3?wi.set(-1,I,-E):m===4?wi.set(-E,-1,I):wi.set(E,I,-1),wi.toArray(v,(m*h+T)*u)}}const g=new Ne;g.setAttribute("position",new Ve(_,u)),g.setAttribute("outputDirection",new Ve(v,u)),e.push(new cn(g,null)),n>rs&&n--}return{lodMeshes:e,sizeLods:t}}function Kc(i,t,e){const n=new An(i,t,e);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ji(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function vg(i,t,e){return new dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:mg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function xg(i,t,e){return new dn({name:"SphericalGaussianBlur",defines:{SAMPLES:pg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:wo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Zc(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Jc(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function wo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Zh extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new X(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Kn});r.uniforms.tEquirect.value=e;const o=new cn(s,r),a=e.minFilter;return e.minFilter===Ri&&(e.minFilter=Ge),new w0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}function Mg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?o(h):r(h)}function r(h){if(h&&h.isTexture){const u=h.mapping;if(u===Ro||u===Co)if(t.has(h)){const _=t.get(h).texture;return a(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const v=new Zh(_.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){const u=h.mapping,_=u===Ro||u===Co,v=u===Di||u===cs;if(_||v){let g=e.get(h);const m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new $c(i)),g=_?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{const y=h.image;return _&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new $c(i)),g=_?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function a(h,u){return u===Ro?h.mapping=Di:u===Co&&(h.mapping=cs),h}function l(h){let u=0;const _=6;for(let v=0;v<_;v++)h[v]!==void 0&&u++;return u===_}function c(h){const u=h.target;u.removeEventListener("dispose",c);const _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function d(h){const u=h.target;u.removeEventListener("dispose",d);const _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Sg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&as("WebGLRenderer: "+n+" extension not supported."),s}}}function yg(i,t,e,n){const s={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const _ in h.attributes)t.remove(h.attributes[_]);h.removeEventListener("dispose",o),delete s[h.id];const u=r.get(h);u&&(t.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const u in h)t.update(h[u],i.ARRAY_BUFFER)}function c(f){const h=[],u=f.index,_=f.attributes.position;let v=0;if(_===void 0)return;if(u!==null){const y=u.array;v=u.version;for(let b=0,M=y.length;b<M;b+=3){const T=y[b+0],E=y[b+1],I=y[b+2];h.push(T,E,E,I,I,T)}}else{const y=_.array;v=_.version;for(let b=0,M=y.length/3-1;b<M;b+=3){const T=b+0,E=b+1,I=b+2;h.push(T,E,E,I,I,T)}}const g=new(_.count>=65535?Nh:Dh)(h,1);g.version=v;const m=r.get(f);m&&t.remove(m),r.set(f,g)}function d(f){const h=r.get(f);if(h){const u=f.index;u!==null&&h.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:d}}function wg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),e.update(h,n,1)}function c(f,h,u){u!==0&&(i.drawElementsInstanced(n,h,r,f*o,u),e.update(h,n,u))}function d(f,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Eg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:_e("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bg(i,t,e){const n=new WeakMap,s=new Ae;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let A=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();const u=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let b=0;u===!0&&(b=1),_===!0&&(b=2),v===!0&&(b=3);let M=a.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const E=new Float32Array(M*T*4*f),I=new Ph(E,M,T,f);I.type=bn,I.needsUpdate=!0;const S=b*4;for(let D=0;D<f;D++){const O=g[D],k=m[D],V=y[D],B=M*T*4*D;for(let H=0;H<O.count;H++){const $=H*S;u===!0&&(s.fromBufferAttribute(O,H),E[B+$+0]=s.x,E[B+$+1]=s.y,E[B+$+2]=s.z,E[B+$+3]=0),_===!0&&(s.fromBufferAttribute(k,H),E[B+$+4]=s.x,E[B+$+5]=s.y,E[B+$+6]=s.z,E[B+$+7]=0),v===!0&&(s.fromBufferAttribute(V,H),E[B+$+8]=s.x,E[B+$+9]=s.y,E[B+$+10]=s.z,E[B+$+11]=V.itemSize===4?s.w:1)}}h={count:f,texture:I,size:new Mt(M,T)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];const _=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Tg(i,t,e,n,s){let r=new WeakMap;function o(c){const d=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return h}function a(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}const Ag={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[vh]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[Sh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function Rg(i,t,e,n,s,r){const o=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const c=new Ne;c.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new fe([0,2,0,0,2,0],2));const d=new g0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new cn(c,d),h=new tc(-1,1,1,-1,0,1);let u=null,_=null,v=!1,g,m=null,y=[],b=!1;this.setSize=function(M,T){o.setSize(M,T),a!==null&&a.setSize(M,T),l!==null&&l.setSize(M,T);for(let E=0;E<y.length;E++){const I=y[E];I.setSize&&I.setSize(M,T)}},this.setEffects=function(M){y=M,b=y.length>0&&y[0].isRenderPass===!0;const T=o.width,E=o.height;y.length>0&&a===null&&(a=new An(T,E,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new An(T,E,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<y.length;I++){const S=y[I];S.setSize&&S.setSize(T,E)}},this.begin=function(M,T){if(v||M.toneMapping===Fn&&y.length===0)return!1;if(m=T,T!==null){const E=T.width,I=T.height;(o.width!==E||o.height!==I)&&this.setSize(E,I)}return b===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Fn,!0},this.hasRenderPass=function(){return b},this.end=function(M,T){M.toneMapping=g,v=!0;let E=o,I=a;for(let S=0;S<y.length;S++){const A=y[S];A.enabled!==!1&&(A.render(M,I,E,T),A.needsSwap!==!1&&(E=I,I=I===a?l:a))}if(u!==M.outputColorSpace||_!==M.toneMapping){u=M.outputColorSpace,_=M.toneMapping,d.defines={},de.getTransfer(u)===ye&&(d.defines.SRGB_TRANSFER="");const S=Ag[_];S&&(d.defines[S]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,M.setRenderTarget(m),M.render(f,h),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const Jh=new Ye,Dl=new Js(1,1),Qh=new Ph,jh=new hf,tu=new Fh,Qc=[],jc=[],td=new Float32Array(16),ed=new Float32Array(9),nd=new Float32Array(4);function gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Qc[s];if(r===void 0&&(r=new Float32Array(s),Qc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eo(i,t){let e=jc[t];e===void 0&&(e=new Int32Array(t),jc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function Dg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;nd.set(n),i.uniformMatrix2fv(this.addr,!1,nd),Oe(e,n)}}function Ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),Oe(e,n)}}function Ug(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;td.set(n),i.uniformMatrix4fv(this.addr,!1,td),Oe(e,n)}}function Fg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function kg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Wg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dl.compareFunction=e.isReversedDepthBuffer()?ql:Xl,r=Dl):r=Jh,e.setTexture2D(t||r,s)}function Xg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jh,s)}function qg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tu,s)}function Yg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qh,s)}function $g(i){switch(i){case 5126:return Cg;case 35664:return Pg;case 35665:return Lg;case 35666:return Ig;case 35674:return Dg;case 35675:return Ng;case 35676:return Ug;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Gg;case 36295:return Hg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Kg(i,t){i.uniform1fv(this.addr,t)}function Zg(i,t){const e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function Jg(i,t){const e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function Qg(i,t){const e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function jg(i,t){const e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function t_(i,t){const e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function e_(i,t){const e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function n_(i,t){i.uniform1iv(this.addr,t)}function i_(i,t){i.uniform2iv(this.addr,t)}function s_(i,t){i.uniform3iv(this.addr,t)}function r_(i,t){i.uniform4iv(this.addr,t)}function o_(i,t){i.uniform1uiv(this.addr,t)}function a_(i,t){i.uniform2uiv(this.addr,t)}function l_(i,t){i.uniform3uiv(this.addr,t)}function c_(i,t){i.uniform4uiv(this.addr,t)}function d_(i,t,e){const n=this.cache,s=t.length,r=Eo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Dl:o=Jh;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function h_(i,t,e){const n=this.cache,s=t.length,r=Eo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jh,r[o])}function u_(i,t,e){const n=this.cache,s=t.length,r=Eo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tu,r[o])}function f_(i,t,e){const n=this.cache,s=t.length,r=Eo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qh,r[o])}function p_(i){switch(i){case 5126:return Kg;case 35664:return Zg;case 35665:return Jg;case 35666:return Qg;case 35674:return jg;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return f_}}class m_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$g(e.type)}}class g_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p_(e.type)}}class __{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const la=/(\w+)(\])?(\[|\.)?/g;function id(i,t){i.seq.push(t),i.map[t.id]=t}function v_(i,t,e){const n=i.name,s=n.length;for(la.lastIndex=0;;){const r=la.exec(n),o=la.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){id(e,c===void 0?new m_(a,i,t):new g_(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new __(a),id(e,f)),e=f}}}class ro{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);v_(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function sd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const x_=37297;let M_=0;function S_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const rd=new te;function y_(i){de._getMatrix(rd,de.workingColorSpace,i);const t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case ho:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function od(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+S_(i.getShaderSource(t),a)}else return r}function w_(i,t){const e=y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const E_={[mh]:"Linear",[gh]:"Reinhard",[_h]:"Cineon",[vh]:"ACESFilmic",[Mh]:"AgX",[Sh]:"Neutral",[xh]:"Custom"};function b_(i,t){const e=E_[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fr=new U;function T_(){de.getLuminanceCoefficients(Fr);const i=Fr.x.toFixed(4),t=Fr.y.toFixed(4),e=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function R_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Gs(i){return i!==""}function ad(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(P_,I_)}const L_=new Map;function I_(i,t){let e=ne[t];if(e===void 0){const n=L_.get(t);if(n!==void 0)e=ne[n],Qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Nl(e)}const D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(D_,N_)}function N_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const U_={[to]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function F_(i){return U_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const O_={[Di]:"ENVMAP_TYPE_CUBE",[cs]:"ENVMAP_TYPE_CUBE",[yo]:"ENVMAP_TYPE_CUBE_UV"};function B_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":O_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const z_={[cs]:"ENVMAP_MODE_REFRACTION"};function k_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":z_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const G_={[ph]:"ENVMAP_BLENDING_MULTIPLY",[Gu]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function H_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":G_[i.combine]||"ENVMAP_BLENDING_NONE"}function V_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function W_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=F_(e),c=B_(e),d=k_(e),f=H_(e),h=V_(e),u=A_(e),_=R_(r),v=s.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gs).join(`
`),m.length>0&&(m+=`
`)):(g=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),m=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Fn?b_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,w_("linearToOutputTexel",e.outputColorSpace),T_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),o=Nl(o),o=ad(o,e),o=ld(o,e),a=Nl(a),a=ad(a,e),a=ld(a,e),o=cd(o),a=cd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=y+g+o,M=y+m+a,T=sd(s,s.VERTEX_SHADER,b),E=sd(s,s.FRAGMENT_SHADER,M);s.attachShader(v,T),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(O){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(E)||"",H=k.trim(),$=V.trim(),K=B.trim();let dt=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(dt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,E);else{const ot=od(s,T,"vertex"),at=od(s,E,"fragment");_e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+H+`
`+ot+`
`+at)}else H!==""?Qt("WebGLProgram: Program Info Log:",H):($===""||K==="")&&(J=!1);J&&(O.diagnostics={runnable:dt,programLog:H,vertexShader:{log:$,prefix:g},fragmentShader:{log:K,prefix:m}})}s.deleteShader(T),s.deleteShader(E),S=new ro(s,v),A=C_(s,v)}let S;this.getUniforms=function(){return S===void 0&&I(this),S};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(v,x_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}let X_=0;class q_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Y_(t),e.set(t,n)),n}}class Y_{constructor(t){this.id=X_++,this.code=t,this.usedTimes=0}}function $_(i){return i===Ni||i===ao||i===lo}function K_(i,t,e,n,s,r){const o=new Lh,a=new q_,l=new Set,c=[],d=new Map,f=n.logarithmicDepthBuffer;let h=n.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function v(S,A,D,O,k,V){const B=O.fog,H=k.geometry,$=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,K=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,dt=t.get(S.envMap||$,K),J=dt&&dt.mapping===yo?dt.image.height:null,ot=u[S.type];S.precision!==null&&(h=n.getMaxPrecision(S.precision),h!==S.precision&&Qt("WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));const at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ot=at!==void 0?at.length:0;let Ut=0;H.morphAttributes.position!==void 0&&(Ut=1),H.morphAttributes.normal!==void 0&&(Ut=2),H.morphAttributes.color!==void 0&&(Ut=3);let ee,ie,ae,Q;if(ot){const Se=Dn[ot];ee=Se.vertexShader,ie=Se.fragmentShader}else{ee=S.vertexShader,ie=S.fragmentShader;const Se=a.getVertexShaderStage(S),me=a.getFragmentShaderStage(S);a.update(S,Se,me),ae=Se.id,Q=me.id}const et=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Xt=k.isInstancedMesh===!0,Dt=k.isBatchedMesh===!0,Yt=!!S.map,Me=!!S.matcap,it=!!dt,ut=!!S.aoMap,gt=!!S.lightMap,mt=!!S.bumpMap&&S.wireframe===!1,St=!!S.normalMap,Vt=!!S.displacementMap,Gt=!!S.emissiveMap,$t=!!S.metalnessMap,Kt=!!S.roughnessMap,F=S.anisotropy>0,pe=S.clearcoat>0,se=S.dispersion>0,R=S.retroreflectivity>0,x=S.iridescence>0,G=S.sheen>0,W=S.transmission>0,Z=F&&!!S.anisotropyMap,vt=pe&&!!S.clearcoatMap,yt=pe&&!!S.clearcoatNormalMap,j=pe&&!!S.clearcoatRoughnessMap,st=x&&!!S.iridescenceMap,Rt=x&&!!S.iridescenceThicknessMap,kt=G&&!!S.sheenColorMap,Ct=G&&!!S.sheenRoughnessMap,bt=!!S.specularMap,Pt=!!S.specularColorMap,Tt=!!S.specularIntensityMap,Jt=W&&!!S.transmissionMap,z=W&&!!S.thicknessMap,At=!!S.gradientMap,tt=!!S.alphaMap,xt=S.alphaTest>0,It=!!S.alphaHash,lt=!!S.extensions;let zt=Fn;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(zt=i.toneMapping);const Bt={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:ee,fragmentShader:ie,defines:S.defines,customVertexShaderID:ae,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Dt,batchingColor:Dt&&k._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&k.instanceColor!==null,instancingMorph:Xt&&k.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Yt,matcap:Me,envMap:it,envMapMode:it&&dt.mapping,envMapCubeUVHeight:J,aoMap:ut,lightMap:gt,bumpMap:mt,normalMap:St,displacementMap:Vt,emissiveMap:Gt,normalMapObjectSpace:St&&S.normalMapType===Xu,normalMapTangentSpace:St&&S.normalMapType===Rl,packedNormalMap:St&&S.normalMapType===Rl&&$_(S.normalMap.format),metalnessMap:$t,roughnessMap:Kt,anisotropy:F,anisotropyMap:Z,clearcoat:pe,clearcoatMap:vt,clearcoatNormalMap:yt,clearcoatRoughnessMap:j,dispersion:se,retroreflection:R,iridescence:x,iridescenceMap:st,iridescenceThicknessMap:Rt,sheen:G,sheenColorMap:kt,sheenRoughnessMap:Ct,specularMap:bt,specularColorMap:Pt,specularIntensityMap:Tt,transmission:W,transmissionMap:Jt,thicknessMap:z,gradientMap:At,opaque:S.transparent===!1&&S.blending===Pi&&S.alphaToCoverage===!1,alphaMap:tt,alphaTest:xt,alphaHash:It,combine:S.combine,mapUv:Yt&&_(S.map.channel),aoMapUv:ut&&_(S.aoMap.channel),lightMapUv:gt&&_(S.lightMap.channel),bumpMapUv:mt&&_(S.bumpMap.channel),normalMapUv:St&&_(S.normalMap.channel),displacementMapUv:Vt&&_(S.displacementMap.channel),emissiveMapUv:Gt&&_(S.emissiveMap.channel),metalnessMapUv:$t&&_(S.metalnessMap.channel),roughnessMapUv:Kt&&_(S.roughnessMap.channel),anisotropyMapUv:Z&&_(S.anisotropyMap.channel),clearcoatMapUv:vt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:yt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&_(S.sheenRoughnessMap.channel),specularMapUv:bt&&_(S.specularMap.channel),specularColorMapUv:Pt&&_(S.specularColorMap.channel),specularIntensityMapUv:Tt&&_(S.specularIntensityMap.channel),transmissionMapUv:Jt&&_(S.transmissionMap.channel),thicknessMapUv:z&&_(S.thicknessMap.channel),alphaMapUv:tt&&_(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(St||F),vertexNormals:!!H.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(Yt||tt),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||H.attributes.normal===void 0&&St===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Et,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ot,morphTextureStride:Ut,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:Yt&&S.map.isVideoTexture===!0&&de.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:Gt&&S.emissiveMap.isVideoTexture===!0&&de.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===an,flipSided:S.side===je,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:lt&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&S.extensions.multiDraw===!0||Dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function g(S){const A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)A.push(D),A.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(m(A,S),y(A,S),A.push(i.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function m(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapCubeUVHeight),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.morphAttributeCount),S.push(A.numSunLights),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numSunLightShadows),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function y(S,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),S.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),S.push(o.mask)}function b(S){const A=u[S.type];let D;if(A){const O=Dn[A];D=f0.clone(O.uniforms)}else D=S.uniforms;return D}function M(S,A){let D=d.get(A);return D!==void 0?++D.usedTimes:(D=new W_(i,A,S,s),c.push(D),d.set(A,D)),D}function T(S){if(--S.usedTimes===0){const A=c.indexOf(S);c[A]=c[c.length-1],c.pop(),d.delete(S.cacheKey),S.destroy()}}function E(S){a.remove(S)}function I(){a.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:b,acquireProgram:M,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:I}}function Z_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function J_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function hd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ud(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function a(h,u,_,v,g,m){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:u,material:_,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},i[t]=y):(y.id=h.id,y.object=h,y.geometry=u,y.material=_,y.materialVariant=o(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=g,y.group=m),t++,y}function l(h,u,_,v,g,m,y){y.reversedDepth===!0&&(g=-g);const b=a(h,u,_,v,g,m);_.transmission>0?n.push(b):_.transparent===!0?s.push(b):e.push(b)}function c(h,u,_,v,g,m){const y=a(h,u,_,v,g,m);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):e.unshift(y)}function d(h,u){e.length>1&&e.sort(h||J_),n.length>1&&n.sort(u||hd),s.length>1&&s.sort(u||hd)}function f(){for(let h=t,u=i.length;h<u;h++){const _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function Q_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ud,i.set(n,[o])):s>=r.length?(o=new ud,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function j_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Wt};break;case"SpotLight":e={position:new U,direction:new U,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function tv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ev=0;function nv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function iv(i){const t=new j_,e=tv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,r=new he,o=new he;function a(c){let d=0,f=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let u=0,_=0,v=0,g=0,m=0,y=0,b=0,M=0,T=0,E=0,I=0,S=0,A=0,D=0;c.sort(nv);for(let k=0,V=c.length;k<V;k++){const B=c[k],H=B.color,$=B.intensity,K=B.distance;let dt=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Ni?dt=B.shadow.map.texture:dt=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)d+=H.r*$,f+=H.g*$,h+=H.b*$;else if(B.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(B.sh.coefficients[J],$);D++}else if(B.isSunLight){const J=t.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ot=B.shadow,at=e.get(B);at.shadowIntensity=ot.intensity,at.shadowBias=ot.bias,at.shadowNormalBias=ot.normalBias,at.shadowRadius=ot.radius,at.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),n.sunShadow[_]=at,n.sunShadowMap[_]=dt;const Ot=ot.getViewportCount();for(let Ut=0;Ut<Ot;Ut++)n.sunShadowMatrix[v+Ut]=ot.getMatrix(Ut),n.sunShadowCascade[v+Ut]=ot._cascadeData[Ut];v+=Ot,_++}n.sun[u]=J,u++}else if(B.isDirectionalLight){const J=t.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ot=B.shadow,at=e.get(B);at.shadowIntensity=ot.intensity,at.shadowBias=ot.bias,at.shadowNormalBias=ot.normalBias,at.shadowRadius=ot.radius,at.shadowMapSize=ot.mapSize,n.directionalShadow[g]=at,n.directionalShadowMap[g]=dt,n.directionalShadowMatrix[g]=B.shadow.matrix,T++}n.directional[g]=J,g++}else if(B.isSpotLight){const J=t.get(B);J.position.setFromMatrixPosition(B.matrixWorld),J.color.copy(H).multiplyScalar($),J.distance=K,J.coneCos=Math.cos(B.angle),J.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),J.decay=B.decay,n.spot[y]=J;const ot=B.shadow;if(B.map&&(n.spotLightMap[S]=B.map,S++,ot.updateMatrices(B),B.castShadow&&A++),n.spotLightMatrix[y]=ot.matrix,B.castShadow){const at=e.get(B);at.shadowIntensity=ot.intensity,at.shadowBias=ot.bias,at.shadowNormalBias=ot.normalBias,at.shadowRadius=ot.radius,at.shadowMapSize=ot.mapSize,n.spotShadow[y]=at,n.spotShadowMap[y]=dt,I++}y++}else if(B.isRectAreaLight){const J=t.get(B);J.color.copy(H).multiplyScalar($),J.halfWidth.set(B.width*.5,0,0),J.halfHeight.set(0,B.height*.5,0),n.rectArea[b]=J,b++}else if(B.isPointLight){const J=t.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),J.distance=B.distance,J.decay=B.decay,B.castShadow){const ot=B.shadow,at=e.get(B);at.shadowIntensity=ot.intensity,at.shadowBias=ot.bias,at.shadowNormalBias=ot.normalBias,at.shadowRadius=ot.radius,at.shadowMapSize=ot.mapSize,at.shadowCameraNear=ot.camera.near,at.shadowCameraFar=ot.camera.far,n.pointShadow[m]=at,n.pointShadowMap[m]=dt,n.pointShadowMatrix[m]=B.shadow.matrix,E++}n.point[m]=J,m++}else if(B.isHemisphereLight){const J=t.get(B);J.skyColor.copy(B.color).multiplyScalar($),J.groundColor.copy(B.groundColor).multiplyScalar($),n.hemi[M]=J,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=h;const O=n.hash;(O.sunLength!==u||O.directionalLength!==g||O.pointLength!==m||O.spotLength!==y||O.rectAreaLength!==b||O.hemiLength!==M||O.numSunShadows!==_||O.numDirectionalShadows!==T||O.numPointShadows!==E||O.numSpotShadows!==I||O.numSpotMaps!==S||O.numLightProbes!==D)&&(n.sun.length=u,n.directional.length=g,n.spot.length=y,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=D,O.sunLength=u,O.directionalLength=g,O.pointLength=m,O.spotLength=y,O.rectAreaLength=b,O.hemiLength=M,O.numSunShadows=_,O.numDirectionalShadows=T,O.numPointShadows=E,O.numSpotShadows=I,O.numSpotMaps=S,O.numLightProbes=D,n.version=ev++)}function l(c,d){let f=0,h=0,u=0,_=0,v=0,g=0;const m=d.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){const M=c[y];if(M.isSunLight){const T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),f++}else if(M.isDirectionalLight){const T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),h++}else if(M.isSpotLight){const T=n.spot[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),_++}else if(M.isRectAreaLight){const T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const T=n.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function fd(i){const t=new iv(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function d(h){t.setupView(e,h)}const f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:d,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function sv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new fd(i),t.set(s,[a])):r>=o.length?(a=new fd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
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
}`,av=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],lv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],pd=new he,Ls=new U,ca=new U;function cv(i,t,e){let n=new $l;const s=new Mt,r=new Mt,o=new Ae,a=new v0,l=new x0,c={},d=e.maxTextureSize,f={[Ii]:je,[je]:Ii,[an]:an},h=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:rv,fragmentShader:ov}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const _=new Ne;_.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new cn(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let m=this.type;this.render=function(E,I,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===yu&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);const A=i.getRenderTarget(),D=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Kn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const V=m!==this.type;V&&I.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=E.length;B<H;B++){const $=E[B],K=$.shadow;if(K===void 0){Qt("WebGLShadowMap:",$,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);const dt=K.getFrameExtents();s.multiply(dt),r.copy(K.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/dt.x),s.x=r.x*dt.x,K.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/dt.y),s.y=r.y*dt.y,K.mapSize.y=r.y));const J=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=J,K.map===null||V===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===zs){if($.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new An(s.x,s.y,{format:Ni,type:Bn,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),K.map.texture.name=$.name+".shadowMap",K.map.depthTexture=new Js(s.x,s.y,bn),K.map.depthTexture.name=$.name+".shadowMapDepth",K.map.depthTexture.format=Jn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=ke,K.map.depthTexture.magFilter=ke}else $.isPointLight?(K.map=new Zh(s.x),K.map.depthTexture=new Lf(s.x,On)):(K.map=new An(s.x,s.y),K.map.depthTexture=new Js(s.x,s.y,On)),K.map.depthTexture.name=$.name+".shadowMap",K.map.depthTexture.format=Jn,this.type===to?(K.map.depthTexture.compareFunction=J?ql:Xl,K.map.depthTexture.minFilter=Ge,K.map.depthTexture.magFilter=Ge):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=ke,K.map.depthTexture.magFilter=ke);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);const ot=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();$.isPointLight!==!0&&K.updateMatrices($,S);for(let at=0;at<ot;at++){const Ot=K.getCamera(at);if($.isPointLight){const Ut=K.camera,ee=K.matrix,ie=$.distance||Ut.far;ie!==Ut.far&&(Ut.far=ie,Ut.updateProjectionMatrix()),Ls.setFromMatrixPosition($.matrixWorld),Ut.position.copy(Ls),ca.copy(Ut.position),ca.add(av[at]),Ut.up.copy(lv[at]),Ut.lookAt(ca),Ut.updateMatrixWorld(),ee.makeTranslation(-Ls.x,-Ls.y,-Ls.z),pd.multiplyMatrices(Ut.projectionMatrix,Ut.matrixWorldInverse),K._frustum.setFromProjectionMatrix(pd,Ut.coordinateSystem,Ut.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,at),i.clear();else{at===0&&(i.setRenderTarget(K.map),i.clear());const Ut=K.getViewport(at);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),k.viewport(o)}n=K.getFrustum(at),M(I,S,Ot,$,this.type)}K.isPointLightShadow!==!0&&this.type===zs&&y(K,S),K.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,D,O)};function y(E,I){const S=t.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new An(s.x,s.y,{format:Ni,type:Bn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,S,h,v,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,S,u,v,null)}function b(E,I,S,A){let D=null;const O=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)D=O;else if(D=S.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const k=D.uuid,V=I.uuid;let B=c[k];B===void 0&&(B={},c[k]=B);let H=B[V];H===void 0&&(H=D.clone(),B[V]=H,I.addEventListener("dispose",T)),D=H}if(D.visible=I.visible,D.wireframe=I.wireframe,A===zs?D.side=I.shadowSide!==null?I.shadowSide:I.side:D.side=I.shadowSide!==null?I.shadowSide:f[I.side],D.alphaMap=I.alphaMap,D.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,D.map=I.map,D.clipShadows=I.clipShadows,D.clippingPlanes=I.clippingPlanes,D.clipIntersection=I.clipIntersection,D.displacementMap=I.displacementMap,D.displacementScale=I.displacementScale,D.displacementBias=I.displacementBias,D.wireframeLinewidth=I.wireframeLinewidth,D.linewidth=I.linewidth,S.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const k=i.properties.get(D);k.light=S}return D}function M(E,I,S,A,D){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===zs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const V=t.update(E),B=E.material;if(Array.isArray(B)){const H=V.groups;for(let $=0,K=H.length;$<K;$++){const dt=H[$],J=B[dt.materialIndex];if(J&&J.visible){const ot=b(E,J,A,D);E.onBeforeShadow(i,E,I,S,V,ot,dt),i.renderBufferDirect(S,null,V,ot,E,dt),E.onAfterShadow(i,E,I,S,V,ot,dt)}}}else if(B.visible){const H=b(E,B,A,D);E.onBeforeShadow(i,E,I,S,V,H,null),i.renderBufferDirect(S,null,V,H,E,null),E.onAfterShadow(i,E,I,S,V,H,null)}}const k=E.children;for(let V=0,B=k.length;V<B;V++)M(k[V],I,S,A,D)}function T(E){E.target.removeEventListener("dispose",T);for(const S in c){const A=c[S],D=E.target.uuid;D in A&&(A[D].dispose(),delete A[D])}}}function dv(i,t){function e(){let z=!1;const At=new Ae;let tt=null;const xt=new Ae(0,0,0,0);return{setMask:function(It){tt!==It&&!z&&(i.colorMask(It,It,It,It),tt=It)},setLocked:function(It){z=It},setClear:function(It,lt,zt,Bt,Se){Se===!0&&(It*=Bt,lt*=Bt,zt*=Bt),At.set(It,lt,zt,Bt),xt.equals(At)===!1&&(i.clearColor(It,lt,zt,Bt),xt.copy(At))},reset:function(){z=!1,tt=null,xt.set(-1,0,0,0)}}}function n(){let z=!1,At=!1,tt=null,xt=null,It=null;return{setReversed:function(lt){if(At!==lt){const zt=t.get("EXT_clip_control");lt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),At=lt;const Bt=It;It=null,this.setClear(Bt)}},getReversed:function(){return At},setTest:function(lt){lt?et(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(lt){tt!==lt&&!z&&(i.depthMask(lt),tt=lt)},setFunc:function(lt){if(At&&(lt=sf[lt]),xt!==lt){switch(lt){case Va:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=lt}},setLocked:function(lt){z=lt},setClear:function(lt){It!==lt&&(It=lt,At&&(lt=1-lt),i.clearDepth(lt))},reset:function(){z=!1,tt=null,xt=null,It=null,At=!1}}}function s(){let z=!1,At=null,tt=null,xt=null,It=null,lt=null,zt=null,Bt=null,Se=null;return{setTest:function(me){z||(me?et(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(me){At!==me&&!z&&(i.stencilMask(me),At=me)},setFunc:function(me,Ke,tn){(tt!==me||xt!==Ke||It!==tn)&&(i.stencilFunc(me,Ke,tn),tt=me,xt=Ke,It=tn)},setOp:function(me,Ke,tn){(lt!==me||zt!==Ke||Bt!==tn)&&(i.stencilOp(me,Ke,tn),lt=me,zt=Ke,Bt=tn)},setLocked:function(me){z=me},setClear:function(me){Se!==me&&(i.clearStencil(me),Se=me)},reset:function(){z=!1,At=null,tt=null,xt=null,It=null,lt=null,zt=null,Bt=null,Se=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let d={},f={},h={},u=new WeakMap,_=[],v=null,g=!1,m=null,y=null,b=null,M=null,T=null,E=null,I=null,S=new Wt(0,0,0),A=0,D=!1,O=null,k=null,V=null,B=null,H=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,dt=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=dt>=1):J.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=dt>=2);let ot=null,at={};const Ot=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),ee=new Ae().fromArray(Ot),ie=new Ae().fromArray(Ut);function ae(z,At,tt,xt){const It=new Uint8Array(4),lt=i.createTexture();i.bindTexture(z,lt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<tt;zt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(At+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return lt}const Q={};Q[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(qs),mt(!1),St(hc),et(i.CULL_FACE),ut(Kn);function et(z){d[z]!==!0&&(i.enable(z),d[z]=!0)}function Et(z){d[z]!==!1&&(i.disable(z),d[z]=!1)}function Xt(z,At){return h[z]!==At?(i.bindFramebuffer(z,At),h[z]=At,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=At),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=At),!0):!1}function Dt(z,At){let tt=_,xt=!1;if(z){tt=u.get(At),tt===void 0&&(tt=[],u.set(At,tt));const It=z.textures;if(tt.length!==It.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,zt=It.length;lt<zt;lt++)tt[lt]=i.COLOR_ATTACHMENT0+lt;tt.length=It.length,xt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(tt)}function Yt(z){return v!==z?(i.useProgram(z),v=z,!0):!1}const Me={[is]:i.FUNC_ADD,[Eu]:i.FUNC_SUBTRACT,[bu]:i.FUNC_REVERSE_SUBTRACT};Me[Tu]=i.MIN,Me[Au]=i.MAX;const it={[Ru]:i.ZERO,[Cu]:i.ONE,[Pu]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[Fu]:i.SRC_ALPHA_SATURATE,[Nu]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Lu]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[Uu]:i.ONE_MINUS_DST_COLOR,[Du]:i.ONE_MINUS_DST_ALPHA,[Ou]:i.CONSTANT_COLOR,[Bu]:i.ONE_MINUS_CONSTANT_COLOR,[zu]:i.CONSTANT_ALPHA,[ku]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(z,At,tt,xt,It,lt,zt,Bt,Se,me){if(z===Kn){g===!0&&(Et(i.BLEND),g=!1);return}if(g===!1&&(et(i.BLEND),g=!0),z!==wu){if(z!==m||me!==D){if((y!==is||T!==is)&&(i.blendEquation(i.FUNC_ADD),y=is,T=is),me)switch(z){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_e("WebGLState: Invalid blending: ",z);break}else switch(z){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uc:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",z);break}b=null,M=null,E=null,I=null,S.set(0,0,0),A=0,m=z,D=me}return}It=It||At,lt=lt||tt,zt=zt||xt,(At!==y||It!==T)&&(i.blendEquationSeparate(Me[At],Me[It]),y=At,T=It),(tt!==b||xt!==M||lt!==E||zt!==I)&&(i.blendFuncSeparate(it[tt],it[xt],it[lt],it[zt]),b=tt,M=xt,E=lt,I=zt),(Bt.equals(S)===!1||Se!==A)&&(i.blendColor(Bt.r,Bt.g,Bt.b,Se),S.copy(Bt),A=Se),m=z,D=!1}function gt(z,At){z.side===an?Et(i.CULL_FACE):et(i.CULL_FACE);let tt=z.side===je;At&&(tt=!tt),mt(tt),z.blending===Pi&&z.transparent===!1?ut(Kn):ut(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const xt=z.stencilWrite;a.setTest(xt),xt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Gt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(z){O!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),O=z)}function St(z){z!==Mu?(et(i.CULL_FACE),z!==k&&(z===hc?i.cullFace(i.BACK):z===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),k=z}function Vt(z){z!==V&&(K&&i.lineWidth(z),V=z)}function Gt(z,At,tt){z?(et(i.POLYGON_OFFSET_FILL),(B!==At||H!==tt)&&(B=At,H=tt,o.getReversed()&&(At=-At),i.polygonOffset(At,tt))):Et(i.POLYGON_OFFSET_FILL)}function $t(z){z?et(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function Kt(z){z===void 0&&(z=i.TEXTURE0+$-1),ot!==z&&(i.activeTexture(z),ot=z)}function F(z,At,tt){tt===void 0&&(ot===null?tt=i.TEXTURE0+$-1:tt=ot);let xt=at[tt];xt===void 0&&(xt={type:void 0,texture:void 0},at[tt]=xt),(xt.type!==z||xt.texture!==At)&&(ot!==tt&&(i.activeTexture(tt),ot=tt),i.bindTexture(z,At||Q[z]),xt.type=z,xt.texture=At)}function pe(){const z=at[ot];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(z){_e("WebGLState:",z)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(z){_e("WebGLState:",z)}}function x(){try{i.texSubImage2D(...arguments)}catch(z){_e("WebGLState:",z)}}function G(){try{i.texSubImage3D(...arguments)}catch(z){_e("WebGLState:",z)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(z){_e("WebGLState:",z)}}function Z(){try{i.compressedTexSubImage3D(...arguments)}catch(z){_e("WebGLState:",z)}}function vt(){try{i.texStorage2D(...arguments)}catch(z){_e("WebGLState:",z)}}function yt(){try{i.texStorage3D(...arguments)}catch(z){_e("WebGLState:",z)}}function j(){try{i.texImage2D(...arguments)}catch(z){_e("WebGLState:",z)}}function st(){try{i.texImage3D(...arguments)}catch(z){_e("WebGLState:",z)}}function Rt(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function kt(z,At){f[z]!==At&&(i.pixelStorei(z,At),f[z]=At)}function Ct(z){ee.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ee.copy(z))}function bt(z){ie.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ie.copy(z))}function Pt(z,At){let tt=c.get(At);tt===void 0&&(tt=new WeakMap,c.set(At,tt));let xt=tt.get(z);xt===void 0&&(xt=i.getUniformBlockIndex(At,z.name),tt.set(z,xt))}function Tt(z,At){const xt=c.get(At).get(z);l.get(At)!==xt&&(i.uniformBlockBinding(At,xt,z.__bindingPointIndex),l.set(At,xt))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},ot=null,at={},h={},u=new WeakMap,_=[],v=null,g=!1,m=null,y=null,b=null,M=null,T=null,E=null,I=null,S=new Wt(0,0,0),A=0,D=!1,O=null,k=null,V=null,B=null,H=null,ee.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:Et,bindFramebuffer:Xt,drawBuffers:Dt,useProgram:Yt,setBlending:ut,setMaterial:gt,setFlipSided:mt,setCullFace:St,setLineWidth:Vt,setPolygonOffset:Gt,setScissorTest:$t,activeTexture:Kt,bindTexture:F,unbindTexture:pe,compressedTexImage2D:se,compressedTexImage3D:R,texImage2D:j,texImage3D:st,pixelStorei:kt,getParameter:Rt,updateUBOMapping:Pt,uniformBlockBinding:Tt,texStorage2D:vt,texStorage3D:yt,texSubImage2D:x,texSubImage3D:G,compressedTexSubImage2D:W,compressedTexSubImage3D:Z,scissor:Ct,viewport:bt,reset:Jt}}function hv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,d=new WeakMap,f=new Set;let h;const u=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,x){return _?new OffscreenCanvas(R,x):uo("canvas")}function g(R,x,G){let W=1;const Z=se(R);if((Z.width>G||Z.height>G)&&(W=G/Math.max(Z.width,Z.height)),W<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const vt=Math.floor(W*Z.width),yt=Math.floor(W*Z.height);h===void 0&&(h=v(vt,yt));const j=x?v(vt,yt):h;return j.width=vt,j.height=yt,j.getContext("2d").drawImage(R,0,0,vt,yt),Qt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+vt+"x"+yt+")."),j}else return"data"in R&&Qt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function m(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,x,G,W,Z,vt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;W&&(yt=t.get("EXT_texture_norm16"),yt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=x;if(x===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&yt&&(j=yt.R16_EXT),G===i.SHORT&&yt&&(j=yt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),x===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&yt&&(j=yt.RG16_EXT),G===i.SHORT&&yt&&(j=yt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_SHORT&&yt&&(j=yt.RGB16_EXT),G===i.SHORT&&yt&&(j=yt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),x===i.RGBA){const st=vt?ho:de.getTransfer(Z);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=st===ye?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&yt&&(j=yt.RGBA16_EXT),G===i.SHORT&&yt&&(j=yt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function T(R,x){let G;return R?x===null||x===On||x===$s?G=i.DEPTH24_STENCIL8:x===bn?G=i.DEPTH32F_STENCIL8:x===Ys&&(G=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===On||x===$s?G=i.DEPTH_COMPONENT24:x===bn?G=i.DEPTH_COMPONENT32F:x===Ys&&(G=i.DEPTH_COMPONENT16),G}function E(R,x){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==ke&&R.minFilter!==Ge?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function I(R){const x=R.target;x.removeEventListener("dispose",I),A(x),x.isVideoTexture&&d.delete(x),x.isHTMLTexture&&f.delete(x)}function S(R){const x=R.target;x.removeEventListener("dispose",S),O(x)}function A(R){const x=n.get(R);if(x.__webglInit===void 0)return;const G=R.source,W=u.get(G);if(W){const Z=W[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&D(R),Object.keys(W).length===0&&u.delete(G)}n.remove(R)}function D(R){const x=n.get(R);i.deleteTexture(x.__webglTexture);const G=R.source,W=u.get(G);delete W[x.__cacheKey],o.memory.textures--}function O(R){const x=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(x.__webglFramebuffer[W]))for(let Z=0;Z<x.__webglFramebuffer[W].length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[W][Z]);else i.deleteFramebuffer(x.__webglFramebuffer[W]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[W])}else{if(Array.isArray(x.__webglFramebuffer))for(let W=0;W<x.__webglFramebuffer.length;W++)i.deleteFramebuffer(x.__webglFramebuffer[W]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let W=0;W<x.__webglColorRenderbuffer.length;W++)x.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[W]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const G=R.textures;for(let W=0,Z=G.length;W<Z;W++){const vt=n.get(G[W]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(G[W])}n.remove(R)}let k=0;function V(){k=0}function B(){return k}function H(R){k=R}function $(){const R=k;return R>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,R}function K(R){const x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function dt(R,x){const G=n.get(R);if(R.isVideoTexture&&F(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const W=R.image;if(W===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(G,R,x);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function J(R,x){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Et(G,R,x);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function ot(R,x){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Et(G,R,x);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function at(R,x){const G=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&G.__version!==R.version){Xt(G,R,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}const Ot={[Za]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},Ut={[ke]:i.NEAREST,[Vu]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},ee={[Yu]:i.NEVER,[Qu]:i.ALWAYS,[$u]:i.LESS,[Xl]:i.LEQUAL,[Ku]:i.EQUAL,[ql]:i.GEQUAL,[Zu]:i.GREATER,[Ju]:i.NOTEQUAL};function ie(R,x){if(x.type===bn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ge||x.magFilter===Po||x.magFilter===ur||x.magFilter===Ri||x.minFilter===Ge||x.minFilter===Po||x.minFilter===ur||x.minFilter===Ri)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ot[x.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ot[x.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ot[x.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ut[x.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ut[x.minFilter]),x.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ee[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ke||x.minFilter!==ur&&x.minFilter!==Ri||x.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ae(R,x){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",I));const W=x.source;let Z=u.get(W);Z===void 0&&(Z={},u.set(W,Z));const vt=K(x);if(vt!==R.__cacheKey){Z[vt]===void 0&&(Z[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Z[vt].usedTimes++;const yt=Z[R.__cacheKey];yt!==void 0&&(Z[R.__cacheKey].usedTimes--,yt.usedTimes===0&&D(x)),R.__cacheKey=vt,R.__webglTexture=Z[vt].texture}return G}function Q(R,x,G){return Math.floor(Math.floor(R/G)/x)}function et(R,x,G,W){const vt=R.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,W,x.data);else{vt.sort((kt,Ct)=>kt.start-Ct.start);let yt=0;for(let kt=1;kt<vt.length;kt++){const Ct=vt[yt],bt=vt[kt],Pt=Ct.start+Ct.count,Tt=Q(bt.start,x.width,4),Jt=Q(Ct.start,x.width,4);bt.start<=Pt+1&&Tt===Jt&&Q(bt.start+bt.count-1,x.width,4)===Tt?Ct.count=Math.max(Ct.count,bt.start+bt.count-Ct.start):(++yt,vt[yt]=bt)}vt.length=yt+1;const j=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let kt=0,Ct=vt.length;kt<Ct;kt++){const bt=vt[kt],Pt=Math.floor(bt.start/4),Tt=Math.ceil(bt.count/4),Jt=Pt%x.width,z=Math.floor(Pt/x.width),At=Tt,tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Jt),e.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Jt,z,At,tt,G,W,x.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function Et(R,x,G){let W=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(W=i.TEXTURE_3D);const Z=ae(R,x),vt=x.source;e.bindTexture(W,R.__webglTexture,i.TEXTURE0+G);const yt=n.get(vt);if(vt.version!==yt.__version||Z===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const tt=de.getPrimaries(de.workingColorSpace),xt=x.colorSpace===fi?null:de.getPrimaries(x.colorSpace),It=x.colorSpace===fi||tt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let st=g(x.image,!1,s.maxTextureSize);st=pe(x,st);const Rt=r.convert(x.format,x.colorSpace),kt=r.convert(x.type);let Ct=M(x.internalFormat,Rt,kt,x.normalized,x.colorSpace,x.isVideoTexture);ie(W,x);let bt;const Pt=x.mipmaps,Tt=x.isVideoTexture!==!0,Jt=yt.__version===void 0||Z===!0,z=vt.dataReady,At=E(x,st);if(x.isDepthTexture)Ct=T(x.format===Ci,x.type),Jt&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,Ct,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Ct,st.width,st.height,0,Rt,kt,null));else if(x.isDataTexture)if(Pt.length>0){Tt&&Jt&&e.texStorage2D(i.TEXTURE_2D,At,Ct,Pt[0].width,Pt[0].height);for(let tt=0,xt=Pt.length;tt<xt;tt++)bt=Pt[tt],Tt?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,bt.width,bt.height,Rt,kt,bt.data):e.texImage2D(i.TEXTURE_2D,tt,Ct,bt.width,bt.height,0,Rt,kt,bt.data);x.generateMipmaps=!1}else Tt?(Jt&&e.texStorage2D(i.TEXTURE_2D,At,Ct,st.width,st.height),z&&et(x,st,Rt,kt)):e.texImage2D(i.TEXTURE_2D,0,Ct,st.width,st.height,0,Rt,kt,st.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Tt&&Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Ct,Pt[0].width,Pt[0].height,st.depth);for(let tt=0,xt=Pt.length;tt<xt;tt++)if(bt=Pt[tt],x.format!==Tn)if(Rt!==null)if(Tt){if(z)if(x.layerUpdates.size>0){const It=qc(bt.width,bt.height,x.format,x.type);for(const lt of x.layerUpdates){const zt=bt.data.subarray(lt*It/bt.data.BYTES_PER_ELEMENT,(lt+1)*It/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,lt,bt.width,bt.height,1,Rt,zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,bt.width,bt.height,st.depth,Rt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Ct,bt.width,bt.height,st.depth,0,bt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,bt.width,bt.height,st.depth,Rt,kt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Ct,bt.width,bt.height,st.depth,0,Rt,kt,bt.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Tt&&Jt&&e.texStorage2D(i.TEXTURE_2D,At,Ct,Pt[0].width,Pt[0].height);for(let tt=0,xt=Pt.length;tt<xt;tt++)bt=Pt[tt],x.format!==Tn?Rt!==null?Tt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,bt.width,bt.height,Rt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Ct,bt.width,bt.height,0,bt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,bt.width,bt.height,Rt,kt,bt.data):e.texImage2D(i.TEXTURE_2D,tt,Ct,bt.width,bt.height,0,Rt,kt,bt.data)}else if(x.isDataArrayTexture)if(Tt){if(Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Ct,st.width,st.height,st.depth),z)if(x.layerUpdates.size>0){const tt=qc(st.width,st.height,x.format,x.type);for(const xt of x.layerUpdates){const It=st.data.subarray(xt*tt/st.data.BYTES_PER_ELEMENT,(xt+1)*tt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,st.width,st.height,1,Rt,kt,It)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Rt,kt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,st.width,st.height,st.depth,0,Rt,kt,st.data);else if(x.isData3DTexture)Tt?(Jt&&e.texStorage3D(i.TEXTURE_3D,At,Ct,st.width,st.height,st.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Rt,kt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,st.width,st.height,st.depth,0,Rt,kt,st.data);else if(x.isFramebufferTexture){if(Jt)if(Tt)e.texStorage2D(i.TEXTURE_2D,At,Ct,st.width,st.height);else{let tt=st.width,xt=st.height;for(let It=0;It<At;It++)e.texImage2D(i.TEXTURE_2D,It,Ct,tt,xt,0,Rt,kt,null),tt>>=1,xt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const tt=i.canvas;if(tt.hasAttribute("layoutsubtree")||tt.setAttribute("layoutsubtree","true"),st.parentNode!==tt){tt.appendChild(st),f.add(x),tt.onpaint=xt=>{const It=xt.changedElements;for(const lt of f)It.includes(lt.image)&&(lt.needsUpdate=!0)},tt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{const It=i.RGBA,lt=i.RGBA,zt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,It,lt,zt,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Tt&&Jt){const tt=se(Pt[0]);e.texStorage2D(i.TEXTURE_2D,At,Ct,tt.width,tt.height)}for(let tt=0,xt=Pt.length;tt<xt;tt++)bt=Pt[tt],Tt?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Rt,kt,bt):e.texImage2D(i.TEXTURE_2D,tt,Ct,Rt,kt,bt);x.generateMipmaps=!1}else if(Tt){if(Jt){const tt=se(st);e.texStorage2D(i.TEXTURE_2D,At,Ct,tt.width,tt.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,kt,st)}else e.texImage2D(i.TEXTURE_2D,0,Ct,Rt,kt,st);m(x)&&y(W),yt.__version=vt.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function Xt(R,x,G){if(x.image.length!==6)return;const W=ae(R,x),Z=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);const vt=n.get(Z);if(Z.version!==vt.__version||W===!0){e.activeTexture(i.TEXTURE0+G);const yt=de.getPrimaries(de.workingColorSpace),j=x.colorSpace===fi?null:de.getPrimaries(x.colorSpace),st=x.colorSpace===fi||yt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const Rt=x.isCompressedTexture||x.image[0].isCompressedTexture,kt=x.image[0]&&x.image[0].isDataTexture,Ct=[];for(let lt=0;lt<6;lt++)!Rt&&!kt?Ct[lt]=g(x.image[lt],!0,s.maxCubemapSize):Ct[lt]=kt?x.image[lt].image:x.image[lt],Ct[lt]=pe(x,Ct[lt]);const bt=Ct[0],Pt=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type),Jt=M(x.internalFormat,Pt,Tt,x.normalized,x.colorSpace),z=x.isVideoTexture!==!0,At=vt.__version===void 0||W===!0,tt=Z.dataReady;let xt=E(x,bt);ie(i.TEXTURE_CUBE_MAP,x);let It;if(Rt){z&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Jt,bt.width,bt.height);for(let lt=0;lt<6;lt++){It=Ct[lt].mipmaps;for(let zt=0;zt<It.length;zt++){const Bt=It[zt];x.format!==Tn?Pt!==null?z?tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,0,0,Bt.width,Bt.height,Pt,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,Jt,Bt.width,Bt.height,0,Bt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,0,0,Bt.width,Bt.height,Pt,Tt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,Jt,Bt.width,Bt.height,0,Pt,Tt,Bt.data)}}}else{if(It=x.mipmaps,z&&At){It.length>0&&xt++;const lt=se(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Jt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(kt){z?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ct[lt].width,Ct[lt].height,Pt,Tt,Ct[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Jt,Ct[lt].width,Ct[lt].height,0,Pt,Tt,Ct[lt].data);for(let zt=0;zt<It.length;zt++){const Se=It[zt].image[lt].image;z?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,0,0,Se.width,Se.height,Pt,Tt,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,Jt,Se.width,Se.height,0,Pt,Tt,Se.data)}}else{z?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Pt,Tt,Ct[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Jt,Pt,Tt,Ct[lt]);for(let zt=0;zt<It.length;zt++){const Bt=It[zt];z?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,0,0,Pt,Tt,Bt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,Jt,Pt,Tt,Bt.image[lt])}}}m(x)&&y(i.TEXTURE_CUBE_MAP),vt.__version=Z.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function Dt(R,x,G,W,Z,vt){const yt=r.convert(G.format,G.colorSpace),j=r.convert(G.type),st=M(G.internalFormat,yt,j,G.normalized,G.colorSpace),Rt=n.get(x),kt=n.get(G);if(kt.__renderTarget=x,!Rt.__hasExternalTextures){const Ct=Math.max(1,x.width>>vt),bt=Math.max(1,x.height>>vt);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,vt,st,Ct,bt,x.depth,0,yt,j,null):e.texImage2D(Z,vt,st,Ct,bt,0,yt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Kt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,Z,kt.__webglTexture,0,$t(x)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,Z,kt.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(R,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),x.depthBuffer){const W=x.depthTexture,Z=W&&W.isDepthTexture?W.type:null,vt=T(x.stencilBuffer,Z),yt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Kt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(x),vt,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(x),vt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,vt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,R)}else{const W=x.textures;for(let Z=0;Z<W.length;Z++){const vt=W[Z],yt=r.convert(vt.format,vt.colorSpace),j=r.convert(vt.type),st=M(vt.internalFormat,yt,j,vt.normalized,vt.colorSpace);Kt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(x),st,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(x),st,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,st,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(R,x,G){const W=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=n.get(x.depthTexture);if(Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),W){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,x.depthTexture.addEventListener("dispose",I)),Z.__webglTexture===void 0){Z.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ie(i.TEXTURE_CUBE_MAP,x.depthTexture);const Rt=r.convert(x.depthTexture.format),kt=r.convert(x.depthTexture.type);let Ct;x.depthTexture.format===Jn?Ct=i.DEPTH_COMPONENT24:x.depthTexture.format===Ci&&(Ct=i.DEPTH24_STENCIL8);for(let bt=0;bt<6;bt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Ct,x.width,x.height,0,Rt,kt,null)}}else dt(x.depthTexture,0);const vt=Z.__webglTexture,yt=$t(x),j=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,st=x.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Jn)Kt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,j,vt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,st,j,vt,0);else if(x.depthTexture.format===Ci)Kt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,j,vt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,st,j,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(R){const x=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){const W=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),W){const Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,W.removeEventListener("dispose",Z)};W.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=W}if(R.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let W=0;W<6;W++)Me(x.__webglFramebuffer[W],R,W);else{const W=R.texture.mipmaps;W&&W.length>0?Me(x.__webglFramebuffer[0],R,0):Me(x.__webglFramebuffer,R,0)}else if(G){x.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[W]),x.__webglDepthbuffer[W]===void 0)x.__webglDepthbuffer[W]=i.createRenderbuffer(),Yt(x.__webglDepthbuffer[W],R,!1);else{const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=x.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,vt)}}else{const W=R.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Yt(x.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,vt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(R,x,G){const W=n.get(R);x!==void 0&&Dt(W.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&it(R)}function gt(R){const x=R.texture,G=n.get(R),W=n.get(x);R.addEventListener("dispose",S);const Z=R.textures,vt=R.isWebGLCubeRenderTarget===!0,yt=Z.length>1;if(yt||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=x.version,o.memory.textures++),vt){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(x.mipmaps&&x.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let st=0;st<x.mipmaps.length;st++)G.__webglFramebuffer[j][st]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<x.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(yt)for(let j=0,st=Z.length;j<st;j++){const Rt=n.get(Z[j]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Kt(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<Z.length;j++){const st=Z[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);const Rt=r.convert(st.format,st.colorSpace),kt=r.convert(st.type),Ct=M(st.internalFormat,Rt,kt,st.normalized,st.colorSpace,R.isXRRenderTarget===!0),bt=$t(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Ct,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),ie(i.TEXTURE_CUBE_MAP,x);for(let j=0;j<6;j++)if(x.mipmaps&&x.mipmaps.length>0)for(let st=0;st<x.mipmaps.length;st++)Dt(G.__webglFramebuffer[j][st],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,st);else Dt(G.__webglFramebuffer[j],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);m(x)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let j=0,st=Z.length;j<st;j++){const Rt=Z[j],kt=n.get(Rt);let Ct=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ct=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,kt.__webglTexture),ie(Ct,Rt),Dt(G.__webglFramebuffer,R,Rt,i.COLOR_ATTACHMENT0+j,Ct,0),m(Rt)&&y(Ct)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,W.__webglTexture),ie(j,x),x.mipmaps&&x.mipmaps.length>0)for(let st=0;st<x.mipmaps.length;st++)Dt(G.__webglFramebuffer[st],R,x,i.COLOR_ATTACHMENT0,j,st);else Dt(G.__webglFramebuffer,R,x,i.COLOR_ATTACHMENT0,j,0);m(x)&&y(j),e.unbindTexture()}R.depthBuffer&&it(R)}function mt(R){const x=R.textures;for(let G=0,W=x.length;G<W;G++){const Z=x[G];if(m(Z)){const vt=b(R),yt=n.get(Z).__webglTexture;e.bindTexture(vt,yt),y(vt),e.unbindTexture()}}}const St=[],Vt=[];function Gt(R){if(R.samples>0){if(Kt(R)===!1){const x=R.textures,G=R.width,W=R.height;let Z=i.COLOR_BUFFER_BIT;const vt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(R),j=x.length>1;if(j)for(let Rt=0;Rt<x.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer);const st=R.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Rt=0;Rt<x.length;Rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Rt]);const kt=n.get(x[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,G,W,0,0,G,W,Z,i.NEAREST),l===!0&&(St.length=0,Vt.length=0,St.push(i.COLOR_ATTACHMENT0+Rt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(St.push(vt),Vt.push(vt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Vt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Rt=0;Rt<x.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Rt]);const kt=n.get(x[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const x=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function $t(R){return Math.min(s.maxSamples,R.samples)}function Kt(R){const x=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function F(R){const x=o.render.frame;d.get(R)!==x&&(d.set(R,x),R.update())}function pe(R,x){const G=R.colorSpace,W=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==co&&G!==fi&&(de.getTransfer(G)===ye?(W!==Tn||Z!==ln)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",G)),x}function se(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=V,this.getTextureUnits=B,this.setTextureUnits=H,this.setTexture2D=dt,this.setTexture2DArray=J,this.setTexture3D=ot,this.setTextureCube=at,this.rebindTextures=ut,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Kt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function uv(i,t){function e(n,s=fi){let r;const o=de.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===Eh)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Rh)return i.RGB;if(n===Tn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===ja||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===ao||n===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return r.COMPRESSED_R11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ao)return r.COMPRESSED_RG11_EAC;if(n===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===dl||n===hl||n===ul||n===fl||n===pl||n===ml||n===gl||n===_l||n===vl||n===xl||n===Ml||n===Sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===wl||n===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===Tl||n===lo||n===Al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`;class mv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Oh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new dn({vertexShader:fv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new cn(new rr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gv extends Fi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,h=null,u=null,_=null;const v=typeof XRWebGLBinding<"u",g=new mv,m={},y=e.getContextAttributes();let b=null,M=null;const T=[],E=[],I=new Mt;let S=null,A=null;const D=new wn;D.viewport=new Ae;const O=new wn;O.viewport=new Ae;const k=[D,O],V=new E0;let B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let et=T[Q];return et===void 0&&(et=new zo,T[Q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Q){let et=T[Q];return et===void 0&&(et=new zo,T[Q]=et),et.getGripSpace()},this.getHand=function(Q){let et=T[Q];return et===void 0&&(et=new zo,T[Q]=et),et.getHandSpace()};function $(Q){const et=E.indexOf(Q.inputSource);if(et===-1)return;const Et=T[et];Et!==void 0&&(Et.update(Q.inputSource,Q.frame,c||o),Et.dispatchEvent({type:Q.type,data:Q.inputSource}))}function K(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",dt);for(let Q=0;Q<T.length;Q++){const et=E[Q];et!==null&&(E[Q]=null,T[Q].disconnect(et))}B=null,H=null,g.reset();for(const Q in m)delete m[Q];if(t.setRenderTarget(b),u=null,h=null,f=null,s=null,M=null,ae.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(I.width,I.height,!1),A!==null){const Q=A.camera;Q.fov=A.fov,Q.zoom=A.zoom,Q.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",K),s.addEventListener("inputsourceschange",dt),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Xt=null,Dt=null;y.depth&&(Dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=y.stencil?Ci:Jn,Xt=y.stencil?$s:On);const Yt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Yt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new An(h.textureWidth,h.textureHeight,{format:Tn,type:ln,depthTexture:new Js(h.textureWidth,h.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new An(u.framebufferWidth,u.framebufferHeight,{format:Tn,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function dt(Q){for(let et=0;et<Q.removed.length;et++){const Et=Q.removed[et],Xt=E.indexOf(Et);Xt>=0&&(E[Xt]=null,T[Xt].disconnect(Et))}for(let et=0;et<Q.added.length;et++){const Et=Q.added[et];let Xt=E.indexOf(Et);if(Xt===-1){for(let Yt=0;Yt<T.length;Yt++)if(Yt>=E.length){E.push(Et),Xt=Yt;break}else if(E[Yt]===null){E[Yt]=Et,Xt=Yt;break}if(Xt===-1)break}const Dt=T[Xt];Dt&&Dt.connect(Et)}}const J=new U,ot=new U;function at(Q,et,Et){J.setFromMatrixPosition(et.matrixWorld),ot.setFromMatrixPosition(Et.matrixWorld);const Xt=J.distanceTo(ot),Dt=et.projectionMatrix.elements,Yt=Et.projectionMatrix.elements,Me=Dt[14]/(Dt[10]-1),it=Dt[14]/(Dt[10]+1),ut=(Dt[9]+1)/Dt[5],gt=(Dt[9]-1)/Dt[5],mt=(Dt[8]-1)/Dt[0],St=(Yt[8]+1)/Yt[0],Vt=Me*mt,Gt=Me*St,$t=Xt/(-mt+St),Kt=$t*-mt;if(et.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Kt),Q.translateZ($t),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Dt[10]===-1)Q.projectionMatrix.copy(et.projectionMatrix),Q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const F=Me+$t,pe=it+$t,se=Vt-Kt,R=Gt+(Xt-Kt),x=ut*it/pe*F,G=gt*it/pe*F;Q.projectionMatrix.makePerspective(se,R,x,G,F,pe),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Ot(Q,et){et===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(et.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let et=Q.near,Et=Q.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),V.near=O.near=D.near=et,V.far=O.far=D.far=Et,(B!==V.near||H!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),B=V.near,H=V.far),V.layers.mask=Q.layers.mask|6,D.layers.mask=V.layers.mask&-5,O.layers.mask=V.layers.mask&-3;const Xt=Q.parent,Dt=V.cameras;Ot(V,Xt);for(let Yt=0;Yt<Dt.length;Yt++)Ot(Dt[Yt],Xt);Dt.length===2?at(V,D,O):V.projectionMatrix.copy(D.projectionMatrix),A===null&&Q.isPerspectiveCamera&&(A={camera:Q,fov:Q.fov,zoom:Q.zoom}),Ut(Q,V,Xt)};function Ut(Q,et,Et){Et===null?Q.matrix.copy(et.matrixWorld):(Q.matrix.copy(Et.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(et.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(et.projectionMatrix),Q.projectionMatrixInverse.copy(et.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Cl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(Q){return m[Q]};let ee=null;function ie(Q,et){if(d=et.getViewerPose(c||o),_=et,d!==null){const Et=d.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Xt=!1;Et.length!==V.cameras.length&&(V.cameras.length=0,Xt=!0);for(let it=0;it<Et.length;it++){const ut=Et[it];let gt=null;if(u!==null)gt=u.getViewport(ut);else{const St=f.getViewSubImage(h,ut);gt=St.viewport,it===0&&(t.setRenderTargetTextures(M,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(M))}let mt=k[it];mt===void 0&&(mt=new wn,mt.layers.enable(it),mt.viewport=new Ae,k[it]=mt),mt.matrix.fromArray(ut.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(ut.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(gt.x,gt.y,gt.width,gt.height),it===0&&(V.matrix.copy(mt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Xt===!0&&V.cameras.push(mt)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const it=f.getDepthInformation(Et[0]);it&&it.isValid&&it.texture&&g.init(it,s.renderState)}if(Dt&&Dt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let it=0;it<Et.length;it++){const ut=Et[it].camera;if(ut){let gt=m[ut];gt||(gt=new Oh,m[ut]=gt);const mt=f.getCameraImage(ut);gt.sourceTexture=mt}}}}for(let Et=0;Et<T.length;Et++){const Xt=E[Et],Dt=T[Et];Xt!==null&&Dt!==void 0&&Dt.update(Xt,et,c||o)}ee&&ee(Q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),_=null}const ae=new $h;ae.setAnimationLoop(ie),this.setAnimationLoop=function(Q){ee=Q},this.dispose=function(){}}}const _v=new he,eu=new te;eu.set(-1,0,0,0,1,0,0,0,1);function vv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,qh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&u(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),b=y.envMap,M=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(eu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,T){const E=T.program;n.uniformBlockBinding(M,E)}function c(M,T){let E=s[M.id];E===void 0&&(g(M),E=d(M),s[M.id]=E,M.addEventListener("dispose",y));const I=T.program;n.updateUBOMapping(M,I);const S=t.render.frame;r[M.id]!==S&&(h(M),r[M.id]=S)}function d(M){const T=f();M.__bindingPointIndex=T;const E=i.createBuffer(),I=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,I,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,E),E}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return _e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const T=s[M.id],E=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,A=E.length;S<A;S++){const D=E[S];if(Array.isArray(D))for(let O=0,k=D.length;O<k;O++)u(D[O],S,O,I);else u(D,S,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,T,E,I){if(v(M,T,E,I)===!0){const S=M.__offset,A=M.value;if(Array.isArray(A)){let D=0;for(let O=0;O<A.length;O++){const k=A[O],V=m(k);_(k,M.__data,D),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(A,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function _(M,T,E){typeof M=="number"||typeof M=="boolean"?T[0]=M:M.isMatrix3?(T[0]=M.elements[0],T[1]=M.elements[1],T[2]=M.elements[2],T[3]=0,T[4]=M.elements[3],T[5]=M.elements[4],T[6]=M.elements[5],T[7]=0,T[8]=M.elements[6],T[9]=M.elements[7],T[10]=M.elements[8],T[11]=0):ArrayBuffer.isView(M)?T.set(new M.constructor(M.buffer,M.byteOffset,T.length)):M.toArray(T,E)}function v(M,T,E,I){const S=M.value,A=T+"_"+E;if(I[A]===void 0)return typeof S=="number"||typeof S=="boolean"?I[A]=S:ArrayBuffer.isView(S)?I[A]=S.slice():I[A]=S.clone(),!0;{const D=I[A];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return I[A]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(D.equals(S)===!1)return D.copy(S),!0}}return!1}function g(M){const T=M.uniforms;let E=0;const I=16;for(let A=0,D=T.length;A<D;A++){const O=Array.isArray(T[A])?T[A]:[T[A]];for(let k=0,V=O.length;k<V;k++){const B=O[k],H=Array.isArray(B.value)?B.value:[B.value];for(let $=0,K=H.length;$<K;$++){const dt=H[$],J=m(dt),ot=E%I,at=ot%J.boundary,Ot=ot+at;E+=at,Ot!==0&&I-Ot<J.storage&&(E+=I-Ot),B.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=E,E+=J.storage}}}const S=E%I;return S>0&&(E+=I-S),M.__size=E,M.__cache={},this}function m(M){const T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",M),T}function y(M){const T=M.target;T.removeEventListener("dispose",y);const E=o.indexOf(T.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function b(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:b}}const Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ln=null;function Sv(){return Ln===null&&(Ln=new Uh(Mv,16,16,Ni,Bn),Ln.name="DFG_LUT",Ln.minFilter=Ge,Ln.magFilter=Ge,Ln.wrapS=Yn,Ln.wrapT=Yn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}class yv{constructor(t={}){const{canvas:e=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:u=ln}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;const v=u,g=new Set([Wl,Vl,Hl]),m=new Set([ln,On,Ys,$s,zl,kl]),y=new Uint32Array(4),b=new Int32Array(4),M=new U;let T=null,E=null;const I=[],S=[];let A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let O=!1,k=null,V=null,B=null,H=null;this._outputColorSpace=on;let $=0,K=0,dt=null,J=-1,ot=null;const at=new Ae,Ot=new Ae;let Ut=null;const ee=new Wt(0);let ie=0,ae=e.width,Q=e.height,et=1,Et=null,Xt=null;const Dt=new Ae(0,0,ae,Q),Yt=new Ae(0,0,ae,Q);let Me=!1;const it=new $l;let ut=!1,gt=!1;const mt=new he,St=new U,Vt=new Ae,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function Kt(){return dt===null?et:1}let F=n;function pe(p,w){return e.getContext(p,w)}let se,R,x,G,W,Z,vt,yt,j,st,Rt,kt,Ct,bt,Pt,Tt,Jt,z,At,tt,xt,It,lt;try{const p={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ol}`),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",Ke,!1),F===null){const w="webgl2";if(F=pe(w,p),F===null)throw pe(w)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(p){throw e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Ke,!1),_e("WebGLRenderer: "+p.message),p}function zt(){se=new Sg(F),se.init(),xt=new uv(F,se),R=new hg(F,se,t,xt),x=new dv(F,se),R.reversedDepthBuffer&&h&&x.buffers.depth.setReversed(!0),V=F.createFramebuffer(),B=F.createFramebuffer(),H=F.createFramebuffer(),G=new Eg(F),W=new Z_,Z=new hv(F,se,x,W,R,xt,G),vt=new Mg(D),yt=new T0(F),It=new cg(F,yt),j=new yg(F,yt,G,It),st=new Tg(F,j,yt,It,G),z=new bg(F,R,Z),Pt=new ug(W),Rt=new K_(D,vt,se,R,It,Pt),kt=new vv(D,W),Ct=new Q_,bt=new sv(se),Jt=new lg(D,vt,x,st,_,l),Tt=new cv(D,st,R),lt=new xv(F,G,R,x),At=new dg(F,se,G),tt=new wg(F,se,G),G.programs=Rt.programs,D.capabilities=R,D.extensions=se,D.properties=W,D.renderLists=Ct,D.shadowMap=Tt,D.state=x,D.info=G}v!==ln&&(A=new Rg(v,e.width,e.height,a,s,r));const Bt=new gv(D,F);this.xr=Bt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const p=se.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){const p=se.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(p){p!==void 0&&(et=p,this.setSize(ae,Q,!1))},this.getSize=function(p){return p.set(ae,Q)},this.setSize=function(p,w,C=!0){if(Bt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=p,Q=w,e.width=Math.floor(p*et),e.height=Math.floor(w*et),C===!0&&(e.style.width=p+"px",e.style.height=w+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,p,w)},this.getDrawingBufferSize=function(p){return p.set(ae*et,Q*et).floor()},this.setDrawingBufferSize=function(p,w,C){ae=p,Q=w,et=C,e.width=Math.floor(p*C),e.height=Math.floor(w*C),this.setViewport(0,0,p,w)},this.setEffects=function(p){if(v===ln){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(p){for(let w=0;w<p.length;w++)if(p[w].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(p||[])},this.getCurrentViewport=function(p){return p.copy(at)},this.getViewport=function(p){return p.copy(Dt)},this.setViewport=function(p,w,C,N){p.isVector4?Dt.set(p.x,p.y,p.z,p.w):Dt.set(p,w,C,N),x.viewport(at.copy(Dt).multiplyScalar(et).round())},this.getScissor=function(p){return p.copy(Yt)},this.setScissor=function(p,w,C,N){p.isVector4?Yt.set(p.x,p.y,p.z,p.w):Yt.set(p,w,C,N),x.scissor(Ot.copy(Yt).multiplyScalar(et).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(p){x.setScissorTest(Me=p)},this.setOpaqueSort=function(p){Et=p},this.setTransparentSort=function(p){Xt=p},this.getClearColor=function(p){return p.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(p=!0,w=!0,C=!0){let N=0;if(p){let P=!1;if(dt!==null){const rt=dt.texture.format;P=g.has(rt)}if(P){const rt=dt.texture.type,ct=m.has(rt),q=Jt.getClearColor(),ft=Jt.getClearAlpha(),pt=q.r,_t=q.g,Ft=q.b;ct?(y[0]=pt,y[1]=_t,y[2]=Ft,y[3]=ft,F.clearBufferuiv(F.COLOR,0,y)):(b[0]=pt,b[1]=_t,b[2]=Ft,b[3]=ft,F.clearBufferiv(F.COLOR,0,b))}else N|=F.COLOR_BUFFER_BIT}w&&(N|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),C&&(N|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&F.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(p){p.setRenderer(this),k=p},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Ke,!1),Jt.dispose(),Ct.dispose(),bt.dispose(),W.dispose(),vt.dispose(),st.dispose(),It.dispose(),lt.dispose(),Rt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",Bi),Bt.removeEventListener("sessionend",ti),hn.stop()};function Se(p){p.preventDefault(),gc("WebGLRenderer: Context Lost."),O=!0}function me(){gc("WebGLRenderer: Context Restored."),O=!1;const p=G.autoReset,w=Tt.enabled,C=Tt.autoUpdate,N=Tt.needsUpdate,P=Tt.type;zt(),G.autoReset=p,Tt.enabled=w,Tt.autoUpdate=C,Tt.needsUpdate=N,Tt.type=P}function Ke(p){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function tn(p){const w=p.target;w.removeEventListener("dispose",tn),gi(w)}function gi(p){en(p),W.remove(p)}function en(p){const w=W.get(p).programs;w!==void 0&&(w.forEach(function(C){Rt.releaseProgram(C)}),p.isShaderMaterial&&Rt.releaseShaderCache(p))}this.renderBufferDirect=function(p,w,C,N,P,rt){w===null&&(w=Gt);const ct=P.isMesh&&P.matrixWorld.determinantAffine()<0,q=cr(p,w,C,N,P);x.setMaterial(N,ct);let ft=C.index,pt=1;if(N.wireframe===!0){if(ft=j.getWireframeAttribute(C),ft===void 0)return;pt=2}const _t=C.drawRange,Ft=C.attributes.position;let wt=_t.start*pt,qt=(_t.start+_t.count)*pt;rt!==null&&(wt=Math.max(wt,rt.start*pt),qt=Math.min(qt,(rt.start+rt.count)*pt)),ft!==null?(wt=Math.max(wt,0),qt=Math.min(qt,ft.count)):Ft!=null&&(wt=Math.max(wt,0),qt=Math.min(qt,Ft.count));const xe=qt-wt;if(xe<0||xe===1/0)return;It.setup(P,N,q,C,ft);let le,ce=At;if(ft!==null&&(le=yt.get(ft),ce=tt,ce.setIndex(le)),P.isMesh)N.wireframe===!0?(x.setLineWidth(N.wireframeLinewidth*Kt()),ce.setMode(F.LINES)):ce.setMode(F.TRIANGLES);else if(P.isLine){let Pe=N.linewidth;Pe===void 0&&(Pe=1),x.setLineWidth(Pe*Kt()),P.isLineSegments?ce.setMode(F.LINES):P.isLineLoop?ce.setMode(F.LINE_LOOP):ce.setMode(F.LINE_STRIP)}else P.isPoints?ce.setMode(F.POINTS):P.isSprite&&ce.setMode(F.TRIANGLES);if(P.isBatchedMesh)if(se.get("WEBGL_multi_draw"))ce.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{const Pe=P._multiDrawStarts,Nt=P._multiDrawCounts,Y=P._multiDrawCount,Ht=ft?yt.get(ft).bytesPerElement:1,Ue=W.get(N).currentProgram.getUniforms();for(let we=0;we<Y;we++)Ue.setValue(F,"_gl_DrawID",we),ce.render(Pe[we]/Ht,Nt[we])}else if(P.isInstancedMesh)ce.renderInstances(wt,xe,P.count);else if(C.isInstancedBufferGeometry){const Pe=C._maxInstanceCount!==void 0?C._maxInstanceCount:1/0,Nt=Math.min(C.instanceCount,Pe);ce.renderInstances(wt,xe,Nt)}else ce.render(wt,xe)};function Rn(p,w,C,N){k!==null&&p.isNodeMaterial&&k.setObject(N,p),ut===!0&&Pt.setState(p,C,!1),p.transparent===!0&&p.side===an&&p.forceSinglePass===!1?(p.side=je,p.needsUpdate=!0,vi(p,w,N),p.side=Ii,p.needsUpdate=!0,vi(p,w,N),p.side=an):vi(p,w,N)}this.compile=function(p,w,C=null){C===null&&(C=p),k!==null&&k.renderStart(p,w,C),E=bt.get(C),E.init(w),S.push(E),C.traverseVisible(function(P){P.isLight&&P.layers.test(w.layers)&&(E.pushLight(P),P.castShadow&&E.pushShadow(P))}),p!==C&&p.traverseVisible(function(P){P.isLight&&P.layers.test(w.layers)&&(E.pushLight(P),P.castShadow&&E.pushShadow(P))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),gt=this.localClippingEnabled,ut=Pt.init(this.clippingPlanes,gt),ut===!0&&Pt.setGlobalState(this.clippingPlanes,w),k!==null&&Tt.render(E.state.shadowsArray,C,w);const N=new Set;return p.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;const rt=P.material;if(rt)if(Array.isArray(rt))for(let ct=0;ct<rt.length;ct++){const q=rt[ct];Rn(q,C,w,P),N.add(q)}else Rn(rt,C,w,P),N.add(rt)}),E=S.pop(),k!==null&&k.renderEnd(),N},this.compileAsync=function(p,w,C=null){const N=this.compile(p,w,C);return new Promise(P=>{function rt(){if(N.forEach(function(ct){const ft=W.get(ct).currentProgram;(ft===void 0||ft.isReady())&&N.delete(ct)}),N.size===0){P(p);return}setTimeout(rt,10)}se.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let jn=null;function ar(p){jn&&jn(p)}function Bi(){hn.stop()}function ti(){hn.start()}const hn=new $h;hn.setAnimationLoop(ar),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(p){jn=p,Bt.setAnimationLoop(p),p===null?hn.stop():hn.start()},Bt.addEventListener("sessionstart",Bi),Bt.addEventListener("sessionend",ti),this.render=function(p,w){if(w!==void 0&&w.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;k!==null&&k.renderStart(p,w);const C=Bt.enabled===!0&&Bt.isPresenting===!0,N=A!==null&&(dt===null||C)&&A.begin(D,dt);if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(w),w=Bt.getCamera()),p.isScene===!0&&p.onBeforeRender(D,p,w,dt),E=bt.get(p,S.length),E.init(w),E.state.textureUnits=Z.getTextureUnits(),S.push(E),mt.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),it.setFromProjectionMatrix(mt,Un,w.reversedDepth),gt=this.localClippingEnabled,ut=Pt.init(this.clippingPlanes,gt),T=Ct.get(p,I.length),T.init(),I.push(T),Bt.enabled===!0&&Bt.isPresenting===!0){const ct=D.xr.getDepthSensingMesh();ct!==null&&ei(ct,w,-1/0,D.sortObjects)}ei(p,w,0,D.sortObjects),T.finish(),k!==null&&k.updateLights(E.state.lightsArray),D.sortObjects===!0&&T.sort(Et,Xt),$t=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,$t&&Jt.addToRenderList(T,p),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ut===!0&&Pt.beginShadows();const P=E.state.shadowsArray;if(Tt.render(P,p,w),ut===!0&&Pt.endShadows(),(N&&A.hasRenderPass())===!1){const ct=T.opaque,q=T.transmissive;if(E.setupLights(),w.isArrayCamera){const ft=w.cameras;if(q.length>0)for(let pt=0,_t=ft.length;pt<_t;pt++){const Ft=ft[pt];nn(ct,q,p,Ft)}$t&&Jt.render(p);for(let pt=0,_t=ft.length;pt<_t;pt++){const Ft=ft[pt];_s(T,p,Ft,Ft.viewport)}}else q.length>0&&nn(ct,q,p,w),$t&&Jt.render(p),_s(T,p,w)}dt!==null&&K===0&&(Z.updateMultisampleRenderTarget(dt),Z.updateRenderTargetMipmap(dt)),N&&A.end(D),p.isScene===!0&&p.onAfterRender(D,p,w),It.resetDefaultState(),J=-1,ot=null,S.pop(),S.length>0?(E=S[S.length-1],Z.setTextureUnits(E.state.textureUnits),ut===!0&&Pt.setGlobalState(D.clippingPlanes,E.state.camera)):E=null,I.pop(),I.length>0?T=I[I.length-1]:T=null,k!==null&&k.renderEnd()};function ei(p,w,C,N){if(p.visible===!1)return;if(p.layers.test(w.layers)){if(p.isGroup)C=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(w);else if(p.isLightProbeGrid)E.pushLightProbeGrid(p);else if(p.isLight)E.pushLight(p),p.castShadow&&E.pushShadow(p);else if(p.isSprite){if(!p.frustumCulled||p.intersectsFrustum(it)){N&&Vt.setFromMatrixPosition(p.matrixWorld).applyMatrix4(mt);const ct=st.update(p),q=p.material;q.visible&&T.push(p,ct,q,C,Vt.z,null,w)}}else if((p.isMesh||p.isLine||p.isPoints)&&(!p.frustumCulled||p.intersectsFrustum(it))){const ct=st.update(p),q=p.material;if(N&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),Vt.copy(p.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Vt.copy(ct.boundingSphere.center)),Vt.applyMatrix4(p.matrixWorld).applyMatrix4(mt)),Array.isArray(q)){const ft=ct.groups;for(let pt=0,_t=ft.length;pt<_t;pt++){const Ft=ft[pt],wt=q[Ft.materialIndex];wt&&wt.visible&&T.push(p,ct,wt,C,Vt.z,Ft,w)}}else q.visible&&T.push(p,ct,q,C,Vt.z,null,w)}}const rt=p.children;for(let ct=0,q=rt.length;ct<q;ct++)ei(rt[ct],w,C,N)}function _s(p,w,C,N){const{opaque:P,transmissive:rt,transparent:ct}=p;E.setupLightsView(C),ut===!0&&Pt.setGlobalState(D.clippingPlanes,C),N&&x.viewport(at.copy(N)),P.length>0&&_i(P,w,C),rt.length>0&&_i(rt,w,C),ct.length>0&&_i(ct,w,C),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function nn(p,w,C,N){if((C.isScene===!0?C.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[N.id]===void 0){const wt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[N.id]=new An(1,1,{generateMipmaps:!0,type:wt?Bn:ln,minFilter:Ri,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}const rt=E.state.transmissionRenderTarget[N.id],ct=N.viewport||at;rt.setSize(ct.z*D.transmissionResolutionScale,ct.w*D.transmissionResolutionScale);const q=D.getRenderTarget(),ft=D.getActiveCubeFace(),pt=D.getActiveMipmapLevel();D.setRenderTarget(rt),D.getClearColor(ee),ie=D.getClearAlpha(),ie<1&&D.setClearColor(16777215,.5),D.clear(),$t&&Jt.render(C);const _t=D.toneMapping;D.toneMapping=Fn;const Ft=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),E.setupLightsView(N),ut===!0&&Pt.setGlobalState(D.clippingPlanes,N),_i(p,C,N),Z.updateMultisampleRenderTarget(rt),Z.updateRenderTargetMipmap(rt),se.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let qt=0,xe=w.length;qt<xe;qt++){const le=w[qt],{object:ce,geometry:Pe,material:Nt,group:Y}=le;if(Nt.side===an&&ce.layers.test(N.layers)){const Ht=Nt.side;Nt.side=je,Nt.needsUpdate=!0,vs(ce,C,N,Pe,Nt,Y),Nt.side=Ht,Nt.needsUpdate=!0,wt=!0}}wt===!0&&(Z.updateMultisampleRenderTarget(rt),Z.updateRenderTargetMipmap(rt))}D.setRenderTarget(q,ft,pt),D.setClearColor(ee,ie),Ft!==void 0&&(N.viewport=Ft),D.toneMapping=_t}function _i(p,w,C){const N=w.isScene===!0?w.overrideMaterial:null;for(let P=0,rt=p.length;P<rt;P++){const ct=p[P],{object:q,geometry:ft,group:pt}=ct;let _t=ct.material;_t.allowOverride===!0&&N!==null&&(_t=N),q.layers.test(C.layers)&&vs(q,w,C,ft,_t,pt)}}function vs(p,w,C,N,P,rt){k!==null&&P.isNodeMaterial&&k.setObject(p,P),p.onBeforeRender(D,w,C,N,P,rt),p.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),P.onBeforeRender(D,w,C,N,p,rt),P.transparent===!0&&P.side===an&&P.forceSinglePass===!1?(P.side=je,P.needsUpdate=!0,D.renderBufferDirect(C,w,N,P,p,rt),P.side=Ii,P.needsUpdate=!0,D.renderBufferDirect(C,w,N,P,p,rt),P.side=an):D.renderBufferDirect(C,w,N,P,p,rt),p.onAfterRender(D,w,C,N,P,rt)}function vi(p,w,C){w.isScene!==!0&&(w=Gt);const N=W.get(p),P=E.state.lights,rt=E.state.shadowsArray,ct=P.state.version,q=Rt.getParameters(p,P.state,rt,w,C,E.state.lightProbeGridArray),ft=Rt.getProgramCacheKey(q);let pt=N.programs;N.environment=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,N.fog=w.fog;const _t=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap;N.envMap=vt.get(p.envMap||N.environment,_t),N.envMapRotation=N.environment!==null&&p.envMap===null?w.environmentRotation:p.envMapRotation,pt===void 0&&(p.addEventListener("dispose",tn),pt=new Map,N.programs=pt);let Ft=pt.get(ft);if(Ft!==void 0){if(N.currentProgram===Ft&&N.lightsStateVersion===ct)return Ms(p,q),Ft}else q.uniforms=Rt.getUniforms(p),k!==null&&p.isNodeMaterial&&k.build(p,C,q),p.onBeforeCompile(q,D),Ft=Rt.acquireProgram(q,ft),pt.set(ft,Ft),N.uniforms=q.uniforms;const wt=N.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(wt.clippingPlanes=Pt.uniform),Ms(p,q),N.needsLights=dr(p),N.lightsStateVersion=ct,N.needsLights&&(wt.ambientLightColor.value=P.state.ambient,wt.lightProbe.value=P.state.probe,wt.sunLights.value=P.state.sun,wt.sunLightShadows.value=P.state.sunShadow,wt.directionalLights.value=P.state.directional,wt.directionalLightShadows.value=P.state.directionalShadow,wt.spotLights.value=P.state.spot,wt.spotLightShadows.value=P.state.spotShadow,wt.rectAreaLights.value=P.state.rectArea,wt.ltc_1.value=P.state.rectAreaLTC1,wt.ltc_2.value=P.state.rectAreaLTC2,wt.pointLights.value=P.state.point,wt.pointLightShadows.value=P.state.pointShadow,wt.hemisphereLights.value=P.state.hemi,wt.sunShadowMatrix.value=P.state.sunShadowMatrix,wt.sunShadowCascade.value=P.state.sunShadowCascade,wt.directionalShadowMatrix.value=P.state.directionalShadowMatrix,wt.spotLightMatrix.value=P.state.spotLightMatrix,wt.spotLightMap.value=P.state.spotLightMap,wt.pointShadowMatrix.value=P.state.pointShadowMatrix),N.lightProbeGrid=E.state.lightProbeGridArray.length>0,N.currentProgram=Ft,N.uniformsList=null,Ft}function xs(p){if(p.uniformsList===null){const w=p.currentProgram.getUniforms();p.uniformsList=ro.seqWithValue(w.seq,p.uniforms)}return p.uniformsList}function Ms(p,w){const C=W.get(p);C.outputColorSpace=w.outputColorSpace,C.batching=w.batching,C.batchingColor=w.batchingColor,C.instancing=w.instancing,C.instancingColor=w.instancingColor,C.instancingMorph=w.instancingMorph,C.skinning=w.skinning,C.morphTargets=w.morphTargets,C.morphNormals=w.morphNormals,C.morphColors=w.morphColors,C.morphTargetsCount=w.morphTargetsCount,C.numClippingPlanes=w.numClippingPlanes,C.numIntersection=w.numClipIntersection,C.vertexAlphas=w.vertexAlphas,C.vertexTangents=w.vertexTangents,C.toneMapping=w.toneMapping}function lr(p,w){if(p.length===0)return null;if(p.length===1)return p[0].texture!==null?p[0]:null;M.setFromMatrixPosition(w.matrixWorld);for(let C=0,N=p.length;C<N;C++){const P=p[C];if(P.texture!==null&&P.boundingBox.containsPoint(M))return P}return null}function cr(p,w,C,N,P){w.isScene!==!0&&(w=Gt),Z.resetTextureUnits();const rt=w.fog,ct=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?w.environment:null,q=dt===null?D.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:de.workingColorSpace,ft=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,pt=vt.get(N.envMap||ct,ft),_t=N.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,Ft=!!C.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),wt=!!C.morphAttributes.position,qt=!!C.morphAttributes.normal,xe=!!C.morphAttributes.color;let le=Fn;N.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(le=D.toneMapping);const ce=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Pe=ce!==void 0?ce.length:0,Nt=W.get(N),Y=E.state.lights;if(ut===!0&&(gt===!0||p!==ot)){const ge=p===ot&&N.id===J;Pt.setState(N,p,ge)}let Ht=!1;N.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Y.state.version||Nt.outputColorSpace!==q||P.isBatchedMesh&&Nt.batching===!1||!P.isBatchedMesh&&Nt.batching===!0||P.isBatchedMesh&&Nt.batchingColor===!0&&P._colorsTexture===null||P.isBatchedMesh&&Nt.batchingColor===!1&&P._colorsTexture!==null||P.isInstancedMesh&&Nt.instancing===!1||!P.isInstancedMesh&&Nt.instancing===!0||P.isSkinnedMesh&&Nt.skinning===!1||!P.isSkinnedMesh&&Nt.skinning===!0||P.isInstancedMesh&&Nt.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Nt.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Nt.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Nt.instancingMorph===!1&&P.morphTexture!==null||Nt.envMap!==pt||N.fog===!0&&Nt.fog!==rt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Pt.numPlanes||Nt.numIntersection!==Pt.numIntersection)||Nt.vertexAlphas!==_t||Nt.vertexTangents!==Ft||Nt.morphTargets!==wt||Nt.morphNormals!==qt||Nt.morphColors!==xe||Nt.toneMapping!==le||Nt.morphTargetsCount!==Pe||!!Nt.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Ht=!0):(Ht=!0,Nt.__version=N.version);let Ue=Nt.currentProgram;Ht===!0&&(Ue=vi(N,w,P),k&&N.isNodeMaterial&&k.onUpdateProgram(N,Ue,Nt));let we=!1,Ee=!1,Le=!1;const oe=Ue.getUniforms(),be=Nt.uniforms;if(x.useProgram(Ue.program)&&(we=!0,Ee=!0,Le=!0),N.id!==J&&(J=N.id,Ee=!0),Nt.needsLights){const ge=lr(E.state.lightProbeGridArray,P);Nt.lightProbeGrid!==ge&&(Nt.lightProbeGrid=ge,Ee=!0)}if(we||ot!==p){x.buffers.depth.getReversed()&&p.reversedDepth!==!0&&(p._reversedDepth=!0,p.updateProjectionMatrix()),oe.setValue(F,"projectionMatrix",p.projectionMatrix),oe.setValue(F,"viewMatrix",p.matrixWorldInverse);const Ze=oe.map.cameraPosition;Ze!==void 0&&Ze.setValue(F,St.setFromMatrixPosition(p.matrixWorld)),R.logarithmicDepthBuffer&&oe.setValue(F,"logDepthBufFC",2/(Math.log(p.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&oe.setValue(F,"isOrthographic",p.isOrthographicCamera===!0),ot!==p&&(ot=p,Ee=!0,Le=!0)}if(Nt.needsLights&&(Y.state.sunShadowMap.length>0&&oe.setValue(F,"sunShadowMap",Y.state.sunShadowMap,Z),Y.state.directionalShadowMap.length>0&&oe.setValue(F,"directionalShadowMap",Y.state.directionalShadowMap,Z),Y.state.spotShadowMap.length>0&&oe.setValue(F,"spotShadowMap",Y.state.spotShadowMap,Z),Y.state.pointShadowMap.length>0&&oe.setValue(F,"pointShadowMap",Y.state.pointShadowMap,Z)),P.isSkinnedMesh){oe.setOptional(F,P,"bindMatrix"),oe.setOptional(F,P,"bindMatrixInverse");const ge=P.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),oe.setValue(F,"boneTexture",ge.boneTexture,Z))}P.isBatchedMesh&&(oe.setOptional(F,P,"batchingTexture"),oe.setValue(F,"batchingTexture",P._matricesTexture,Z),oe.setOptional(F,P,"batchingIdTexture"),oe.setValue(F,"batchingIdTexture",P._indirectTexture,Z),oe.setOptional(F,P,"batchingColorTexture"),P._colorsTexture!==null&&oe.setValue(F,"batchingColorTexture",P._colorsTexture,Z));const vn=C.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&z.update(P,C,Ue),(Ee||Nt.receiveShadow!==P.receiveShadow)&&(Nt.receiveShadow=P.receiveShadow,oe.setValue(F,"receiveShadow",P.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&w.environment!==null&&(be.envMapIntensity.value=w.environmentIntensity),be.dfgLUT!==void 0&&(be.dfgLUT.value=Sv()),Ee){if(oe.setValue(F,"toneMappingExposure",D.toneMappingExposure),Nt.needsLights&&Ss(be,Le),rt&&N.fog===!0&&kt.refreshFogUniforms(be,rt),kt.refreshMaterialUniforms(be,N,et,Q,E.state.transmissionRenderTarget[p.id]),Nt.needsLights&&Nt.lightProbeGrid){const ge=Nt.lightProbeGrid;be.probesSH.value=ge.texture,be.probesMin.value.copy(ge.boundingBox.min),be.probesMax.value.copy(ge.boundingBox.max),be.probesResolution.value.copy(ge.resolution)}ro.upload(F,xs(Nt),be,Z)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(ro.upload(F,xs(Nt),be,Z),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&oe.setValue(F,"center",P.center),oe.setValue(F,"modelViewMatrix",P.modelViewMatrix),oe.setValue(F,"normalMatrix",P.normalMatrix),oe.setValue(F,"modelMatrix",P.matrixWorld),N.uniformsGroups!==void 0){const ge=N.uniformsGroups;for(let Ze=0,un=ge.length;Ze<un;Ze++){const ys=ge[Ze];lt.update(ys,Ue),lt.bind(ys,Ue)}}return Ue}function Ss(p,w){p.ambientLightColor.needsUpdate=w,p.lightProbe.needsUpdate=w,p.sunLights.needsUpdate=w,p.sunLightShadows.needsUpdate=w,p.directionalLights.needsUpdate=w,p.directionalLightShadows.needsUpdate=w,p.pointLights.needsUpdate=w,p.pointLightShadows.needsUpdate=w,p.spotLights.needsUpdate=w,p.spotLightShadows.needsUpdate=w,p.rectAreaLights.needsUpdate=w,p.hemisphereLights.needsUpdate=w}function dr(p){return p.isMeshLambertMaterial||p.isMeshToonMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isShadowMaterial||p.isShaderMaterial&&p.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(p,w,C){const N=W.get(p);N.__autoAllocateDepthBuffer=p.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),W.get(p.texture).__webglTexture=w,W.get(p.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:C,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(p,w){const C=W.get(p);C.__webglFramebuffer=w,C.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(p,w=0,C=0){dt=p,$=w,K=C;let N=null,P=!1,rt=!1;if(p){const q=W.get(p);if(q.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(F.FRAMEBUFFER,q.__webglFramebuffer),at.copy(p.viewport),Ot.copy(p.scissor),Ut=p.scissorTest,x.viewport(at),x.scissor(Ot),x.setScissorTest(Ut),J=-1;return}else if(q.__webglFramebuffer===void 0)Z.setupRenderTarget(p);else if(q.__hasExternalTextures)Z.rebindTextures(p,W.get(p.texture).__webglTexture,W.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){const _t=p.depthTexture;if(q.__boundDepthTexture!==_t){if(_t!==null&&W.has(_t)&&(p.width!==_t.image.width||p.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(p)}}const ft=p.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(rt=!0);const pt=W.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(Array.isArray(pt[w])?N=pt[w][C]:N=pt[w],P=!0):p.samples>0&&Z.useMultisampledRTT(p)===!1?N=W.get(p).__webglMultisampledFramebuffer:Array.isArray(pt)?N=pt[C]:N=pt,at.copy(p.viewport),Ot.copy(p.scissor),Ut=p.scissorTest}else at.copy(Dt).multiplyScalar(et).floor(),Ot.copy(Yt).multiplyScalar(et).floor(),Ut=Me;if(C!==0&&(N=V),x.bindFramebuffer(F.FRAMEBUFFER,N)&&x.drawBuffers(p,N),x.viewport(at),x.scissor(Ot),x.setScissorTest(Ut),P){const q=W.get(p.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+w,q.__webglTexture,C)}else if(rt){const q=w;for(let ft=0;ft<p.textures.length;ft++){const pt=W.get(p.textures[ft]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ft,pt.__webglTexture,C,q)}}else if(p!==null&&C!==0){const q=W.get(p.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,q.__webglTexture,C)}J=-1};function L(p){const w=W.get(p);return(w.__readFormat!==p.format||w.__readType!==p.type)&&(w.__readFormat=p.format,w.__readType=p.type,w.__formatReadable=R.textureFormatReadable(p.format),w.__typeReadable=R.textureTypeReadable(p.type)),w}this.readRenderTargetPixels=function(p,w,C,N,P,rt,ct,q=0){if(!(p&&p.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=W.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&ct!==void 0&&(ft=ft[ct]),ft){x.bindFramebuffer(F.FRAMEBUFFER,ft);try{const pt=p.textures[q],_t=pt.format,Ft=pt.type;p.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+q);const wt=L(pt);if(wt.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=p.width-N&&C>=0&&C<=p.height-P&&F.readPixels(w,C,N,P,xt.convert(_t),xt.convert(Ft),rt)}finally{const pt=dt!==null?W.get(dt).__webglFramebuffer:null;x.bindFramebuffer(F.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(p,w,C,N,P,rt,ct,q=0){if(!(p&&p.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=W.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&ct!==void 0&&(ft=ft[ct]),ft)if(w>=0&&w<=p.width-N&&C>=0&&C<=p.height-P){x.bindFramebuffer(F.FRAMEBUFFER,ft);const pt=p.textures[q],_t=pt.format,Ft=pt.type;p.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+q);const wt=L(pt);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,qt),F.bufferData(F.PIXEL_PACK_BUFFER,rt.byteLength,F.STREAM_READ),F.readPixels(w,C,N,P,xt.convert(_t),xt.convert(Ft),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const xe=dt!==null?W.get(dt).__webglFramebuffer:null;x.bindFramebuffer(F.FRAMEBUFFER,xe);const le=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await nf(F,le,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,qt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,rt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(qt),F.deleteSync(le),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(p,w=null,C=0){const N=Math.pow(2,-C),P=Math.floor(p.image.width*N),rt=Math.floor(p.image.height*N),ct=w!==null?w.x:0,q=w!==null?w.y:0;Z.setTexture2D(p,0),F.copyTexSubImage2D(F.TEXTURE_2D,C,0,0,ct,q,P,rt),x.unbindTexture()},this.copyTextureToTexture=function(p,w,C=null,N=null,P=0,rt=0){let ct,q,ft,pt,_t,Ft,wt,qt,xe;const le=p.isCompressedTexture?p.mipmaps[rt]:p.image;if(C!==null)ct=C.max.x-C.min.x,q=C.max.y-C.min.y,ft=C.isBox3?C.max.z-C.min.z:1,pt=C.min.x,_t=C.min.y,Ft=C.isBox3?C.min.z:0;else{const be=Math.pow(2,-P);ct=Math.floor(le.width*be),q=Math.floor(le.height*be),p.isDataArrayTexture?ft=le.depth:p.isData3DTexture?ft=Math.floor(le.depth*be):ft=1,pt=0,_t=0,Ft=0}N!==null?(wt=N.x,qt=N.y,xe=N.z):(wt=0,qt=0,xe=0);const ce=xt.convert(w.format),Pe=xt.convert(w.type);let Nt;w.isData3DTexture?(Z.setTexture3D(w,0),Nt=F.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(Z.setTexture2DArray(w,0),Nt=F.TEXTURE_2D_ARRAY):(Z.setTexture2D(w,0),Nt=F.TEXTURE_2D),x.activeTexture(F.TEXTURE0),x.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,w.flipY),x.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),x.pixelStorei(F.UNPACK_ALIGNMENT,w.unpackAlignment);const Y=x.getParameter(F.UNPACK_ROW_LENGTH),Ht=x.getParameter(F.UNPACK_IMAGE_HEIGHT),Ue=x.getParameter(F.UNPACK_SKIP_PIXELS),we=x.getParameter(F.UNPACK_SKIP_ROWS),Ee=x.getParameter(F.UNPACK_SKIP_IMAGES);x.pixelStorei(F.UNPACK_ROW_LENGTH,le.width),x.pixelStorei(F.UNPACK_IMAGE_HEIGHT,le.height),x.pixelStorei(F.UNPACK_SKIP_PIXELS,pt),x.pixelStorei(F.UNPACK_SKIP_ROWS,_t),x.pixelStorei(F.UNPACK_SKIP_IMAGES,Ft);const Le=p.isDataArrayTexture||p.isData3DTexture,oe=w.isDataArrayTexture||w.isData3DTexture;if(p.isDepthTexture){const be=W.get(p),vn=W.get(w),ge=W.get(be.__renderTarget),Ze=W.get(vn.__renderTarget);x.bindFramebuffer(F.READ_FRAMEBUFFER,ge.__webglFramebuffer),x.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let un=0;un<ft;un++)Le&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,W.get(p).__webglTexture,P,Ft+un),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,W.get(w).__webglTexture,rt,xe+un)),F.blitFramebuffer(pt,_t,ct,q,wt,qt,ct,q,F.DEPTH_BUFFER_BIT,F.NEAREST);x.bindFramebuffer(F.READ_FRAMEBUFFER,null),x.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(P!==0||p.isRenderTargetTexture||W.has(p)){const be=W.get(p),vn=W.get(w);x.bindFramebuffer(F.READ_FRAMEBUFFER,B),x.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let ge=0;ge<ft;ge++)Le?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,be.__webglTexture,P,Ft+ge):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,be.__webglTexture,P),oe?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vn.__webglTexture,rt,xe+ge):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vn.__webglTexture,rt),P!==0?F.blitFramebuffer(pt,_t,ct,q,wt,qt,ct,q,F.COLOR_BUFFER_BIT,F.NEAREST):oe?F.copyTexSubImage3D(Nt,rt,wt,qt,xe+ge,pt,_t,ct,q):F.copyTexSubImage2D(Nt,rt,wt,qt,pt,_t,ct,q);x.bindFramebuffer(F.READ_FRAMEBUFFER,null),x.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else oe?p.isDataTexture||p.isData3DTexture?F.texSubImage3D(Nt,rt,wt,qt,xe,ct,q,ft,ce,Pe,le.data):w.isCompressedArrayTexture?F.compressedTexSubImage3D(Nt,rt,wt,qt,xe,ct,q,ft,ce,le.data):F.texSubImage3D(Nt,rt,wt,qt,xe,ct,q,ft,ce,Pe,le):p.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,rt,wt,qt,ct,q,ce,Pe,le.data):p.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,rt,wt,qt,le.width,le.height,ce,le.data):F.texSubImage2D(F.TEXTURE_2D,rt,wt,qt,ct,q,ce,Pe,le);x.pixelStorei(F.UNPACK_ROW_LENGTH,Y),x.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ht),x.pixelStorei(F.UNPACK_SKIP_PIXELS,Ue),x.pixelStorei(F.UNPACK_SKIP_ROWS,we),x.pixelStorei(F.UNPACK_SKIP_IMAGES,Ee),rt===0&&w.generateMipmaps&&F.generateMipmap(Nt),x.unbindTexture()},this.initRenderTarget=function(p){W.get(p).__webglFramebuffer===void 0&&Z.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?Z.setTextureCube(p,0):p.isData3DTexture?Z.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?Z.setTexture2DArray(p,0):Z.setTexture2D(p,0),x.unbindTexture()},this.resetState=function(){$=0,K=0,dt=null,x.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}function nu(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ne;let c=0;for(let d=0;d<i.length;++d){const f=i[d];let h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,d),c+=u}}if(e){let d=0;const f=[];for(let h=0;h<i.length;++h){const u=i[h].index;for(let _=0;_<u.count;++_)f.push(u.getX(_)+d);d+=i[h].attributes.position.count}l.setIndex(f)}for(const d in r){const f=md(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,f)}for(const d in o){const f=o[d][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<f;++h){const u=[];for(let v=0;v<o[d].length;++v)u.push(o[d][v][h]);const _=md(u);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(_)}}}return l}function md(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const d=i[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}const o=new t(r),a=new Ve(o,e,n);let l=0;for(let c=0;c<i.length;++c){const d=i[c];if(d.isInterleavedBufferAttribute){const f=l/e;for(let h=0,u=d.count;h<u;h++)for(let _=0;_<e;_++){const v=d.getComponent(h,_);a.setComponent(h+f,_,v)}}else o.set(d.array,l);l+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const wv={stone:"#8a8378",stoneDark:"#615b54",rock:"#75706a",earth:"#5b4a36",grass:"#6b8a3e",baseRim:"#2b2620",wood:"#8a5f38",woodDark:"#5a3b22",cloth:"#e3d3ae",clothDark:"#b8a47c",dark:"#3a3430",metal:"#9a968f",leather:"#6b4a2e",tunic:"#7a3b2e",hero:"#3f6fa8",skin:"#e0b890",ghost:"#c9cdf0",eye:"#ff4d5e",void:"#140622",riftStone:"#6a6275",copper:"#d97e3a",mule:"#8a7560",hoof:"#2e2620",claw:"#1a1826",brick:"#8c4a3c",bronze:"#a5683a",ivory:"#efe4cc",violet:"#5b4b8f",leaf:"#b8562a",petal:"#e9a3c0",snow:"#eef2f6",frost:"#b9c2c8"},Ev={glow:2,eye:2.4,copper:.7,mana:.95,void:.9,ghost:.45},os={day:{emissive:.28,hemi:["#fff1dc","#7d6b55",1.05],key:["#ffe2b8",1.6],back:["#c9d8ff",.3],rim:[.1,"#ffffff"]},dusk:{emissive:.6,hemi:["#ffd2b0","#2a2030",.55],key:["#ffab66",1.05],back:["#8fa0ff",.45],rim:[.25,"#ffc9a0"]},night:{emissive:1,hemi:["#a0aee6","#2a2a48",1.35],key:["#d8deff",2.1],back:["#b0c2ff",.9],rim:[.9,"#c8d4ff"]}},bv=new Wt,Tv=new Wt;function Is(i,t,e,n){return n.copy(bv.set(i)).lerp(Tv.set(t),e)}function iu(i,t){const e=t??{emissive:0,hemiSky:new Wt,hemiGround:new Wt,hemiIntensity:0,keyColor:new Wt,keyIntensity:0,backColor:new Wt,backIntensity:0,rimStrength:0,rimColor:new Wt},n=Math.min(1,Math.max(0,i)),[s,r,o]=n<.5?[os.day,os.dusk,n*2]:[os.dusk,os.night,(n-.5)*2],a=(l,c)=>l+(c-l)*o;return e.emissive=a(s.emissive,r.emissive),Is(s.hemi[0],r.hemi[0],o,e.hemiSky),Is(s.hemi[1],r.hemi[1],o,e.hemiGround),e.hemiIntensity=a(s.hemi[2],r.hemi[2]),Is(s.key[0],r.key[0],o,e.keyColor),e.keyIntensity=a(s.key[1],r.key[1]),Is(s.back[0],r.back[0],o,e.backColor),e.backIntensity=a(s.back[1],r.back[1]),e.rimStrength=a(s.rim[0],r.rim[0]),Is(s.rim[1],r.rim[1],o,e.rimColor),e}const Nn={uRim:{value:os.day.rim[0]},uRimColor:{value:new Wt(os.day.rim[1])},uToCam:{value:new U(0,1,0)},uWet:{value:0},uSnow:{value:0}};function Av(i){Nn.uSnow.value=Math.min(1,Math.max(0,i))}const Rv={"#000000":"#34303c","#0000FF":"#3a5cff","#00FF00":"#39e35a","#FFFF00":"#f2e23a","#FF0000":"#f0303a"},Ds=i=>Rv[i.toUpperCase()]??i;function Cv(i,t){const e=new Wt(i),n=(e.r+e.g+e.b)/3;return e.r+=(n-e.r)*t,e.g+=(n-e.g)*t,e.b+=(n-e.b)*t,e}const gd=new Map;function Pv(i,t){const e=i+(t??""),n=gd.get(e);if(n)return n;const s=t??wv[i],r=Cv(s,i==="mana"||i==="glow"?.05:.14),o=Ev[i]??0,a=o?i==="void"?new Wt("#3a0a66"):i==="ghost"?new Wt("#6a70d0"):r.clone():new Wt(0,0,0);a.multiplyScalar(o);const l={color:r,emit:a};return gd.set(e,l),l}const Lv=`
varying vec4 vSnow;
uniform float uSnow;
float snowHash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float snowNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  vec2 e = vec2(0.0, 1.0);
  float a = mix(snowHash(i), snowHash(i + e.yxx), f.x);
  float b = mix(snowHash(i + e.xxy), snowHash(i + e.yxy), f.x);
  return mix(a, b, f.z);
}`,Iv=`
#include <color_fragment>
if (uSnow > 0.0 && vSnow.w > 0.0) {
  float need = 0.5 * (1.0 - vSnow.w) + 0.5 * snowNoise(vSnow.xyz * 11.0);
  // (Brighter than any paint: under the warm day key a plain white reads as beige.)
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.1, 1.17, 1.32), 0.97 * smoothstep(need, need + 0.22, uSnow * 1.45));
}`,Dv=ne.lights_fragment_begin.replace(/vec3 geometryViewDir = [^;]+;/,"vec3 geometryViewDir = uToCam;"),Nv="minis-emit-rim-wet-snow";function Uv(i){i.uniforms.uRim=Nn.uRim,i.uniforms.uRimColor=Nn.uRimColor,i.uniforms.uToCam=Nn.uToCam,i.uniforms.uWet=Nn.uWet,i.uniforms.uSnow=Nn.uSnow,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aEmit;
attribute vec2 aSnow;
varying vec3 vEmit;
varying vec4 vSnow;
uniform float uSnow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEmit = aEmit;
vSnow = vec4(position, aSnow.x);
transformed.y += aSnow.y * smoothstep(0.12, 0.9, uSnow);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vEmit;
uniform float uRim;
uniform vec3 uRimColor;
uniform vec3 uToCam;`+Lv).replace("#include <color_fragment>",Iv).replace("#include <lights_fragment_begin>",Dv).replace("#include <emissivemap_fragment>",`float rimF = pow(1.0 - clamp(dot(normalize(normal), uToCam), 0.0, 1.0), 2.5);
totalEmissiveRadiance = vEmit * emissive + uRimColor * (uRim * rimF);`)}function Ul(i,t){const e=new _0({vertexColors:!0,flatShading:!0,roughness:.85,metalness:.05,emissive:16777215,emissiveIntensity:t,transparent:i==="ghost",opacity:i==="ghost"?.9:1,side:an});return e.onBeforeCompile=Uv,e.customProgramCacheKey=()=>Nv,e.userData.base=e.emissiveIntensity,e}let hi=0;const De=iu(0),Or={wet:0,overcast:0,fog:0};let _d=.5;const vd=.85,Fv=.42,go={opaque:Ul("opaque",De.emissive),ghost:Ul("ghost",De.emissive)},su=new Set,xd=i=>go[i];function Ov(i){const t=Ul(i,De.emissive);return su.add(t),t.roughness=go.opaque.roughness,t}const Md=()=>hi>.5,Bv=()=>hi,zv=()=>De,da=new Wt,kv=new Wt("#dde1e6"),Gv=new Wt("#cdd3da"),Hv=new Wt("#c9ced4");function Sd(i,t,e){hi=Math.min(1,Math.max(0,i)),t&&Object.assign(Or,t),e!==void 0&&(_d=e),iu(hi,De);const n=Math.min(1,Math.max(0,Or.overcast)),s=Math.min(1,Math.max(0,Or.fog));if(n>0&&(De.keyIntensity*=1-.5*n,De.hemiIntensity*=1+.9*n,De.keyColor.lerp(da.copy(kv).multiplyScalar(1-.55*hi),.6*n),De.hemiSky.lerp(da.copy(Gv).multiplyScalar(1-.5*hi),.5*n),De.rimStrength*=1-.45*n),s>0){const o=da.copy(Hv).multiplyScalar(1-.6*hi);De.keyColor.lerp(o,.5*s),De.hemiSky.lerp(o,.5*s),De.hemiGround.lerp(o,.35*s),De.rimStrength*=1-.5*s,De.emissive*=1-.2*s}De.rimStrength*=1+.6*_d*(1-n)*hi;const r=Math.min(1,Math.max(0,Or.wet));for(const o of[go.opaque,go.ghost,...su])o.emissiveIntensity=De.emissive,o.userData.base=De.emissive,o.roughness=vd+(Fv-vd)*r;Nn.uRim.value=De.rimStrength,Nn.uRimColor.value.copy(De.rimColor),Nn.uWet.value=r}const nt=Math.PI*2;let qn="summer";const Ns=()=>qn;function Vv(i){qn=i}const Wv={spring:"#79ad48",summer:"#6b8a3e",fall:"#a9853c",winter:"#8d8a72"};let _o=!1;const yd=()=>_o;function Xv(i){_o=i}const wd=["#b8562a","#c98a2e","#a33d22","#d4a03a"],qv={spring:"#56583a",summer:"#5b4a36",fall:"#7a4e2c",winter:"#8e8c84"},Ed=["#e9a3c0","#f2e26a","#f7f2ea","#c99be0"],mi=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Br=new he,ts=new zn,zr=new mn,ha=new U,ua=new U,Yv=new U(0,1,0);function bd(i,t,e){const n=i.index?i.toNonIndexed():i.clone();i!==n&&i.dispose(),n.deleteAttribute("uv");const s=n.attributes.position.count,{color:r,emit:o}=Pv(t,e),a=new Float32Array(s*3),l=new Float32Array(s*3);for(let c=0;c<s;c++)a[c*3]=r.r,a[c*3+1]=r.g,a[c*3+2]=r.b,l[c*3]=o.r,l[c*3+1]=o.g,l[c*3+2]=o.b;return n.setAttribute("color",new Ve(a,3)),n.setAttribute("aEmit",new Ve(l,3)),n.setAttribute("aSnow",new Ve(new Float32Array(s*2),2)),n}const $v=new Set(["glow","mana","eye","void","ghost","copper","skin","mule","hoof","claw","hero","tunic","snow"]),fa=.42,Kv=.85,Zv=.3,Jv=.075,Qv=.008;function Td(i,t){const e=i.attributes.position.array,n=e.length/9;i.computeBoundingBox();const{min:s,max:r}=i.boundingBox,o=t??Math.min(r.x-s.x,r.z-s.z);let a=Math.min(Jv,o*Zv);a<Qv&&(a=0);const l=i.attributes.aSnow.array,c=new Map,d=v=>`${Math.round(e[v*3]*2e3)},${Math.round(e[v*3+1]*2e3)},${Math.round(e[v*3+2]*2e3)}`;let f=!1;for(let v=0;v<n;v++){const g=v*9,m=e[g+3]-e[g],y=e[g+4]-e[g+1],b=e[g+5]-e[g+2],M=e[g+6]-e[g],T=e[g+7]-e[g+1],E=e[g+8]-e[g+2],I=y*E-b*T,S=b*M-m*E,A=m*T-y*M,D=S/(Math.hypot(I,S,A)||1);if(D<=fa)continue;f=!0;const O=Math.min(1,(D-fa)/(Kv-fa)),k=[0,1,2].map(V=>d(v*3+V));for(let V=0;V<3;V++){if(l[(v*3+V)*2]=O,l[(v*3+V)*2+1]=a,!a)continue;const B=k[V],H=k[(V+1)%3],$=B<H?`${B}|${H}`:`${H}|${B}`;c.set($,c.has($)?null:[v*3+V,v*3+(V+1)%3])}}if(!f||!a)return i;const h=[...c.values()].filter(v=>v!==null),u=new Ne,_=e.length/3+h.length*6;for(const[v,g]of Object.entries(i.attributes)){const m=g.itemSize,y=g.array,b=new Float32Array(_*m);b.set(y);let M=y.length;for(const[T,E]of h)for(const[I,S]of[[T,0],[E,0],[E,1],[T,0],[E,1],[T,1]]){for(let A=0;A<m;A++)b[M+A]=y[I*m+A];v==="aSnow"&&(b[M+1]=S?a:0),M+=m}u.setAttribute(v,new Ve(b,m))}return i.dispose(),u}class vo{constructor(t,e,n=!1){Zt(this,"part");Zt(this,"matrix");Zt(this,"dry");this.part=t??this,this.matrix=e,this.dry=n}sheltered(){return new vo(this.part,this.matrix,!0)}push(t,e,n){const s=_o&&!this.dry&&!this.part.dry&&!this.part.detail&&!$v.has(e),r=_o&&e==="earth";e==="snow"&&t.attributes.aSnow.array.forEach((o,a,l)=>l[a]=a%2?0:1.5),this.part.buckets[e==="ghost"?"ghost":"opaque"].push(r?Td(t,0):s?Td(t,n):t)}add(t,e,n,s=0,r=0,o=0,a=0,l=0,c=0,d=1,f=1,h=1){const u=bd(t,e,n);zr.set(a,l,c),ts.setFromEuler(zr),Br.compose(ha.set(s,r,o),ts,ua.set(d,f,h)),u.applyMatrix4(Br),u.applyMatrix4(this.matrix),this.push(u,e)}beam(t,e,n,s,r=5){const o=new U(...t),a=new U(...e),l=o.distanceTo(a),c=bd(new ht(n,n,l,r),s);ts.setFromUnitVectors(Yv,a.clone().sub(o).normalize()),Br.compose(ha.copy(o).lerp(a,.5),ts,ua.set(1,1,1)),c.applyMatrix4(Br),c.applyMatrix4(this.matrix),this.push(c,s,n*2)}crystal(t,e,n,s,r,o,a,l,c){const d=this.at(r,o,a,l,0,c);d.add(new ht(n,n*.82,s,6),t,e,0,s/2,0),d.add(new ve(n,n*1.8,6),t,e,0,s+n*.9,0)}at(t,e,n,s=0,r=0,o=0){zr.set(s,r,o),ts.setFromEuler(zr);const a=new he().compose(ha.set(t,e,n),ts,ua.set(1,1,1));return new vo(this.part,this.matrix.clone().multiply(a),this.dry)}}class Ad extends vo{constructor(e,n={}){super(null,new he,n.dry);Zt(this,"group",new ss);Zt(this,"buckets",{opaque:[],ghost:[]});Zt(this,"baked",{opaque:[],ghost:[]});Zt(this,"detail");Zt(this,"uniqueGeometry");Zt(this,"uniqueMaterial");Zt(this,"parent");Zt(this,"name");this.name=e,this.group.name=e,this.parent=n.parent??null,this.detail=n.detail??!1,this.uniqueGeometry=n.uniqueGeometry??!1,this.uniqueMaterial=n.uniqueMaterial??!1,n.pos&&this.group.position.set(...n.pos),n.rot&&this.group.rotation.set(...n.rot),n.scale&&this.group.scale.set(...n.scale),this.parent&&this.parent.group.add(this.group)}}class jv{constructor(){Zt(this,"root",new Ad("root"));Zt(this,"parts",[this.root]);Zt(this,"lights",[])}part(t,e={}){const n=new Ad(t,{parent:e.parent??this.root,...e});return this.parts.push(n),n}light(t,e,n,s,r=1){this.lights.push({color:t,pos:[e,n,s],strength:r})}base(t,e=1,n=1){const s=this.root.sheltered(),r=mi(t),o=Wv[qn],a=qn==="winter";s.add(new ht(1.02,1.1,.16,40),"baseRim",void 0,0,.08,0,0,0,0,e,1,n),s.add(new ht(1,1,.03,40),"earth",qv[qn],0,.175,0,0,0,0,e,1,n);const l=[];for(let h=0;h<5;h++){const u=r()*nt,_=.55+r()*.35,v=.045+r()*.06,g=Math.cos(u)*_*e,m=Math.sin(u)*_*n;l.push([g,m,v]),s.add(new Qn(v,0),a?"frost":"rock",void 0,g,.2,m,r()*3,r()*3,0)}const c=[],d=qn==="summer"?9:7;for(let h=0;h<d;h++){const u=r()*nt,_=.5+r()*.42,v=Math.cos(u)*_*e,g=Math.sin(u)*_*n;c.push([v,g]);const m=a?.55:qn==="summer"?1.15:1;for(let y=0;y<3;y++)s.add(new ve(.022,(.12+r()*.08)*m,4),"grass",o,v+(r()-.5)*.06,.25,g+(r()-.5)*.06,(r()-.5)*.6,0,(r()-.5)*.6)}if(qn==="fall")for(let h=0;h<9;h++){const u=r()*nt,_=.15+r()*.75;s.add(new ue(.11,0),"leaf",wd[h%wd.length],Math.cos(u)*_*e,.195,Math.sin(u)*_*n,0,r()*nt,0,1,.1,.6)}else if(qn==="spring")for(let h=0;h<6&&h<c.length;h++){const[u,_]=c[h];s.add(new ht(.006,.006,.12,3),"grass",o,u+.02,.31,_,.1,0,-.1),s.add(new ze(.05,0),"petal",Ed[h%Ed.length],u+.03,.38,_-.01,r()*3,r()*3,0)}const f=this.part("snow",{pos:[0,.19,0]});f.add(new ht(.99,.99,.045,40),"snow",void 0,0,.0225,0,0,0,0,e,1,n);for(const[h,u,_]of l)f.add(new ze(_*1.15,0),"snow",void 0,h,.03+_*.5,u,0,0,0,1,.55,1);f.group.visible=!1}compile(){const t={root:this.root.group,partNames:[],detailNames:[],bakedNames:[],uniqueGeometry:[],uniqueMaterial:[],lights:this.lights,tris:0};this.root.group.updateMatrixWorld(!0);const e=new he;for(const n of this.parts){if(!n.detail)continue;let s=n.parent;for(;s&&s.detail;)s=s.parent;if(s){e.copy(s.group.matrixWorld).invert().multiply(n.group.matrixWorld);for(const r of["opaque","ghost"])for(const o of n.buckets[r])s.baked[r].push(o.clone().applyMatrix4(e))}}for(const n of this.parts){n!==this.root&&t.partNames.push(n.name),n.detail&&t.detailNames.push(n.name),n.uniqueGeometry&&t.uniqueGeometry.push(n.name),n.uniqueMaterial&&t.uniqueMaterial.push(n.name);for(const s of["opaque","ghost"]){const r=Rd(n.buckets[s]);if(r){const a=new cn(r,xd(s));a.name=`${n.name}#${s}`,n.group.add(a),t.tris+=r.attributes.position.count/3}const o=Rd(n.baked[s]);if(o){const a=new cn(o,xd(s));a.name=`${n.name}#baked-${s}`,a.visible=!1,n.group.add(a),t.bakedNames.push(a.name)}}}return t}}function Rd(i){if(i.length===0)return null;const t=i.length===1?i[0]:nu(i,!1);if(i.length>1)for(const e of i)e.dispose();return t}function pa(i){const t=i.root.clone(!0),e={},n={};t.traverse(a=>{a.isMesh?n[a.name]=a:a!==t&&a.name&&(e[a.name]=a)});const s=[],r=[];for(const a of i.uniqueGeometry)for(const l of["opaque","ghost"]){const c=n[`${a}#${l}`];c&&(c.geometry=c.geometry.clone(),c.geometry.userData.orig=c.geometry.attributes.position.array.slice(),s.push(c.geometry))}for(const a of i.uniqueMaterial)for(const l of["opaque","ghost"]){const c=n[`${a}#${l}`];c&&(c.material=Ov(l),r.push(c.material))}const o={root:t,parts:e,meshes:n,lod:"near",setLod(a){if(a===o.lod)return;o.lod=a;const l=a==="near";for(const c of i.detailNames)e[c].visible=l;for(const c of i.bakedNames)n[c].visible=!l},dispose(){for(const a of s)a.dispose();for(const a of r)a.dispose()}};return o}const us=(i,t,e=0,n=nt)=>new Jl(i.map(([s,r])=>new Mt(s,r)),t,e,n),xo="#39e35a";function er(i,t,e=1,n=1){i.root.add(new jt(1,.07,6,40),"glow",t,0,.17,0,Math.PI/2,0,0,e,n,1)}function ru(i,t,e){const n=Math.round(t/.13);for(let s=-n;s<=n;s++)i.add(new X(.07,.03,.3),"woodDark",void 0,s/n*t,.015,e);for(const s of[-.09,.09])i.add(new X(t*2.1,.035,.03),"metal",void 0,0,.045,e+s)}function es(i,t,e,n=8,s="stone"){const r=Math.PI/n;i.add(new ht(t,t*1.06,e,n),s,void 0,0,e/2,0,0,r),i.add(new ht(t*1.09,t*1.09,.045,n),"stoneDark",void 0,0,e*.5,0,0,r),i.add(new X(.16,.24,.05),"dark",void 0,0,.12,t*1.03)}function kr(i,t,e,n=8){const s=Math.PI/n;i.add(new ht(t*1.14,t*1.02,.08,n),"stoneDark",void 0,0,e+.04,0,0,s);for(let r=0;r<n;r++){const o=r/n*nt+s;i.add(new X(.07,.11,.12),"stone",void 0,Math.cos(o)*t*1.06,e+.135,Math.sin(o)*t*1.06,0,-o)}}function tx(i,t,e,n,s=8,r="dark"){i.add(new ve(t,n,s),r,void 0,0,e+n/2,0,0,Math.PI/s),i.add(new ue(.035,0),"metal",void 0,0,e+n+.02,0)}function qe(i,t,e,n,s,r=0,o="wood"){i.add(new X(t,t,t),o,void 0,e,n+t/2,s,0,r),i.add(new X(t*1.02,t*.12,t*1.02),"woodDark",void 0,e,n+t/2,s,0,r)}function oo(i,t,e,n,s,r,o=!1){const a=o?Math.PI/2:0,l=o?s+t:s+e/2;i.add(new ht(t,t,e,9),"woodDark",void 0,n,l,r,a);for(const c of[-.3,.3]){const d=new jt(t*1.02,t*.1,3,12);i.add(d,"metal",void 0,n+0,l+(o?0:c*e),r+(o?c*e:0),o?0:Math.PI/2,0,0)}}function bo(i,t,e,n,s,r,o=1,a){const l=i.part(t,{pos:[n,s,r],detail:!0});return l.add(new ve(.11*o,.34*o,6),"glow",e,0,.17*o,0),l.add(new ve(.06*o,.2*o,5),"glow","#fff4d6",0,.1*o,.01,0,.4),l.add(new _n(.035*o,0),"glow",e,.06*o,.36*o,0,.3,.2),l.add(new _n(.03*o,0),"glow",e,-.05*o,.42*o,.02,.8,1.1),l}function nr(i,t,e,n,s,r=1){const o=i.part(t,{pos:[e,n,s],detail:!0});o.group.userData.y0=n;for(let a=0;a<3;a++){const l=(.05+a*.022)*r;o.add(new ze(l,0),"clothDark",void 0,(a%2?.03:-.03)*r,(.06+a*.14)*r,0,a,a*2)}return o}function To(i,t,e=1){i.position.y=i.userData.y0+t*.16*e;const n=.8+t*.45;i.scale.set(n,n,n)}function or(i,t,e=1){const n=t*nt;i.scale.set(1+.1*e*Math.sin(n*3),1+.16*e*Math.sin(n*2+1),1+.1*e*Math.cos(n*4)),i.rotation.y=Math.sin(n*2)*.2}function ui(i,t,e,n,s,r,o=.7,a){const l=i.root;l.add(new ht(.014,.018,o,5),"wood",void 0,n,s+o/2,r),l.add(new ue(.025,0),"metal",void 0,n,s+o+.01,r);const c=i.part(t,{pos:[n,s+o-.04,r],detail:!0}),d=new gn;return d.moveTo(0,0),d.lineTo(-.28,-.06),d.lineTo(0,-.17),c.add(new pi(d),"glow",e),c}let ou=.25;function ex(i){ou=Math.min(1,Math.max(0,i))}let au=0,lu=0;const ma=Math.PI/3;function nx(i){const t=(i+180)*Math.PI/180,e=Math.atan2(-Math.cos(t),-Math.sin(t));au=(Math.abs(e)>Math.PI/2?Math.PI-Math.abs(e):Math.abs(e))<=ma?e:Math.sign(e)*(Math.abs(e)>Math.PI/2?Math.PI-ma:ma)}function ix(i){lu=i}function Ao(i,t){cu(i,t),i.rotation.y+=au-lu}function cu(i,t){const e=.45+1.4*ou;i.rotation.y=Math.sin(t*nt*2)*.3*e,i.rotation.x=Math.sin(t*nt*3+1)*.1*e}const ga=.1,sx=1,rx=1.1,ox=.7,ax=.25,lx=.08,cx=.15,Cd=1.06,dx=.42,hx=6,ux=9,Pd=3.6,fx=25,px=.004,Us=Math.PI/180;function mx(){const i=new Ne;return i.setAttribute("position",new fe([-.5,0,-.5,.5,0,-.5,-.5,0,.5,.5,0,.5],3)),i.setAttribute("uv",new fe([0,0,1,0,0,1,1,1],2)),i.setIndex([0,2,1,2,3,1]),i}const Ld=`
uniform float uTime;
uniform float uFlicker;
varying vec2 vUv;
varying vec3 vCol;
void main() {
  vUv = uv;
  mat4 M = instanceMatrix;
  float seed = M[0][3];
  M[0][3] = 0.0;
  float rate = 4.5 + mod(seed, 7.0) * 0.6;
  vCol = instanceColor * (1.0 + uFlicker * sin(uTime * rate + seed));
  gl_Position = projectionMatrix * modelViewMatrix * M * vec4(position, 1.0);
}`,gx=`
varying vec2 vUv;
varying vec3 vCol;
void main() {
  float r = length(vUv * 2.0 - 1.0);
  float a = 1.0 - smoothstep(0.0, 1.0, r);
  a *= a;
  gl_FragColor = vec4(vCol * a, 1.0);
  #include <colorspace_fragment>
}`,_x=`
varying vec2 vUv;
varying vec3 vCol;
void main() {
  float r = length(vUv * 2.0 - 1.0);
  float a = 1.0 - smoothstep(0.5, 1.0, r);
  gl_FragColor = vec4(0.0, 0.0, 0.0, a * vCol.r);
}`,Ei=new he,Gr=new U,_a=new U,Fs=new zn,Hr=new mn,Vr=new Wt,vx=new U;class xx{constructor(t,e){Zt(this,"hemi",new M0);Zt(this,"key",new Wc);Zt(this,"back",new Wc);Zt(this,"quad",mx());Zt(this,"poolMat");Zt(this,"shadowMat");Zt(this,"pools");Zt(this,"shadows");Zt(this,"poolN",0);Zt(this,"shadowN",0);Zt(this,"sky",{darkness:0,sunAltDeg:45,sunAzDeg:180,moon:.5});Zt(this,"weather",{wet:0,rain:0,snow:0,snowing:0,overcast:0,fog:0,wind:0,windDeg:270});Zt(this,"pitch",45);Zt(this,"bearing",0);Zt(this,"poolGain",ga);Zt(this,"shDx",0);Zt(this,"shDz",1);Zt(this,"shLen",1);Zt(this,"shK",0);Zt(this,"colorCache",new Map);Zt(this,"world");this.world=t,e.add(this.hemi,this.key,this.back),this.poolMat=new dn({uniforms:{uTime:{value:0},uFlicker:{value:lx}},vertexShader:Ld,fragmentShader:gx,transparent:!0,depthWrite:!1,blending:Xs,side:an,forceSinglePass:!0}),this.shadowMat=new dn({uniforms:{uTime:{value:0},uFlicker:{value:0}},vertexShader:Ld,fragmentShader:_x,transparent:!0,depthWrite:!1,side:an,forceSinglePass:!0}),this.shadows=this.make(this.shadowMat,512,1),this.pools=this.make(this.poolMat,256,2),this.apply()}make(t,e,n){const s=new po(this.quad,t,e);return s.instanceColor=new Zs(new Float32Array(e*3),3),s.instanceMatrix.setUsage(Li),s.instanceColor.setUsage(Li),s.frustumCulled=!1,s.renderOrder=n,s.count=0,this.world.add(s),s}grow(t,e,n,s){if(e<=t.instanceMatrix.count)return t;this.world.remove(t),t.dispose();let r=t.instanceMatrix.count;for(;r<e;)r*=2;return this.make(n,r,s)}setSky(t){Object.assign(this.sky,t),Sd(this.sky.darkness,this.weather,this.sky.moon),this.apply()}getSky(){return{...this.sky}}setWeather(t){Object.assign(this.weather,t),Sd(this.sky.darkness,this.weather,this.sky.moon),this.apply()}getWeather(){return{...this.weather}}setCamera(t,e){t===this.pitch&&e===this.bearing||(this.pitch=t,this.bearing=e,this.apply())}apply(){const t=zv(),{darkness:e,sunAltDeg:n,sunAzDeg:s,moon:r}=this.sky,o=this.pitch*Us,a=this.bearing*Us,l=Nn.uToCam.value.set(-Math.sin(a)*Math.sin(o),Math.cos(o),Math.cos(a)*Math.sin(o)).normalize();this.hemi.color.copy(t.hemiSky),this.hemi.groundColor.copy(t.hemiGround),this.hemi.intensity=t.hemiIntensity;const c=Math.max(fx,n)*Us,d=s*Us,f=vx.set(Math.sin(d)*Math.cos(c),Math.sin(c),-Math.cos(d)*Math.cos(c)),h=Gr.set(l.x*.9+.3,.95,l.z*.9+.1).normalize();this.key.position.copy(f).lerp(h,e).normalize(),this.key.color.copy(t.keyColor);const u=.82+.36*r;this.key.intensity=t.keyIntensity*(1+(u-1)*e),this.back.position.set(Math.sin(a)*Math.sin(o)-l.x*.2,.55,-Math.cos(a)*Math.sin(o)-l.z*.2).normalize(),this.back.color.copy(t.backColor),this.back.intensity=t.backIntensity;const{wet:_,overcast:v,fog:g}=this.weather;this.poolGain=(ga+(sx-ga)*e)*(1+.3*_),this.shDx=-Math.sin(d),this.shDz=Math.cos(d);const m=Math.max(ux,n)*Us,y=Math.min(1,v*.85+g*.6);this.shLen=Math.min(Pd,1/Math.tan(m))*(1-.4*y),this.shK=dx*Math.min(1,Math.max(0,n/hx))*(1-.9*y)}begin(t,e,n){this.poolMat.uniforms.uTime.value=t/1e3%3600,this.poolN=0,this.shadowN=0,this.pools=this.grow(this.pools,e,this.poolMat,2),this.shadows=this.grow(this.shadows,n,this.shadowMat,1)}colorOf(t){let e=this.colorCache.get(t);return e||(e=new Wt(t),this.colorCache.set(t,e)),e}pool(t,e,n,s,r,o,a){const l=this.pools;if(this.poolN>=l.instanceMatrix.count)return;const c=this.poolGain*o;Vr.copy(this.colorOf(r)).multiplyScalar(c),Ei.compose(Gr.set(t,e,n),Fs.identity(),_a.set(s*2,1,s*2)),Ei.elements[3]=a%64,l.setMatrixAt(this.poolN,Ei),l.setColorAt(this.poolN,Vr),this.poolN++}poolFor(t,e,n,s,r,o,a,l){this.pool(t,e,n,s*(rx+ox*Math.min(1.6,o)+ax*a),r,Math.min(1.2,o),l)}shadow(t,e,n,s,r,o,a=1){const l=this.shadows,c=px*Math.max(n,s);if(this.shadowN<l.instanceMatrix.count&&(Hr.set(0,r,0),Fs.setFromEuler(Hr),Ei.compose(Gr.set(t,c,e),Fs,_a.set(n*2*Cd*a,1,s*2*Cd*a)),l.setMatrixAt(this.shadowN,Ei),l.setColorAt(this.shadowN,Vr.setScalar(cx)),this.shadowN++),this.shK>.01&&o>0&&this.shadowN<l.instanceMatrix.count){const d=Math.max(n,s),f=Math.max(d,Math.min(Pd*d,o*d*this.shLen)),h=Math.atan2(-this.shDz,this.shDx),u=(f-d)/2;Hr.set(0,h,0),Fs.setFromEuler(Hr),Ei.compose(Gr.set(t+this.shDx*u,c*1.5,e+this.shDz*u),Fs,_a.set(f+d,1,Math.min(n,s)*1.9)),l.setMatrixAt(this.shadowN,Ei),l.setColorAt(this.shadowN,Vr.setScalar(this.shK)),this.shadowN++}}end(){this.pools.count=this.poolN,this.poolN&&(this.pools.instanceMatrix.needsUpdate=!0,this.pools.instanceColor.needsUpdate=!0),this.shadows.count=this.shadowN,this.shadowN&&(this.shadows.instanceMatrix.needsUpdate=!0,this.shadows.instanceColor.needsUpdate=!0)}stats(){return{weather:this.getWeather(),pools:this.poolN,shadows:this.shadowN,darkness:+this.sky.darkness.toFixed(3),sunAltDeg:+this.sky.sunAltDeg.toFixed(1),sunAzDeg:+this.sky.sunAzDeg.toFixed(1),moon:+this.sky.moon.toFixed(2),poolGain:+this.poolGain.toFixed(3),sunShadow:+this.shK.toFixed(3),shadowLen:+this.shLen.toFixed(2)}}dispose(){this.world.remove(this.pools,this.shadows),this.pools.dispose(),this.shadows.dispose(),this.poolMat.dispose(),this.shadowMat.dispose(),this.quad.dispose()}}const Mx={dust:620,burst:820,ring:720,implode:640,wisps:900},Sx={dust:11,burst:14,ring:1,implode:12,wisps:10},va="#b9a27c",yx=40,wx=48,bi=512,Wr=2.399963;function pn(i,t){let e=i*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}const Xr=i=>1-(1-i)*(1-i),Ex=i=>i*i*(3-2*i),bx=`
varying vec3 vCol;
varying float vA;
void main() {
  mat4 M = instanceMatrix;
  vA = M[0][3];
  M[0][3] = 0.0;
  vCol = instanceColor;
  gl_Position = projectionMatrix * modelViewMatrix * M * vec4(position, 1.0);
}`,Tx=`
varying vec3 vCol;
varying float vA;
void main() {
  gl_FragColor = vec4(vCol, vA);
  #include <colorspace_fragment>
}`,xa=new he,Ax=new U,Rx=new U,Id=new zn,Dd=new mn;class Cx{constructor(t){Zt(this,"effects",[]);Zt(this,"dust");Zt(this,"motes");Zt(this,"rings");Zt(this,"mats",[]);Zt(this,"geos",[]);Zt(this,"world");Zt(this,"colorCache",new Map);Zt(this,"log",[]);Zt(this,"particles",0);Zt(this,"dustN",0);Zt(this,"moteN",0);Zt(this,"ringN",0);this.world=t;const e=new _n(1,0),n=new Ql(.82,1,24);n.rotateX(-Math.PI/2),this.geos.push(e,n),this.dust=this.make(e,Pi,3),this.motes=this.make(e,Xs,4),this.rings=this.make(n,Pi,3)}make(t,e,n){const s=new dn({vertexShader:bx,fragmentShader:Tx,transparent:!0,depthWrite:!1,blending:e,side:an,forceSinglePass:!0});this.mats.push(s);const r=new po(t,s,bi);return r.instanceColor=new Zs(new Float32Array(bi*3),3),r.instanceMatrix.setUsage(Li),r.instanceColor.setUsage(Li),r.frustumCulled=!1,r.renderOrder=n,r.count=0,r.visible=!1,r.name=`fx-${e===Xs?"motes":t===this.geos[1]?"rings":"dust"}`,this.world.add(r),r}colorOf(t){let e=this.colorCache.get(t);return e||(e=new Wt(t),this.colorCache.set(t,e)),e}spawn(t,e,n,s,r,o,a,l=1){this.effects.length>=wx&&this.effects.shift();const c=this.effects.length*7919+(a|0)&65535;this.effects.push({kind:t,x:e,y:n,z:s,s:r*l,color:this.colorOf(o),t0:a,dur:Mx[t],n:Sx[t],seed:c}),this.log.push(`${t}@${Math.round(a)}`),this.log.length>yx&&this.log.shift()}landing(t,e,n,s){this.spawn("dust",t,.02*n,e,n,va,s),this.spawn("ring",t,.012*n,e,n,va,s,.9)}puff(t,e,n,s){this.spawn("dust",t,.02*n,e,n,va,s,.8)}burst(t,e,n,s,r,o){this.spawn("burst",t,e,n,s,r,o)}pulse(t,e,n,s,r){this.spawn("ring",t,.014*n,e,n,s,r,1.4),this.spawn("burst",t,1.1*n,e,n,s,r,.8)}wisps(t,e,n,s,r,o){this.spawn("wisps",t,e,n,s,r,o)}implode(t,e,n,s,r,o){this.spawn("implode",t,e,n,s,r,o),this.spawn("ring",t,.014*s,n,s,r,o,.7)}active(){return this.effects.length>0}push(t,e,n,s,r,o,a,l,c,d,f){Dd.set(c,c*1.7,0),Id.setFromEuler(Dd),xa.compose(Ax.set(n,s,r),Id,Rx.set(o,a,l)),xa.elements[3]=f,t.setMatrixAt(e,xa),t.setColorAt(e,d)}tick(t){this.dustN=0,this.moteN=0,this.ringN=0;for(let e=this.effects.length-1;e>=0;e--){const n=this.effects[e],s=(t-n.t0)/n.dur;if(s>=1){this.effects.splice(e,1);continue}if(s<0)continue;const{x:r,y:o,z:a,s:l,color:c,n:d,seed:f}=n;switch(n.kind){case"dust":{for(let h=0;h<d&&this.dustN<bi;h++){const u=h*Wr+pn(f,h)*.9,_=(.55+.35*pn(f,h+50))*(.5+1.1*Xr(s))*l,v=(.05+.13*(1-s)*(.6+.6*pn(f,h+90)))*l,g=.22*l*Math.sin(Math.PI*Math.min(1,s*1.3))*(.5+pn(f,h+30));this.push(this.dust,this.dustN++,r+Math.cos(u)*_,o+g+v*.5,a+Math.sin(u)*_,v,v,v,s*3+h,c,.85*(1-s*s))}break}case"burst":{for(let h=0;h<d&&this.moteN<bi;h++){const u=h*Wr+pn(f,h)*1.2,_=(.15+.55*pn(f,h+40))*Xr(s)*l,v=(.25+.9*pn(f,h+80))*Xr(s)*l,g=(.03+.09*(1-s))*l;this.push(this.motes,this.moteN++,r+Math.cos(u)*_,o+v,a+Math.sin(u)*_,g,g,g,s*4+h,c,1-s*s)}break}case"wisps":{for(let h=0;h<d&&this.moteN<bi;h++){const u=h*Wr+pn(f,h)*1.5+s*1.2,_=(.2+.5*pn(f,h+40))*(.3+.7*s)*l,v=(.1+1.3*s)*l+Math.sin(s*9+h)*.05*l,g=(.03+.07*Math.sin(Math.PI*s))*l;this.push(this.motes,this.moteN++,r+Math.cos(u)*_,o+v,a+Math.sin(u)*_,g,g,g,s*2+h,c,.9*(1-s))}break}case"implode":{for(let h=0;h<d&&this.moteN<bi;h++){const u=h*Wr+pn(f,h)*1.2,_=(1.2+.8*pn(f,h+40))*(1-Ex(s))*l,v=(pn(f,h+80)-.3)*.8*l*(1-s),g=(.03+.08*s)*l;this.push(this.motes,this.moteN++,r+Math.cos(u)*_,o+v,a+Math.sin(u)*_,g,g,g,s*5+h,c,.4+.6*s)}break}case"ring":{if(this.ringN<bi){const h=(.7+1.4*Xr(s))*l;this.push(this.rings,this.ringN++,r,o,a,h,1,h,0,c,.8*(1-s)*(1-s))}break}}}this.flush(this.dust,this.dustN),this.flush(this.motes,this.moteN),this.flush(this.rings,this.ringN),this.particles=this.dustN+this.moteN+this.ringN}flush(t,e){t.count=e,t.visible=e>0,e&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}stats(){return{effects:this.effects.length,particles:this.particles,log:[...this.log]}}clearLog(){this.log.length=0}dispose(){this.world.remove(this.dust,this.motes,this.rings),this.dust.dispose(),this.motes.dispose(),this.rings.dispose();for(const t of this.mats)t.dispose();for(const t of this.geos)t.dispose();this.effects.length=0}}const Os="#ffb56b",Px=.1,Lx=1.7,Nd=i=>Math.min(Lx,1+Px*Math.max(0,(i??1)-1)),Ix={front:"z",build(i){i.base(11);const t=i.root.at(0,.185,0),e=t.sheltered();t.add(new ht(.78,.82,.12,8),"stone",void 0,0,.06,0,0,Math.PI/8),e.add(new ht(.6,.64,.12,8),"stone",void 0,0,.18,0,0,Math.PI/8),e.add(new ht(.44,.48,.1,8),"stoneDark",void 0,0,.29,0,0,Math.PI/8);for(let l=0;l<4;l++){const c=Math.PI/4+l*Math.PI/2,d=Math.cos(c)*.7,f=Math.sin(c)*.7;t.add(new ht(.065,.11,.78,4),"stoneDark",void 0,d,.45,f,0,c),t.add(new ht(.1,.08,.06,4),"bronze",void 0,d,.86,f,0,c),t.add(new ue(.065,0),"glow",Os,d,1,f,0,c,0,1,1.4,1);for(const _ of[-1,1])t.add(new X(.02,.34,.045),"glow",Os,d+Math.cos(c)*.068*_,.5,f+Math.sin(c)*.068*_,0,-c,_*.03);const h=l*Math.PI/2,u=t.at(0,0,0,0,h);for(let _=0;_<3;_++)u.add(new X(.1,.08+_*.08,.26),_%2?"stoneDark":"stone",void 0,.88-_*.1,.04+_*.04,0)}for(let l=0;l<8;l++){const c=t.at(0,0,0,0,l*Math.PI/4+Math.PI/8);c.add(new X(.3,.02,.035),"glow",Os,.29,.342,0),c.add(new X(.13,.02,.035),"glow",Os,.53,.242,0),c.add(new X(.15,.02,.035),"glow",Os,.71,.122,0)}t.add(new jt(.62,.022,4,8),"bronze",void 0,0,.24,0,Math.PI/2,0,Math.PI/8);const n=i.part("heart",{pos:[0,1.205,0]}),s=i.part("core",{parent:n});s.add(new ht(.27,.23,.26,6),"copper",void 0,0,.03,0),s.add(new ve(.27,.4,6),"copper",void 0,0,.36,0),s.add(new ve(.23,.34,6),"copper",void 0,0,-.27,0,Math.PI),s.add(new ht(.285,.285,.035,6),"glow","#ffd9a0",0,.16,0),i.part("ringA",{parent:n,rot:[1.2,0,.3],detail:!0}).add(new jt(.48,.018,3,28),"glow","#ffc98a"),i.part("ringB",{parent:n,rot:[1.9,0,-.5],detail:!0}).add(new jt(.4,.014,3,24),"glow","#ffc98a");const a=i.part("orbit",{parent:n,detail:!0});for(let l=0;l<5;l++){const c=l/5*nt;a.add(new _n(.06,0),"glow","#ffb56b",Math.cos(c)*.66,Math.sin(c*2)*.12,Math.sin(c)*.66,c,c)}i.light("#ffae5a",0,1.2,0,1.3)},animate({parts:i},t,e){i.core.rotation.y=t*nt,i.heart.position.y=1.205+Math.sin(t*nt)*.05;const n=Nd(e);i.heart.scale.set(n,n,n),i.ringA.rotation.z=t*nt,i.ringB.rotation.z=-t*nt,i.orbit.rotation.y=t*nt/5},pulse({parts:i},t,e){const n=Nd(e)*(1+.5*Math.sin(Math.PI*t));i.heart.scale.set(n,n,n),i.heart.position.y=1.205+.18*Math.sin(Math.PI*t)}},qr=.55,Ud=1.12,Dx=.999,Fd=i=>i>=Dx,Ma=i=>Math.min(1,Math.max(0,i??1)),Od="#9acd32",Bd="#c0c8d0";function Nx(i,t,e){if(e==="station"){er(i,Bd),ru(t,.74,.62),t.add(new ht(.025,.035,.8,5),"dark",void 0,-.72,.4,.3),t.add(new X(.3,.08,.025),"tunic",void 0,-.59,.72,.3,0,0,.35),t.add(new ue(.05,0),"glow",Bd,-.72,.84,.3);return}er(i,Od);for(const[n,s,r,o,a]of[[-.62,.42,.3,.16,.5],[-.38,.68,.24,-.2,.2],[.4,.7,.28,.12,-.3]]){const l=t.at(n,0,s,0,a,o);l.add(new X(.2,r,.06),"stone",void 0,0,r/2,0),l.add(new ht(.1,.1,.06,9),"stone",void 0,0,r,0,Math.PI/2)}t.beam([-.68,0,-.32],[-.6,.42,-.36],.045,"dark"),t.beam([-.6,.42,-.36],[-.74,.8,-.3],.032,"dark"),t.beam([-.6,.42,-.36],[-.36,.7,-.44],.024,"dark"),t.beam([-.67,.62,-.33],[-.88,.76,-.4],.018,"dark"),t.beam([-.74,.8,-.3],[-.62,1,-.26],.018,"dark"),t.beam([-.48,.56,-.4],[-.44,.78,-.32],.015,"dark"),t.add(new ue(.045,0),"glow",Od,-.4,.6,-.4)}const Sa=i=>({front:"z",build(t,e){t.base(23);const n=t.root.at(0,.185,0);i&&Nx(t,n,i),[[.42,0,.1,0],[.28,-.36,.06,.2],[.24,.32,.05,-.22],[.18,.1,.04,.4]].forEach(([u,_,v,g],m)=>n.add(new Qn(u,0),"rock",void 0,_,v,g,m,m*2,0,1,.55,1));const r=t.part("crystals",{pos:[0,.185,0],uniqueMaterial:!0}),o=mi(5);r.crystal("mana",e,.17,.62,0,.12,0,.06,-.05),[[-.22,.1,.12,.4,.1,.5],[.2,.08,-.08,.34,-.2,-.45],[.08,.1,.22,.28,.5,-.15],[-.12,.08,-.2,.26,-.4,.3],[.28,.05,.16,.2,.3,-.7],[-.32,.05,-.05,.18,0,.8]].forEach(([u,_,v,g,m,y])=>r.crystal("mana",e,.06+o()*.05,g,u,_,v,m,y));const l=t.part("sparkle",{pos:[0,.185+.95,0]});for(let u=0;u<6;u++){const _=u/6*nt;l.add(new _n(.045,0),"glow",e,Math.cos(_)*.3,u%2*.12,Math.sin(_)*.3,_,_)}l.group.visible=!1;const c=[0,1.75,0];for(let u=0;u<3;u++){const _=u/3*nt+.5;n.beam([Math.cos(_)*.72,.02,Math.sin(_)*.72],c,.03,"wood")}for(let u=0;u<3;u++){const _=u/3*nt+.5,v=(u+1)/3*nt+.5;n.beam([Math.cos(_)*.5,.55,Math.sin(_)*.5],[Math.cos(v)*.5,.55,Math.sin(v)*.5],.018,"woodDark")}t.part("pulley",{pos:[0,.185+1.66,0],rot:[Math.PI/2,0,0],detail:!0}).add(new ht(.09,.09,.05,10),"metal"),t.part("rope",{pos:[.09,.185+1.4,0],detail:!0}).add(new ht(.008,.008,1,4),"clothDark"),t.part("bucket",{pos:[.09,.185+1.2,0],detail:!0}).add(new ht(.075,.055,.11,8),"woodDark"),n.add(new X(.035,.55,.035),"woodDark",void 0,.72,.27,.32),n.add(new ue(.06,0),"glow",e,.72,.6,.32),t.light(e,0,.8,0,1.2),t.light(e,.72,.8,.32,.5)},animate({parts:t,meshes:e},n,s){const r=1.24+(Math.sin(n*nt)*.5+.5)*.22;t.bucket.position.y=.185+r,t.rope.scale.y=1.62-r,t.rope.position.y=.185+(1.62+r)/2+.03,t.pulley.rotation.y=n*nt;const o=Ma(s),a=Fd(o),l=qr+(Ud-qr)*o;t.crystals.scale.set(l,l,l);const c=e["crystals#opaque"].material;c.emissiveIntensity=c.userData.base*(a?1.35+.6*Math.sin(n*nt*2):1+.35*Math.sin(n*nt));const d=t.sparkle;d.visible=a,a&&(d.rotation.y=n*nt,d.position.y=.185+.95+Math.sin(n*nt*2)*.06)},pulse({parts:t},e,n){const s=Ma(n),r=(qr+(Ud-qr)*s)*(1+.3*Math.sin(Math.PI*e));t.crystals.scale.set(r,r,r)},poolGain(t,e){if(e!==0)return 1;const n=Ma(t);return(.3+.7*n)*(Fd(n)?1.35:1)}}),Ws=[-.25,.185,0],Yr=(i,t,e)=>[Ws[0]+i,Ws[1]+t,Ws[2]+e],Ux={front:"x",build(i,t){i.base(37,1.3,.85);const e=i.root.at(...Ws);e.add(new X(1.2,.1,.66),"wood",void 0,0,.4,0);for(const v of[-.33,.33])e.add(new X(1.2,.14,.04),"woodDark",void 0,0,.5,v);const n=[];for(let v=0;v<=10;v++){const g=Math.PI*v/10;n.push([Math.cos(g)*.36,Math.sin(g)*.42])}const s=new gn;n.forEach(([v,g],m)=>m?s.lineTo(v,g):s.moveTo(v,g)),s.lineTo(-.36,0),s.lineTo(.36,0);const r=new mo;n.slice().reverse().forEach(([v,g],m)=>m?r.lineTo(v*.9,g*.9):r.moveTo(v*.9,g*.9)),s.holes.push(r);const o=new ms(s,{depth:.95,bevelEnabled:!1});o.translate(0,0,-.475),e.add(o,"cloth",void 0,-.08,.45,0,0,Math.PI/2);for(const v of[-.5,-.18,.14,.38])e.add(new jt(.37,.014,3,10,Math.PI),"clothDark",void 0,v,.45,0,0,Math.PI/2);const a=new gn;n.forEach(([v,g],m)=>m?a.lineTo(v*.9,g*.9):a.moveTo(v*.9,g*.9)),e.add(new pi(a),"dark",void 0,.38,.45,0,0,Math.PI/2);const l=i.part("cargo",{pos:Yr(-.72,.45,0)});l.add(new X(.2,.2,.2),"wood",void 0,0,.1,.12,0,.3),l.add(new X(.15,.15,.15),"woodDark",void 0,0,.275,.1,0,.7),l.add(new ze(.11,0),"mana",t,-.02,.09,-.18,.4,.2,0,1,.8,1),l.add(new ze(.085,0),"mana",t,.05,.25,-.14,.1,.9,.2,1,.8,1),l.add(new ze(.07,0),"mana",t,.12,.4,.02,.6,.3,.1,1,.75,1),l.group.visible=!1,e.add(new ht(.09,.09,.22,10),"woodDark",void 0,-.2,.52,.41,Math.PI/2);for(const v of[-.07,.07])e.add(new jt(.092,.01,3,12),"metal",void 0,-.2+v,.52,.41,0,Math.PI/2);let c=0;for(const v of[-.4,.3])for(const g of[-.4,.4]){const m=i.part(`wheel${c++}`,{pos:Yr(v,.25,g),detail:!0});m.add(new jt(.2,.03,4,14),"woodDark"),m.add(new ht(.045,.045,.08,8),"metal",void 0,0,0,0,Math.PI/2);for(let y=0;y<6;y++)m.add(new X(.018,.38,.018),"wood",void 0,0,0,0,0,0,y*Math.PI/6)}e.add(new X(.16,.04,.5),"woodDark",void 0,.5,.6,0);const d=e.at(.5,.62,0);d.add(new ve(.12,.3,7),"tunic",void 0,0,.15,0),d.add(new ze(.075,0),"skin",void 0,0,.36,0),d.add(new ve(.095,.16,7),"tunic",void 0,0,.44,-.01);for(const v of[-.2,.2])e.beam([.6,.4,v],[1.02,.5,v*.6],.014,"woodDark");const f=i.part("mule",{pos:Yr(1.22,.2,0),detail:!0});f.add(new X(.46,.2,.2),"mule",void 0,0,.35,0);const h=i.part("head",{parent:f,pos:[.26,.45,0],detail:!0});h.add(new X(.1,.2,.12),"mule",void 0,0,.05,0,0,0,-.5),h.add(new X(.2,.1,.1),"mule",void 0,.1,.12,0,0,0,-.35);for(const v of[-.04,.04])h.add(new ve(.025,.12,4),"mule",void 0,.02,.22,v,v*3,0,.2);f.add(new ve(.02,.16,4),"hoof",void 0,-.25,.32,0,0,0,2.4),[[.16,.07,0],[.16,-.07,.5],[-.16,.07,.5],[-.16,-.07,0]].forEach(([v,g],m)=>{const y=i.part(`hip${m}`,{parent:f,pos:[v,.28,g],detail:!0});y.add(new X(.05,.26,.05),"mule",void 0,0,-.13,0),y.add(new X(.055,.04,.055),"hoof",void 0,0,-.27,0)}),e.add(new X(.03,.5,.03),"woodDark",void 0,.6,.75,.26),i.part("hang",{pos:Yr(.62,.98,.26),detail:!0}).add(new ue(.055,0),"glow",t,0,-.09,0),i.light(t,.35,.95,.26,1)},animate({parts:i},t,e){const n=Math.min(1,Math.max(0,e??0)),s=i.cargo;if(s.visible=n>.001,s.visible){const o=.55+.45*n;s.scale.set(o,o,o)}for(let o=0;o<4;o++)i[`wheel${o}`].rotation.z=-t*nt/6;const r=[0,.5,.5,0];for(let o=0;o<4;o++)i[`hip${o}`].rotation.z=Math.sin((t+r[o])*nt)*.45;i.mule.position.y=Ws[1]+.2+Math.abs(Math.sin(t*nt*2))*.015,i.head.rotation.z=Math.sin(t*nt*2)*.06,i.hang.rotation.x=Math.sin(t*nt)*.35}},Fl={front:"z",build(i){i.base(41);const t=i.part("f",{pos:[0,.33,0],dry:!0});i.part("cloak",{parent:t,detail:!0,uniqueGeometry:!0}).add(us([[.6,0],[.5,.3],[.42,.7],[.35,1.05],[.28,1.3],[.16,1.45]],11),"ghost"),t.add(us([[.05,1.9],[.2,1.84],[.3,1.66],[.31,1.46],[.25,1.3]],11,.35,nt-.7),"ghost"),t.add(new ze(.19,0),"void",void 0,0,1.56,.1,0,0,0,1,1,.6);for(const s of[-.07,.07])t.add(new ue(.04,0),"eye",void 0,s,1.58,.23);for(const s of[-1,1]){const r=i.part(s<0?"armL":"armR",{parent:t,pos:[s*.3,1.28,.04],detail:!0});r.add(new ve(.12,.6,6),"ghost",void 0,0,-.28,.12,Math.PI+.5,0,0);for(let o=-1;o<=1;o++)r.add(new ve(.018,.14,4),"claw",void 0,o*.04,-.52,.34,2.2,0,o*.2)}const n=i.part("wisps",{parent:t,detail:!0});for(let s=0;s<6;s++){const r=s/6*nt;n.add(new _n(.045,0),"glow","#a9b0ff",Math.cos(r)*.72,.1+s%3*.12,Math.sin(r)*.72,r,r)}i.light("#8f96ff",0,1.2,.3,.8),i.light("#ff4d5e",0,1.9,.5,.35)},animate({parts:i,meshes:t,lod:e},n){const s=i.f;if(s.position.y=.33+Math.sin(n*nt)*.07,s.rotation.y=Math.sin(n*nt)*.12,e!=="near")return;const r=t["cloak#ghost"].geometry,o=r.attributes.position,a=r.userData.orig;for(let l=0;l<o.count;l++){const c=a[l*3],d=a[l*3+1],f=a[l*3+2],h=Math.atan2(f,c),u=Math.max(0,1-d/.6),_=1+u*(.1*Math.sin(3*h+n*nt)+.06*Math.cos(5*h-n*nt));o.setXYZ(l,c*_,d+u*.1*Math.sin(4*h-n*nt),f*_)}o.needsUpdate=!0,i.armL.rotation.x=-.15+Math.sin(n*nt)*.12,i.armR.rotation.x=-.15+Math.sin(n*nt+1)*.12,i.wisps.rotation.y=n*nt/6,i.wisps.position.y=Math.sin(n*nt*2)*.04}},Fx={front:"z",build(i){i.base(53);const t=i.root.at(0,.185,0),e=mi(9);for(const h of[2.3,2.9,3.5,4.1,4.7]){const u=.5+e()*.3,_=Math.cos(h)*.72,v=Math.sin(h)*.72;t.add(new X(.16,u,.12),"riftStone",void 0,_,u/2-.02,v,(e()-.5)*.25,-h,(e()-.5)*.25)}t.add(new ht(.42,.5,.03,9),"void",void 0,0,.01,0),t.add(new jt(.46,.025,3,18),"glow","#b06bff",0,.03,0,Math.PI/2);const n=i.part("tear",{pos:[0,1.185,0]}),s=[],r=18;for(let h=0;h<r;h++){const u=h/r*nt,_=h%2?.82:1.05;s.push([Math.cos(u)*.36*_,Math.sin(u)*.62*_])}const o=new gn;s.forEach(([h,u],_)=>_?o.lineTo(h,u):o.moveTo(h,u));const a=new mo;s.slice().reverse().forEach(([h,u],_)=>_?a.lineTo(h*.84,u*.84):a.moveTo(h*.84,u*.84)),o.holes.push(a);const l=new ms(o,{depth:.06,bevelEnabled:!1});l.translate(0,0,-.03),n.add(l,"glow","#9b4df0");const c=new gn;s.forEach(([h,u],_)=>_?c.lineTo(h*.86,u*.86):c.moveTo(h*.86,u*.86)),n.add(new pi(c),"void"),[[.24,1],[.17,-2],[.1,3]].forEach(([h],u)=>{const _=i.part(`swirl${u}`,{parent:n,scale:[1,1.6,1],detail:!0});i.part(`arc${u}`,{parent:_,detail:!0}).add(new jt(h,.016,3,16,nt*.7),"glow","#d3a8ff",0,0,.02)});const f=i.part("debris",{pos:[0,.185,0],detail:!0});for(let h=0;h<7;h++){const u=h/7*nt;f.add(new Qn(.04+h%3*.015,0),"riftStone",void 0,Math.cos(u)*.55,.25+h%4*.18,Math.sin(u)*.35,u,u)}i.light("#a24dff",0,1.2,.25,1.5)},animate({parts:i},t){const e=[1,-2,3];for(let n=0;n<3;n++)i[`arc${n}`].rotation.z=t*nt*e[n];i.debris.rotation.y=t*nt/7,i.tear.scale.set(1+Math.sin(t*nt)*.03,1+Math.cos(t*nt)*.03,1)}},du={you:{seed:67,cloak:"hero",tunic:"tunic",ring:"#6fb3ff",gem:"#9fd0ff",head:"hood",hand:"staff",pack:!0},cleric:{seed:61,cloak:"ivory",tunic:"cloth",ring:"#ffd54a",gem:"#ffe08a",head:"circlet",hand:"mace",pack:!1},fighter:{seed:59,cloak:"tunic",tunic:"metal",ring:"#cd7f32",gem:"#ffb070",head:"helm",hand:"sword",pack:!1},wizard:{seed:57,cloak:"violet",tunic:"violet",ring:"#7b68ee",gem:"#c8b4ff",head:"hat",hand:"staff",pack:!1}};function hu(i,t){i.base(t.seed);const e=i.root.at(0,.185,0);e.add(new jt(.9,.022,3,44),"glow",t.ring,0,.02,0,Math.PI/2);for(const s of[-.08,.08])e.add(new X(.09,.1,.15),"leather",void 0,s,.05,.02);const n=i.part("body",{pos:[0,.185,0],dry:!0});switch(n.add(us([[.3,.05],[.27,.4],[.2,.8],[.14,.98]],10,.5,nt-1),t.cloak),n.add(new ht(.13,.17,.55,8),t.tunic,void 0,0,.62,0),n.add(new jt(.16,.022,3,10),"leather",void 0,0,.6,0,Math.PI/2),n.add(new X(.05,.05,.02),"metal",void 0,0,.6,.17),n.add(new ze(.13,1),"skin",void 0,0,1.1,0),t.head){case"hood":n.add(us([[.02,1.36],[.13,1.32],[.17,1.18],[.16,1.02],[.13,.96]],10,.45,nt-.9),t.cloak);break;case"circlet":n.add(new jt(.12,.018,4,12),"glow",t.gem,0,1.17,0,Math.PI/2),n.add(new Qe(.13,8,5,0,nt,0,1.2),"leather",void 0,0,1.11,-.01);break;case"helm":n.add(new Qe(.15,8,5,0,nt,0,1.7),"bronze",void 0,0,1.1,0),n.add(new X(.04,.16,.06),"bronze",void 0,0,1.06,.13),n.add(new X(.04,.12,.3),"tunic",void 0,0,1.28,-.04);break;case"hat":n.add(new ht(.26,.26,.025,10),t.cloak,void 0,0,1.19,0),n.add(new ve(.15,.42,9),t.cloak,void 0,.02,1.4,-.02,0,0,-.18),n.add(new jt(.14,.015,3,10),"glow",t.gem,0,1.22,0,Math.PI/2);break}if(t.pack?(n.add(new X(.24,.3,.13),"leather",void 0,0,.8,-.2),n.add(new ht(.055,.055,.32,8),"cloth",void 0,0,1,-.2,0,0,Math.PI/2)):t.hand==="sword"?(n.add(new ht(.24,.24,.03,12),"woodDark",void 0,0,.78,-.2,Math.PI/2),n.add(new Qe(.06,6,4),"bronze",void 0,0,.78,-.23),n.add(new jt(.23,.015,3,14),"bronze",void 0,0,.78,-.2)):t.hand==="mace"?(n.add(new X(.16,.14,.1),"leather",void 0,.16,.5,-.12,0,.4),n.add(new ht(.035,.035,.3,6),"cloth",void 0,0,.9,-.19,0,0,.4)):(n.add(new X(.16,.2,.06),"leather",void 0,0,.75,-.19,0,0,.1),n.add(new X(.17,.03,.07),"glow",t.gem,0,.75,-.19,0,0,.1)),n.beam([.14,.92,0],[.27,.72,.1],.045,t.tunic==="metal"?"bronze":t.tunic),n.beam([-.14,.92,0],[-.2,.62,.06],.045,t.tunic==="metal"?"bronze":t.tunic),t.tunic==="metal"){for(const s of[-.15,.15])n.add(new Qe(.08,6,4,0,nt,0,1.6),"bronze",void 0,s,.92,0);n.add(new X(.08,.06,.03),"bronze",void 0,0,.6,.17)}if(t.hand==="staff"){e.beam([.3,0,.12],[.28,1.45,.1],.022,"wood");const s=i.part("gem",{pos:[.28,.185+1.56,.1],detail:!0});s.group.userData.y0=s.group.position.y,s.add(new ue(.07,0),"glow",t.gem,0,0,0,0,0,0,1,1.6,1);for(let r=0;r<3;r++){const o=r/3*nt;e.beam([.28,1.44,.1],[.28+Math.cos(o)*.06,1.6,.1+Math.sin(o)*.06],.008,"wood")}i.light(t.gem,.28,1.75,.1,1.1)}else if(t.hand==="mace"){e.beam([.3,.55,.12],[.3,1.25,.1],.02,"woodDark");const s=i.part("gem",{pos:[.3,.185+1.3,.1],detail:!0});s.group.userData.y0=s.group.position.y,s.add(new Qn(.075,0),"glow",t.gem);for(let r=0;r<4;r++)s.add(new X(.02,.1,.05),"bronze",void 0,Math.cos(r/4*nt)*.075,0,Math.sin(r/4*nt)*.075,0,-(r/4)*nt);i.light(t.gem,.3,1.45,.1,.9)}else{e.add(new X(.05,.62,.014),"metal",void 0,.3,.52,.12),e.add(new X(.16,.03,.04),"bronze",void 0,.3,.84,.12),e.add(new ht(.02,.02,.16,6),"leather",void 0,.3,.94,.12);const s=i.part("gem",{pos:[.3,.185+1.04,.12],detail:!0});s.group.userData.y0=s.group.position.y,s.add(new ue(.035,0),"glow",t.gem),i.light(t.gem,.3,1.1,.12,.5)}}const uu=({parts:i},t)=>{i.body.scale.y=1+Math.sin(t*nt)*.012,i.gem.position.y=i.gem.userData.y0+Math.sin(t*nt)*.02,i.gem.rotation.y=t*nt},Ox={front:"z",build(i){hu(i,du.you)},animate:uu};function ya(i){return{front:"z",build(t){hu(t,du[i])},animate:uu}}const fu=["bare","forge","greater-forge","scriptorium","confluence","workshop","storehouse","factory"],$r="#ff8a3a",wa="#cfe6ff",Te=.185;function Ea(i,t){i.add(new jt(t,t*.16,4,10),"metal");for(let e=0;e<4;e++)i.add(new X(t*.12,t*2,t*.12),"metal",void 0,0,0,0,0,0,e*Math.PI/4);for(let e=0;e<8;e++){const n=e/8*nt;i.add(new X(t*.22,t*.22,t*.24),"metal",void 0,Math.cos(n)*t*1.12,Math.sin(n)*t*1.12,0,0,0,n)}}function Bx(i){return{front:"z",build(t,e){const n=101+fu.indexOf(i)*7;t.base(n);const s=t.root.at(0,Te,0);switch(i){case"bare":{es(s,.4,.95,8,"stoneDark");for(const[r,o]of[[.55,.55],[-.55,.55],[.55,-.55],[-.55,-.55]])s.add(new ht(.02,.025,1.25,5),"wood",void 0,r,.62,o);for(const r of[.55,1.1])s.beam([.55,r,.55],[-.55,r,.55],.014,"woodDark"),s.beam([.55,r,-.55],[-.55,r,-.55],.014,"woodDark"),s.beam([.55,r,.55],[.55,r,-.55],.014,"woodDark"),s.beam([-.55,r,.55],[-.55,r,-.55],.014,"woodDark");s.add(new X(.9,.03,.14),"wood",void 0,0,1.12,.5,0,0,.04),s.add(new X(.5,.03,.12),"wood",void 0,.2,.25,.75,0,.4),ui(t,"flag",e,.42,Te+.95,-.1,.55);break}case"forge":case"greater-forge":{const r=i==="greater-forge",o=r?1.35:1.05;if(es(s,.4,o),kr(s,.4,o),r)for(const l of[.3,.72])s.add(new jt(.42,.025,4,16),"copper",void 0,0,l,0,Math.PI/2);s.add(new X(.11,.17,.03),"glow",$r,0,.13,.42),s.add(new X(.08,.1,.03),"glow",$r,.12,o*.68,.4,0,.25),(r?[[.16,-.12],[-.2,.06]]:[[.12,-.1]]).forEach(([l,c],d)=>{s.add(new X(.2,.42,.2),"stoneDark",void 0,l,o+.2,c),s.add(new X(.24,.06,.24),"dark",void 0,l,o+.42,c),bo(t,`fire${d}`,$r,l,Te+o+.42,c,r?.8:.65),nr(t,`smoke${d}`,l,Te+o+.6,c,r?1.1:.9)}),s.add(new ht(.08,.1,.16,7),"woodDark",void 0,.5,.08,.5),s.add(new X(.2,.06,.08),"metal",void 0,.5,.19,.5,0,.5),ui(t,"flag",e,-.34,Te+o+.08,.2,.5),t.light($r,0,o+.5,0,r?1.2:.9);break}case"scriptorium":{es(s,.4,1.05),tx(s,.5,1.05,.6,8,"dark"),s.add(new jt(.44,.02,3,16),"woodDark",void 0,0,1.06,0,Math.PI/2),s.add(new X(.14,.18,.03),"glow",wa,0,.72,.41);for(const o of[-.03,.03])s.add(new X(.018,.2,.03),"dark",void 0,o,.72,.42);s.add(new X(.1,.12,.03),"glow",e,.28,.5,.29,0,.75);const r=t.part("pages",{pos:[0,Te+1.75,0],detail:!0});for(let o=0;o<4;o++){const a=o/4*nt;r.add(new X(.1,.13,.008),"glow",wa,Math.cos(a)*.3,o%2*.1-.05,Math.sin(a)*.3,.3,-a,.2)}s.add(new X(.05,.3,.05),"woodDark",void 0,.55,.15,.45),s.add(new X(.18,.02,.14),"cloth",void 0,.55,.31,.45,-.4,.3),ui(t,"flag",e,-.3,Te+1,.3,.5),t.light(wa,0,.8,.5,.8);break}case"confluence":{es(s,.4,.85),kr(s,.4,.85),s.add(new ht(.34,.3,.1,8),"stoneDark",void 0,0,.9,0,0,Math.PI/8);const r=t.part("crystals",{pos:[0,Te+.9,0],uniqueMaterial:!0});r.crystal("mana",e,.11,.5,-.28,.02,.06,.1,-.7),r.crystal("mana","#f4f1ea",.11,.5,.28,.02,-.06,-.1,.7),r.crystal("mana",e,.05,.22,-.1,0,.22,.4,-.2),r.crystal("mana","#f4f1ea",.05,.22,.12,0,-.2,-.4,.2),t.part("ring",{pos:[0,Te+1.55,0],rot:[1.3,0,.2],detail:!0}).add(new jt(.22,.016,3,20),"glow",e),t.part("ring2",{pos:[0,Te+1.55,0],rot:[1.8,0,-.4],detail:!0}).add(new jt(.17,.014,3,18),"glow","#fff6e0"),t.part("drop",{pos:[0,Te+1.55,0],detail:!0}).add(new ue(.07,0),"glow",e,0,0,0,0,0,0,1,1.5,1),s.add(new X(.1,.13,.03),"glow",e,0,.55,.41),ui(t,"flag",e,.42,Te+.85,-.2,.45),t.light(e,0,1.6,0,1.1);break}case"workshop":{es(s,.38,1),kr(s,.38,1);for(const a of[-.32,.32])s.add(new ht(.025,.03,.62,5),"wood",void 0,.82,.31,a);s.add(new X(.62,.035,.8),"woodDark",void 0,.55,.7,0,0,0,.35);for(const a of[.4,.55,.7])s.add(new X(.06,.02,.82),"wood",void 0,a,.72+(a-.55)*-.36,0,0,0,.35);s.sheltered().add(new X(.4,.05,.22),"wood",void 0,.6,.3,.2);for(const a of[.12,.28])s.add(new X(.04,.28,.04),"woodDark",void 0,.6,.14,a);s.add(new X(.03,.14,.03),"wood",void 0,.5,.38,.2,0,0,.8),s.add(new X(.08,.05,.04),"metal",void 0,.45,.43,.2,0,0,.8),qe(s.sheltered(),.16,.65,0,-.3,.3),s.add(new ht(.03,.03,.2,6),"woodDark",void 0,.42,.6,-.05,0,0,Math.PI/2);const r=t.part("gear",{pos:[.5,Te+.6,-.05],rot:[0,Math.PI/2,0],detail:!0});Ea(r,.16);const o=t.part("gear2",{pos:[.5,Te+.88,-.05],rot:[0,Math.PI/2,0],detail:!0});Ea(o,.09),s.add(new X(.1,.12,.03),"glow",e,-.1,.5,.39,0,-.25),ui(t,"flag",e,-.32,Te+1,.2,.5),t.light(e,0,.7,.4,.5);break}case"storehouse":{es(s,.5,.75,10),kr(s,.5,.75,10),s.add(new ht(.44,.44,.04,10),"woodDark",void 0,0,.78,0,0,Math.PI/10),qe(s,.2,.1,.8,-.1,.2),qe(s,.15,-.16,.8,.12,.9),qe(s,.12,.1,1,-.1,.5,"woodDark"),qe(s,.2,.72,0,.3,.2),qe(s,.16,.62,0,-.5,.9),qe(s,.14,.72,.2,.3,.7,"woodDark"),oo(s,.1,.24,-.7,0,.3),oo(s,.1,.24,-.62,0,-.42,!0),oo(s,.09,.22,-.4,0,-.66),s.add(new Qe(.11,6,5),"clothDark",void 0,.3,.1,-.68,0,0,0,1,.8,1),s.add(new X(.03,.03,.34),"woodDark",void 0,.3,.62,.6);const r=t.part("sign",{pos:[.3,Te+.62,.72],detail:!0});r.add(new X(.2,.14,.02),"glow",e,0,-.1,0),r.add(new X(.01,.06,.01),"metal",void 0,0,-.03,0),t.light(e,.3,.55,.75,.4);break}case"factory":{s.add(new X(.72,.16,.72),"stoneDark",void 0,0,.08,0),s.add(new X(.62,1.1,.62),"brick",void 0,0,.71,0);for(const a of[.45,.85])s.add(new X(.66,.04,.66),"stoneDark",void 0,0,a,0);s.add(new X(.7,.06,.7),"dark",void 0,0,1.29,0),s.add(new X(.16,.24,.05),"dark",void 0,0,.28,.32);for(const a of[-.18,.18])s.add(new X(.1,.12,.03),"glow",e,a,.7,.32);s.add(new ht(.1,.13,.8,8),"stoneDark",void 0,-.18,1.7,-.18),s.add(new ht(.13,.11,.08,8),"dark",void 0,-.18,2.12,-.18),nr(t,"smoke0",-.18,Te+2.18,-.18,1.2),s.add(new ht(.11,.11,.22,8),"metal",void 0,.16,1.43,.1);const r=t.part("rod",{pos:[.16,Te+1.54,.1],detail:!0});r.add(new ht(.035,.035,.3,6),"metal",void 0,0,.15,0),r.add(new X(.16,.05,.1),"dark",void 0,0,.32,0),s.add(new ht(.03,.03,.16,6),"woodDark",void 0,.36,.6,.05,0,0,Math.PI/2);const o=t.part("gear",{pos:[.4,Te+.6,.05],rot:[0,Math.PI/2,0],detail:!0});Ea(o,.15),s.add(new X(.34,.05,.16),"metal",void 0,.56,.24,.25),qe(s,.12,.72,.27,.25,.2),ui(t,"flag",e,-.28,Te+1.32,.26,.5),t.light(e,0,.7,.4,.5);break}}},animate({parts:t},e){t.flag&&Ao(t.flag,e);for(let n=0;n<2;n++)t[`fire${n}`]&&or(t[`fire${n}`],e),t[`smoke${n}`]&&To(t[`smoke${n}`],e);t.pages&&(t.pages.rotation.y=e*nt,t.pages.position.y=Te+1.75+Math.sin(e*nt*2)*.03),t.ring&&(t.ring.rotation.z=e*nt),t.ring2&&(t.ring2.rotation.z=-e*nt),t.drop&&(t.drop.rotation.y=e*nt,t.drop.position.y=Te+1.55+Math.sin(e*nt)*.04),t.gear&&(t.gear.rotation.z=e*nt),t.gear2&&(t.gear2.rotation.z=-e*nt*(16/9)),t.sign&&(t.sign.rotation.z=Math.sin(e*nt)*.12),t.rod&&(t.rod.position.y=Te+1.54+(Math.sin(e*nt*2)*.5+.5)*.14)}}}const ba="#fff1c4",zd="#ff7a2a";function kd(i){return{front:"z",build(t){t.base(i?71:73);const e=t.root.at(0,.185,0);e.add(new ht(.5,.56,.1,8),"stone",void 0,0,.05,0,0,Math.PI/8),e.add(new ht(.36,.4,.1,8),"stoneDark",void 0,0,.15,0,0,Math.PI/8),e.add(new ht(.12,.2,.5,8),"stone",void 0,0,.45,0);for(let n=0;n<3;n++){const s=n/3*nt+.4;e.beam([Math.cos(s)*.14,.62,Math.sin(s)*.14],[Math.cos(s)*.3,.98,Math.sin(s)*.3],.018,"dark")}e.add(new ht(.32,.18,.2,10,1,!0),"dark",void 0,0,.98,0),e.add(new ht(.18,.18,.03,10),"dark",void 0,0,.89,0),e.add(new jt(.32,.022,4,12),"metal",void 0,0,1.08,0,Math.PI/2);for(let n=0;n<5;n++){const s=n/5*nt;e.add(new Qn(.05,0),i?"glow":"rock",i?zd:void 0,Math.cos(s)*.14,.96,Math.sin(s)*.14,n,n)}for(let n=0;n<4;n++){const s=n/4*nt+Math.PI/4;e.add(new X(.1,.22,.1),"stoneDark",void 0,Math.cos(s)*.62,.11,Math.sin(s)*.62,0,-s),e.add(new ue(.03,0),i?"glow":"metal",i?ba:void 0,Math.cos(s)*.6,.2,Math.sin(s)*.6)}for(let n=0;n<3;n++)e.add(new ht(.04,.04,.3,5),"woodDark",void 0,.6+n%2*.05,.04+Math.floor(n/2)*.07,-.5,Math.PI/2,0,.2);if(i){bo(t,"fire",ba,0,.185+.98,0,1.4);const n=t.part("sparks",{pos:[0,.185+1.3,0],detail:!0});for(let s=0;s<4;s++){const r=s/4*nt;n.add(new _n(.025,0),"glow",zd,Math.cos(r)*.18,s*.09,Math.sin(r)*.18,r,r)}t.light(ba,0,1.4,0,1.4)}else e.sheltered().add(new ze(.05,0),"clothDark",void 0,.05,1.12,0),e.sheltered().add(new ze(.035,0),"clothDark",void 0,-.04,1.24,.03)},animate({parts:t},e){t.fire&&or(t.fire,e,1.2),t.sparks&&(t.sparks.rotation.y=e*nt,t.sparks.position.y=.185+1.3+e*.2,t.sparks.scale.setScalar(1-e*.5))}}}const ns="#dfe9ff",zx={front:"z",build(i){i.base(79);const t=i.root.at(0,.185,0);t.add(new ht(.42,.48,.22,8),"stone",void 0,0,.11,0,0,Math.PI/8);const e=.3,n=[[e,e],[-e,e],[e,-e],[-e,-e]];for(const[o,a]of n)t.beam([o*1.2,.2,a*1.2],[o*.8,1.55,a*.8],.035,"wood");for(const o of[.6,1.1]){const a=1.2-o/1.55*.4;t.beam([e*a,o,e*a],[-e*a,o,e*a],.02,"woodDark"),t.beam([e*a,o,-e*a],[-e*a,o,-e*a],.02,"woodDark"),t.beam([e*a,o,e*a],[e*a,o,-e*a],.02,"woodDark"),t.beam([-e*a,o,e*a],[-e*a,o,-e*a],.02,"woodDark"),t.beam([e*a,o,e*a],[-e*(a-.13),o+.45,e*(a-.13)],.012,"woodDark"),t.beam([-e*a,o,e*a],[e*(a-.13),o+.45,e*(a-.13)],.012,"woodDark")}for(let o=0;o<6;o++)t.add(new X(.2,.02,.02),"wood",void 0,0,.35+o*.22,.42-o*.03);for(const o of[-.1,.1])t.beam([o,.25,.44],[o,1.6,.26],.014,"wood");t.sheltered().add(new X(.76,.06,.76),"woodDark",void 0,0,1.58,0);for(const[o,a]of n)t.add(new X(.035,.28,.035),"wood",void 0,o*1.2,1.74,a*1.2);for(const o of[-1,1])t.add(new X(.74,.025,.025),"wood",void 0,0,1.86,o*.36),t.add(new X(.025,.025,.74),"wood",void 0,o*.36,1.86,0);for(const[o,a]of n)t.add(new X(.03,.55,.03),"wood",void 0,o*1.05,2.12,a*1.05);t.add(new ve(.6,.42,4),"dark",void 0,0,2.58,0,0,Math.PI/4),t.add(new ue(.04,0),"glow",ns,0,2.82,0),ui(i,"flag",ns,0,.185+2.74,0,.46),t.add(new X(.02,.02,.16),"metal",void 0,0,2.34,.42);const s=i.part("lamp",{pos:[0,.185+2.33,.5],detail:!0});s.add(new ue(.06,0),"glow",ns,0,-.09,0,0,0,0,1,1.3,1),s.add(new X(.03,.03,.03),"metal",void 0,0,-.02,0),t.add(new ht(.06,.08,.16,6),"woodDark",void 0,0,1.68,0);const r=i.part("ballista",{pos:[0,.185+1.78,0],detail:!0});r.add(new X(.06,.05,.5),"wood",void 0,0,0,.05,-.15),r.add(new X(.44,.03,.03),"woodDark",void 0,0,.03,.26,-.15),r.add(new ht(.008,.008,.44,4),"clothDark",void 0,0,.04,.14,-.15,0,Math.PI/2),r.add(new ht(.01,.01,.34,4),"metal",void 0,0,.05,.12,Math.PI/2-.15),r.add(new ve(.02,.06,4),"glow",ns,0,.08,.31,Math.PI/2-.15),t.add(new jt(.44,.02,4,16),"glow",ns,0,.2,0,Math.PI/2),t.add(new ht(.07,.06,.28,6),"leather",void 0,.6,.14,.3);for(let o=0;o<3;o++)t.add(new ht(.008,.008,.36,3),"metal",void 0,.6+(o-1)*.03,.3,.3+o%2*.03);i.light(ns,0,2.3,.5,1)},animate({parts:i},t){Ao(i.flag,t),i.ballista.rotation.y=Math.sin(t*nt)*.45,i.lamp.rotation.x=Math.sin(t*nt+.6)*.18}},Ta="#ff8a3a",kx={front:"z",build(i,t){i.base(83);const e=i.root.at(0,.185,0);e.add(new X(.66,.36,.56),"brick",void 0,-.12,.18,-.05),e.add(new X(.7,.05,.6),"stoneDark",void 0,-.12,.38,-.05),e.add(new X(.14,.12,.03),"glow",Ta,-.12,.14,.24),e.add(new Qe(.28,9,7),"copper",void 0,-.12,.64,-.05),e.add(new ht(.1,.18,.22,9),"copper",void 0,-.12,.98,-.05),e.add(new jt(.2,.02,4,12),"metal",void 0,-.12,.86,-.05,Math.PI/2);const n=[[-.12,1.1,-.05],[.02,1.26,-.02],[.3,1.3,.06],[.5,1.15,.14],[.58,.85,.2],[.58,.55,.2]];for(let o=0;o<n.length-1;o++)e.beam(n[o],n[o+1],.035,"copper");for(let o=0;o<3;o++)e.add(new jt(.09,.02,4,10),"copper",void 0,.58,.95-o*.12,.2,Math.PI/2);e.add(new ht(.22,.18,.34,10,1,!0),"woodDark",void 0,.58,.17,.2),e.add(new ht(.19,.19,.02,10),"woodDark",void 0,.58,.01,.2),e.add(new jt(.22,.015,4,12),"metal",void 0,.58,.3,.2,Math.PI/2),i.part("brew",{pos:[.58,.185+.3,.2],uniqueMaterial:!0}).add(new ht(.2,.2,.03,10),"mana",t),i.part("drip",{pos:[.58,.185+.5,.2],detail:!0}).add(new ue(.03,0),"glow",t,0,0,0,0,0,0,1,1.6,1),nr(i,"vapour",-.12,.185+1.1,-.05,.7),bo(i,"fire",Ta,-.12,.185+.02,.28,.45),qe(e,.16,-.66,0,.36,.3),qe(e,.12,-.6,.16,.34,.9,"woodDark"),oo(e,.09,.22,-.5,0,-.55,!0);for(let o=0;o<3;o++){const a=.15+o*.14;e.add(new ht(.03,.05,.1,6),"glow",o===1?t:"#f4f1ea",a,.05,.62),e.add(new ht(.012,.012,.05,5),"metal",void 0,a,.12,.62)}e.add(new X(.04,.04,.4),"wood",void 0,-.12,.5,-.5,-.6),i.light(t,.58,.6,.2,.8),i.light(Ta,-.12,.2,.35,.5)},animate({parts:i,meshes:t},e){To(i.vapour,e,.7),or(i.fire,e),i.drip.position.y=.185+.5-e%1*.16,i.drip.scale.y=1-e%1*.5;const n=t["brew#opaque"].material;n.emissiveIntensity=n.userData.base*(1+.3*Math.sin(e*nt))}},Aa="#ffd9a0",Kr=.185,Gx={front:"x",build(i){i.base(89,1.15,.8);const t=i.part("horse",{pos:[0,Kr+.32,0],dry:!0});t.add(new X(.62,.24,.22),"mule",void 0,0,.3,0),t.add(new X(.2,.2,.2),"mule",void 0,-.3,.32,0,0,0,.3),t.add(new X(.14,.34,.14),"mule",void 0,.36,.5,0,0,0,-.55),t.add(new X(.24,.11,.1),"mule",void 0,.52,.66,0,0,0,-.25);for(const d of[-.04,.04])t.add(new ve(.022,.1,4),"mule",void 0,.42,.74,d,d*3,0,.1);for(let d=0;d<4;d++)t.add(new X(.05,.08,.04),"dark",void 0,.3+d*.05,.62-d*.03,0,0,0,-.5);i.part("tail",{parent:t,pos:[-.36,.36,0],detail:!0}).add(new ve(.03,.3,4),"dark",void 0,-.06,-.12,0,0,0,.4),[[.22,.07,0],[.22,-.07,.15],[-.22,.07,.55],[-.22,-.07,.7]].forEach(([d,f],h)=>{const u=i.part(`hip${h}`,{parent:t,pos:[d,.22,f],detail:!0});u.add(new X(.06,.3,.06),"mule",void 0,0,-.15,0),u.add(new X(.065,.045,.065),"hoof",void 0,0,-.32,0)}),t.add(new X(.3,.05,.28),"tunic",void 0,.02,.43,0),t.add(new X(.24,.06,.2),"leather",void 0,.02,.47,0),t.add(new ht(.035,.035,.26,6),"leather",void 0,-.14,.42,.14,0,0,.3),t.add(new ht(.04,.04,.02,6),"cloth",void 0,-.14-.12*Math.sin(-.3),.42+.12*Math.cos(.3),.14,0,0,.3);const s=i.part("rider",{parent:t,pos:[.02,.5,0],detail:!0});for(const d of[-.12,.12])s.add(new X(.08,.22,.07),"leather",void 0,0,-.06,d,0,0,0);s.add(new ht(.1,.13,.32,7),"clothDark",void 0,0,.18,0,0,0,-.15),s.add(new ze(.07,0),"skin",void 0,.03,.42,0),s.add(new ve(.09,.15,7),"clothDark",void 0,.02,.5,-.01,0,0,-.2),s.beam([.08,.28,.06],[.3,.2,.05],.028,"clothDark"),s.beam([.06,.28,-.06],[.28,.2,-.05],.028,"clothDark");for(const d of[-.05,.05])s.beam([.3,.2,d],[.5,.16,d*1.2],.006,"leather");i.part("cloak",{parent:s,pos:[-.06,.34,0],detail:!0}).add(new ve(.16,.42,6,1,!0),"clothDark",void 0,-.14,-.1,0,0,0,1.1),s.add(new ht(.01,.012,.7,5),"wood",void 0,-.1,.35,-.16,0,0,.2);const o=i.part("flag",{parent:s,pos:[-.17,.68,-.16],detail:!0}),a=new gn;a.moveTo(0,0),a.lineTo(-.24,-.05),a.lineTo(0,-.13),o.add(new pi(a),"glow",Aa,0,0,0,0,Math.PI/2);const l=i.part("lamp",{parent:t,pos:[.18,.5,.16],detail:!0});l.add(new ue(.04,0),"glow",Aa,0,-.08,0),l.add(new ht(.005,.005,.08,3),"metal",void 0,0,-.03,0);const c=i.part("dust",{pos:[-.55,Kr+.05,0],detail:!0});for(let d=0;d<3;d++)c.add(new ze(.045+d*.02,0),"clothDark",void 0,-d*.12,.04+d*.05,(d-1)*.08,d,d);i.light(Aa,.2,.9,.16,.7)},animate({parts:i},t){const e=t*nt*2;i.horse.position.y=Kr+.32+Math.abs(Math.sin(e))*.05,i.horse.rotation.z=Math.sin(e)*.05;const n=[0,.15,.55,.7];for(let s=0;s<4;s++)i[`hip${s}`].rotation.z=Math.sin(e+n[s]*nt)*.7;i.tail.rotation.z=Math.sin(e+1)*.25-.3,i.rider.rotation.z=Math.sin(e)*.05-.1,i.cloak.rotation.z=.2+Math.sin(e+.5)*.15,cu(i.flag,t*2),i.lamp.rotation.z=Math.sin(e+2)*.3,i.dust.scale.setScalar(.8+t*2%1*.5),i.dust.position.y=Kr+.05+t*2%1*.08}},Hx={front:"z",build(i,t){i.base(97);const e=i.root.at(0,.185,0),n=mi(17);for(let l=0;l<6;l++){const c=l/6*nt+n()*.4,d=.38+n()*.16;e.add(new X(.28,.06,.2),"rock",void 0,Math.cos(c)*d,.05+n()*.05,Math.sin(c)*d,(n()-.5)*.3-.35,-c,(n()-.5)*.3)}e.add(new ht(.22,.28,.06,7),"void",void 0,0,.03,0);const s=i.part("ring",{pos:[0,.185+.03,0],uniqueMaterial:!0});s.add(new jt(.58,.03,4,24),"glow",t,0,0,0,Math.PI/2),s.add(new jt(.3,.025,4,16),"glow",t,0,.02,0,Math.PI/2);const r=i.part("column",{pos:[0,.185+.05,0],uniqueMaterial:!0});r.crystal("mana",t,.13,.8,0,0,0,0,0),r.crystal("mana",t,.06,.5,.12,0,.08,.15,-.3),r.crystal("mana",t,.06,.45,-.1,0,-.1,-.2,.3),i.part("sheath",{pos:[0,.185+.05,0],detail:!0}).add(new ve(.26,1.3,7,1,!0),"ghost",void 0,0,.65,0,Math.PI,0,0);for(const[l,c,d]of[["sprayA",.34,1],["sprayB",.5,-1]]){const f=i.part(l,{pos:[0,.7849999999999999,0],detail:!0});for(let h=0;h<6;h++){const u=h/6*nt;f.add(new _n(.05+h%2*.02,0),"glow",t,Math.cos(u)*c,(h*d+6)%6*.08,Math.sin(u)*c,u,u*2)}}const a=i.part("motes",{pos:[0,.185+.3,0],detail:!0});for(let l=0;l<5;l++){const c=l/5*nt+.3;a.add(new ue(.03,0),"glow","#ffffff",Math.cos(c)*.2,l*.15,Math.sin(c)*.2)}i.light(t,0,.9,0,1.6)},animate({parts:i,meshes:t},e){i.column.rotation.y=e*nt*.5,i.column.scale.y=1+Math.sin(e*nt*2)*.05,i.sheath.scale.set(1+Math.sin(e*nt*2)*.12,1+Math.sin(e*nt*2+1)*.06,1+Math.sin(e*nt*2)*.12),i.sprayA.rotation.y=e*nt,i.sprayA.position.y=.185+.6+Math.sin(e*nt)*.18,i.sprayB.rotation.y=-e*nt,i.sprayB.position.y=.185+.6+Math.cos(e*nt)*.14,i.motes.position.y=.185+.3+e*.5,i.motes.scale.setScalar(1-e*.6);for(const n of["ring#opaque","column#opaque"]){const s=t[n].material;s.emissiveIntensity=s.userData.base*(1.1+.45*Math.sin(e*nt*2))}}},Ra="#9fd8ff",Gd="#b9c0d6",Vx={...Fl,build(i,t){t!==xo&&er(i,t),Fl.build(i,t)}};function Ca(i){return{front:"z",build(t,e){if(e!==xo&&er(t,e),i==="shadow"){t.base(131),t.root.at(0,.185,0).add(new ht(.62,.7,.025,12),"void",void 0,0,.01,0);const s=t.part("f",{pos:[0,.185,0],dry:!0});s.add(new Qe(.34,8,6),"void",void 0,0,.36,-.05,-.3,0,0,1,.9,1.1),s.add(new Qe(.2,7,5),"void",void 0,0,.66,.16,0,0,0,1,.8,1);for(const o of[-.06,.06])s.add(new ue(.035,0),"eye",void 0,o,.68,.33);for(const o of[-1,1]){const a=t.part(o<0?"armL":"armR",{parent:s,pos:[o*.26,.5,.12],detail:!0});a.beam([0,0,0],[o*.18,-.42,.28],.05,"void");for(let l=-1;l<=1;l++)a.add(new ve(.016,.12,4),"claw",void 0,o*.18+l*.04,-.46,.36,1.6,0,l*.3)}const r=t.part("wisps",{parent:s,detail:!0});for(let o=0;o<5;o++){const a=o/5*nt;r.add(new ve(.035,.22,4),"void",void 0,Math.cos(a)*.5,.1,Math.sin(a)*.5,Math.cos(a)*.6,0,-Math.sin(a)*.6)}t.light("#ff4d5e",0,.7,.35,.35)}else if(i==="specter"){t.base(137);const n=t.part("f",{pos:[0,.45,0],dry:!0});n.add(us([[.14,0],[.34,.35],[.3,.9],[.26,1.3],[.12,1.62]],9),"ghost"),n.add(new ze(.16,0),"void",void 0,0,1.68,.06,0,0,0,1,1.25,.8),n.add(us([[.03,2],[.2,1.92],[.26,1.7],[.22,1.5]],9,.4,nt-.8),"ghost");for(const s of[-.06,.06])n.add(new ue(.03,0),"eye",void 0,s,1.72,.2);for(const s of[-1,1]){const r=t.part(s<0?"armL":"armR",{parent:n,pos:[s*.24,1.35,.02],detail:!0});r.beam([0,0,0],[s*.5,.25,.1],.06,"ghost"),r.add(new ue(.045,0),"ghost",void 0,s*.54,.28,.11);for(let o=0;o<4;o++)r.add(new jt(.03,.008,3,6),"glow",Gd,s*.56,.22-o*.07,.11,o%2*Math.PI/2,0,0)}for(let s=0;s<5;s++)n.add(new jt(.03,.008,3,6),"glow",Gd,.2,.75-s*.07,.24,s%2*Math.PI/2,.2,0);t.light("#8f96ff",0,1.4,.3,.7)}else{t.base(139);const n=t.part("f",{pos:[0,1.1,0]}),s=t.part("core",{parent:n,uniqueMaterial:!0});s.add(new ze(.22,1),"glow",Ra),s.add(new ze(.12,0),"glow","#ffffff",0,0,.06);const r=t.part("tails",{parent:n,detail:!0});for(let a=0;a<5;a++){const l=a/5*nt+.5,c=Math.cos(l)*.12,d=Math.sin(l)*.12;r.beam([c,-.1,d],[c*3.5,-.55-a%2*.15,d*3.5-.15],.02,"ghost")}const o=t.part("ring",{parent:n,rot:[.5,0,.2],detail:!0});for(let a=0;a<7;a++){const l=a/7*nt;o.add(new _n(.035,0),"glow",Ra,Math.cos(l)*.42,0,Math.sin(l)*.42,l,l)}t.root.at(0,.185,0).add(new ht(.34,.4,.02,12),"glow","#4a7ea8",0,.01,0),t.light(Ra,0,1.1,0,1.2)}},animate({parts:t,meshes:e},n){const s=n*nt;if(i==="shadow")t.f.position.y=.185+Math.abs(Math.sin(s))*.03,t.f.rotation.y=Math.sin(s)*.15,t.f.scale.y=1+Math.sin(s*2)*.03,t.armL&&(t.armL.rotation.x=Math.sin(s)*.15,t.armR.rotation.x=Math.sin(s+1.5)*.15,t.wisps.rotation.y=s/5);else if(i==="specter")t.f.position.y=.45+Math.sin(s)*.1,t.f.rotation.z=Math.sin(s*.5)*.06,t.armL&&(t.armL.rotation.z=Math.sin(s)*.12,t.armR.rotation.z=-Math.sin(s+.7)*.12);else{t.f.position.set(Math.sin(s*2)*.16,1.1+Math.sin(s)*.12,Math.sin(s)*.1),t.core.rotation.y=s,t.core.scale.setScalar(1+Math.sin(s*3)*.1),t.ring&&(t.ring.rotation.y=-s);const r=e["core#opaque"].material;r.emissiveIntensity=r.userData.base*(1+.4*Math.sin(s*3))}}}}const Wx={front:"z",build(i,t){i.base(103);const e=i.root.at(0,.185,0);for(let a=0;a<3;a++)e.add(new ht(.11,.11,.02,6),"stone",void 0,(a-1)*.06,.01,.5+a*.16,0,a);const n=12;for(let a=0;a<n;a++){const l=a/n*nt,c=.62;e.add(new X(.17,.19,.14),a%3?"stone":"stoneDark",void 0,Math.cos(l)*c,.82+Math.sin(l)*c,0,0,0,l)}for(const a of[-1,1])e.add(new X(.2,.7,.24),"stoneDark",void 0,a*.62,.33,-.02,0,0,a*.08),e.add(new X(.3,.1,.34),"stone",void 0,a*.66,.05,-.02),e.add(new Qe(.1,5,4),"grass",void 0,a*.72,.1,.16,0,0,0,1,.5,1);for(const a of[-1,1]){e.add(new ht(.006,.006,.12,3),"metal",void 0,a*.3,1.34,.1);const l=i.part(a<0?"lampL":"lampR",{pos:[a*.3,.185+1.28,.1],detail:!0});l.add(new X(.06,.08,.06),"metal",void 0,0,-.04,0),l.add(new ue(.035,0),"glow","#ffd9a0",0,-.04,0)}i.part("disc",{pos:[0,.185+.82,0],uniqueMaterial:!0}).add(new ht(.5,.5,.02,24),"mana",t,0,0,0,Math.PI/2);const r=i.part("ripple",{pos:[0,.185+.82,.03],detail:!0});for(let a=0;a<3;a++)r.add(new jt(.12+a*.13,.012,3,20),"glow","#ffffff",0,0,0,0,0,a*.4);const o=i.part("motes",{pos:[0,.185+.82,.1],detail:!0});for(let a=0;a<6;a++){const l=a/6*nt;o.add(new ue(.025,0),"glow",t,Math.cos(l)*.3,Math.sin(l)*.3,a*.06)}i.light(t,0,.9,.3,1.2)},animate({parts:i,meshes:t},e){const n=e*nt;i.disc.rotation.y=n,i.disc.scale.set(1+Math.sin(n)*.03,1,1+Math.sin(n)*.03),i.ripple.rotation.z=-n*.5,i.ripple.scale.setScalar(.8+e*.35),i.motes.position.z=.1+e*.35,i.motes.rotation.z=n*.3,i.motes.scale.setScalar(1-e*.5),i.lampL.rotation.z=Math.sin(n)*.2,i.lampR.rotation.z=Math.sin(n+1)*.2;const s=t["disc#opaque"].material;s.emissiveIntensity=s.userData.base*(1.2+.3*Math.sin(n))}},Zr="#ffe9a8",Xx={front:"z",build(i){i.base(107,.85,.85);const t=i.root.at(0,.185,0);t.add(new Qe(.42,9,6),"grass",void 0,0,-.08,0,0,0,0,1,.55,1),t.add(new Qe(.22,7,5),"grass",void 0,.36,-.02,.2,0,0,0,1,.5,1),t.add(new ht(.07,.08,.6,6),"woodDark",void 0,-.3,.07,-.35,0,.6,Math.PI/2);const e=mi(29);[[.18,.1,.3,.28],[-.2,.12,.34,.2],[.02,.1,-.18,.16],[.3,.1,-.12,.12]].forEach(([r,o,a,l])=>{t.add(new ht(.035,.05,a,6),"cloth",void 0,r,.1+a/2,o,(e()-.5)*.2,0,(e()-.5)*.2),t.add(new ve(l,l*.7,8),"glow",Zr,r,.12+a+l*.2,o);for(let c=0;c<3;c++)t.add(new ue(.018,0),"cloth",void 0,r+(e()-.5)*l,.12+a+l*.25,o+(e()-.5)*l)}),t.beam([-.05,.14,.08],[-.02,.62,.1],.014,"grass");for(let r=0;r<2;r++)t.add(new ve(.06,.16,4),"grass",void 0,-.05+(r?.08:-.08),.32+r*.1,.09,0,0,r?-1.2:1.2);const s=i.part("bloom",{pos:[-.02,.185+.64,.1],uniqueMaterial:!0});for(let r=0;r<6;r++){const o=r/6*nt;s.add(new ve(.045,.14,4),"glow","#fff7e0",Math.cos(o)*.05,.05,Math.sin(o)*.05,Math.sin(o)*.9,0,-Math.cos(o)*.9)}s.add(new ue(.03,0),"glow",Zr,0,.03,0);for(const[r,o,a]of[["fliesA",.4,.5],["fliesB",.56,.32]]){const l=i.part(r,{pos:[0,.185+a,0],detail:!0});for(let c=0;c<4;c++){const d=c/4*nt+o;l.add(new ue(.018,0),"glow",Zr,Math.cos(d)*o,c%2*.12,Math.sin(d)*o)}}i.light(Zr,0,.5,0,.6)},animate({parts:i,meshes:t},e){const n=e*nt;i.bloom.rotation.y=n*.3,i.bloom.scale.set(1+Math.sin(n)*.15,1,1+Math.sin(n)*.15),i.fliesA.rotation.y=n,i.fliesA.position.y=.185+.5+Math.sin(n*2)*.05,i.fliesB.rotation.y=-n*.7,i.fliesB.position.y=.185+.32+Math.cos(n*2)*.05;const s=t["bloom#opaque"].material;s.emissiveIntensity=s.userData.base*(1+.3*Math.sin(n))}},qx="#2ec4b6",Hd=(i=!1)=>({front:"z",build(t,e){t.base(113,.62,.62),er(t,i?qx:e,.62,.62);const n=t.root.at(0,.185,0);i&&ru(n,.42,.4);const s=mi(31),r=[[.26,.09],[.21,.08],[.16,.07],[.11,.07]];let o=0;r.forEach(([l,c],d)=>{const f=d===r.length-1;n.add(new ht(l,l*1.05,c,6),f?"glow":d%2?"stone":"rock",f?e:void 0,(s()-.5)*.04,o+c/2,(s()-.5)*.04,0,s()*2),o+=c}),n.add(new ue(.05,0),"glow",e,0,o+.05,0),n.add(new ht(.02,.025,.62,5),"wood",void 0,.3,.31,.1),n.add(new X(.26,.08,.02),"woodDark",void 0,.36,.5,.11,0,-.2),n.add(new ve(.04,.05,4),"woodDark",void 0,.51,.5,.14,0,-.2,-Math.PI/2),ui(t,"flag",e,.3,.185+.62,.1,.32),t.part("mote",{pos:[0,.185+o+.2,0],detail:!0}).add(new _n(.025,0),"glow",e),t.light(e,0,.5,0,.35)},animate({parts:t},e){Ao(t.flag,e),t.mote.position.y=.185+.51+Math.sin(e*nt)*.06,t.mote.rotation.y=e*nt}}),In=.185;function Yx(i){for(let t=-4;t<=4;t++)i.add(new X(.1,.03,.6),"woodDark",void 0,t*.24,.015,0);for(const t of[-.2,.2])i.add(new X(2.1,.03,.035),"metal",void 0,0,.045,t)}function Vd(i,t,e,n){t.forEach((s,r)=>{for(const o of[-.24,.24]){const a=i.part(`wheel${r}${o<0?"a":"b"}`,{pos:[s,n,o],detail:!0});a.add(new ht(e,e,.05,10),"metal",void 0,0,0,0,Math.PI/2),a.add(new X(.03,e*1.6,.06),"dark",void 0,0,0,0,0,0,.5),a.add(new X(.03,e*1.6,.06),"dark",void 0,0,0,0,0,0,-.5)}})}function Wd(i){return{front:"x",build(t,e){t.base(i==="engine"?127:129,1.3,.7);const n=t.root.at(0,In,0);if(Yx(n),i==="engine"){n.add(new X(1.4,.08,.5),"dark",void 0,0,.26,0),n.add(new ht(.22,.22,.86,12),"brick",void 0,.12,.5,0,0,0,Math.PI/2);for(const a of[-.12,.2,.44])n.add(new jt(.225,.015,4,12),"copper",void 0,a,.5,0,0,Math.PI/2);n.add(new ht(.16,.2,.1,12),"metal",void 0,.6,.5,0,0,0,Math.PI/2),n.add(new ht(.07,.09,.32,8),"dark",void 0,.42,.85,0),n.add(new ht(.1,.07,.06,8),"dark",void 0,.42,1.03,0),n.add(new Qe(.08,7,5),"copper",void 0,.1,.76,0),n.add(new X(.44,.5,.5),"brick",void 0,-.42,.55,0),n.add(new X(.5,.05,.56),"dark",void 0,-.42,.82,0);for(const a of[-.26,.26])n.add(new X(.2,.18,.02),"glow","#ffd9a0",-.4,.62,a);n.add(new X(.02,.18,.2),"glow","#ffd9a0",-.65,.62,0);for(let a=0;a<4;a++)n.beam([.66,.36,-.24+a*.16],[.82,.1,-.24+a*.16],.012,"metal");const s=t.part("lamp",{pos:[.66,In+.68,0],detail:!0});s.add(new ht(.06,.06,.08,8),"metal",void 0,0,0,0,0,0,Math.PI/2),s.add(new ue(.05,0),"glow",e,.05,0,0),Vd(t,[.32,0,-.32],.13,In+.16),t.part("rod",{pos:[0,In+.16,.28],detail:!0}).add(new X(.7,.03,.02),"metal",void 0,0,0,0),t.part("rod2",{pos:[0,In+.16,-.28],detail:!0}).add(new X(.7,.03,.02),"metal",void 0,0,0,0),nr(t,"smoke0",.42,In+1.08,0,1.1),t.light(e,.75,.7,0,.9),t.light("#ffd9a0",-.42,.65,0,.4)}else{n.add(new X(1.3,.08,.5),"woodDark",void 0,0,.26,0);for(const r of[-.6,.6])n.add(new X(.06,.16,.5),"woodDark",void 0,r,.38,0);n.add(new X(1.3,.04,.06),"metal",void 0,0,.22,.26),n.add(new X(1.3,.04,.06),"metal",void 0,0,.22,-.26),qe(n,.3,-.28,.3,-.05,.1),qe(n,.22,.12,.3,.1,.5),qe(n,.18,.4,.3,-.12,.2,"woodDark"),n.add(new X(.7,.28,.46),"clothDark",void 0,-.1,.5,0,0,0,.06);for(const r of[-.35,.15])n.add(new jt(.29,.01,3,10,Math.PI),"leather",void 0,r,.34,0,0,Math.PI/2);for(const r of[-.68,.68])for(const o of[-.15,.15])n.add(new ht(.03,.03,.08,6),"metal",void 0,r,.28,o,0,0,Math.PI/2);n.add(new jt(.03,.008,3,8),"metal",void 0,.72,.26,0,0,Math.PI/2);const s=t.part("lamp",{pos:[-.62,In+.6,-.2],detail:!0});s.add(new X(.06,.08,.06),"metal",void 0,0,-.04,0),s.add(new ue(.04,0),"glow",e,0,-.04,0),n.add(new X(.02,.2,.02),"metal",void 0,-.62,.5,-.2),Vd(t,[.36,-.36],.12,In+.15),t.light(e,-.62,.6,-.2,.6)}},animate({parts:t},e){const n=e*nt;for(const s of Object.keys(t))s.startsWith("wheel")&&(t[s].rotation.z=-n);t.rod?(t.rod.position.x=Math.cos(-n)*.08,t.rod.position.y=In+.16+Math.sin(-n)*.08,t.rod2.position.x=Math.cos(-n+Math.PI/2)*.08,t.rod2.position.y=In+.16+Math.sin(-n+Math.PI/2)*.08,To(t.smoke0,e,1.1),t.lamp.scale.setScalar(1+Math.sin(n*4)*.05)):t.lamp.rotation.x=Math.sin(n)*.25}}}const $x={jarvis:"#4f7fc9",karen:"#d99a2b",orolo:"#8656c4",none:"#6b7280"},yn="#fff8e6";function Jr(i){const t=$x[i];return{front:"z",build(e){e.base(151+["jarvis","karen","orolo","none"].indexOf(i)*3,.8,.8);const n=e.root.at(0,.185,0);for(let c=0;c<8;c++){const d=c/8*nt;n.add(new Qn(.04,0),c%2?"stone":"rock",void 0,Math.cos(d)*.28,.03,Math.sin(d)*.28,c,c*2)}n.add(new Qn(.11,0),"rock",void 0,.02,.06,-.02,0,.3,0,1,.7,1),n.add(new ht(.022,.03,1,6),"wood",void 0,0,.5,0),n.add(new jt(.03,.012,3,8),"metal",void 0,0,.72,0,Math.PI/2);const s=e.part("board",{pos:[0,.185+1.1,0],rot:[-.45,0,0]});s.add(new ht(.42,.42,.035,20),"glow",t,0,0,0,Math.PI/2),s.add(new jt(.41,.025,4,20),"glow",yn,0,0,0);const r=.03;if(i==="jarvis")s.add(new jt(.24,.028,4,6),"glow",yn,0,0,r,0,0,Math.PI/6),s.add(new ht(.06,.06,.02,8),"glow",yn,0,0,r,Math.PI/2);else if(i==="karen")s.add(new X(.045,.26,.02),"glow",yn,-.2,-.09,r),s.add(new X(.045,.26,.02),"glow",yn,.2,-.09,r),s.add(new X(.44,.045,.02),"glow",yn,0,-.21,r),s.add(new X(.3,.045,.02),"glow",yn,-.11,.12,r,0,0,.72),s.add(new X(.3,.045,.02),"glow",yn,.11,.12,r,0,0,-.72),s.add(new X(.1,.14,.02),"glow",yn,0,-.15,r);else if(i==="orolo")for(let c=0;c<5;c++){const d=.06+c*.05;s.add(new jt(d,.024,4,10,Math.PI),"glow",yn,c%2?-.025:.025,0,r,0,0,c*Math.PI)}else s.add(new jt(.18,.03,4,16),"glow",yn,0,0,r);const o=e.part("ribbon",{pos:[0,.185+.66,0],detail:!0}),a=new gn;a.moveTo(-.03,0),a.lineTo(.03,0),a.lineTo(.05,-.22),a.lineTo(0,-.17),a.lineTo(-.05,-.22),o.add(new pi(a),"glow",t,.04,0,.02),e.part("mote",{pos:[0,.185+1.6,0],detail:!0}).add(new ue(.03,0),"glow",t,.14,0,0),e.light(t,0,1,.2,.7)},animate({parts:e},n){const s=n*nt;e.board.rotation.y=Math.sin(s)*.25,e.board.position.y=.185+1.1+Math.sin(s*2)*.01,e.ribbon.rotation.y=Math.sin(s*2+1)*.5,e.mote.rotation.y=s,e.mote.position.y=.185+1.6+Math.sin(s*2)*.03}}}const Ti=.185,Kx="#3aa0d8",Zx="#3d6a48",Pa="#ff8a3a",Jx=3,Xd=i=>Math.min(1,Math.max(0,(i??0)%10)),Qx=i=>Math.min(Jx,Math.floor((i??0)/10));function La(i,t,e,n){i.add(new ht(.03,.04,n*.3,5),"woodDark",void 0,t,n*.15,e);for(const[s,r,o]of[[.36,.3,.42],[.6,.23,.36],[.82,.15,.34]])i.add(new ve(r*n,o*n,7),"grass",Zx,t,s*n,e,0,s*5)}function jx(i,t,e,n,s,r,o,a){const l=new gn;l.moveTo(-e/2,0),l.lineTo(e/2,0),l.lineTo(0,n);const c=new ms(l,{depth:t,bevelEnabled:!1});c.translate(0,0,-t/2),i.add(c,a,void 0,s,r,o,0,Math.PI/2)}function tM(i,t){i.add(new jt(t,t*.17,4,12),"metal");for(let e=0;e<3;e++)i.add(new X(t*.14,t*2,t*.14),"metal",void 0,0,0,0,0,0,e*Math.PI/3);for(let e=0;e<9;e++){const n=e/9*nt;i.add(new X(t*.24,t*.26,t*.3),"metal",void 0,Math.cos(n)*t*1.14,Math.sin(n)*t*1.14,0,0,0,n)}}function Ia(i){const t=i!=="cabin",e=i==="factory";return{front:"z",build(n,s){n.base(163);const r=n.root.at(0,Ti,0),o=30,a=.42;for(let v=0;v<o;v++){const g=Math.PI/2+a+(v+.5)/o*(nt-2*a),m=.27+v%3*.025,y=Math.cos(g)*.86,b=Math.sin(g)*.86;r.add(new ht(.075,.08,m,5),v%4?"wood":"woodDark",void 0,y,m/2,b,0,v),r.add(new ve(.075,.09,5),"cloth",void 0,y,m+.045,b,0,v)}for(const v of[-1,1])r.add(new X(.11,.56,.11),"woodDark",void 0,v*.36,.28,.79);r.add(new X(.92,.09,.13),"wood",void 0,0,.58,.79);const l=r.at(.36,0,.27);l.add(new ht(.29,.32,.26,9),"stone",void 0,0,.13,0),l.add(new jt(.28,.045,5,9),"stoneDark",void 0,0,.27,0,Math.PI/2),l.add(new ht(.25,.25,.02,9),"void",void 0,0,.265,0);const c=n.part("store",{pos:[.36,Ti+.25,.27],uniqueMaterial:!0});c.crystal("mana",s,.12,.34,0,0,0,.05,-.05);const d=[[-.15,.03,.22,.1,.45],[.14,-.05,.25,-.15,-.4],[.04,.15,.2,.45,-.1],[-.04,-.15,.24,-.45,.1]];for(const[v,g,m,y,b]of d)c.crystal("mana",s,.075,m,v,0,g,y,b);if(e){const v=r.at(-.24,0,-.2);v.add(new X(.78,.5,.56),"brick",void 0,0,.25,0),v.add(new X(.82,.05,.6),"stoneDark",void 0,0,.5,0);for(let g=0;g<3;g++){const m=new gn;m.moveTo(-.13,0),m.lineTo(.13,0),m.lineTo(.11,.2);const y=new ms(m,{depth:.54,bevelEnabled:!1});y.translate(0,0,-.27);const b=-.26+g*.26;v.add(y,"dark",void 0,b,.52,0),v.add(new X(.015,.12,.44),"glow",s,b+.128,.61,0,0,0,.1)}for(const g of[-.24,.02])v.add(new X(.12,.16,.03),"glow",Pa,g,.28,.285);v.add(new ht(.1,.15,1.35,8),"brick",void 0,-.22,.675,-.38);for(const g of[.8,1.15])v.add(new ht(.135,.135,.05,8),"stoneDark",void 0,-.22,g,-.38);v.add(new ht(.14,.12,.09,8),"dark",void 0,-.22,1.38,-.38),bo(n,"fire",Pa,-.46,Ti+1.38,-.58,.7),nr(n,"smoke",-.46,Ti+1.6,-.58,1.5),n.light(Pa,-.3,.4,.2,.7)}else{const v=r.at(-.24,0,-.18);v.add(new X(.62,.32,.44),"wood",void 0,0,.16,0);for(const g of[.1,.2])v.add(new X(.64,.02,.46),"woodDark",void 0,0,g,0);jx(v,.74,.62,.3,0,.32,0,"dark"),v.add(new X(.13,.22,.03),"dark",void 0,-.12,.11,.225),v.add(new X(.13,.11,.03),"glow",s,.14,.18,.225),v.add(new X(.13,.62,.13),"stone",void 0,-.27,.36,-.1),v.add(new X(.17,.05,.17),"stoneDark",void 0,-.27,.68,-.1)}if(t){const v=r.at(-.42,0,.42,0,-.35);for(const[m,y,b]of[[-.22,-.15,.46],[.22,-.15,.46],[-.22,.15,.36],[.22,.15,.36]])v.add(new ht(.022,.026,b,5),"woodDark",void 0,m,b/2,y);v.add(new X(.58,.045,.46),"cloth",void 0,0,.44,0,.32),v.sheltered().add(new X(.36,.05,.16),"wood",void 0,0,.18,0),v.sheltered().add(new X(.1,.07,.07),"metal",void 0,.08,.24,0),r.add(new X(.12,.42,.16),"stoneDark",void 0,.4,.21,-.38);const g=n.part("gear",{pos:[.4,Ti+.6,-.26],rot:[-.35,0,0],detail:!0});tM(g,e?.27:.24)}else La(r,-.52,.36,.62);La(r,.62,-.28,e?.6:.78),e||La(r,.12,-.62,.66);const f=n.part("goods",{pos:[-.08,Ti,.52]});qe(f,.17,-.02,0,0,.3),qe(f,.14,.15,0,.05,.9),qe(f,.13,.03,.17,0,.6,"cloth"),f.group.visible=!1;const h=e?.24:.12;r.add(new ht(.02,.032,1.5,6),"wood",void 0,h,.75,-.12),r.add(new ue(.045,0),"metal",void 0,h,1.53,-.12);const u=n.part("flag",{pos:[h,Ti+1.47,-.12],detail:!0}),_=new gn;_.moveTo(0,0),_.lineTo(-.5,-.03),_.lineTo(-.38,-.15),_.lineTo(-.5,-.28),_.lineTo(0,-.3),u.add(new pi(_),"glow",Kx),n.light(s,.36,.55,.27,1.2)},animate({parts:n,meshes:s},r,o){const a=Xd(o);n.store.visible=a>0;const l=.55+.75*a;n.store.scale.set(l,l,l);const c=s["store#opaque"].material;c.emissiveIntensity=c.userData.base*(a>=.999?1.4+.5*Math.sin(r*nt*2):1+.25*Math.sin(r*nt));const d=Qx(o);n.goods.visible=d>0,d>0&&n.goods.scale.setScalar(.7+.2*d),Ao(n.flag,r),n.gear&&(n.gear.rotation.z=r*nt),n.fire&&or(n.fire,r),n.smoke&&To(n.smoke,r,1.5)},poolGain(n,s){if(e&&s===0)return 1;const r=Xd(n);return r>0?.35+.75*r:.08}}}const ci=.185,Da="#ffcf7a",Na=4,Ai=.16,qd=i=>(i??0)%10,Yd=i=>Math.floor((i??0)%100/10),$d=i=>(i??0)>=100,eM={front:"z",build(i,t){i.base(173);const e=i.root.at(0,ci,0),n=mi(41),s=11;for(let d=0;d<s;d++){const f=d/s*nt,h=.25+n()*.06;e.add(new X(.17,h,.27),d%3?"stone":"stoneDark",void 0,Math.cos(f)*.53,h/2,Ai+Math.sin(f)*.53,0,-f,(n()-.5)*.14)}const r=e.sheltered();r.add(new ht(.47,.47,.16,18),"void",void 0,0,.08,Ai);for(let d=0;d<7;d++){const f=-.5-d*.6;r.add(new X(.24,.03,.17),d%2?"stone":"rock",void 0,Math.cos(f)*.33,.26-d*.015,Ai+Math.sin(f)*.33,0,-f)}const o=i.part("deep",{pos:[0,ci+.17,Ai],uniqueMaterial:!0});o.add(new ht(.19,.19,.02,12),"glow",t),o.add(new jt(.44,.028,4,22),"glow",t,0,.02,0,Math.PI/2);const a=i.part("motes",{pos:[0,ci+.24,Ai],detail:!0});for(let d=0;d<5;d++){const f=d/5*nt;a.add(new ue(.03,0),"glow",t,Math.cos(f)*.17,d*.11,Math.sin(f)*.17)}for(const d of[-1,1])e.add(new X(.21,.82+(d>0?.06:0),.21),"stone",void 0,d*.43,.41,-.56,0,d*.12,d*-.05),e.add(new X(.33,.12,.32),"stoneDark",void 0,d*.44,.06,-.56);e.add(new X(1.16,.17,.26),"stoneDark",void 0,0,.92,-.56,0,.05,.05),e.add(new X(.24,.17,.2),"stone",void 0,-.78,.08,-.16,.2,.6,.1);for(const d of[-.42,-.7])e.add(new ue(.075,0),"glow",Da,0,.92,d,0,0,0,1,1,.5);const l=i.part("chain",{pos:[0,ci+.83,-.55],detail:!0});for(let d=0;d<5;d++)l.add(new jt(.045,.014,4,8),"metal",void 0,0,-.05-d*.075,0,0,d%2?Math.PI/2:0,0,.75,1,1);for(let d=0;d<Na;d++){const f=Math.PI/2+.72*(Na/2-.5-d),h=Math.cos(f)*.79,u=Math.sin(f)*.72+.04,_=i.part(`post${d}`,{pos:[h,ci,u]});_.add(new ht(.03,.045,.34,5),"woodDark",void 0,0,.17,0),_.add(new ht(.075,.045,.08,6),"dark",void 0,0,.37,0);const v=i.part(`fire${d}`,{pos:[h,ci+.38,u]});v.add(new ve(.075,.24,6),"glow",Da,0,.12,0),v.add(new ve(.04,.14,5),"glow","#fff4d6",0,.07,.01)}const c=i.part("grate",{pos:[0,ci+.3,Ai]});c.add(new jt(.5,.03,4,16),"dark",void 0,0,0,0,Math.PI/2);for(let d=-2;d<=2;d++){const f=Math.sqrt(.25-(d*.18)**2);c.add(new X(.035,.03,f*2),"metal",void 0,d*.18,0,0),c.add(new X(f*2,.03,.035),"metal",void 0,0,.01,d*.18)}c.group.visible=!1,i.light(t,0,.5,Ai,1.3),i.light(Da,0,.5,.75,.7)},animate({parts:i,meshes:t},e,n){const s=$d(n),r=t["deep#opaque"].material;r.emissiveIntensity=r.userData.base*(s?.25:1.25+.45*Math.sin(e*nt)),i.grate.visible=s,i.motes.position.y=ci+.24+e*.4,i.motes.rotation.y=e*nt*.3,i.motes.scale.setScalar(s?.001:1-e*.7),i.chain.rotation.z=Math.sin(e*nt)*.13;const o=Yd(n),a=qd(n);for(let l=0;l<Na;l++)i[`post${l}`].visible=l<o,i[`fire${l}`].visible=l<a,l<a&&or(i[`fire${l}`],(e+l*.23)%1)},poolGain(i,t){return t===0?$d(i)?.2:1:qd(i)/Math.max(1,Yd(i))}},Kd=Object.fromEntries(fu.map(i=>[`tower-${i}`,Bx(i)])),pu={nexus:Ix,extractor:Sa(),caravan:Ux,wraith:Fl,rift:Fx,hero:Ox,"hero-cleric":ya("cleric"),"hero-fighter":ya("fighter"),"hero-wizard":ya("wizard"),tower:Kd["tower-bare"],...Kd,ward:kd(!1),"ward-lit":kd(!0),watchtower:zx,facility:kx,envoy:Gx,surge:Hx,"monster-shadow":Ca("shadow"),"monster-specter":Ca("specter"),"monster-wisp":Ca("wisp"),"monster-wraith":Vx,encounter:Wx,gather:Xx,poi:Hd(),train:Wd("car"),"train-engine":Wd("engine"),sigil:Jr("none"),"sigil-jarvis":Jr("jarvis"),"sigil-karen":Jr("karen"),"sigil-orolo":Jr("orolo"),foothold:Ia("cabin"),"foothold-workshop":Ia("workshop"),"foothold-factory":Ia("factory"),dungeon:eM,"extractor-haunted":Sa("haunted"),"extractor-station":Sa("station"),"poi-station":Hd(!0)},nM=Object.keys(pu),Qr=pu,Ua=["#FF0000","#FF8000","#FFFF00","#00FF00","#0000FF","#8000FF","#000000","#FFFFFF"],Bs="minis-3d",Zd="tower-fill",Fa=24,iM=2,sM=80,jr={nexus:1.35,extractor:1,caravan:1,wraith:1,rift:1.1,hero:.9,poi:.7,gather:.85,"hero-cleric":.85,"hero-fighter":.85,"hero-wizard":.85,train:.9,envoy:.95,sigil:.8,"sigil-jarvis":.8,"sigil-karen":.8,"sigil-orolo":.8,foothold:1.35,"foothold-workshop":1.42,"foothold-factory":1.5,dungeon:1.15,"poi-station":.7},Oa="stress:",Jd=16.5,rM=15.25,oM=52,aM=84,Qd=3,lM=.62,Ba=2,za=1.15,cM={1:[[0,0]],2:[[-.7,.05],[.7,.05]],3:[[-1.25,.15],[0,-.2],[1.25,.15]]},ka=.42,Ga=.85,dM=.8,hM={creature:[0,-2.4],mover:[0,1.8],ward:[1.4,0],event:[-1.4,0],roster:[0,1.4],sigil:[1.4,.6],gather:[-1.4,.6]},uM=110,jd=.02,th=.9,eh=1.7,fM=2,pM=1.5,mM={ext:"node",poi:"poi",wraith:"creature",monster:"creature",car:"mover",train:"mover",envoy:"mover",ward:"ward",roster:"roster",gather:"gather",enc:"event",surge:"event",rift:"event",sigil:"sigil",tower:"attach",fac:"attach"},nh={extractor:3,"extractor-haunted":3,"extractor-station":3,"train-engine":3,caravan:2,envoy:2,wraith:2,surge:2,rift:1,train:-1},ih={nexus:"#f2c14e",hero:"#3f6fa8","hero-cleric":"#efe4cc","hero-fighter":"#a5683a","hero-wizard":"#5b4b8f",wraith:"#c9cdf0","monster-shadow":"#6a70d0","monster-specter":"#c9cdf0","monster-wisp":"#8fd8ff","monster-wraith":"#c9cdf0",rift:"#8a3aff",ward:"#8a8378","ward-lit":"#ffb347",watchtower:"#d8d8e8",envoy:"#e3d3ae",gather:"#ffe28a",sigil:"#d97e3a","sigil-jarvis":"#d97e3a","sigil-karen":"#d97e3a","sigil-orolo":"#d97e3a",dungeon:"#ffcf7a"},Ha="#5b4a36",gM={nexus:1.6,extractor:1.9,caravan:.9,"train-engine":1,train:.8,envoy:.9,wraith:1.4,rift:1.3,hero:1.5,"hero-cleric":1.5,"hero-fighter":1.5,"hero-wizard":1.6,poi:.6,gather:.5,"tower-bare":1.3,watchtower:2.4,ward:1.2,"ward-lit":1.4,facility:1.1,surge:1,encounter:1,foothold:1.5,"foothold-workshop":1.5,"foothold-factory":1.7,dungeon:1.3,"extractor-haunted":1.9,"extractor-station":1.9,"poi-station":.6,tray:.3},_M=1.3,vM=1.9;function sh(i){return gM[i]??(i.startsWith("tower-")?vM:_M)}const xM={caravan:[1.3,.85],envoy:[1.15,.8],gather:[.85,.85],poi:[.62,.62],"poi-station":[.62,.62],sigil:[.8,.8],"sigil-jarvis":[.8,.8],"sigil-karen":[.8,.8],"sigil-orolo":[.8,.8],train:[1.3,.7],"train-engine":[1.3,.7]},MM=[1,1],rh=.22,SM=5e3,yM=1e3/30,wM=100,EM=2e4,bM=6,TM=2.6,AM=.88,RM=.24,CM={drop:640,open:900,rise:720,seal:660,dissolve:880,lunge:480,pulse:700},PM=2.6,oh=.9,LM=new Set(["poi","poi-station","gather","encounter","surge","hero","train","sigil","sigil-jarvis","sigil-karen","sigil-orolo"]),Mo=i=>i==="wraith"||i.startsWith("monster-"),ah=i=>i==="nexus"||i.startsWith("extractor")||i.startsWith("foothold");function IM(i){return i==="rift"?"open":Mo(i)||i==="dungeon"?"rise":LM.has(i)?null:"drop"}function DM(i){return i==="rift"||i==="dungeon"?"seal":Mo(i)?"dissolve":null}const lh="#8f96ff",ch="#a24dff",dh=i=>1-(1-i)*(1-i),hh=i=>i*i*(3-2*i);function FM(i,t={}){const e=new xf,n=new jl,s=new ss;e.add(s);const r=new xx(s,e),o=new Cx(s);let a=null,l=!1;const c=[],d=new Map,f=new Map;let h=1;const u=[],_=[];let v=!0,g=-1,m="near",y=0,b=0,M=1;const T=new he,E=new he().makeRotationX(Math.PI/2);function I(L,p){const w=ii.MercatorCoordinate.fromLngLat([L,p]);y=w.x,b=w.y,M=w.meterInMercatorCoordinateUnits(),T.makeTranslation(y,b,0).scale(new U(M,-M,M)).multiply(E);for(const C of c)S(C);v=!0}function S(L){L.tx=L.dx=(L.mx-y)/M,L.tz=L.dz=(L.my-b)/M,L.inst.root.position.set(L.dx,0,L.dz)}const A=i.getCenter();I(A.lng,A.lat);const D=(L,p)=>`${Ns()}${yd()?"*":""}|${L}:${p}`;function O(L,p){const w=D(L,p);let C=f.get(w);if(!C){const N=new jv;Qr[L].build(N,p),C=N.compile(),f.set(w,C)}return C}function k(L){const p=L.indexOf(":");return p===-1?null:mM[L.slice(0,p)]??null}function V(L,p){let w=p^2654435769;for(let C=0;C<L.length;C++)w=Math.imul(w^L.charCodeAt(C),16777619);return w^=w>>>15,w=Math.imul(w,739982445),w^=w>>>12,w=Math.imul(w,695872825),w^=w>>>15,(w>>>0)%1e3/1e3}function B(L,p,w,C,N,P){const rt=ii.MercatorCoordinate.fromLngLat([w,C]),ct=pa(O(p,N)),q={id:h++,key:L,family:k(L),kind:p,color:N,lng:w,lat:C,mx:rt.x,my:rt.y,phase:P,rate:AM+RM*V(L,7),heading:null,scale:1,state:1,fx:null,dying:!1,inst:ct,tray:null,seat:-1,tx:0,tz:0,dx:0,dz:0,shown:!0,onScreen:!1};return S(q),s.add(ct.root),c.push(q),d.set(L,q),v=!0,q}function H(L){s.remove(L.inst.root),L.inst.dispose(),d.get(L.key)===L&&d.delete(L.key);const p=c.indexOf(L);p!==-1&&c.splice(p,1),v=!0}function $(L,p,w,C=0,N=0,P=L.color){L.fx={kind:p,t0:w,dur:CM[p],dx:C,dz:N,color:P,landed:!1},en()}function K(L){const p=DM(L.kind);if(!p||Pt==="far"||!L.onScreen||L.dying){H(L);return}d.delete(L.key),L.dying=!0,L.tray=null,L.seat=-1;const w=performance.now();$(L,p,w);const C=Tt*(jr[L.kind]??1)*L.scale;p==="dissolve"?o.wisps(L.dx,.6*C,L.dz,C,lh,w):o.implode(L.dx,1.1*C,L.dz,C,ch,w),v=!0}function dt(L){const p=IM(L.kind);if(!p)return;const w=performance.now();$(L,p,w);const C=Tt*(jr[L.kind]??1)*L.scale;p==="rise"?o.wisps(L.dx,.2*C,L.dz,C,lh,w):p==="open"&&o.burst(L.dx,1*C,L.dz,C,ch,w)}function J(L,p,w,C,N){const P=L.inst.root;switch(p.kind){case"drop":{const rt=PM*C;if(w<.68){const ct=w/.68;P.position.y=rt*(1-ct*ct)}else{p.landed||(p.landed=!0,o.landing(L.dx,L.dz,C,N));const ct=(w-.68)/.32;P.position.y=.16*rt*Math.sin(Math.PI*ct)*(1-.4*ct),P.scale.y*=1-.08*Math.sin(Math.PI*Math.min(1,ct*2))}return-1}case"rise":{const rt=dh(w);return P.scale.y*=rt,P.scale.x*=.6+.4*rt,P.scale.z*=.6+.4*rt,-1}case"open":{const rt=dh(Math.min(1,w/.3)),ct=.04+.96*hh(Math.max(0,(w-.25)/.75));return P.scale.x*=ct,P.scale.z*=ct,P.scale.y*=rt,-1}case"seal":{const rt=.04+.96*(1-hh(Math.min(1,w/.7)));return P.scale.x*=rt,P.scale.z*=rt,w>.7&&(P.scale.y*=1-(w-.7)/.3),-1}case"dissolve":return P.position.y=.9*C*w,P.scale.x*=1-w,P.scale.z*=1-w,P.scale.y*=1+.35*w,-1;case"lunge":{const rt=Math.sin(Math.PI*w);return P.position.x+=p.dx*oh*C*rt,P.position.z+=p.dz*oh*C*rt,P.scale.y*=1+.15*rt,-1}case"pulse":return w}}function ot(L,p,w){if(L.lng===p&&L.lat===w)return!1;const C=ii.MercatorCoordinate.fromLngLat([p,w]);L.lng=p,L.lat=w,L.mx=C.x,L.my=C.y;const N=(L.mx-y)/M,P=(L.my-b)/M;return L.dx+=N-L.tx,L.dz+=P-L.tz,L.tx=N,L.tz=P,v=!0,!0}function at(L){for(const p of[...c])p.key.startsWith(L)&&H(p)}let Ot=0,Ut=!1;function ee(){if(Ot){Ut=!0;return}en(),gi(),lt(performance.now()),i.triggerRepaint(),vi(performance.now(),!0)}function ie(){const L=new ht(1,1.06,.14,14).toNonIndexed();L.deleteAttribute("uv");const w=L.attributes.position.count,C=new Float32Array(w*3),N=L.attributes.normal;for(let q=0;q<w;q++){const ft=N.getY(q)>.5,pt=N.getY(q)<-.5,_t=ft?1:pt?.15:.32;C[q*3]=C[q*3+1]=C[q*3+2]=_t}L.setAttribute("color",new Ve(C,3)),L.translate(0,.07,0);const P=new jt(.97,.05,4,20).toNonIndexed();P.deleteAttribute("uv"),P.rotateX(Math.PI/2),P.translate(0,.14,0);const rt=P.attributes.position.count;P.setAttribute("color",new Ve(new Float32Array(rt*3).fill(2),3));const ct=nu([L,P],!1);return L.dispose(),P.dispose(),ct}const ae=ie(),Q=new fo({vertexColors:!0});Q.onBeforeCompile=L=>{L.vertexShader=L.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
if (color.r > 1.5) vColor.rgb = vec3(0.96, 0.93, 0.84);`)},Q.customProgramCacheKey=()=>"minis-token-rim";let et=Xt(256),Et=Xt(64);function Xt(L){const p=new po(ae,Q,L);return p.instanceColor=new Zs(new Float32Array(L*3),3),p.instanceMatrix.setUsage(Li),p.instanceColor.setUsage(Li),p.frustumCulled=!1,p.count=0,s.add(p),p}function Dt(L,p){if(p<=L.instanceMatrix.count)return L;s.remove(L),L.dispose();let w=L.instanceMatrix.count;for(;w<p;)w*=2;return Xt(w)}const Yt=new Map;function Me(L){let p=Yt.get(L);return p||(p=new Wt(L),Yt.set(L,p)),p}const it=new he,ut=new U,gt=new U,mt=new zn;let St=0;function Vt(L,p,w,C,N,P,rt,ct,q){it.compose(ut.set(w,C,N),mt,gt.set(P,rt,ct)),L.setMatrixAt(p,it),L.setColorAt(p,Me(q))}const Gt=new rr(1.6,.8),$t=256,Kt=new Map;function F(L){let p=Kt.get(L);return p||(p=new po(Gt,se(L),$t),p.instanceMatrix.setUsage(Li),p.frustumCulled=!1,p.renderOrder=10,p.count=0,s.add(p),Kt.set(L,p),p)}const pe=new Map;function se(L){let p=pe.get(L);if(p)return p;const w=document.createElement("canvas");w.width=128,w.height=64;const C=w.getContext("2d");C.clearRect(0,0,128,64),C.fillStyle="rgba(20, 18, 28, 0.88)",C.beginPath(),C.roundRect(4,4,120,56,14),C.fill(),C.strokeStyle="rgba(242, 226, 190, 0.85)",C.lineWidth=3,C.stroke(),C.fillStyle="#fff4d6",C.font="bold 40px ui-sans-serif, system-ui, sans-serif",C.textAlign="center",C.textBaseline="middle",C.fillText(L,64,34);const N=new Pf(w);return N.colorSpace=on,N.minFilter=Ge,p=new fo({map:N,transparent:!0,depthTest:!1,depthWrite:!1}),pe.set(L,p),p}function R(L=!1){for(const p of _){for(const w of p.members)w.tray=null,w.seat=-1;L&&(s.remove(p.inst.root),p.inst.dispose())}L&&(_.length=0)}function x(L,p,w){if(R(L==="near"),L==="near")return;const C=40075016686e-3*Math.cos(w*Math.PI/180)/(512*2**p),N=(L==="far"?aM:oM)*C,P=new Map;for(const q of c){if(!q.family||q.family==="attach"||!q.shown||q.dying)continue;const ft=(q.mx-y)/M,pt=(q.my-b)/M,_t=Math.floor(ft/N),Ft=Math.floor(pt/N),wt=`${q.family}|${_t}|${Ft}`;let qt=P.get(wt);qt||(qt={family:q.family,cx:_t,cz:Ft,members:[],x:0,z:0,into:null},P.set(wt,qt)),qt.members.push(q),qt.x+=ft,qt.z+=pt}for(const q of P.values())q.x/=q.members.length,q.z/=q.members.length;const rt=q=>{for(;q.into;)q=q.into;return q};for(const q of P.values())for(let ft=-1;ft<=1;ft++)for(let pt=-1;pt<=1;pt++){if(!pt&&!ft)continue;const _t=P.get(`${q.family}|${q.cx+pt}|${q.cz+ft}`);if(!_t)continue;const Ft=rt(q),wt=rt(_t);if(Ft!==wt&&Math.hypot(Ft.x-wt.x,Ft.z-wt.z)<N*.8){const[qt,xe]=Ft.members.length>=wt.members.length?[Ft,wt]:[wt,Ft],le=qt.members.length,ce=xe.members.length;qt.x=(qt.x*le+xe.x*ce)/(le+ce),qt.z=(qt.z*le+xe.z*ce)/(le+ce),qt.members.push(...xe.members),xe.into=qt}}const ct=new Map;for(const q of _)ct.set(q.sig,q);_.length=0;for(const q of P.values()){if(q.into||q.members.length<2)continue;q.members.sort((_t,Ft)=>(nh[Ft.kind]??0)-(nh[_t.kind]??0)||(_t.key<Ft.key?-1:1));const ft=`${q.family}|${q.members.map(_t=>_t.key).join(",")}`;let pt=ct.get(ft);if(pt)ct.delete(ft),pt.members=q.members,pt.x=q.x,pt.z=q.z,pt.mx=q.x*M+y,pt.my=q.z*M+b;else{const _t=q.members.length,Ft=_t>99?"99+":String(_t),wt=pa(O("tray",Ha));wt.root.position.set(q.x,0,q.z),s.add(wt.root),pt={sig:ft,family:q.family,members:q.members,mx:q.x*M+y,my:q.z*M+b,x:q.x,z:q.z,inst:wt,label:Ft}}q.members.forEach((_t,Ft)=>{_t.tray=pt,_t.seat=Ft<Qd?Ft:-1}),_.push(pt)}for(const q of ct.values())s.remove(q.inst.root),q.inst.dispose()}const G={front:"z",build(L){L.base(77,Ba,za)},animate(){}};Qr.tray=G;const W={wet:0,rain:0,snow:0,snowing:0,overcast:0,fog:0,wind:0,windDeg:270};let Z=0;const vt=.02,yt=.18;function j(L){const p=L.parts.snow;if(!p)return;const w=Z>yt;p.visible!==w&&(p.visible=w),w&&(p.scale.y=.35+2.8*Z)}function st(L){Object.assign(W,L),Z=Math.min(1,Math.max(W.snow,.3*W.snowing)),Av(Z),Z>vt&&!yd()&&kt(()=>Xv(!0)),ex(W.wind),nx(W.windDeg),r.setWeather(W)}function Rt(L,p,w){const C=pa(O(p,w));return C.root.position.copy(L.root.position),C.root.rotation.copy(L.root.rotation),C.root.scale.copy(L.root.scale),C.root.visible=L.root.visible,s.remove(L.root),L.dispose(),s.add(C.root),C}function kt(L){const p=[...f.values()];f.clear(),L();for(const w of c)w.inst=Rt(w.inst,w.kind,w.color);for(const w of _)w.inst=Rt(w.inst,"tray",Ha);for(const w of p)w.root.traverse(C=>C.isMesh&&C.geometry.dispose())}function Ct(L){L!==Ns()&&kt(()=>Vv(L))}let bt="near",Pt="near",Tt=10,Jt=0,z=0,At=0,tt=0;const xt=new U,It=new mn(0,0,0,"YXZ");function lt(L){var Nt;const p=z?Math.min(250,L-z):0;z=L;const w=i.getZoom(),C=i.getCenter(),N=ii.MercatorCoordinate.fromLngLat(C);Math.hypot(N.x-y,N.y-b)/M>SM&&I(C.lng,C.lat);const P=40075016686e-3*Math.cos(C.lat*Math.PI/180)/(512*2**w);Tt=Math.min(sM,Math.max(iM,Fa*P)),Pt=w>=Jd?"near":w>=rM?"mid":"far",bt=Pt==="near"?"near":"mid";const rt=dc(),ct=rt?ii.MercatorCoordinate.fromLngLat([rt.lng,rt.lat]):null,q=L/1e3/TM,ft=Pt==="far",pt=[];for(const Y of c)ah(Y.kind)&&pt.push(Y);const _t=(Y,Ht)=>{const Ue=(Y.mx-y)/M,we=(Y.my-b)/M;for(const Ee of pt)if(Math.hypot((Ee.mx-y)/M-Ue,(Ee.my-b)/M-we)<Ht)return Ee;return null},Ft=Y=>c.some(Ht=>Ht!==Y&&!Ht.dying&&(ah(Ht.kind)||Mo(Ht.kind))&&Math.hypot(Ht.mx-Y.mx,Ht.my-Y.my)/M<Tt*th);let wt=!1;for(const Y of c){const Ht=!(Pt!=="near"&&Y.family==="attach"&&_t(Y,Tt*pM)!==null);Ht!==Y.shown&&(Y.shown=Ht,wt=!0)}const qt=Math.round(w*2)/2;(v||wt||qt!==g||Pt!==m)&&(x(Pt,qt,C.lat),v=!1,g=qt,m=Pt,en());const xe=p?1-Math.exp(-p/uM):1;Jt=0,At=0,tt=0,St=0,et=Dt(et,c.length);const le=n.projectionMatrix;r.setCamera(i.getPitch(),i.getBearing()),r.begin(L,c.length*3+_.length,(c.length+_.length)*2);const ce=[];for(const Y of c){const Ht=Y.inst.root,Ue=(jr[Y.kind]??1)*Y.scale;let we=Tt*Ue,Ee=(Y.mx-y)/M,Le=(Y.my-b)/M,oe=Y.shown;if(Y.dying&&(ft||!Y.fx||L>=Y.fx.t0+Y.fx.dur)){ce.push(Y),Ht.visible=!1;continue}if(Y.tray)if(tt++,Y.seat<0||ft)oe=!1;else{const Ce=cM[Math.min(Qd,Y.tray.members.length)],[Cn,zi]=Ce[Y.seat];Ee=Y.tray.x+Cn*Tt,Le=Y.tray.z+zi*Tt,we=Tt*lM*Math.min(1.15,Ue)}else if(Y.family==="mover"){const Ce=_t(Y,Tt*th);if(Ce){const Cn=(Y.heading??180)*Math.PI/180;Ee=(Ce.mx-y)/M-Math.sin(Cn)*Tt*eh,Le=(Ce.my-b)/M+Math.cos(Cn)*Tt*eh}}else Y.kind==="dungeon"&&Ft(Y)&&(Le-=Tt*fM);Y.tx=Ee,Y.tz=Le;const be=Ee-Y.dx,vn=Le-Y.dz;if(Math.abs(be)<jd&&Math.abs(vn)<jd?(Y.dx=Ee,Y.dz=Le):(Y.dx+=be*xe,Y.dz+=vn*xe,en()),Ht.position.set(Y.dx,0,Y.dz),xt.copy(Ht.position).applyMatrix4(le),Y.onScreen=xt.x>=-1.1&&xt.x<=1.1&&xt.y>=-1.1&&xt.y<=1.1&&xt.z>=-1&&xt.z<=1,oe&&Y.onScreen&&At++,ft){if(Ht.visible=!1,oe){const Ce=we*ka,Cn=ih[Y.kind]??Y.color;Vt(et,St++,Y.dx,0,Y.dz,Ce,Tt*ka,Ce,Cn),Y.onScreen&&(r.shadow(Y.dx,Y.dz,Ce,Ce,0,0),r.pool(Y.dx,Y.dz,.02*Ce,Ce*1.35,Cn,rh,Y.id))}continue}if(Ht.visible=oe,!oe)continue;Ht.scale.setScalar(we),Y.inst.setLod(bt),j(Y.inst);let ge=0,Ze=0,un=0;if(Y.heading!==null){const Ce=Y.heading*Math.PI/180;Ze=Math.sin(Ce),un=-Math.cos(Ce)}else ct&&(Ze=(ct.x-Y.mx)/M,un=(ct.y-Y.my)/M);(Ze!==0||un!==0)&&(ge=Qr[Y.kind].front==="z"?Math.atan2(Ze,un):Math.atan2(-un,Ze)),Ht.rotation.y=ge;const ys=f.get(D(Y.kind,Y.color));if(Y.onScreen||Y.fx){const Ce=Qr[Y.kind];ix(ge),Ce.animate(Y.inst,(q*Y.rate+Y.phase)%1,Y.state);let Cn=1,zi=-1;if(Y.fx){const ni=(L-Y.fx.t0)/Y.fx.dur;ni>=1?Y.fx=null:(zi=J(Y,Y.fx,Math.max(0,ni),we,L),zi>=0&&(Cn=1+1.6*Math.sin(Math.PI*zi),(Nt=Ce.pulse)==null||Nt.call(Ce,Y.inst,zi,Y.state)),en())}const mu=(Y.tray?.2*Tt:0)+.009*we,oc=Math.cos(ge),ac=Math.sin(ge);if(ys.lights.forEach((ni,hr)=>{const[lc,gu,cc]=ni.pos,_u=(Ce.poolGain?Ce.poolGain(Y.state,hr):1)*Cn;r.poolFor(Y.dx+(oc*lc+ac*cc)*we,mu,Y.dz+(-ac*lc+oc*cc)*we,we,ni.color,ni.strength*_u,gu,Y.id*7+hr)}),!Y.tray){const[ni,hr]=xM[Y.kind]??MM;r.shadow(Y.dx,Y.dz,we*ni,we*hr,ge,sh(Y.kind))}}Jt+=ys.tris}et.count=St,St&&(et.instanceMatrix.needsUpdate=!0,et.instanceColor.needsUpdate=!0),Q.color.setScalar(1-.24*Bv()),Et=Dt(Et,_.length);let Pe=0;for(const Y of Kt.values())Y.count=0;It.set(-(Math.PI/2-i.getPitch()*Math.PI/180),-(i.getBearing()*Math.PI)/180,0),mt.setFromEuler(It);for(const Y of _){const[Ht,Ue]=hM[Y.family]??[0,0];if(Y.x=(Y.mx-y)/M+Ht*Tt,Y.z=(Y.my-b)/M+Ue*Tt,Y.inst.root.position.set(Y.x,0,Y.z),Y.inst.root.scale.setScalar(Tt),Y.inst.root.visible=!ft,ft||j(Y.inst),ft){const Ee=Y.members[0],Le=Tt*Ga,oe=ih[Ee.kind]??Ee.color;Vt(Et,Pe++,Y.x,0,Y.z,Le,Tt*ka*1.6,Le,oe),r.shadow(Y.x,Y.z,Le,Le,0,0),r.pool(Y.x,Y.z,.02*Le,Le*1.3,oe,rh*1.3,Y.members.length)}else Jt+=f.get(D("tray",Ha)).tris,r.shadow(Y.x,Y.z,Tt*Ba,Tt*za,0,sh("tray"));const we=F(Y.label);if(we.count<$t){const Ee=Tt*(ft?dM:1);it.compose(ut.set(Y.x,(ft?.55:1.05)*Tt,Y.z+(ft?-.35:-.55)*Tt),mt,gt.set(Ee,Ee,Ee)),we.setMatrixAt(we.count++,it)}}mt.identity();for(const Y of Kt.values())Y.visible=Y.count>0,Y.count&&(Y.instanceMatrix.needsUpdate=!0);Et.count=Pe,Pe&&(Et.instanceMatrix.needsUpdate=!0,Et.instanceColor.needsUpdate=!0),r.end(),o.tick(L),o.active()&&en();for(const Y of ce)H(Y)}let zt=!1,Bt=0,Se=performance.now(),me=30,Ke=0;function tn(L){if(!zt)return;const p=L-Se>EM;me=p?10:30;const w=p?wM:yM;L-Bt>=w-1&&(Bt=L,Ke++,lt(L),i.triggerRepaint()),requestAnimationFrame(tn)}function gi(){const L=c.length>0&&!document.hidden&&!l;L&&!zt?(zt=!0,requestAnimationFrame(tn)):L||(zt=!1)}const en=()=>{Se=performance.now()};i.on("move",en);const Rn=i.getCanvas();Rn.addEventListener("pointerdown",en,{passive:!0}),document.addEventListener("visibilitychange",gi);const jn=120,ar=new Float32Array(jn),Bi=new Float32Array(jn);let ti=0,hn=0,ei=0,_s=0,nn=null,_i=0;function vs(){const L=hn;let p=0,w=0;const C=[];for(let N=0;N<L;N++)p+=ar[N],w+=Bi[N],C.push(Bi[N]);return C.sort((N,P)=>N-P),{count:c.length,fps:L?Math.round(1e3/(p/L)):0,avgMs:L?+(w/L).toFixed(2):0,p95Ms:L?+C[Math.min(L-1,Math.floor(L*.95))].toFixed(2):0,draws:_s,onScreen:At,tris:Math.round(Jt),lod:bt,tier:Pt,trays:_.length,trayed:tt,tokens:St,zoom:+i.getZoom().toFixed(2),night:Md(),targetFps:me,ticks:Ke,failed:l,light:r.stats(),fx:o.stats(),dying:c.reduce((N,P)=>N+(P.dying?1:0),0)}}function vi(L,p=!1){var C;if(!p&&L-_i<500)return;_i=L,nn||(nn=document.createElement("div"),nn.id="minis-hud",nn.style.cssText="position:fixed;right:8px;top:8px;z-index:20;pointer-events:none;text-align:right;font:10px/1.35 ui-monospace,Menlo,monospace;color:#fff;background:rgba(0,0,0,.55);padding:3px 6px;border-radius:6px;white-space:pre;max-width:46vw",document.body.appendChild(nn));const w=vs();nn.style.display=w.count&&(((C=t.showHud)==null?void 0:C.call(t))??!0)?"":"none",nn.textContent=`minis ${w.count} · ${w.fps} fps (target ${w.targetFps})
frame ${w.avgMs} ms avg · ${w.p95Ms} ms p95
${w.draws} draws / ${w.onScreen} on screen · ${(w.tris/1e3).toFixed(1)}k tris · ${w.tier} · z${w.zoom} · ${w.night?"night":"day"}
${w.trays} trays (${w.trayed} riding) · ${w.tokens} tokens
${w.light.pools} pools · ${w.light.shadows} shadows · dark ${w.light.darkness.toFixed(2)} · sun ${Math.round(w.light.sunAzDeg)}°/${w.light.sunAltDeg>0?"+":""}${Math.round(w.light.sunAltDeg)}° · moon ${Math.round(w.light.moon*100)}%
${w.fx.effects} fx · ${w.fx.particles} particles · ${w.dying} leaving
${Ns()} · wet ${w.light.weather.wet.toFixed(2)} · snow ${w.light.weather.snow.toFixed(2)} · cloud ${w.light.weather.overcast.toFixed(2)} · wind ${w.light.weather.wind.toFixed(2)}`}function xs(L,p){l||(l=!0,console.error(`[minis] ${L} failed — falling back to circles`,p),setTimeout(()=>{try{i.getLayer(Bs)&&i.removeLayer(Bs)}catch{}for(const w of u)w()},0),gi())}const Ms={id:Bs,type:"custom",renderingMode:"3d",onAdd(L,p){try{a=new yv({canvas:Rn,context:p,antialias:!0}),a.autoClear=!1,a.setPixelRatio(1)}catch(w){xs("renderer",w)}},onRemove(){a==null||a.dispose(),a=null},render(L,p){var N;if(!a||l||c.length===0)return;const w=performance.now();try{const P=((N=p.defaultProjectionData)==null?void 0:N.mainMatrix)??p.modelViewProjectionMatrix;n.projectionMatrix.fromArray(P).multiply(T),n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),a.resetState(),a.setViewport(0,0,L.drawingBufferWidth,L.drawingBufferHeight),a.render(e,n),_s=a.info.render.calls}catch(P){xs("render",P);return}const C=performance.now();ei&&(ar[ti]=C-ei,Bi[ti]=C-w,ti=(ti+1)%jn,hn=Math.min(jn,hn+1)),ei=C,vi(C)}};i.getLayer(Zd)?i.addLayer(Ms,Zd):i.addLayer(Ms);function lr(L){const p=new ii.MercatorCoordinate(L.x*M+y,L.z*M+b,0).toLngLat(),w=i.project(p);return{family:L.family,count:L.members.length,lng:p.lng,lat:p.lat,x:w.x,y:w.y,keys:L.members.map(C=>C.key)}}function cr(L,p){const w=ii.MercatorCoordinate.fromLngLat([L,p]);return[(w.x-y)/M,(w.y-b)/M]}const Ss=L=>Tt*(jr[L.kind]??1)*L.scale,dr={async rehearse(L){const p=new Map;L({...dr,set:(C,N,P,rt,ct={})=>void p.set(`${N}:${ct.color}`,[N,Ds(ct.color??xo)]),batch:C=>C()});let w=performance.now();for(const[C,N]of p.values())O(C,N),!(performance.now()-w<bM)&&(await new Promise(P=>setTimeout(P,0)),w=performance.now())},set(L,p,w,C,N={}){const{color:P,heading:rt=null,scale:ct=1,state:q=1,fresh:ft=!1}=N,pt=Ds(P??xo);let _t=d.get(L);if(_t&&(_t.kind!==p||_t.color!==pt)&&(H(_t),_t=void 0),!_t){_t=B(L,p,w,C,pt,V(L,0)),_t.heading=rt,_t.scale=ct,_t.state=q,ft&&dt(_t),ee();return}const Ft=ot(_t,w,C);_t.heading=rt,_t.scale=ct,_t.state=q,Ft&&en(),gi(),i.triggerRepaint()},remove(L){const p=d.get(L);p&&(K(p),ee())},collect(L){const p=d.get(L);if(!p||Pt==="far")return;const w=performance.now(),C=Ss(p);$(p,"pulse",w),o.burst(p.dx,.7*C,p.dz,C,p.color,w),ee()},pulse(L,p){const w=d.get(L);if(!w||Pt==="far")return;const C=performance.now(),N=Ss(w),P=p?Ds(p):w.color;$(w,"pulse",C,0,0,P),o.pulse(w.dx,w.dz,N,P,C),ee()},arrive(L){const p=d.get(L);!p||Pt==="far"||(o.puff(p.dx,p.dz,Ss(p),performance.now()),ee())},lunge(L,p,w,C,N=6){if(Pt==="far")return 0;const[P,rt]=cr(L,p),[ct,q]=cr(w,C),ft=performance.now();let pt=0;for(const _t of c){if(_t.dying||!Mo(_t.kind))continue;const Ft=(_t.mx-y)/M,wt=(_t.my-b)/M;if(Math.hypot(Ft-P,wt-rt)>N)continue;const qt=ct-Ft,xe=q-wt,le=Math.hypot(qt,xe)||1;$(_t,"lunge",ft,qt/le,xe/le),pt++}return pt&&ee(),pt},fxStats:()=>o.stats(),probeParts(L){var C;const p=d.get(L);if(!p)return null;const w={};for(const[N,P]of Object.entries(p.inst.parts))w[N]=[P.position.x,P.position.y,P.position.z,P.rotation.x,P.rotation.y,P.rotation.z,P.scale.x,P.scale.y,P.scale.z,P.visible?1:0].map(rt=>+rt.toFixed(5));return{phase:p.phase,rate:p.rate,state:p.state,fx:((C=p.fx)==null?void 0:C.kind)??null,y:p.inst.root.position.y,parts:w}},batch(L){Ot++;try{L()}finally{Ot--,!Ot&&Ut&&(Ut=!1,ee())}},removePrefix(L){at(L),ee()},has:L=>d.has(L),stress(L){at(Oa);const p=dc()??i.getCenter(),w=mi(1234),C=["extractor","extractor","caravan","wraith","extractor","rift"];for(let N=0;N<L;N++){const P=N===0?"nexus":N===1?"hero":C[N%C.length],rt=w()*nt,ct=N===1?30:40+Math.sqrt(w())*320,q=p.lat+ct*Math.cos(rt)/111320,ft=p.lng+ct*Math.sin(rt)/(111320*Math.cos(p.lat*Math.PI/180));B(`${Oa}${N}`,P,ft,q,Ds(Ua[Math.floor(w()*Ua.length)]),w())}hn=0,ti=0,ei=0,ee()},place(L,p,w,C){const N=B(`${Oa}place:${h}`,L,p,w,Ds(C??Ua[3]),0);return dt(N),ee(),N.id},probe(L){const p=c.find(_t=>_t.id===L);if(!p)return null;const w=Rn.clientWidth,C=Rn.clientHeight,N=_t=>[(_t.x+1)/2*w,(1-_t.y)/2*C],P=p.inst.root.position,rt=new U(P.x,0,P.z).applyMatrix4(n.projectionMatrix),ct=new U(P.x+Tt*1.02,0,P.z).applyMatrix4(n.projectionMatrix),q=p.lng+Tt*1.02/(111320*Math.cos(p.lat*Math.PI/180)),ft=i.project([p.lng,p.lat]),pt=i.project([q,p.lat]);return{three:[...N(rt),...N(ct)],map:[ft.x,ft.y,pt.x,pt.y],sizeM:Tt}},counts(){const L=Object.fromEntries(nM.map(p=>[p,0]));for(const p of c)L[p.kind]++;return L},trays:()=>_.map(lr),probeKey(L){const p=d.get(L);if(!p)return null;const w=Rn.clientWidth,C=Rn.clientHeight;xt.set(p.dx,0,p.dz).applyMatrix4(n.projectionMatrix);const N=i.project([p.lng,p.lat]),P=p.shown&&(!p.tray||p.seat>=0);return{x:(xt.x+1)/2*w,y:(1-xt.y)/2*C,ax:N.x,ay:N.y,shown:P,tray:p.tray?p.tray.members.length:0,seat:p.seat,tier:Pt}},trayAt(L,p){const w=i.getZoom();if(Pt==="near"||!_.length)return null;const C=Fa*(Pt==="far"?Ga*1.3:Ba*1.1),N=Fa*(Pt==="far"?Ga*.9:za*.8);let P=null,rt=1/0;for(const ct of _){const q=i.project(new ii.MercatorCoordinate(ct.x*M+y,ct.z*M+b,0).toLngLat()),ft=(L-q.x)/C,pt=p-q.y,_t=pt>0?pt/N:pt/(N*2.6),Ft=ft*ft+_t*_t;Ft<=1&&Ft<rt&&(rt=Ft,P=ct)}return P?{...lr(P),zoom:Math.min(18,Math.max(Jd+.25,w+2.5))}:null},setSky(L){r.setSky(L),c.length&&lt(performance.now()),i.triggerRepaint()},setWeather(L){st(L),c.length&&lt(performance.now()),i.triggerRepaint()},getWeather:()=>({...W}),setSeason(L){L!==Ns()&&(Ct(L),ee())},getSeason:Ns,setNight(L){r.setSky({darkness:L?1:0}),c.length&&lt(performance.now()),i.triggerRepaint()},isNight:Md,stats:vs,lightStats:()=>r.stats(),drawHistogram:()=>{const L={};return e.traverse(p=>{p.onAfterRender=()=>{var C;const w=`${p.type}:${p.name||((C=p.material)==null?void 0:C.constructor.name)}`;L[w]=(L[w]??0)+1}}),new Promise(p=>{i.once("render",()=>setTimeout(()=>p({hist:L,calls:a==null?void 0:a.info.render.calls}),50)),i.triggerRepaint()})},onFail(L){u.push(L),l&&L()},dispose(){at(""),R(!0),zt=!1,i.off("move",en),Rn.removeEventListener("pointerdown",en),document.removeEventListener("visibilitychange",gi),nn==null||nn.remove(),r.dispose(),o.dispose(),i.getLayer(Bs)&&i.removeLayer(Bs)}};return dr}export{Bs as LAYER_ID,FM as initMinisLayer};
