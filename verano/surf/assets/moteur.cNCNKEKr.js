import{L as Zt,s as Mm,S as Sm,a as bm,b as wm,M as zo,F as mn,c as xh,B as cl,n as Tm,d as Em,C as Bo,k as Am,w as Rm,m as Cm,f as Pm,e as _c,u as Lm,_ as Dm,r as Im,g as du,R as _h,h as yh,l as Nm,i as Um,j as Fm,o as Om,p as Ip,q as zm,t as Bm,v as km,x as Mf,y as Vm,z as Sf,A as Hm,D as Gm,E as Wm,G as Xm,H as qm,I as Np,J as Ym,K as jo,T as jm,N as $m,O as Km,P as Zm,Q as Jm}from"./jeu.Dc8V5JtI.js?v=4e34081a";const Mh="180",Qm=0,bf=1,eg=2,Up=1,tg=2,Gi=3,Ki=0,_n=1,cn=2,ys=0,Vr=1,pu=2,wf=3,Tf=4,Yc=5,Ks=100,ng=101,ig=102,sg=103,rg=104,og=200,sr=201,ag=202,cg=203,mu=204,Zi=205,lg=206,ug=207,hg=208,fg=209,dg=210,pg=211,mg=212,gg=213,vg=214,gu=0,vu=1,xu=2,Jr=3,_u=4,yu=5,Mu=6,Su=7,Fp=0,xg=1,_g=2,Ms=0,yg=1,Mg=2,Sg=3,bg=4,wg=5,Tg=6,Eg=7,Ef="attached",Ag="detached",Op=300,Qr=301,eo=302,bu=303,wu=304,jc=306,Ji=1e3,Yi=1001,Pc=1002,Rn=1003,zp=1004,ko=1005,vn=1006,yc=1007,li=1008,di=1009,Bp=1010,kp=1011,ia=1012,Sh=1013,rr=1014,Ln=1015,Li=1016,bh=1017,wh=1018,sa=1020,Vp=35902,Hp=35899,Gp=1021,Wp=1022,Dn=1023,ra=1026,oa=1027,Th=1028,Eh=1029,Xp=1030,Ah=1031,Rh=1033,Mc=33776,Sc=33777,bc=33778,wc=33779,Tu=35840,Eu=35841,Au=35842,Ru=35843,Cu=36196,Pu=37492,Lu=37496,Du=37808,Iu=37809,Nu=37810,Uu=37811,Fu=37812,Ou=37813,zu=37814,Bu=37815,ku=37816,Vu=37817,Hu=37818,Gu=37819,Wu=37820,Xu=37821,qu=36492,Yu=36494,ju=36495,$u=36283,Ku=36284,Zu=36285,Ju=36286,aa=2300,ca=2301,ll=2302,Af=2400,Rf=2401,Cf=2402,Rg=2500,Cg=0,qp=1,Qu=2,Pg=3200,Lg=3201,Yp=0,Dg=1,ms="",un="srgb",yn="srgb-linear",Lc="linear",bt="srgb",lr=7680,Pf=519,Ig=512,Ng=513,Ug=514,jp=515,Fg=516,Og=517,zg=518,Bg=519,eh=35044,$p=35048,Lf="300 es",Ti=2e3,Dc=2001;class fo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Df=1234567;const $o=Math.PI/180,to=180/Math.PI;function Kn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[s&255]+fn[s>>8&255]+fn[s>>16&255]+fn[s>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function it(s,e,t){return Math.max(e,Math.min(t,s))}function Ch(s,e){return(s%e+e)%e}function kg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Vg(s,e,t){return s!==e?(t-s)/(e-s):0}function Ko(s,e,t){return(1-t)*s+t*e}function Hg(s,e,t,n){return Ko(s,e,1-Math.exp(-t*n))}function Gg(s,e=1){return e-Math.abs(Ch(s,e*2)-e)}function Wg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Xg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function qg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Yg(s,e){return s+Math.random()*(e-s)}function jg(s){return s*(.5-Math.random())}function $g(s){s!==void 0&&(Df=s);let e=Df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kg(s){return s*$o}function Zg(s){return s*to}function Jg(s){return(s&s-1)===0&&s!==0}function Qg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ev(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function tv(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function oi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _t(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Mt={DEG2RAD:$o,RAD2DEG:to,generateUUID:Kn,clamp:it,euclideanModulo:Ch,mapLinear:kg,inverseLerp:Vg,lerp:Ko,damp:Hg,pingpong:Gg,smoothstep:Wg,smootherstep:Xg,randInt:qg,randFloat:Yg,randFloatSpread:jg,seededRandom:$g,degToRad:Kg,radToDeg:Zg,isPowerOfTwo:Jg,ceilPowerOfTwo:Qg,floorPowerOfTwo:ev,setQuaternionFromProperEuler:tv,normalize:_t,denormalize:oi};class ue{constructor(e=0,t=0){ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==m){let g=1-a;const p=c*f+l*d+u*m+h*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const T=Math.sqrt(_),A=Math.atan2(T,p*y);g=Math.sin(g*A)/T,a=Math.sin(a*A)/T}const x=a*y;if(c=c*g+f*x,l=l*g+d*x,u=u*g+m*x,h=h*g+v*x,g===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(If.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(If.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ul.copy(this).projectOnVector(e),this.sub(ul)}reflect(e){return this.sub(ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ul=new R,If=new Jt;class et{constructor(e,t,n,i,r,o,a,c,l){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],y=i[1],_=i[4],x=i[7],T=i[2],A=i[5],C=i[8];return r[0]=o*v+a*y+c*T,r[3]=o*g+a*_+c*A,r[6]=o*p+a*x+c*C,r[1]=l*v+u*y+h*T,r[4]=l*g+u*_+h*A,r[7]=l*p+u*x+h*C,r[2]=f*v+d*y+m*T,r[5]=f*g+d*_+m*A,r[8]=f*p+d*x+m*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=h*v,e[1]=(i*l-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(u*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hl=new et;function Kp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function la(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nv(){const s=la("canvas");return s.style.display="block",s}const Nf={};function ua(s){s in Nf||(Nf[s]=!0,console.warn(s))}function iv(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Uf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sv(){const s={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(i.r=Hr(i.r),i.g=Hr(i.g),i.b=Hr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ms?Lc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ua("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ua("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yn]:{primaries:e,whitePoint:n,transfer:Lc,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}const ht=sv();function $i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ur;class rv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=la("canvas")),ur.width=e.width,ur.height=e.height;const i=ur.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=la("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ov=0;class Ph{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(fl(i[o].image)):r.push(fl(i[o]))}else r=fl(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function fl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?rv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let av=0;const dl=new R;class ln extends fo{constructor(e=ln.DEFAULT_IMAGE,t=ln.DEFAULT_MAPPING,n=Yi,i=Yi,r=vn,o=li,a=Dn,c=di,l=ln.DEFAULT_ANISOTROPY,u=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=Kn(),this.name="",this.source=new Ph(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Op)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case Pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case Pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Op;ln.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,n=0,i=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,x=(d+1)/2,T=(p+1)/2,A=(u+f)/4,C=(h+v)/4,D=(m+g)/4;return _>x&&_>T?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=A/n,r=C/n):x>T?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=D/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=D/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cv extends fo{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new ln(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ph(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gn extends cv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Zp extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lv extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qi{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),Ra.subVectors(this.max,Mo),hr.subVectors(e.a,Mo),fr.subVectors(e.b,Mo),dr.subVectors(e.c,Mo),es.subVectors(fr,hr),ts.subVectors(dr,fr),Cs.subVectors(hr,dr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Cs.z,Cs.y,es.z,0,-es.x,ts.z,0,-ts.x,Cs.z,0,-Cs.x,-es.y,es.x,0,-ts.y,ts.x,0,-Cs.y,Cs.x,0];return!pl(t,hr,fr,dr,Ra)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,hr,fr,dr,Ra))?!1:(Ca.crossVectors(es,ts),t=[Ca.x,Ca.y,Ca.z],pl(t,hr,fr,dr,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oi=[new R,new R,new R,new R,new R,new R,new R,new R],Jn=new R,Aa=new Qi,hr=new R,fr=new R,dr=new R,es=new R,ts=new R,Cs=new R,Mo=new R,Ra=new R,Ca=new R,Ps=new R;function pl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ps.fromArray(s,r);const a=i.x*Math.abs(Ps.x)+i.y*Math.abs(Ps.y)+i.z*Math.abs(Ps.z),c=e.dot(Ps),l=t.dot(Ps),u=n.dot(Ps);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const uv=new Qi,So=new R,ml=new R;class Di{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):uv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);const t=So.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(So,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(ml)),this.expandByPoint(So.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const zi=new R,gl=new R,Pa=new R,ns=new R,vl=new R,La=new R,xl=new R;class $c{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){gl.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(gl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Pa),a=ns.dot(this.direction),c=-ns.dot(Pa),l=ns.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(gl).addScaledVector(Pa,f),d}intersectSphere(e,t){zi.subVectors(e.center,this.origin);const n=zi.dot(this.direction),i=zi.dot(zi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,i,r){vl.subVectors(t,e),La.subVectors(n,e),xl.crossVectors(vl,La);let o=this.direction.dot(xl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);const c=a*this.direction.dot(La.crossVectors(ns,La));if(c<0)return null;const l=a*this.direction.dot(vl.cross(ns));if(l<0||c+l>o)return null;const u=-a*ns.dot(xl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fe{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,m,v,g){Fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,m,v,g)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){const f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hv,e,fv)}lookAt(e,t,n){const i=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),is.crossVectors(n,Un),is.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),is.crossVectors(n,Un)),is.normalize(),Da.crossVectors(Un,is),i[0]=is.x,i[4]=Da.x,i[8]=Un.x,i[1]=is.y,i[5]=Da.y,i[9]=Un.y,i[2]=is.z,i[6]=Da.z,i[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],_=n[7],x=n[11],T=n[15],A=i[0],C=i[4],D=i[8],b=i[12],S=i[1],L=i[5],F=i[9],z=i[13],W=i[2],X=i[6],B=i[10],te=i[14],V=i[3],re=i[7],me=i[11],ye=i[15];return r[0]=o*A+a*S+c*W+l*V,r[4]=o*C+a*L+c*X+l*re,r[8]=o*D+a*F+c*B+l*me,r[12]=o*b+a*z+c*te+l*ye,r[1]=u*A+h*S+f*W+d*V,r[5]=u*C+h*L+f*X+d*re,r[9]=u*D+h*F+f*B+d*me,r[13]=u*b+h*z+f*te+d*ye,r[2]=m*A+v*S+g*W+p*V,r[6]=m*C+v*L+g*X+p*re,r[10]=m*D+v*F+g*B+p*me,r[14]=m*b+v*z+g*te+p*ye,r[3]=y*A+_*S+x*W+T*V,r[7]=y*C+_*L+x*X+T*re,r[11]=y*D+_*F+x*B+T*me,r[15]=y*b+_*z+x*te+T*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+g*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],y=h*g*l-v*f*l+v*c*d-a*g*d-h*c*p+a*f*p,_=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,x=u*v*l-m*h*l+m*a*d-o*v*d-u*a*p+o*h*p,T=m*h*c-u*v*c-m*a*f+o*v*f+u*a*g-o*h*g,A=t*y+n*_+i*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=y*C,e[1]=(v*f*r-h*g*r-v*i*d+n*g*d+h*i*p-n*f*p)*C,e[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*p+n*c*p)*C,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*C,e[4]=_*C,e[5]=(u*g*r-m*f*r+m*i*d-t*g*d-u*i*p+t*f*p)*C,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*C,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*C,e[8]=x*C,e[9]=(m*h*r-u*v*r-m*n*d+t*v*d+u*n*p-t*h*p)*C,e[10]=(o*v*r-m*a*r+m*n*l-t*v*l-o*n*p+t*a*p)*C,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*C,e[12]=T*C,e[13]=(u*v*i-m*h*i+m*n*f-t*v*f-u*n*g+t*h*g)*C,e[14]=(m*a*i-o*v*i-m*n*c+t*v*c+o*n*g-t*a*g)*C,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,v=o*u,g=o*h,p=a*h,y=c*l,_=c*u,x=c*h,T=n.x,A=n.y,C=n.z;return i[0]=(1-(v+p))*T,i[1]=(d+x)*T,i[2]=(m-_)*T,i[3]=0,i[4]=(d-x)*A,i[5]=(1-(f+p))*A,i[6]=(g+y)*A,i[7]=0,i[8]=(m+_)*C,i[9]=(g-y)*C,i[10]=(1-(f+v))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=pr.set(i[0],i[1],i[2]).length();const o=pr.set(i[4],i[5],i[6]).length(),a=pr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Qn.copy(this);const l=1/r,u=1/o,h=1/a;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ti,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===Ti)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Dc)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ti,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===Ti)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Dc)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const pr=new R,Qn=new Fe,hv=new R(0,0,0),fv=new R(1,1,1),is=new R,Da=new R,Un=new R,Of=new Fe,zf=new Jt;class pi{constructor(e=0,t=0,n=0,i=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Of,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zf.setFromEuler(this),this.setFromQuaternion(zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class Jp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dv=0;const Bf=new R,mr=new Jt,Bi=new Fe,Ia=new R,bo=new R,pv=new R,mv=new Jt,kf=new R(1,0,0),Vf=new R(0,1,0),Hf=new R(0,0,1),Gf={type:"added"},gv={type:"removed"},gr={type:"childadded",child:null},_l={type:"childremoved",child:null};class Nt extends fo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new R,t=new pi,n=new Jt,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new et}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(kf,e)}rotateY(e){return this.rotateOnAxis(Vf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return Bf.copy(e).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kf,e)}translateY(e){return this.translateOnAxis(Vf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ia.copy(e):Ia.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(bo,Ia,this.up):Bi.lookAt(Ia,bo,this.up),this.quaternion.setFromRotationMatrix(Bi),i&&(Bi.extractRotation(i.matrixWorld),mr.setFromRotationMatrix(Bi),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gf),gr.child=e,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gv),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gf),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,pv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,mv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Nt.DEFAULT_UP=new R(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new R,ki=new R,yl=new R,Vi=new R,vr=new R,xr=new R,Wf=new R,Ml=new R,Sl=new R,bl=new R,wl=new lt,Tl=new lt,El=new lt;class ai{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ei.subVectors(e,t),i.cross(ei);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ei.subVectors(i,t),ki.subVectors(n,t),yl.subVectors(e,t);const o=ei.dot(ei),a=ei.dot(ki),c=ei.dot(yl),l=ki.dot(ki),u=ki.dot(yl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(o,Vi.y),c.addScaledVector(a,Vi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return wl.setScalar(0),Tl.setScalar(0),El.setScalar(0),wl.fromBufferAttribute(e,t),Tl.fromBufferAttribute(e,n),El.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(wl,r.x),o.addScaledVector(Tl,r.y),o.addScaledVector(El,r.z),o}static isFrontFacing(e,t,n,i){return ei.subVectors(n,t),ki.subVectors(e,t),ei.cross(ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ei.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return ai.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;vr.subVectors(i,n),xr.subVectors(r,n),Ml.subVectors(e,n);const c=vr.dot(Ml),l=xr.dot(Ml);if(c<=0&&l<=0)return t.copy(n);Sl.subVectors(e,i);const u=vr.dot(Sl),h=xr.dot(Sl);if(u>=0&&h<=u)return t.copy(i);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(vr,o);bl.subVectors(e,r);const d=vr.dot(bl),m=xr.dot(bl);if(m>=0&&d<=m)return t.copy(r);const v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(xr,a);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Wf.subVectors(r,i),a=(h-u)/(h-u+(d-m)),t.copy(i).addScaledVector(Wf,a);const p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(vr,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Al(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=Ch(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Al(o,r,e+1/3),this.g=Al(o,r,e),this.b=Al(o,r,e-1/3)}return ht.colorSpaceToWorking(this,i),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){const n=Qp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return ht.workingToColorSpace(dn.copy(this),e),Math.round(it(dn.r*255,0,255))*65536+Math.round(it(dn.g*255,0,255))*256+Math.round(it(dn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(dn.copy(this),t);const n=dn.r,i=dn.g,r=dn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=un){ht.workingToColorSpace(dn.copy(this),e);const t=dn.r,n=dn.g,i=dn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Na);const n=Ko(ss.h,Na.h,t),i=Ko(ss.s,Na.s,t),r=Ko(ss.l,Na.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Xe;Xe.NAMES=Qp;let vv=0;class Ri extends fo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Vr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=Zi,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mu&&(n.blendSrc=this.blendSrc),this.blendDst!==Zi&&(n.blendDst=this.blendDst),this.blendEquation!==Ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class xs extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xi=xv();function xv(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function _v(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=it(s,-65504,65504),Xi.floatView[0]=s;const e=Xi.uint32View[0],t=e>>23&511;return Xi.baseTable[t]+((e&8388607)>>Xi.shiftTable[t])}function yv(s){const e=s>>10;return Xi.uint32View[0]=Xi.mantissaTable[Xi.offsetTable[e]+(s&1023)]+Xi.exponentTable[e],Xi.floatView[0]}class e0{static toHalfFloat(e){return _v(e)}static fromHalfFloat(e){return yv(e)}}const Yt=new R,Ua=new ue;let Mv=0;class At{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eh&&(e.usage=this.usage),e}}class t0 extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class n0 extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ut extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Sv=0;const Gn=new Fe,Rl=new Nt,_r=new R,Fn=new Qi,wo=new Qi,on=new R;class Ft extends fo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kp(e)?n0:t0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Fn.min,wo.min),Fn.expandByPoint(on),on.addVectors(Fn.max,wo.max),Fn.expandByPoint(on)):(Fn.expandByPoint(wo.min),Fn.expandByPoint(wo.max))}Fn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)on.fromBufferAttribute(a,l),c&&(_r.fromBufferAttribute(e,l),on.add(_r)),i=Math.max(i,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new R,c[D]=new R;const l=new R,u=new R,h=new R,f=new ue,d=new ue,m=new ue,v=new R,g=new R;function p(D,b,S){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),u.sub(l),h.sub(l),d.sub(f),m.sub(f);const L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(L),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(L),a[D].add(v),a[b].add(v),a[S].add(v),c[D].add(g),c[b].add(g),c[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,b=y.length;D<b;++D){const S=y[D],L=S.start,F=S.count;for(let z=L,W=L+F;z<W;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const _=new R,x=new R,T=new R,A=new R;function C(D){T.fromBufferAttribute(i,D),A.copy(T);const b=a[D];_.copy(b),_.sub(T.multiplyScalar(T.dot(b))).normalize(),x.crossVectors(A,b);const L=x.dot(c[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,L)}for(let D=0,b=y.length;D<b;++D){const S=y[D],L=S.start,F=S.count;for(let z=L,W=L+F;z<W;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new R,r=new R,o=new R,a=new R,c=new R,l=new R,u=new R,h=new R;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new At(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xf=new Fe,Ls=new $c,Fa=new Di,qf=new R,Oa=new R,za=new R,Ba=new R,Cl=new R,ka=new R,Yf=new R,Va=new R;class pt extends Nt{constructor(e=new Ft,t=new xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Cl.fromBufferAttribute(h,e),o?ka.addScaledVector(Cl,u):ka.addScaledVector(Cl.sub(t),u))}t.add(ka)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(Fa.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Fa,qf)===null||Ls.origin.distanceToSquared(qf)>(e.far-e.near)**2))&&(Xf.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(Xf),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,T=_;x<T;x+=3){const A=a.getX(x),C=a.getX(x+1),D=a.getX(x+2);i=Ha(this,p,e,n,l,u,h,A,C,D),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);i=Ha(this,o,e,n,l,u,h,y,_,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,T=_;x<T;x+=3){const A=x,C=x+1,D=x+2;i=Ha(this,p,e,n,l,u,h,A,C,D),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const y=g,_=g+1,x=g+2;i=Ha(this,o,e,n,l,u,h,y,_,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function bv(s,e,t,n,i,r,o,a){let c;if(e.side===_n?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Ki,a),c===null)return null;Va.copy(a),Va.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Va);return l<t.near||l>t.far?null:{distance:l,point:Va.clone(),object:s}}function Ha(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Oa),s.getVertexPosition(c,za),s.getVertexPosition(l,Ba);const u=bv(s,e,t,n,Oa,za,Ba,Yf);if(u){const h=new R;ai.getBarycoord(Yf,Oa,za,Ba,h),i&&(u.uv=ai.getInterpolatedAttribute(i,a,c,l,h,new ue)),r&&(u.uv1=ai.getInterpolatedAttribute(r,a,c,l,h,new ue)),o&&(u.normal=ai.getInterpolatedAttribute(o,a,c,l,h,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new R,materialIndex:0};ai.getNormal(Oa,za,Ba,f.normal),u.face=f,u.barycoord=h}return u}class Ii extends Ft{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2));function m(v,g,p,y,_,x,T,A,C,D,b){const S=x/C,L=T/D,F=x/2,z=T/2,W=A/2,X=C+1,B=D+1;let te=0,V=0;const re=new R;for(let me=0;me<B;me++){const ye=me*L-z;for(let Be=0;Be<X;Be++){const $e=Be*S-F;re[v]=$e*y,re[g]=ye*_,re[p]=W,l.push(re.x,re.y,re.z),re[v]=0,re[g]=0,re[p]=A>0?1:-1,u.push(re.x,re.y,re.z),h.push(Be/C),h.push(1-me/D),te+=1}}for(let me=0;me<D;me++)for(let ye=0;ye<C;ye++){const Be=f+ye+X*me,$e=f+ye+X*(me+1),Je=f+(ye+1)+X*(me+1),se=f+(ye+1)+X*me;c.push(Be,$e,se),c.push($e,Je,se),V+=6}a.addGroup(d,V,b),d+=V,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function no(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function wn(s){const e={};for(let t=0;t<s.length;t++){const n=no(s[t]);for(const i in n)e[i]=n[i]}return e}function wv(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function i0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Tv={clone:no,merge:wn};var Ev=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Av=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kt extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ev,this.fragmentShader=Av,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=no(e.uniforms),this.uniformsGroups=wv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _a extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new R,jf=new ue,$f=new ue;class En extends _a{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=to*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return to*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,jf,$f),t.subVectors($f,jf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($o*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const yr=-90,Mr=1;class s0 extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new En(yr,Mr,e,t);i.layers=this.layers,this.add(i);const r=new En(yr,Mr,e,t);r.layers=this.layers,this.add(r);const o=new En(yr,Mr,e,t);o.layers=this.layers,this.add(o);const a=new En(yr,Mr,e,t);a.layers=this.layers,this.add(a);const c=new En(yr,Mr,e,t);c.layers=this.layers,this.add(c);const l=new En(yr,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Dc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class r0 extends ln{constructor(e=[],t=Qr,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class o0 extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new r0(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ii(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:no(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:ys});r.uniforms.tEquirect.value=t;const o=new pt(i,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=vn),new s0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Ei extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rv={type:"move"};class Pl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rv)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ar extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Sn=new R;class Lh{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Lh(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Kf=new R,Zf=new lt,Jf=new lt,Pv=new R,Qf=new Fe,Ga=new R,Ll=new Di,ed=new Fe,Dl=new $c;class Lv extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ef,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ga),this.boundingBox.expandByPoint(Ga)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Di),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ga),this.boundingSphere.expandByPoint(Ga)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ll.copy(this.boundingSphere),Ll.applyMatrix4(i),e.ray.intersectsSphere(Ll)!==!1&&(ed.copy(i).invert(),Dl.copy(e.ray).applyMatrix4(ed),!(this.boundingBox!==null&&Dl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ef?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ag?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Zf.fromBufferAttribute(i.attributes.skinIndex,e),Jf.fromBufferAttribute(i.attributes.skinWeight,e),Kf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Jf.getComponent(r);if(o!==0){const a=Zf.getComponent(r);Qf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Pv.copy(Kf).applyMatrix4(Qf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class a0 extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Kc extends ln{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Rn,u=Rn,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const td=new Fe,Dv=new Fe;class Dh{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Dv;td.multiplyMatrices(a,t[r]),td.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Dh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Kc(t,e,e,Dn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new a0),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class io extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Sr=new Fe,nd=new Fe,Wa=[],id=new Qi,Iv=new Fe,To=new pt,Eo=new Di;class Ih extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Iv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),id.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(id)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),Eo.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Sr),nd.multiplyMatrices(n,Sr),To.matrixWorld=nd,To.raycast(e,Wa);for(let o=0,a=Wa.length;o<a;o++){const c=Wa[o];c.instanceId=r,c.object=this,t.push(c)}Wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kc(new Float32Array(i*this.count),i,this.count,Th,Ln));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Il=new R,Nv=new R,Uv=new et;class qs{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Il.subVectors(n,t).cross(Nv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Il),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Uv.getNormalMatrix(e),i=this.coplanarPoint(Il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ds=new Di,Fv=new ue(.5,.5),Xa=new R;class Nh{constructor(e=new qs,t=new qs,n=new qs,i=new qs,r=new qs,o=new qs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],y=r[12],_=r[13],x=r[14],T=r[15];if(i[0].setComponents(l-o,d-u,p-m,T-y).normalize(),i[1].setComponents(l+o,d+u,p+m,T+y).normalize(),i[2].setComponents(l+a,d+h,p+v,T+_).normalize(),i[3].setComponents(l-a,d-h,p-v,T-_).normalize(),n)i[4].setComponents(c,f,g,x).normalize(),i[5].setComponents(l-c,d-f,p-g,T-x).normalize();else if(i[4].setComponents(l-c,d-f,p-g,T-x).normalize(),t===Ti)i[5].setComponents(l+c,d+f,p+g,T+x).normalize();else if(t===Dc)i[5].setComponents(c,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);const t=Fv.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Xa.x=i.normal.x>0?e.max.x:e.min.x,Xa.y=i.normal.y>0?e.max.y:e.min.y,Xa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class c0 extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ic=new R,Nc=new R,sd=new Fe,Ao=new $c,qa=new Di,Nl=new R,rd=new R;class Uh extends Nt{constructor(e=new Ft,t=new c0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ic.fromBufferAttribute(t,i-1),Nc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ic.distanceTo(Nc);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(i),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;sd.copy(i).invert(),Ao.copy(e.ray).applyMatrix4(sd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){const p=u.getX(v),y=u.getX(v+1),_=Ya(this,e,Ao,c,p,y,v);_&&t.push(_)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(d),p=Ya(this,e,Ao,c,v,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){const p=Ya(this,e,Ao,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Ya(this,e,Ao,c,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ya(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Ic.fromBufferAttribute(a,i),Nc.fromBufferAttribute(a,r),t.distanceSqToSegment(Ic,Nc,Nl,rd)>n)return;Nl.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Nl);if(!(l<e.near||l>e.far))return{distance:l,point:rd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const od=new R,ad=new R;class Ov extends Uh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)od.fromBufferAttribute(t,i),ad.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+od.distanceTo(ad);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zv extends Uh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class l0 extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cd=new Fe,th=new $c,ja=new Di,$a=new R;class Bv extends Nt{constructor(e=new Ft,t=new l0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(i),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;cd.copy(i).invert(),th.copy(e.ray).applyMatrix4(cd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){const g=l.getX(m);$a.fromBufferAttribute(h,g),ld($a,g,c,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)$a.fromBufferAttribute(h,m),ld($a,m,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ld(s,e,t,n,i,r,o){const a=th.distanceSqToPoint(s);if(a<t){const c=new R;th.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Zc extends ln{constructor(e,t,n=rr,i,r,o,a=Rn,c=Rn,l,u=ra,h=1){if(u!==ra&&u!==oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ph(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class u0 extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Es extends Ft{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const v=[],g=n/2;let p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(d,2));function y(){const x=new R,T=new R;let A=0;const C=(t-e)/n;for(let D=0;D<=r;D++){const b=[],S=D/r,L=S*(t-e)+e;for(let F=0;F<=i;F++){const z=F/i,W=z*c+a,X=Math.sin(W),B=Math.cos(W);T.x=L*X,T.y=-S*n+g,T.z=L*B,h.push(T.x,T.y,T.z),x.set(X,C,B).normalize(),f.push(x.x,x.y,x.z),d.push(z,1-S),b.push(m++)}v.push(b)}for(let D=0;D<i;D++)for(let b=0;b<r;b++){const S=v[b][D],L=v[b+1][D],F=v[b+1][D+1],z=v[b][D+1];(e>0||b!==0)&&(u.push(S,L,z),A+=3),(t>0||b!==r-1)&&(u.push(L,F,z),A+=3)}l.addGroup(p,A,0),p+=A}function _(x){const T=m,A=new ue,C=new R;let D=0;const b=x===!0?e:t,S=x===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;const L=m;for(let F=0;F<=i;F++){const W=F/i*c+a,X=Math.cos(W),B=Math.sin(W);C.x=b*B,C.y=g*S,C.z=b*X,h.push(C.x,C.y,C.z),f.push(0,S,0),A.x=X*.5+.5,A.y=B*.5*S+.5,d.push(A.x,A.y),m++}for(let F=0;F<i;F++){const z=T+F,W=L+F;x===!0?u.push(W,W+1,z):u.push(W+1,W,z),D+=3}l.addGroup(p,D,x===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class so extends Es{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new so(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fh extends Ft{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new R,x=new R,T=new R;for(let A=0;A<t.length;A+=3)d(t[A+0],_),d(t[A+1],x),d(t[A+2],T),c(_,x,T,y)}function c(y,_,x,T){const A=T+1,C=[];for(let D=0;D<=A;D++){C[D]=[];const b=y.clone().lerp(x,D/A),S=_.clone().lerp(x,D/A),L=A-D;for(let F=0;F<=L;F++)F===0&&D===A?C[D][F]=b:C[D][F]=b.clone().lerp(S,F/L)}for(let D=0;D<A;D++)for(let b=0;b<2*(A-D)-1;b++){const S=Math.floor(b/2);b%2===0?(f(C[D][S+1]),f(C[D+1][S]),f(C[D][S])):(f(C[D][S+1]),f(C[D+1][S+1]),f(C[D+1][S]))}}function l(y){const _=new R;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function u(){const y=new R;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const x=g(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(x,1-T)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){const _=o[y+0],x=o[y+2],T=o[y+4],A=Math.max(_,x,T),C=Math.min(_,x,T);A>.9&&C<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){const x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function m(){const y=new R,_=new R,x=new R,T=new R,A=new ue,C=new ue,D=new ue;for(let b=0,S=0;b<r.length;b+=9,S+=6){y.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),A.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),T.copy(y).add(_).add(x).divideScalar(3);const L=g(T);v(A,S+0,y,L),v(C,S+2,_,L),v(D,S+4,x,L)}}function v(y,_,x,T){T<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fh(e.vertices,e.indices,e.radius,e.details)}}class Ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ue:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new R,i=[],r=[],o=[],a=new R,c=new Fe;for(let d=0;d<=e;d++){const m=d/e;i[d]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(it(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Oh extends Ni{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class kv extends Oh{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function zh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Ka=new R,Ul=new zh,Fl=new zh,Ol=new zh;class Vv extends Ni{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Ka.subVectors(i[0],i[1]).add(i[0]),l=Ka);const h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Ka.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Ul.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,g),Fl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,g),Ol.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Fl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ol.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ul.calc(c),Fl.calc(c),Ol.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ud(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Hv(s,e){const t=1-s;return t*t*e}function Gv(s,e){return 2*(1-s)*s*e}function Wv(s,e){return s*s*e}function Zo(s,e,t,n){return Hv(s,e)+Gv(s,t)+Wv(s,n)}function Xv(s,e){const t=1-s;return t*t*t*e}function qv(s,e){const t=1-s;return 3*t*t*s*e}function Yv(s,e){return 3*(1-s)*s*s*e}function jv(s,e){return s*s*s*e}function Jo(s,e,t,n,i){return Xv(s,e)+qv(s,t)+Yv(s,n)+jv(s,i)}class h0 extends Ni{constructor(e=new ue,t=new ue,n=new ue,i=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ue){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(e,i.x,r.x,o.x,a.x),Jo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $v extends Ni{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(e,i.x,r.x,o.x,a.x),Jo(e,i.y,r.y,o.y,a.y),Jo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class f0 extends Ni{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kv extends Ni{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class d0 extends Ni{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Zo(e,i.x,r.x,o.x),Zo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zv extends Ni{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Zo(e,i.x,r.x,o.x),Zo(e,i.y,r.y,o.y),Zo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class p0 extends Ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(ud(a,c.x,l.x,u.x,h.x),ud(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ue().fromArray(i))}return this}}var nh=Object.freeze({__proto__:null,ArcCurve:kv,CatmullRomCurve3:Vv,CubicBezierCurve:h0,CubicBezierCurve3:$v,EllipseCurve:Oh,LineCurve:f0,LineCurve3:Kv,QuadraticBezierCurve:d0,QuadraticBezierCurve3:Zv,SplineCurve:p0});class Jv extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new nh[i.type]().fromJSON(i))}return this}}class hd extends Jv{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new f0(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new d0(this.currentPoint.clone(),new ue(e,t),new ue(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new h0(this.currentPoint.clone(),new ue(e,t),new ue(n,i),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new p0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new Oh(e,t,n,i,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class m0 extends hd{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new hd().fromJSON(i))}return this}}function Qv(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=g0(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=sx(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<i;f+=t){const d=s[f],m=s[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return ha(r,o,t,a,c,l,0),o}function g0(s,e,t,n,i){let r;if(i===mx(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=fd(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=fd(o/n|0,s[o],s[o+1],r);return r&&ro(r,r.next)&&(da(r),r=r.next),r}function or(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ro(t,t.next)||Vt(t.prev,t,t.next)===0)){if(da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ha(s,e,t,n,i,r,o){if(!s)return;!o&&r&&lx(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?tx(s,n,i,r):ex(s)){e.push(c.i,s.i,l.i),da(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=nx(or(s),e),ha(s,e,t,n,i,r,2)):o===2&&ix(s,e,t,n,i,r):ha(or(s),e,t,n,i,r,1);break}}}function ex(s){const e=s.prev,t=s,n=s.next;if(Vt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(i,r,o),h=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Vo(i,a,r,c,o,l,m.x,m.y)&&Vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function tx(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Vt(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),v=Math.max(a,c,l),g=Math.max(u,h,f),p=ih(d,m,e,t,n),y=ih(v,g,e,t,n);let _=s.prevZ,x=s.nextZ;for(;_&&_.z>=p&&x&&x.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Vo(a,u,c,h,l,f,_.x,_.y)&&Vt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Vo(a,u,c,h,l,f,x.x,x.y)&&Vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Vo(a,u,c,h,l,f,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Vo(a,u,c,h,l,f,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function nx(s,e){let t=s;do{const n=t.prev,i=t.next.next;!ro(n,i)&&x0(n,t,t.next,i)&&fa(n,i)&&fa(i,n)&&(e.push(n.i,t.i,i.i),da(t),da(t.next),t=s=i),t=t.next}while(t!==s);return or(t)}function ix(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fx(o,a)){let c=_0(o,a);o=or(o,o.next),c=or(c,c.next),ha(o,e,t,n,i,r,0),ha(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function sx(s,e,t,n){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=g0(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(hx(l))}i.sort(rx);for(let r=0;r<i.length;r++)t=ox(i[r],t);return t}function rx(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function ox(s,e){const t=ax(s,e);if(!t)return e;const n=_0(t,s);return or(n,n.next),or(t,t.next)}function ax(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;if(ro(s,t))return t;do{if(ro(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&v0(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){const h=Math.abs(i-t.y)/(n-t.x);fa(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&cx(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function cx(s,e){return Vt(s.prev,s,e.prev)<0&&Vt(e.next,s,s.next)<0}function lx(s,e,t,n){let i=s;do i.z===0&&(i.z=ih(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ux(i)}function ux(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function ih(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function hx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function v0(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Vo(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&v0(s,e,t,n,i,r,o,a)}function fx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!dx(s,e)&&(fa(s,e)&&fa(e,s)&&px(s,e)&&(Vt(s.prev,s,e.prev)||Vt(s,e.prev,e))||ro(s,e)&&Vt(s.prev,s,s.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ro(s,e){return s.x===e.x&&s.y===e.y}function x0(s,e,t,n){const i=Ja(Vt(s,e,t)),r=Ja(Vt(s,e,n)),o=Ja(Vt(t,n,s)),a=Ja(Vt(t,n,e));return!!(i!==r&&o!==a||i===0&&Za(s,t,e)||r===0&&Za(s,n,e)||o===0&&Za(t,s,n)||a===0&&Za(t,e,n))}function Za(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ja(s){return s>0?1:s<0?-1:0}function dx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&x0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function fa(s,e){return Vt(s.prev,s,s.next)<0?Vt(s,e,s.next)>=0&&Vt(s,s.prev,e)>=0:Vt(s,e,s.prev)<0||Vt(s,s.next,e)<0}function px(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function _0(s,e){const t=sh(s.i,s.x,s.y),n=sh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fd(s,e,t,n){const i=sh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function da(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mx(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class gx{static triangulate(e,t,n=2){return Qv(e,t,n)}}class Fr{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Fr.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];dd(e),pd(n,e);let o=e.length;t.forEach(dd);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,pd(n,t[c]);const a=gx.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function dd(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function pd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Bh extends Ft{constructor(e=new m0([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Ut(i,3)),this.setAttribute("uv",new Ut(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:vx;let _,x=!1,T,A,C,D;p&&(_=p.getSpacedPoints(u),x=!0,f=!1,T=p.computeFrenetFrames(u,!1),A=new R,C=new R,D=new R),f||(g=0,d=0,m=0,v=0);const b=a.extractPoints(l);let S=b.shape;const L=b.holes;if(!Fr.isClockWise(S)){S=S.reverse();for(let Q=0,J=L.length;Q<J;Q++){const $=L[Q];Fr.isClockWise($)&&(L[Q]=$.reverse())}}function z(Q){const $=10000000000000001e-36;let j=Q[0];for(let he=1;he<=Q.length;he++){const ie=he%Q.length,fe=Q[ie],ke=fe.x-j.x,Ge=fe.y-j.y,E=ke*ke+Ge*Ge,M=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(j.x),Math.abs(j.y)),O=$*M*M;if(E<=O){Q.splice(ie,1),he--;continue}j=fe}}z(S),L.forEach(z);const W=L.length,X=S;for(let Q=0;Q<W;Q++){const J=L[Q];S=S.concat(J)}function B(Q,J,$){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(J,$)}const te=S.length;function V(Q,J,$){let j,he,ie;const fe=Q.x-J.x,ke=Q.y-J.y,Ge=$.x-Q.x,E=$.y-Q.y,M=fe*fe+ke*ke,O=fe*E-ke*Ge;if(Math.abs(O)>Number.EPSILON){const q=Math.sqrt(M),ne=Math.sqrt(Ge*Ge+E*E),Y=J.x-ke/q,Ce=J.y+fe/q,de=$.x-E/ne,Le=$.y+Ge/ne,De=((de-Y)*E-(Le-Ce)*Ge)/(fe*E-ke*Ge);j=Y+fe*De-Q.x,he=Ce+ke*De-Q.y;const oe=j*j+he*he;if(oe<=2)return new ue(j,he);ie=Math.sqrt(oe/2)}else{let q=!1;fe>Number.EPSILON?Ge>Number.EPSILON&&(q=!0):fe<-Number.EPSILON?Ge<-Number.EPSILON&&(q=!0):Math.sign(ke)===Math.sign(E)&&(q=!0),q?(j=-ke,he=fe,ie=Math.sqrt(M)):(j=fe,he=ke,ie=Math.sqrt(M/2))}return new ue(j/ie,he/ie)}const re=[];for(let Q=0,J=X.length,$=J-1,j=Q+1;Q<J;Q++,$++,j++)$===J&&($=0),j===J&&(j=0),re[Q]=V(X[Q],X[$],X[j]);const me=[];let ye,Be=re.concat();for(let Q=0,J=W;Q<J;Q++){const $=L[Q];ye=[];for(let j=0,he=$.length,ie=he-1,fe=j+1;j<he;j++,ie++,fe++)ie===he&&(ie=0),fe===he&&(fe=0),ye[j]=V($[j],$[ie],$[fe]);me.push(ye),Be=Be.concat(ye)}let $e;if(g===0)$e=Fr.triangulateShape(X,L);else{const Q=[],J=[];for(let $=0;$<g;$++){const j=$/g,he=d*Math.cos(j*Math.PI/2),ie=m*Math.sin(j*Math.PI/2)+v;for(let fe=0,ke=X.length;fe<ke;fe++){const Ge=B(X[fe],re[fe],ie);we(Ge.x,Ge.y,-he),j===0&&Q.push(Ge)}for(let fe=0,ke=W;fe<ke;fe++){const Ge=L[fe];ye=me[fe];const E=[];for(let M=0,O=Ge.length;M<O;M++){const q=B(Ge[M],ye[M],ie);we(q.x,q.y,-he),j===0&&E.push(q)}j===0&&J.push(E)}}$e=Fr.triangulateShape(Q,J)}const Je=$e.length,se=m+v;for(let Q=0;Q<te;Q++){const J=f?B(S[Q],Be[Q],se):S[Q];x?(C.copy(T.normals[0]).multiplyScalar(J.x),A.copy(T.binormals[0]).multiplyScalar(J.y),D.copy(_[0]).add(C).add(A),we(D.x,D.y,D.z)):we(J.x,J.y,0)}for(let Q=1;Q<=u;Q++)for(let J=0;J<te;J++){const $=f?B(S[J],Be[J],se):S[J];x?(C.copy(T.normals[Q]).multiplyScalar($.x),A.copy(T.binormals[Q]).multiplyScalar($.y),D.copy(_[Q]).add(C).add(A),we(D.x,D.y,D.z)):we($.x,$.y,h/u*Q)}for(let Q=g-1;Q>=0;Q--){const J=Q/g,$=d*Math.cos(J*Math.PI/2),j=m*Math.sin(J*Math.PI/2)+v;for(let he=0,ie=X.length;he<ie;he++){const fe=B(X[he],re[he],j);we(fe.x,fe.y,h+$)}for(let he=0,ie=L.length;he<ie;he++){const fe=L[he];ye=me[he];for(let ke=0,Ge=fe.length;ke<Ge;ke++){const E=B(fe[ke],ye[ke],j);x?we(E.x,E.y+_[u-1].y,_[u-1].x+$):we(E.x,E.y,h+$)}}}G(),Z();function G(){const Q=i.length/3;if(f){let J=0,$=te*J;for(let j=0;j<Je;j++){const he=$e[j];Te(he[2]+$,he[1]+$,he[0]+$)}J=u+g*2,$=te*J;for(let j=0;j<Je;j++){const he=$e[j];Te(he[0]+$,he[1]+$,he[2]+$)}}else{for(let J=0;J<Je;J++){const $=$e[J];Te($[2],$[1],$[0])}for(let J=0;J<Je;J++){const $=$e[J];Te($[0]+te*u,$[1]+te*u,$[2]+te*u)}}n.addGroup(Q,i.length/3-Q,0)}function Z(){const Q=i.length/3;let J=0;ve(X,J),J+=X.length;for(let $=0,j=L.length;$<j;$++){const he=L[$];ve(he,J),J+=he.length}n.addGroup(Q,i.length/3-Q,1)}function ve(Q,J){let $=Q.length;for(;--$>=0;){const j=$;let he=$-1;he<0&&(he=Q.length-1);for(let ie=0,fe=u+g*2;ie<fe;ie++){const ke=te*ie,Ge=te*(ie+1),E=J+j+ke,M=J+he+ke,O=J+he+Ge,q=J+j+Ge;qe(E,M,O,q)}}}function we(Q,J,$){c.push(Q),c.push(J),c.push($)}function Te(Q,J,$){st(Q),st(J),st($);const j=i.length/3,he=y.generateTopUV(n,i,j-3,j-2,j-1);P(he[0]),P(he[1]),P(he[2])}function qe(Q,J,$,j){st(Q),st(J),st(j),st(J),st($),st(j);const he=i.length/3,ie=y.generateSideWallUV(n,i,he-6,he-3,he-2,he-1);P(ie[0]),P(ie[1]),P(ie[3]),P(ie[1]),P(ie[2]),P(ie[3])}function st(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function P(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xx(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new nh[i.type]().fromJSON(i)),new Bh(n,e.options)}}const vx={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new ue(r,o),new ue(a,c),new ue(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-h),new ue(f,1-m),new ue(v,1-p)]:[new ue(a,1-c),new ue(u,1-h),new ue(d,1-m),new ue(g,1-p)]}};function xx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ya extends Fh{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ya(e.radius,e.detail)}}class Zn extends Ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const y=p*f-o;for(let _=0;_<l;_++){const x=_*h-r;m.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const _=y+l*p,x=y+l*(p+1),T=y+1+l*(p+1),A=y+1+l*p;d.push(_,x,A),d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.width,e.height,e.widthSegments,e.heightSegments)}}class er extends Ft{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new R,f=new R,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){const A=T/t;h.x=-e*Math.cos(i+A*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(i+A*r)*Math.sin(o+_*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(A+x,1-_),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const _=u[p][y+1],x=u[p][y],T=u[p+1][y],A=u[p+1][y+1];(p!==0||o>0)&&d.push(_,x,A),(p!==n-1||c<Math.PI)&&d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class kh extends Ft{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new R,h=new R,f=new R;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const v=m/i*r,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const v=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,y=(i+1)*d+m;o.push(v,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Vh extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yp,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ui extends Vh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class _x extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yx extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Qa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Mx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Sx(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function md(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function y0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Ma{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class bx extends Ma{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Af,endingEnd:Af}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rf:r=e,a=2*t-n;break;case Cf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rf:o=e,c=2*n-t;break;case Cf:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*v+.5*m,x=d*g-d*v;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+y*o[l+T]+_*o[c+T]+x*o[h+T];return r}}class wx extends Ma{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}}class Tx extends Ma{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class mi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qa(t,this.TimeBufferType),this.values=Qa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qa(e.times,Array),values:Qa(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case aa:t=this.InterpolantFactoryMethodDiscrete;break;case ca:t=this.InterpolantFactoryMethodLinear;break;case ll:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Mx(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ll,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){const v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=ca;class po extends mi{constructor(e,t,n){super(e,t,n)}}po.prototype.ValueTypeName="bool";po.prototype.ValueBufferType=Array;po.prototype.DefaultInterpolation=aa;po.prototype.InterpolantFactoryMethodLinear=void 0;po.prototype.InterpolantFactoryMethodSmooth=void 0;class M0 extends mi{constructor(e,t,n,i){super(e,t,n,i)}}M0.prototype.ValueTypeName="color";class oo extends mi{constructor(e,t,n,i){super(e,t,n,i)}}oo.prototype.ValueTypeName="number";class Ex extends Ma{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Jt.slerpFlat(r,0,o,l-a,o,l,c);return r}}class ao extends mi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ex(this.times,this.values,this.getValueSize(),e)}}ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;class mo extends mi{constructor(e,t,n){super(e,t,n)}}mo.prototype.ValueTypeName="string";mo.prototype.ValueBufferType=Array;mo.prototype.DefaultInterpolation=aa;mo.prototype.InterpolantFactoryMethodLinear=void 0;mo.prototype.InterpolantFactoryMethodSmooth=void 0;class co extends mi{constructor(e,t,n,i){super(e,t,n,i)}}co.prototype.ValueTypeName="vector";class Ax{constructor(e="",t=-1,n=[],i=Rg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Cx(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(mi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Sx(c);c=md(c,1,u),l=md(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new oo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=i[h];f||(i[h]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,m,v){if(d.length!==0){const g=[],p=[];y0(d,g,p,m),g.length!==0&&v.push(new h(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(const v in d){const g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){const _=f[m];g.push(_.time),p.push(_.morphTarget===v?1:0)}i.push(new oo(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{const d=".bones["+t[h].name+"]";n(co,d+".position",f,"pos",i),n(ao,d+".quaternion",f,"rot",i),n(co,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Rx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oo;case"vector":case"vector2":case"vector3":case"vector4":return co;case"color":return M0;case"quaternion":return ao;case"bool":case"boolean":return po;case"string":return mo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Cx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Rx(s.type);if(s.times===void 0){const t=[],n=[];y0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const ji={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Px{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Lx=new Px;class go{constructor(e){this.manager=e!==void 0?e:Lx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}go.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hi={};class Dx extends Error{constructor(e,t){super(e),this.response=t}}class S0 extends go{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ji.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:i});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Hi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let v=0;const g=new ReadableStream({start(p){y();function y(){h.read().then(({done:_,value:x})=>{if(_)p.close();else{v+=x.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let A=0,C=u.length;A<C;A++){const D=u[A];D.onProgress&&D.onProgress(T)}p.enqueue(x),y()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Dx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{ji.add(`file:${e}`,l);const u=Hi[e];delete Hi[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=Hi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Hi[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const br=new WeakMap;class Ix extends go{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ji.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=br.get(o);h===void 0&&(h=[],br.set(o,h)),h.push({onLoad:t,onError:i})}return o}const a=la("img");function c(){u(),t&&t(this);const h=br.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}br.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),ji.remove(`image:${e}`);const f=br.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(h)}br.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ji.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class Nx extends go{constructor(e){super(e)}load(e,t,n,i){const r=new ln,o=new Ix(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Jc extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ux extends Jc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const zl=new Fe,gd=new R,vd=new R;class Hh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nh,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vd),t.updateMatrixWorld(),zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Fx extends Hh{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=to*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Ox extends Jc{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const xd=new Fe,Ro=new R,Bl=new R;class zx extends Hh{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ro.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ro),Bl.copy(n.position),Bl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bl),n.updateMatrixWorld(),i.makeTranslation(-Ro.x,-Ro.y,-Ro.z),xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xd,n.coordinateSystem,n.reversedDepth)}}class Bx extends Jc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Qc extends _a{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kx extends Hh{constructor(){super(new Qc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class b0 extends Jc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new kx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Qo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Gh extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const kl=new WeakMap;class Vx extends go{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ji.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(kl.has(o)===!0)i&&i(kl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ji.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),kl.set(c,l),ji.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ji.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Hx extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Wh="\\[\\]\\.:\\/",Gx=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",Wx="[^"+Wh.replace("\\.","")+"]",Xx=/((?:WC+[\/:])*)/.source.replace("WC",Xh),qx=/(WCOD+)?/.source.replace("WCOD",Wx),Yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),$x=new RegExp("^"+Xx+qx+Yx+jx+"$"),Kx=["material","materials","bones","map"];class Zx{constructor(e,t,n){const i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gx,"")}static parseTrackName(e){const t=$x.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Kx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=Zx;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function _d(s,e,t,n){const i=Jx(n);switch(t){case Gp:return s*e;case Th:return s*e/i.components*i.byteLength;case Eh:return s*e/i.components*i.byteLength;case Xp:return s*e*2/i.components*i.byteLength;case Ah:return s*e*2/i.components*i.byteLength;case Wp:return s*e*3/i.components*i.byteLength;case Dn:return s*e*4/i.components*i.byteLength;case Rh:return s*e*4/i.components*i.byteLength;case Mc:case Sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bc:case wc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Eu:case Ru:return Math.max(s,16)*Math.max(e,8)/4;case Tu:case Au:return Math.max(s,8)*Math.max(e,8)/2;case Cu:case Pu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Du:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case zu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ku:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Xu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case qu:case Yu:case ju:return Math.ceil(s/4)*Math.ceil(e/4)*16;case $u:case Ku:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Zu:case Ju:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jx(s){switch(s){case di:case Bp:return{byteLength:1,components:1};case ia:case kp:case Li:return{byteLength:2,components:1};case bh:case wh:return{byteLength:2,components:4};case rr:case Sh:case Ln:return{byteLength:4,components:1};case Vp:case Hp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mh);function w0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qx(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const v=h[d];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var e_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t_=`#ifdef USE_ALPHAHASH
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
#endif`,n_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o_=`#ifdef USE_AOMAP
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
#endif`,a_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c_=`#ifdef USE_BATCHING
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
#endif`,l_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d_=`#ifdef USE_IRIDESCENCE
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
#endif`,p_=`#ifdef USE_BUMPMAP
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,b_=`#define PI 3.141592653589793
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
} // validated`,w_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T_=`vec3 transformedNormal = objectNormal;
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
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P_="gl_FragColor = linearToOutputTexel( gl_FragColor );",L_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V_=`#ifdef USE_GRADIENTMAP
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
}`,H_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X_=`uniform bool receiveShadow;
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
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z_=`PhysicalMaterial material;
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
#endif`,J_=`struct PhysicalMaterial {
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
}`,Q_=`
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
#endif`,e1=`#if defined( RE_IndirectDiffuse )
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
#endif`,t1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l1=`#if defined( USE_POINTS_UV )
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
#endif`,u1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`#ifdef USE_MORPHTARGETS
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
#endif`,g1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S1=`#ifdef USE_NORMALMAP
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
#endif`,b1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,F1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z1=`float getShadowMask() {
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
}`,B1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,V1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,G1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y1=`#ifdef USE_TRANSMISSION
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
#endif`,j1=`#ifdef USE_TRANSMISSION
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ey=`uniform sampler2D t2D;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`#ifdef ENVMAP_TYPE_CUBE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`#include <common>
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
}`,oy=`#if DEPTH_PACKING == 3200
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
}`,ay=`#define DISTANCE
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
}`,cy=`#define DISTANCE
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`uniform float scale;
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#define LAMBERT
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
}`,gy=`#define LAMBERT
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
}`,vy=`#define MATCAP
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
}`,xy=`#define MATCAP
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
}`,_y=`#define NORMAL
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
}`,yy=`#define NORMAL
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
}`,My=`#define PHONG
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
}`,Sy=`#define PHONG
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
}`,by=`#define STANDARD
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
}`,wy=`#define STANDARD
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
}`,Ty=`#define TOON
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
}`,Ey=`#define TOON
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
}`,Ay=`uniform float size;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Py=`uniform vec3 color;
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
}`,Ly=`uniform float rotation;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:e_,alphahash_pars_fragment:t_,alphamap_fragment:n_,alphamap_pars_fragment:i_,alphatest_fragment:s_,alphatest_pars_fragment:r_,aomap_fragment:o_,aomap_pars_fragment:a_,batching_pars_vertex:c_,batching_vertex:l_,begin_vertex:u_,beginnormal_vertex:h_,bsdfs:f_,iridescence_fragment:d_,bumpmap_pars_fragment:p_,clipping_planes_fragment:m_,clipping_planes_pars_fragment:g_,clipping_planes_pars_vertex:v_,clipping_planes_vertex:x_,color_fragment:__,color_pars_fragment:y_,color_pars_vertex:M_,color_vertex:S_,common:b_,cube_uv_reflection_fragment:w_,defaultnormal_vertex:T_,displacementmap_pars_vertex:E_,displacementmap_vertex:A_,emissivemap_fragment:R_,emissivemap_pars_fragment:C_,colorspace_fragment:P_,colorspace_pars_fragment:L_,envmap_fragment:D_,envmap_common_pars_fragment:I_,envmap_pars_fragment:N_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:q_,envmap_vertex:F_,fog_vertex:O_,fog_pars_vertex:z_,fog_fragment:B_,fog_pars_fragment:k_,gradientmap_pars_fragment:V_,lightmap_pars_fragment:H_,lights_lambert_fragment:G_,lights_lambert_pars_fragment:W_,lights_pars_begin:X_,lights_toon_fragment:Y_,lights_toon_pars_fragment:j_,lights_phong_fragment:$_,lights_phong_pars_fragment:K_,lights_physical_fragment:Z_,lights_physical_pars_fragment:J_,lights_fragment_begin:Q_,lights_fragment_maps:e1,lights_fragment_end:t1,logdepthbuf_fragment:n1,logdepthbuf_pars_fragment:i1,logdepthbuf_pars_vertex:s1,logdepthbuf_vertex:r1,map_fragment:o1,map_pars_fragment:a1,map_particle_fragment:c1,map_particle_pars_fragment:l1,metalnessmap_fragment:u1,metalnessmap_pars_fragment:h1,morphinstance_vertex:f1,morphcolor_vertex:d1,morphnormal_vertex:p1,morphtarget_pars_vertex:m1,morphtarget_vertex:g1,normal_fragment_begin:v1,normal_fragment_maps:x1,normal_pars_fragment:_1,normal_pars_vertex:y1,normal_vertex:M1,normalmap_pars_fragment:S1,clearcoat_normal_fragment_begin:b1,clearcoat_normal_fragment_maps:w1,clearcoat_pars_fragment:T1,iridescence_pars_fragment:E1,opaque_fragment:A1,packing:R1,premultiplied_alpha_fragment:C1,project_vertex:P1,dithering_fragment:L1,dithering_pars_fragment:D1,roughnessmap_fragment:I1,roughnessmap_pars_fragment:N1,shadowmap_pars_fragment:U1,shadowmap_pars_vertex:F1,shadowmap_vertex:O1,shadowmask_pars_fragment:z1,skinbase_vertex:B1,skinning_pars_vertex:k1,skinning_vertex:V1,skinnormal_vertex:H1,specularmap_fragment:G1,specularmap_pars_fragment:W1,tonemapping_fragment:X1,tonemapping_pars_fragment:q1,transmission_fragment:Y1,transmission_pars_fragment:j1,uv_pars_fragment:$1,uv_pars_vertex:K1,uv_vertex:Z1,worldpos_vertex:J1,background_vert:Q1,background_frag:ey,backgroundCube_vert:ty,backgroundCube_frag:ny,cube_vert:iy,cube_frag:sy,depth_vert:ry,depth_frag:oy,distanceRGBA_vert:ay,distanceRGBA_frag:cy,equirect_vert:ly,equirect_frag:uy,linedashed_vert:hy,linedashed_frag:fy,meshbasic_vert:dy,meshbasic_frag:py,meshlambert_vert:my,meshlambert_frag:gy,meshmatcap_vert:vy,meshmatcap_frag:xy,meshnormal_vert:_y,meshnormal_frag:yy,meshphong_vert:My,meshphong_frag:Sy,meshphysical_vert:by,meshphysical_frag:wy,meshtoon_vert:Ty,meshtoon_frag:Ey,points_vert:Ay,points_frag:Ry,shadow_vert:Cy,shadow_frag:Py,sprite_vert:Ly,sprite_frag:Dy},xe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Mi={basic:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:wn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:wn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:wn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:wn([xe.points,xe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:wn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:wn([xe.common,xe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:wn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:wn([xe.sprite,xe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:wn([xe.common,xe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:wn([xe.lights,xe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Mi.physical={uniforms:wn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const ec={r:0,b:0,g:0},Is=new pi,Iy=new Fe;function Ny(s,e,t,n,i,r,o){const a=new Xe(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1;const T=m(_);T===null?p(a,c):T&&T.isColor&&(p(T,1),x=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,x){const T=m(x);T&&(T.isCubeTexture||T.mapping===jc)?(u===void 0&&(u=new pt(new Ii(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:no(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Is.copy(x.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(Is)),u.material.toneMapped=ht.getTransfer(T.colorSpace)!==bt,(h!==T||f!==T.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=s.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new pt(new Zn(2,2),new kt({name:"BackgroundMaterial",uniforms:no(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ht.getTransfer(T.colorSpace)!==bt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=T,f=T.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(ec,i0(s)),n.buffers.color.setClear(ec.r,ec.g,ec.b,x,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:g,dispose:y}}function Uy(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(S,L,F,z,W){let X=!1;const B=h(z,F,L);r!==B&&(r=B,l(r.object)),X=d(S,z,F,W),X&&m(S,z,F,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,x(S,L,F,z),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,L,F){const z=F.wireframe===!0;let W=n[S.id];W===void 0&&(W={},n[S.id]=W);let X=W[L.id];X===void 0&&(X={},W[L.id]=X);let B=X[z];return B===void 0&&(B=f(c()),X[z]=B),B}function f(S){const L=[],F=[],z=[];for(let W=0;W<t;W++)L[W]=0,F[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:z,object:S,attributes:{},index:null}}function d(S,L,F,z){const W=r.attributes,X=L.attributes;let B=0;const te=F.getAttributes();for(const V in te)if(te[V].location>=0){const me=W[V];let ye=X[V];if(ye===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),me===void 0||me.attribute!==ye||ye&&me.data!==ye.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function m(S,L,F,z){const W={},X=L.attributes;let B=0;const te=F.getAttributes();for(const V in te)if(te[V].location>=0){let me=X[V];me===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(me=S.instanceColor));const ye={};ye.attribute=me,me&&me.data&&(ye.data=me.data),W[V]=ye,B++}r.attributes=W,r.attributesNum=B,r.index=z}function v(){const S=r.newAttributes;for(let L=0,F=S.length;L<F;L++)S[L]=0}function g(S){p(S,0)}function p(S,L){const F=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;F[S]=1,z[S]===0&&(s.enableVertexAttribArray(S),z[S]=1),W[S]!==L&&(s.vertexAttribDivisor(S,L),W[S]=L)}function y(){const S=r.newAttributes,L=r.enabledAttributes;for(let F=0,z=L.length;F<z;F++)L[F]!==S[F]&&(s.disableVertexAttribArray(F),L[F]=0)}function _(S,L,F,z,W,X,B){B===!0?s.vertexAttribIPointer(S,L,F,W,X):s.vertexAttribPointer(S,L,F,z,W,X)}function x(S,L,F,z){v();const W=z.attributes,X=F.getAttributes(),B=L.defaultAttributeValues;for(const te in X){const V=X[te];if(V.location>=0){let re=W[te];if(re===void 0&&(te==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),te==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){const me=re.normalized,ye=re.itemSize,Be=e.get(re);if(Be===void 0)continue;const $e=Be.buffer,Je=Be.type,se=Be.bytesPerElement,G=Je===s.INT||Je===s.UNSIGNED_INT||re.gpuType===Sh;if(re.isInterleavedBufferAttribute){const Z=re.data,ve=Z.stride,we=re.offset;if(Z.isInstancedInterleavedBuffer){for(let Te=0;Te<V.locationSize;Te++)p(V.location+Te,Z.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Te=0;Te<V.locationSize;Te++)g(V.location+Te);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let Te=0;Te<V.locationSize;Te++)_(V.location+Te,ye/V.locationSize,Je,me,ve*se,(we+ye/V.locationSize*Te)*se,G)}else{if(re.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)p(V.location+Z,re.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Z=0;Z<V.locationSize;Z++)g(V.location+Z);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let Z=0;Z<V.locationSize;Z++)_(V.location+Z,ye/V.locationSize,Je,me,ye*se,ye/V.locationSize*Z*se,G)}}else if(B!==void 0){const me=B[te];if(me!==void 0)switch(me.length){case 2:s.vertexAttrib2fv(V.location,me);break;case 3:s.vertexAttrib3fv(V.location,me);break;case 4:s.vertexAttrib4fv(V.location,me);break;default:s.vertexAttrib1fv(V.location,me)}}}}y()}function T(){D();for(const S in n){const L=n[S];for(const F in L){const z=L[F];for(const W in z)u(z[W].object),delete z[W];delete L[F]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const F in L){const z=L[F];for(const W in z)u(z[W].object),delete z[W];delete L[F]}delete n[S.id]}function C(S){for(const L in n){const F=n[L];if(F[S.id]===void 0)continue;const z=F[S.id];for(const W in z)u(z[W].object),delete z[W];delete F[S.id]}}function D(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Fy(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Oy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Dn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const D=C===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==di&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ln&&!D)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function zy(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new qs,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{const y=r?0:n,_=y*4;let x=p.clippingState||null;c.value=x,x=u(m,f,_,d);for(let T=0;T!==_;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function By(s){let e=new WeakMap;function t(o,a){return a===bu?o.mapping=Qr:a===wu&&(o.mapping=eo),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===bu||a===wu)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new o0(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Or=4,yd=[.125,.215,.35,.446,.526,.582],Zs=20,Vl=new Qc,Md=new Xe;let Hl=null,Gl=0,Wl=0,Xl=!1;const Ys=(1+Math.sqrt(5))/2,wr=1/Ys,Sd=[new R(-Ys,wr,0),new R(Ys,wr,0),new R(-wr,0,Ys),new R(wr,0,Ys),new R(0,Ys,-wr),new R(0,Ys,wr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],ky=new R;class rh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=ky}=r;Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hl,Gl,Wl),this._renderer.xr.enabled=Xl,e.scissorTest=!1,tc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qr||e.mapping===eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Li,format:Dn,colorSpace:yn,depthBuffer:!1},i=bd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vy(r)),this._blurMaterial=Hy(r,e,t)}return i}_compileMaterial(e){const t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Vl)}_sceneToCubeUV(e,t,n,i,r){const c=new En(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Md),h.toneMapping=Ms,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));const v=new xs({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new pt(new Ii,v);let p=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,p=!0):(v.color.copy(Md),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));const T=this._cubeSize;tc(i,x*T,_>2?T:0,T,T),h.setRenderTarget(i),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Qr||e.mapping===eo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;tc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Vl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sd[(i-r-1)%Sd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new pt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Zs-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):Zs;g>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zs}`);const p=[];let y=0;for(let C=0;C<Zs;++C){const D=C/v,b=Math.exp(-D*D/2);p.push(b),C===0?y+=b:C<g&&(y+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;const x=this._sizeLods[i],T=3*x*(i>_-Or?i-_+Or:0),A=4*(this._cubeSize-x);tc(t,T,A,3*x,2*x),c.setRenderTarget(t),c.render(h,Vl)}}function Vy(s){const e=[],t=[],n=[];let i=s;const r=s-Or+1+yd.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Or?c=yd[o-s+Or-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*d),_=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let A=0;A<d;A++){const C=A%3*2/3-1,D=A>2?0:-1,b=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];y.set(b,v*m*A),_.set(f,g*m*A);const S=[A,A,A,A,A,A];x.set(S,p*m*A)}const T=new Ft;T.setAttribute("position",new At(y,v)),T.setAttribute("uv",new At(_,g)),T.setAttribute("faceIndex",new At(x,p)),e.push(T),i>Or&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function bd(s,e,t){const n=new gn(s,e,t);return n.texture.mapping=jc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Hy(s,e,t){const n=new Float32Array(Zs),i=new R(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qh(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function wd(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Td(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ys,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function Gy(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===bu||c===wu,u=c===Qr||c===eo;if(l||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new rh(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new rh(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Wy(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ua("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Xy(s,e,t,n){const i={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,m=h.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){const T=y[_+0],A=y[_+1],C=y[_+2];f.push(T,A,A,C,C,T)}}else if(m!==void 0){const y=m.array;v=m.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const T=_+0,A=_+1,C=_+2;f.push(T,A,A,C,C,T)}}else return;const g=new(Kp(f)?n0:t0)(f,1);g.version=v;const p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function qy(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Yy(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function jy(s,e,t){const n=new WeakMap,i=new lt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;d===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const A=new Float32Array(x*T*4*h),C=new Zp(A,x,T,h);C.type=Ln,C.needsUpdate=!0;const D=_*4;for(let S=0;S<h;S++){const L=g[S],F=p[S],z=y[S],W=x*T*4*S;for(let X=0;X<L.count;X++){const B=X*D;d===!0&&(i.fromBufferAttribute(L,X),A[W+B+0]=i.x,A[W+B+1]=i.y,A[W+B+2]=i.z,A[W+B+3]=0),m===!0&&(i.fromBufferAttribute(F,X),A[W+B+4]=i.x,A[W+B+5]=i.y,A[W+B+6]=i.z,A[W+B+7]=0),v===!0&&(i.fromBufferAttribute(z,X),A[W+B+8]=i.x,A[W+B+9]=i.y,A[W+B+10]=i.z,A[W+B+11]=z.itemSize===4?i.w:1)}}f={count:h,texture:C,size:new ue(x,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function $y(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const T0=new ln,Ed=new Zc(1,1),E0=new Zp,A0=new lv,R0=new r0,Ad=[],Rd=[],Cd=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function vo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Ad[i];if(r===void 0&&(r=new Float32Array(i),Ad[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function el(s,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ky(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Zy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function Jy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function Qy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function eM(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Ld.set(n),s.uniformMatrix2fv(this.addr,!1,Ld),rn(t,n)}}function tM(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Pd.set(n),s.uniformMatrix3fv(this.addr,!1,Pd),rn(t,n)}}function nM(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Cd.set(n),s.uniformMatrix4fv(this.addr,!1,Cd),rn(t,n)}}function iM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function sM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function rM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function oM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function aM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function cM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function lM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function uM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function hM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ed.compareFunction=jp,r=Ed):r=T0,t.setTexture2D(e||r,i)}function fM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||A0,i)}function dM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||R0,i)}function pM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||E0,i)}function mM(s){switch(s){case 5126:return Ky;case 35664:return Zy;case 35665:return Jy;case 35666:return Qy;case 35674:return eM;case 35675:return tM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return sM;case 35668:case 35672:return rM;case 35669:case 35673:return oM;case 5125:return aM;case 36294:return cM;case 36295:return lM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return pM}}function gM(s,e){s.uniform1fv(this.addr,e)}function vM(s,e){const t=vo(e,this.size,2);s.uniform2fv(this.addr,t)}function xM(s,e){const t=vo(e,this.size,3);s.uniform3fv(this.addr,t)}function _M(s,e){const t=vo(e,this.size,4);s.uniform4fv(this.addr,t)}function yM(s,e){const t=vo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function MM(s,e){const t=vo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function SM(s,e){const t=vo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function bM(s,e){s.uniform1iv(this.addr,e)}function wM(s,e){s.uniform2iv(this.addr,e)}function TM(s,e){s.uniform3iv(this.addr,e)}function EM(s,e){s.uniform4iv(this.addr,e)}function AM(s,e){s.uniform1uiv(this.addr,e)}function RM(s,e){s.uniform2uiv(this.addr,e)}function CM(s,e){s.uniform3uiv(this.addr,e)}function PM(s,e){s.uniform4uiv(this.addr,e)}function LM(s,e,t){const n=this.cache,i=e.length,r=el(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||T0,r[o])}function DM(s,e,t){const n=this.cache,i=e.length,r=el(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||A0,r[o])}function IM(s,e,t){const n=this.cache,i=e.length,r=el(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||R0,r[o])}function NM(s,e,t){const n=this.cache,i=e.length,r=el(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||E0,r[o])}function UM(s){switch(s){case 5126:return gM;case 35664:return vM;case 35665:return xM;case 35666:return _M;case 35674:return yM;case 35675:return MM;case 35676:return SM;case 5124:case 35670:return bM;case 35667:case 35671:return wM;case 35668:case 35672:return TM;case 35669:case 35673:return EM;case 5125:return AM;case 36294:return RM;case 36295:return CM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return NM}}class FM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mM(t.type)}}class OM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=UM(t.type)}}class zM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const ql=/(\w+)(\])?(\[|\.)?/g;function Dd(s,e){s.seq.push(e),s.map[e.id]=e}function BM(s,e,t){const n=s.name,i=n.length;for(ql.lastIndex=0;;){const r=ql.exec(n),o=ql.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Dd(t,l===void 0?new FM(a,s,e):new OM(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new zM(a),Dd(t,h)),t=h}}}class Tc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);BM(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Id(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const kM=37297;let VM=0;function HM(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Nd=new et;function GM(s){ht._getMatrix(Nd,ht.workingColorSpace,s);const e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(s)){case Lc:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ud(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+HM(s.getShaderSource(e),a)}else return r}function WM(s,e){const t=GM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function XM(s,e){let t;switch(e){case yg:t="Linear";break;case Mg:t="Reinhard";break;case Sg:t="Cineon";break;case bg:t="ACESFilmic";break;case Tg:t="AgX";break;case Eg:t="Neutral";break;case wg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const nc=new R;function qM(){ht.getLuminanceCoefficients(nc);const s=nc.x.toFixed(4),e=nc.y.toFixed(4),t=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function jM(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $M(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ho(s){return s!==""}function Fd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const KM=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(s){return s.replace(KM,JM)}const ZM=new Map;function JM(s,e){let t=nt[e];if(t===void 0){const n=ZM.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oh(t)}const QM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(s){return s.replace(QM,eS)}function eS(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Bd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function tS(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Up?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===tg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function nS(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qr:case eo:e="ENVMAP_TYPE_CUBE";break;case jc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iS(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===eo&&(e="ENVMAP_MODE_REFRACTION"),e}function sS(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Fp:e="ENVMAP_BLENDING_MULTIPLY";break;case xg:e="ENVMAP_BLENDING_MIX";break;case _g:e="ENVMAP_BLENDING_ADD";break}return e}function rS(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function oS(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=tS(t),l=nS(t),u=iS(t),h=sS(t),f=rS(t),d=YM(t),m=jM(r),v=i.createProgram();let g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ho).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ho).join(`
`),p.length>0&&(p+=`
`)):(g=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),p=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?nt.tonemapping_pars_fragment:"",t.toneMapping!==Ms?XM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,WM("linearToOutputTexel",t.outputColorSpace),qM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),o=oh(o),o=Fd(o,t),o=Od(o,t),a=oh(a),a=Fd(a,t),a=Od(a,t),o=zd(o),a=zd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+g+o,x=y+p+a,T=Id(i,i.VERTEX_SHADER,_),A=Id(i,i.FRAGMENT_SHADER,x);i.attachShader(v,T),i.attachShader(v,A),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(L){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(v)||"",z=i.getShaderInfoLog(T)||"",W=i.getShaderInfoLog(A)||"",X=F.trim(),B=z.trim(),te=W.trim();let V=!0,re=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,T,A);else{const me=Ud(i,T,"vertex"),ye=Ud(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+X+`
`+me+`
`+ye)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(B===""||te==="")&&(re=!1);re&&(L.diagnostics={runnable:V,programLog:X,vertexShader:{log:B,prefix:g},fragmentShader:{log:te,prefix:p}})}i.deleteShader(T),i.deleteShader(A),D=new Tc(i,v),b=$M(i,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,kM)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=VM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}let aS=0;class cS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new lS(e),t.set(e,n)),n}}class lS{constructor(e){this.id=aS++,this.code=e,this.usedTimes=0}}function uS(s,e,t,n,i,r,o){const a=new Jp,c=new cS,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,L,F,z){const W=F.fog,X=z.geometry,B=b.isMeshStandardMaterial?F.environment:null,te=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),V=te&&te.mapping===jc?te.image.height:null,re=m[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ye=me!==void 0?me.length:0;let Be=0;X.morphAttributes.position!==void 0&&(Be=1),X.morphAttributes.normal!==void 0&&(Be=2),X.morphAttributes.color!==void 0&&(Be=3);let $e,Je,se,G;if(re){const mt=Mi[re];$e=mt.vertexShader,Je=mt.fragmentShader}else $e=b.vertexShader,Je=b.fragmentShader,c.update(b),se=c.getVertexShaderID(b),G=c.getFragmentShaderID(b);const Z=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),we=z.isInstancedMesh===!0,Te=z.isBatchedMesh===!0,qe=!!b.map,st=!!b.matcap,P=!!te,Q=!!b.aoMap,J=!!b.lightMap,$=!!b.bumpMap,j=!!b.normalMap,he=!!b.displacementMap,ie=!!b.emissiveMap,fe=!!b.metalnessMap,ke=!!b.roughnessMap,Ge=b.anisotropy>0,E=b.clearcoat>0,M=b.dispersion>0,O=b.iridescence>0,q=b.sheen>0,ne=b.transmission>0,Y=Ge&&!!b.anisotropyMap,Ce=E&&!!b.clearcoatMap,de=E&&!!b.clearcoatNormalMap,Le=E&&!!b.clearcoatRoughnessMap,De=O&&!!b.iridescenceMap,oe=O&&!!b.iridescenceThicknessMap,Se=q&&!!b.sheenColorMap,He=q&&!!b.sheenRoughnessMap,Ne=!!b.specularMap,_e=!!b.specularColorMap,Qe=!!b.specularIntensityMap,I=ne&&!!b.transmissionMap,le=ne&&!!b.thicknessMap,ge=!!b.gradientMap,Re=!!b.alphaMap,ae=b.alphaTest>0,ee=!!b.alphaHash,Ie=!!b.extensions;let Ke=Ms;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ke=s.toneMapping);const Rt={shaderID:re,shaderType:b.type,shaderName:b.name,vertexShader:$e,fragmentShader:Je,defines:b.defines,customVertexShaderID:se,customFragmentShaderID:G,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Te,batchingColor:Te&&z._colorsTexture!==null,instancing:we,instancingColor:we&&z.instanceColor!==null,instancingMorph:we&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:yn,alphaToCoverage:!!b.alphaToCoverage,map:qe,matcap:st,envMap:P,envMapMode:P&&te.mapping,envMapCubeUVHeight:V,aoMap:Q,lightMap:J,bumpMap:$,normalMap:j,displacementMap:f&&he,emissiveMap:ie,normalMapObjectSpace:j&&b.normalMapType===Dg,normalMapTangentSpace:j&&b.normalMapType===Yp,metalnessMap:fe,roughnessMap:ke,anisotropy:Ge,anisotropyMap:Y,clearcoat:E,clearcoatMap:Ce,clearcoatNormalMap:de,clearcoatRoughnessMap:Le,dispersion:M,iridescence:O,iridescenceMap:De,iridescenceThicknessMap:oe,sheen:q,sheenColorMap:Se,sheenRoughnessMap:He,specularMap:Ne,specularColorMap:_e,specularIntensityMap:Qe,transmission:ne,transmissionMap:I,thicknessMap:le,gradientMap:ge,opaque:b.transparent===!1&&b.blending===Vr&&b.alphaToCoverage===!1,alphaMap:Re,alphaTest:ae,alphaHash:ee,combine:b.combine,mapUv:qe&&v(b.map.channel),aoMapUv:Q&&v(b.aoMap.channel),lightMapUv:J&&v(b.lightMap.channel),bumpMapUv:$&&v(b.bumpMap.channel),normalMapUv:j&&v(b.normalMap.channel),displacementMapUv:he&&v(b.displacementMap.channel),emissiveMapUv:ie&&v(b.emissiveMap.channel),metalnessMapUv:fe&&v(b.metalnessMap.channel),roughnessMapUv:ke&&v(b.roughnessMap.channel),anisotropyMapUv:Y&&v(b.anisotropyMap.channel),clearcoatMapUv:Ce&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:He&&v(b.sheenRoughnessMap.channel),specularMapUv:Ne&&v(b.specularMap.channel),specularColorMapUv:_e&&v(b.specularColorMap.channel),specularIntensityMapUv:Qe&&v(b.specularIntensityMap.channel),transmissionMapUv:I&&v(b.transmissionMap.channel),thicknessMapUv:le&&v(b.thicknessMap.channel),alphaMapUv:Re&&v(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(j||Ge),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(qe||Re),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Be,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ke,decodeVideoTexture:qe&&b.map.isVideoTexture===!0&&ht.getTransfer(b.map.colorSpace)===bt,decodeVideoTextureEmissive:ie&&b.emissiveMap.isVideoTexture===!0&&ht.getTransfer(b.emissiveMap.colorSpace)===bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===cn,flipSided:b.side===_n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(y(S,b),_(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const S=m[b.type];let L;if(S){const F=Mi[S];L=Tv.clone(F.uniforms)}else L=b.uniforms;return L}function T(b,S){let L;for(let F=0,z=u.length;F<z;F++){const W=u[F];if(W.cacheKey===S){L=W,++L.usedTimes;break}}return L===void 0&&(L=new oS(s,S,b,r),u.push(L)),L}function A(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function C(b){c.remove(b)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:D}}function hS(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function fS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function kd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,m,v,g){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function a(h,f,d,m,v,g){const p=o(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(h,f,d,m,v,g){const p=o(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||fS),n.length>1&&n.sort(f||kd),i.length>1&&i.sort(f||kd)}function u(){for(let h=e,f=s.length;h<f;h++){const d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function dS(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Vd,s.set(n,[o])):i>=r.length?(o=new Vd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function pS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Xe};break;case"SpotLight":t={position:new R,direction:new R,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function mS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let gS=0;function vS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function xS(s){const e=new pS,t=mS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const i=new R,r=new Fe,o=new Fe;function a(l){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,y=0,_=0,x=0,T=0,A=0,C=0;l.sort(vS);for(let b=0,S=l.length;b<S;b++){const L=l[b],F=L.color,z=L.intensity,W=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*z,h+=F.g*z,f+=F.b*z;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],z);C++}else if(L.isDirectionalLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const te=L.shadow,V=t.get(L);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=B,d++}else if(L.isSpotLight){const B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(F).multiplyScalar(z),B.distance=W,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[v]=B;const te=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,te.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[v]=te.matrix,L.castShadow){const V=t.get(L);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=X,x++}v++}else if(L.isRectAreaLight){const B=e.get(L);B.color.copy(F).multiplyScalar(z),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=B,g++}else if(L.isPointLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const te=L.shadow,V=t.get(L);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,V.shadowCameraNear=te.camera.near,V.shadowCameraFar=te.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=L.shadow.matrix,_++}n.point[m]=B,m++}else if(L.isHemisphereLight){const B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(z),B.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=B,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==_||D.numSpotShadows!==x||D.numSpotMaps!==T||D.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,D.directionalLength=d,D.pointLength=m,D.spotLength=v,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=_,D.numSpotShadows=x,D.numSpotMaps=T,D.numLightProbes=C,n.version=gS++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const _=l[p];if(_.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),h++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Hd(s){const e=new xS(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function _S(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Hd(s),e.set(i,[a])):r>=o.length?(a=new Hd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const yS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MS=`uniform sampler2D shadow_pass;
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
}`;function SS(s,e,t){let n=new Nh;const i=new ue,r=new ue,o=new lt,a=new _x({depthPacking:Lg}),c=new yx,l={},u=t.maxTextureSize,h={[Ki]:_n,[_n]:Ki,[cn]:cn},f=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:yS,fragmentShader:MS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ft;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Up;let p=this.type;this.render=function(A,C,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const b=s.getRenderTarget(),S=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ys),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const z=p!==Gi&&this.type===Gi,W=p===Gi&&this.type!==Gi;for(let X=0,B=A.length;X<B;X++){const te=A[X],V=te.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const re=V.getFrameExtents();if(i.multiply(re),r.copy(V.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/re.x),i.x=r.x*re.x,V.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/re.y),i.y=r.y*re.y,V.mapSize.y=r.y)),V.map===null||z===!0||W===!0){const ye=this.type!==Gi?{minFilter:Rn,magFilter:Rn}:{};V.map!==null&&V.map.dispose(),V.map=new gn(i.x,i.y,ye),V.map.texture.name=te.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const me=V.getViewportCount();for(let ye=0;ye<me;ye++){const Be=V.getViewport(ye);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),F.viewport(o),V.updateMatrices(te,ye),n=V.getFrustum(),x(C,D,V.camera,te,this.type)}V.isPointLightShadow!==!0&&this.type===Gi&&y(V,D),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,S,L)};function y(A,C){const D=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new gn(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,D,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,D,d,v,null)}function _(A,C,D,b){let S=null;const L=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=D.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const F=S.uuid,z=C.uuid;let W=l[F];W===void 0&&(W={},l[F]=W);let X=W[z];X===void 0&&(X=S.clone(),W[z]=X,C.addEventListener("dispose",T)),S=X}if(S.visible=C.visible,S.wireframe=C.wireframe,b===Gi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=s.properties.get(S);F.light=D}return S}function x(A,C,D,b,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Gi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const z=e.update(A),W=A.material;if(Array.isArray(W)){const X=z.groups;for(let B=0,te=X.length;B<te;B++){const V=X[B],re=W[V.materialIndex];if(re&&re.visible){const me=_(A,re,b,S);A.onBeforeShadow(s,A,C,D,z,me,V),s.renderBufferDirect(D,null,z,me,A,V),A.onAfterShadow(s,A,C,D,z,me,V)}}}else if(W.visible){const X=_(A,W,b,S);A.onBeforeShadow(s,A,C,D,z,X,null),s.renderBufferDirect(D,null,z,X,A,null),A.onAfterShadow(s,A,C,D,z,X,null)}}const F=A.children;for(let z=0,W=F.length;z<W;z++)x(F[z],C,D,b,S)}function T(A){A.target.removeEventListener("dispose",T);for(const D in l){const b=l[D],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const bS={[gu]:vu,[xu]:Mu,[_u]:Su,[Jr]:yu,[vu]:gu,[Mu]:xu,[Su]:_u,[yu]:Jr};function wS(s,e){function t(){let I=!1;const le=new lt;let ge=null;const Re=new lt(0,0,0,0);return{setMask:function(ae){ge!==ae&&!I&&(s.colorMask(ae,ae,ae,ae),ge=ae)},setLocked:function(ae){I=ae},setClear:function(ae,ee,Ie,Ke,Rt){Rt===!0&&(ae*=Ke,ee*=Ke,Ie*=Ke),le.set(ae,ee,Ie,Ke),Re.equals(le)===!1&&(s.clearColor(ae,ee,Ie,Ke),Re.copy(le))},reset:function(){I=!1,ge=null,Re.set(-1,0,0,0)}}}function n(){let I=!1,le=!1,ge=null,Re=null,ae=null;return{setReversed:function(ee){if(le!==ee){const Ie=e.get("EXT_clip_control");ee?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),le=ee;const Ke=ae;ae=null,this.setClear(Ke)}},getReversed:function(){return le},setTest:function(ee){ee?Z(s.DEPTH_TEST):ve(s.DEPTH_TEST)},setMask:function(ee){ge!==ee&&!I&&(s.depthMask(ee),ge=ee)},setFunc:function(ee){if(le&&(ee=bS[ee]),Re!==ee){switch(ee){case gu:s.depthFunc(s.NEVER);break;case vu:s.depthFunc(s.ALWAYS);break;case xu:s.depthFunc(s.LESS);break;case Jr:s.depthFunc(s.LEQUAL);break;case _u:s.depthFunc(s.EQUAL);break;case yu:s.depthFunc(s.GEQUAL);break;case Mu:s.depthFunc(s.GREATER);break;case Su:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Re=ee}},setLocked:function(ee){I=ee},setClear:function(ee){ae!==ee&&(le&&(ee=1-ee),s.clearDepth(ee),ae=ee)},reset:function(){I=!1,ge=null,Re=null,ae=null,le=!1}}}function i(){let I=!1,le=null,ge=null,Re=null,ae=null,ee=null,Ie=null,Ke=null,Rt=null;return{setTest:function(mt){I||(mt?Z(s.STENCIL_TEST):ve(s.STENCIL_TEST))},setMask:function(mt){le!==mt&&!I&&(s.stencilMask(mt),le=mt)},setFunc:function(mt,Fi,gi){(ge!==mt||Re!==Fi||ae!==gi)&&(s.stencilFunc(mt,Fi,gi),ge=mt,Re=Fi,ae=gi)},setOp:function(mt,Fi,gi){(ee!==mt||Ie!==Fi||Ke!==gi)&&(s.stencilOp(mt,Fi,gi),ee=mt,Ie=Fi,Ke=gi)},setLocked:function(mt){I=mt},setClear:function(mt){Rt!==mt&&(s.clearStencil(mt),Rt=mt)},reset:function(){I=!1,le=null,ge=null,Re=null,ae=null,ee=null,Ie=null,Ke=null,Rt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,_=null,x=null,T=null,A=null,C=new Xe(0,0,0),D=0,b=!1,S=null,L=null,F=null,z=null,W=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,te=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=te>=2);let re=null,me={};const ye=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),$e=new lt().fromArray(ye),Je=new lt().fromArray(Be);function se(I,le,ge,Re){const ae=new Uint8Array(4),ee=s.createTexture();s.bindTexture(I,ee),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ie=0;Ie<ge;Ie++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,Re,0,s.RGBA,s.UNSIGNED_BYTE,ae):s.texImage2D(le+Ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ae);return ee}const G={};G[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),G[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),G[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),o.setFunc(Jr),$(!1),j(bf),Z(s.CULL_FACE),Q(ys);function Z(I){u[I]!==!0&&(s.enable(I),u[I]=!0)}function ve(I){u[I]!==!1&&(s.disable(I),u[I]=!1)}function we(I,le){return h[I]!==le?(s.bindFramebuffer(I,le),h[I]=le,I===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=le),I===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=le),!0):!1}function Te(I,le){let ge=d,Re=!1;if(I){ge=f.get(le),ge===void 0&&(ge=[],f.set(le,ge));const ae=I.textures;if(ge.length!==ae.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let ee=0,Ie=ae.length;ee<Ie;ee++)ge[ee]=s.COLOR_ATTACHMENT0+ee;ge.length=ae.length,Re=!0}}else ge[0]!==s.BACK&&(ge[0]=s.BACK,Re=!0);Re&&s.drawBuffers(ge)}function qe(I){return m!==I?(s.useProgram(I),m=I,!0):!1}const st={[Ks]:s.FUNC_ADD,[ng]:s.FUNC_SUBTRACT,[ig]:s.FUNC_REVERSE_SUBTRACT};st[sg]=s.MIN,st[rg]=s.MAX;const P={[og]:s.ZERO,[sr]:s.ONE,[ag]:s.SRC_COLOR,[mu]:s.SRC_ALPHA,[dg]:s.SRC_ALPHA_SATURATE,[hg]:s.DST_COLOR,[lg]:s.DST_ALPHA,[cg]:s.ONE_MINUS_SRC_COLOR,[Zi]:s.ONE_MINUS_SRC_ALPHA,[fg]:s.ONE_MINUS_DST_COLOR,[ug]:s.ONE_MINUS_DST_ALPHA,[pg]:s.CONSTANT_COLOR,[mg]:s.ONE_MINUS_CONSTANT_COLOR,[gg]:s.CONSTANT_ALPHA,[vg]:s.ONE_MINUS_CONSTANT_ALPHA};function Q(I,le,ge,Re,ae,ee,Ie,Ke,Rt,mt){if(I===ys){v===!0&&(ve(s.BLEND),v=!1);return}if(v===!1&&(Z(s.BLEND),v=!0),I!==Yc){if(I!==g||mt!==b){if((p!==Ks||x!==Ks)&&(s.blendEquation(s.FUNC_ADD),p=Ks,x=Ks),mt)switch(I){case Vr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pu:s.blendFunc(s.ONE,s.ONE);break;case wf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Vr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case wf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,_=null,T=null,A=null,C.set(0,0,0),D=0,g=I,b=mt}return}ae=ae||le,ee=ee||ge,Ie=Ie||Re,(le!==p||ae!==x)&&(s.blendEquationSeparate(st[le],st[ae]),p=le,x=ae),(ge!==y||Re!==_||ee!==T||Ie!==A)&&(s.blendFuncSeparate(P[ge],P[Re],P[ee],P[Ie]),y=ge,_=Re,T=ee,A=Ie),(Ke.equals(C)===!1||Rt!==D)&&(s.blendColor(Ke.r,Ke.g,Ke.b,Rt),C.copy(Ke),D=Rt),g=I,b=!1}function J(I,le){I.side===cn?ve(s.CULL_FACE):Z(s.CULL_FACE);let ge=I.side===_n;le&&(ge=!ge),$(ge),I.blending===Vr&&I.transparent===!1?Q(ys):Q(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const Re=I.stencilWrite;a.setTest(Re),Re&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ie(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function $(I){S!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),S=I)}function j(I){I!==Qm?(Z(s.CULL_FACE),I!==L&&(I===bf?s.cullFace(s.BACK):I===eg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ve(s.CULL_FACE),L=I}function he(I){I!==F&&(B&&s.lineWidth(I),F=I)}function ie(I,le,ge){I?(Z(s.POLYGON_OFFSET_FILL),(z!==le||W!==ge)&&(s.polygonOffset(le,ge),z=le,W=ge)):ve(s.POLYGON_OFFSET_FILL)}function fe(I){I?Z(s.SCISSOR_TEST):ve(s.SCISSOR_TEST)}function ke(I){I===void 0&&(I=s.TEXTURE0+X-1),re!==I&&(s.activeTexture(I),re=I)}function Ge(I,le,ge){ge===void 0&&(re===null?ge=s.TEXTURE0+X-1:ge=re);let Re=me[ge];Re===void 0&&(Re={type:void 0,texture:void 0},me[ge]=Re),(Re.type!==I||Re.texture!==le)&&(re!==ge&&(s.activeTexture(ge),re=ge),s.bindTexture(I,le||G[I]),Re.type=I,Re.texture=le)}function E(){const I=me[re];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function M(){try{s.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{s.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{s.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{s.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function de(){try{s.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Le(){try{s.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function De(){try{s.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{s.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(I){$e.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),$e.copy(I))}function He(I){Je.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),Je.copy(I))}function Ne(I,le){let ge=l.get(le);ge===void 0&&(ge=new WeakMap,l.set(le,ge));let Re=ge.get(I);Re===void 0&&(Re=s.getUniformBlockIndex(le,I.name),ge.set(I,Re))}function _e(I,le){const Re=l.get(le).get(I);c.get(le)!==Re&&(s.uniformBlockBinding(le,Re,I.__bindingPointIndex),c.set(le,Re))}function Qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},re=null,me={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,_=null,x=null,T=null,A=null,C=new Xe(0,0,0),D=0,b=!1,S=null,L=null,F=null,z=null,W=null,$e.set(0,0,s.canvas.width,s.canvas.height),Je.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ve,bindFramebuffer:we,drawBuffers:Te,useProgram:qe,setBlending:Q,setMaterial:J,setFlipSided:$,setCullFace:j,setLineWidth:he,setPolygonOffset:ie,setScissorTest:fe,activeTexture:ke,bindTexture:Ge,unbindTexture:E,compressedTexImage2D:M,compressedTexImage3D:O,texImage2D:De,texImage3D:oe,updateUBOMapping:Ne,uniformBlockBinding:_e,texStorage2D:de,texStorage3D:Le,texSubImage2D:q,texSubImage3D:ne,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ce,scissor:Se,viewport:He,reset:Qe}}function TS(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,M){return d?new OffscreenCanvas(E,M):la("canvas")}function v(E,M,O){let q=1;const ne=Ge(E);if((ne.width>O||ne.height>O)&&(q=O/Math.max(ne.width,ne.height)),q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Y=Math.floor(q*ne.width),Ce=Math.floor(q*ne.height);h===void 0&&(h=m(Y,Ce));const de=M?m(Y,Ce):h;return de.width=Y,de.height=Ce,de.getContext("2d").drawImage(E,0,0,Y,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Y+"x"+Ce+")."),de}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(E,M,O,q,ne=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=M;if(M===s.RED&&(O===s.FLOAT&&(Y=s.R32F),O===s.HALF_FLOAT&&(Y=s.R16F),O===s.UNSIGNED_BYTE&&(Y=s.R8)),M===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.R8UI),O===s.UNSIGNED_SHORT&&(Y=s.R16UI),O===s.UNSIGNED_INT&&(Y=s.R32UI),O===s.BYTE&&(Y=s.R8I),O===s.SHORT&&(Y=s.R16I),O===s.INT&&(Y=s.R32I)),M===s.RG&&(O===s.FLOAT&&(Y=s.RG32F),O===s.HALF_FLOAT&&(Y=s.RG16F),O===s.UNSIGNED_BYTE&&(Y=s.RG8)),M===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RG8UI),O===s.UNSIGNED_SHORT&&(Y=s.RG16UI),O===s.UNSIGNED_INT&&(Y=s.RG32UI),O===s.BYTE&&(Y=s.RG8I),O===s.SHORT&&(Y=s.RG16I),O===s.INT&&(Y=s.RG32I)),M===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),O===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),O===s.UNSIGNED_INT&&(Y=s.RGB32UI),O===s.BYTE&&(Y=s.RGB8I),O===s.SHORT&&(Y=s.RGB16I),O===s.INT&&(Y=s.RGB32I)),M===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),O===s.UNSIGNED_INT&&(Y=s.RGBA32UI),O===s.BYTE&&(Y=s.RGBA8I),O===s.SHORT&&(Y=s.RGBA16I),O===s.INT&&(Y=s.RGBA32I)),M===s.RGB&&(O===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),M===s.RGBA){const Ce=ne?Lc:ht.getTransfer(q);O===s.FLOAT&&(Y=s.RGBA32F),O===s.HALF_FLOAT&&(Y=s.RGBA16F),O===s.UNSIGNED_BYTE&&(Y=Ce===bt?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(E,M){let O;return E?M===null||M===rr||M===sa?O=s.DEPTH24_STENCIL8:M===Ln?O=s.DEPTH32F_STENCIL8:M===ia&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===rr||M===sa?O=s.DEPTH_COMPONENT24:M===Ln?O=s.DEPTH_COMPONENT32F:M===ia&&(O=s.DEPTH_COMPONENT16),O}function T(E,M){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Rn&&E.minFilter!==vn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function A(E){const M=E.target;M.removeEventListener("dispose",A),D(M),M.isVideoTexture&&u.delete(M)}function C(E){const M=E.target;M.removeEventListener("dispose",C),S(M)}function D(E){const M=n.get(E);if(M.__webglInit===void 0)return;const O=E.source,q=f.get(O);if(q){const ne=q[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(E),Object.keys(q).length===0&&f.delete(O)}n.remove(E)}function b(E){const M=n.get(E);s.deleteTexture(M.__webglTexture);const O=E.source,q=f.get(O);delete q[M.__cacheKey],o.memory.textures--}function S(E){const M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let ne=0;ne<M.__webglFramebuffer[q].length;ne++)s.deleteFramebuffer(M.__webglFramebuffer[q][ne]);else s.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)s.deleteFramebuffer(M.__webglFramebuffer[q]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=E.textures;for(let q=0,ne=O.length;q<ne;q++){const Y=n.get(O[q]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(O[q])}n.remove(E)}let L=0;function F(){L=0}function z(){const E=L;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),L+=1,E}function W(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function X(E,M){const O=n.get(E);if(E.isVideoTexture&&fe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){const q=E.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(O,E,M);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+M)}function B(E,M){const O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){G(O,E,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+M)}function te(E,M){const O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){G(O,E,M);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+M)}function V(E,M){const O=n.get(E);if(E.version>0&&O.__version!==E.version){Z(O,E,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+M)}const re={[Ji]:s.REPEAT,[Yi]:s.CLAMP_TO_EDGE,[Pc]:s.MIRRORED_REPEAT},me={[Rn]:s.NEAREST,[zp]:s.NEAREST_MIPMAP_NEAREST,[ko]:s.NEAREST_MIPMAP_LINEAR,[vn]:s.LINEAR,[yc]:s.LINEAR_MIPMAP_NEAREST,[li]:s.LINEAR_MIPMAP_LINEAR},ye={[Ig]:s.NEVER,[Bg]:s.ALWAYS,[Ng]:s.LESS,[jp]:s.LEQUAL,[Ug]:s.EQUAL,[zg]:s.GEQUAL,[Fg]:s.GREATER,[Og]:s.NOTEQUAL};function Be(E,M){if(M.type===Ln&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===vn||M.magFilter===yc||M.magFilter===ko||M.magFilter===li||M.minFilter===vn||M.minFilter===yc||M.minFilter===ko||M.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,re[M.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,re[M.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,re[M.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,me[M.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,me[M.minFilter]),M.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,ye[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Rn||M.minFilter!==ko&&M.minFilter!==li||M.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function $e(E,M){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",A));const q=M.source;let ne=f.get(q);ne===void 0&&(ne={},f.set(q,ne));const Y=W(M);if(Y!==E.__cacheKey){ne[Y]===void 0&&(ne[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),ne[Y].usedTimes++;const Ce=ne[E.__cacheKey];Ce!==void 0&&(ne[E.__cacheKey].usedTimes--,Ce.usedTimes===0&&b(M)),E.__cacheKey=Y,E.__webglTexture=ne[Y].texture}return O}function Je(E,M,O){return Math.floor(Math.floor(E/O)/M)}function se(E,M,O,q){const Y=E.updateRanges;if(Y.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,O,q,M.data);else{Y.sort((oe,Se)=>oe.start-Se.start);let Ce=0;for(let oe=1;oe<Y.length;oe++){const Se=Y[Ce],He=Y[oe],Ne=Se.start+Se.count,_e=Je(He.start,M.width,4),Qe=Je(Se.start,M.width,4);He.start<=Ne+1&&_e===Qe&&Je(He.start+He.count-1,M.width,4)===_e?Se.count=Math.max(Se.count,He.start+He.count-Se.start):(++Ce,Y[Ce]=He)}Y.length=Ce+1;const de=s.getParameter(s.UNPACK_ROW_LENGTH),Le=s.getParameter(s.UNPACK_SKIP_PIXELS),De=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let oe=0,Se=Y.length;oe<Se;oe++){const He=Y[oe],Ne=Math.floor(He.start/4),_e=Math.ceil(He.count/4),Qe=Ne%M.width,I=Math.floor(Ne/M.width),le=_e,ge=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,I),t.texSubImage2D(s.TEXTURE_2D,0,Qe,I,le,ge,O,q,M.data)}E.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,de),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),s.pixelStorei(s.UNPACK_SKIP_ROWS,De)}}function G(E,M,O){let q=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=s.TEXTURE_3D);const ne=$e(E,M),Y=M.source;t.bindTexture(q,E.__webglTexture,s.TEXTURE0+O);const Ce=n.get(Y);if(Y.version!==Ce.__version||ne===!0){t.activeTexture(s.TEXTURE0+O);const de=ht.getPrimaries(ht.workingColorSpace),Le=M.colorSpace===ms?null:ht.getPrimaries(M.colorSpace),De=M.colorSpace===ms||de===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let oe=v(M.image,!1,i.maxTextureSize);oe=ke(M,oe);const Se=r.convert(M.format,M.colorSpace),He=r.convert(M.type);let Ne=_(M.internalFormat,Se,He,M.colorSpace,M.isVideoTexture);Be(q,M);let _e;const Qe=M.mipmaps,I=M.isVideoTexture!==!0,le=Ce.__version===void 0||ne===!0,ge=Y.dataReady,Re=T(M,oe);if(M.isDepthTexture)Ne=x(M.format===oa,M.type),le&&(I?t.texStorage2D(s.TEXTURE_2D,1,Ne,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,Ne,oe.width,oe.height,0,Se,He,null));else if(M.isDataTexture)if(Qe.length>0){I&&le&&t.texStorage2D(s.TEXTURE_2D,Re,Ne,Qe[0].width,Qe[0].height);for(let ae=0,ee=Qe.length;ae<ee;ae++)_e=Qe[ae],I?ge&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,_e.width,_e.height,Se,He,_e.data):t.texImage2D(s.TEXTURE_2D,ae,Ne,_e.width,_e.height,0,Se,He,_e.data);M.generateMipmaps=!1}else I?(le&&t.texStorage2D(s.TEXTURE_2D,Re,Ne,oe.width,oe.height),ge&&se(M,oe,Se,He)):t.texImage2D(s.TEXTURE_2D,0,Ne,oe.width,oe.height,0,Se,He,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){I&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Re,Ne,Qe[0].width,Qe[0].height,oe.depth);for(let ae=0,ee=Qe.length;ae<ee;ae++)if(_e=Qe[ae],M.format!==Dn)if(Se!==null)if(I){if(ge)if(M.layerUpdates.size>0){const Ie=_d(_e.width,_e.height,M.format,M.type);for(const Ke of M.layerUpdates){const Rt=_e.data.subarray(Ke*Ie/_e.data.BYTES_PER_ELEMENT,(Ke+1)*Ie/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,Ke,_e.width,_e.height,1,Se,Rt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,_e.width,_e.height,oe.depth,Se,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,Ne,_e.width,_e.height,oe.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ge&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,_e.width,_e.height,oe.depth,Se,He,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ae,Ne,_e.width,_e.height,oe.depth,0,Se,He,_e.data)}else{I&&le&&t.texStorage2D(s.TEXTURE_2D,Re,Ne,Qe[0].width,Qe[0].height);for(let ae=0,ee=Qe.length;ae<ee;ae++)_e=Qe[ae],M.format!==Dn?Se!==null?I?ge&&t.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,_e.width,_e.height,Se,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,ae,Ne,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ge&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,_e.width,_e.height,Se,He,_e.data):t.texImage2D(s.TEXTURE_2D,ae,Ne,_e.width,_e.height,0,Se,He,_e.data)}else if(M.isDataArrayTexture)if(I){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Re,Ne,oe.width,oe.height,oe.depth),ge)if(M.layerUpdates.size>0){const ae=_d(oe.width,oe.height,M.format,M.type);for(const ee of M.layerUpdates){const Ie=oe.data.subarray(ee*ae/oe.data.BYTES_PER_ELEMENT,(ee+1)*ae/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,Se,He,Ie)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Se,He,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ne,oe.width,oe.height,oe.depth,0,Se,He,oe.data);else if(M.isData3DTexture)I?(le&&t.texStorage3D(s.TEXTURE_3D,Re,Ne,oe.width,oe.height,oe.depth),ge&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Se,He,oe.data)):t.texImage3D(s.TEXTURE_3D,0,Ne,oe.width,oe.height,oe.depth,0,Se,He,oe.data);else if(M.isFramebufferTexture){if(le)if(I)t.texStorage2D(s.TEXTURE_2D,Re,Ne,oe.width,oe.height);else{let ae=oe.width,ee=oe.height;for(let Ie=0;Ie<Re;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,Ne,ae,ee,0,Se,He,null),ae>>=1,ee>>=1}}else if(Qe.length>0){if(I&&le){const ae=Ge(Qe[0]);t.texStorage2D(s.TEXTURE_2D,Re,Ne,ae.width,ae.height)}for(let ae=0,ee=Qe.length;ae<ee;ae++)_e=Qe[ae],I?ge&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,Se,He,_e):t.texImage2D(s.TEXTURE_2D,ae,Ne,Se,He,_e);M.generateMipmaps=!1}else if(I){if(le){const ae=Ge(oe);t.texStorage2D(s.TEXTURE_2D,Re,Ne,ae.width,ae.height)}ge&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,He,oe)}else t.texImage2D(s.TEXTURE_2D,0,Ne,Se,He,oe);g(M)&&p(q),Ce.__version=Y.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Z(E,M,O){if(M.image.length!==6)return;const q=$e(E,M),ne=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+O);const Y=n.get(ne);if(ne.version!==Y.__version||q===!0){t.activeTexture(s.TEXTURE0+O);const Ce=ht.getPrimaries(ht.workingColorSpace),de=M.colorSpace===ms?null:ht.getPrimaries(M.colorSpace),Le=M.colorSpace===ms||Ce===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const De=M.isCompressedTexture||M.image[0].isCompressedTexture,oe=M.image[0]&&M.image[0].isDataTexture,Se=[];for(let ee=0;ee<6;ee++)!De&&!oe?Se[ee]=v(M.image[ee],!0,i.maxCubemapSize):Se[ee]=oe?M.image[ee].image:M.image[ee],Se[ee]=ke(M,Se[ee]);const He=Se[0],Ne=r.convert(M.format,M.colorSpace),_e=r.convert(M.type),Qe=_(M.internalFormat,Ne,_e,M.colorSpace),I=M.isVideoTexture!==!0,le=Y.__version===void 0||q===!0,ge=ne.dataReady;let Re=T(M,He);Be(s.TEXTURE_CUBE_MAP,M);let ae;if(De){I&&le&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,Qe,He.width,He.height);for(let ee=0;ee<6;ee++){ae=Se[ee].mipmaps;for(let Ie=0;Ie<ae.length;Ie++){const Ke=ae[Ie];M.format!==Dn?Ne!==null?I?ge&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,0,0,Ke.width,Ke.height,Ne,Ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,Qe,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,0,0,Ke.width,Ke.height,Ne,_e,Ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,Qe,Ke.width,Ke.height,0,Ne,_e,Ke.data)}}}else{if(ae=M.mipmaps,I&&le){ae.length>0&&Re++;const ee=Ge(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,Qe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){I?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Se[ee].width,Se[ee].height,Ne,_e,Se[ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Qe,Se[ee].width,Se[ee].height,0,Ne,_e,Se[ee].data);for(let Ie=0;Ie<ae.length;Ie++){const Rt=ae[Ie].image[ee].image;I?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,0,0,Rt.width,Rt.height,Ne,_e,Rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,Qe,Rt.width,Rt.height,0,Ne,_e,Rt.data)}}else{I?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ne,_e,Se[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Qe,Ne,_e,Se[ee]);for(let Ie=0;Ie<ae.length;Ie++){const Ke=ae[Ie];I?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,0,0,Ne,_e,Ke.image[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,Qe,Ne,_e,Ke.image[ee])}}}g(M)&&p(s.TEXTURE_CUBE_MAP),Y.__version=ne.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ve(E,M,O,q,ne,Y){const Ce=r.convert(O.format,O.colorSpace),de=r.convert(O.type),Le=_(O.internalFormat,Ce,de,O.colorSpace),De=n.get(M),oe=n.get(O);if(oe.__renderTarget=M,!De.__hasExternalTextures){const Se=Math.max(1,M.width>>Y),He=Math.max(1,M.height>>Y);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,Y,Le,Se,He,M.depth,0,Ce,de,null):t.texImage2D(ne,Y,Le,Se,He,0,Ce,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),ie(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,ne,oe.__webglTexture,0,he(M)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,ne,oe.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(E,M,O){if(s.bindRenderbuffer(s.RENDERBUFFER,E),M.depthBuffer){const q=M.depthTexture,ne=q&&q.isDepthTexture?q.type:null,Y=x(M.stencilBuffer,ne),Ce=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=he(M);ie(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,Y,M.width,M.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,Y,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Y,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,E)}else{const q=M.textures;for(let ne=0;ne<q.length;ne++){const Y=q[ne],Ce=r.convert(Y.format,Y.colorSpace),de=r.convert(Y.type),Le=_(Y.internalFormat,Ce,de,Y.colorSpace),De=he(M);O&&ie(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,De,Le,M.width,M.height):ie(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De,Le,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Le,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(M.depthTexture);q.__renderTarget=M,(!q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);const ne=q.__webglTexture,Y=he(M);if(M.depthTexture.format===ra)ie(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0);else if(M.depthTexture.format===oa)ie(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function qe(E){const M=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const q=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){const ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",ne)};q.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=q}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const q=E.texture.mipmaps;q&&q.length>0?Te(M.__webglFramebuffer[0],E):Te(M.__webglFramebuffer,E)}else if(O){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=s.createRenderbuffer(),we(M.__webglDepthbuffer[q],E,!1);else{const ne=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,Y)}}else{const q=E.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),we(M.__webglDepthbuffer,E,!1);else{const ne=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,Y)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function st(E,M,O){const q=n.get(E);M!==void 0&&ve(q.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&qe(E)}function P(E){const M=E.texture,O=n.get(E),q=n.get(M);E.addEventListener("dispose",C);const ne=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Ce=ne.length>1;if(Ce||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=M.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[de]=[];for(let Le=0;Le<M.mipmaps.length;Le++)O.__webglFramebuffer[de][Le]=s.createFramebuffer()}else O.__webglFramebuffer[de]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let de=0;de<M.mipmaps.length;de++)O.__webglFramebuffer[de]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let de=0,Le=ne.length;de<Le;de++){const De=n.get(ne[de]);De.__webglTexture===void 0&&(De.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&ie(E)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let de=0;de<ne.length;de++){const Le=ne[de];O.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[de]);const De=r.convert(Le.format,Le.colorSpace),oe=r.convert(Le.type),Se=_(Le.internalFormat,De,oe,Le.colorSpace,E.isXRRenderTarget===!0),He=he(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,Se,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,O.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),we(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Be(s.TEXTURE_CUBE_MAP,M);for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0)for(let Le=0;Le<M.mipmaps.length;Le++)ve(O.__webglFramebuffer[de][Le],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le);else ve(O.__webglFramebuffer[de],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let de=0,Le=ne.length;de<Le;de++){const De=ne[de],oe=n.get(De);let Se=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Se=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,oe.__webglTexture),Be(Se,De),ve(O.__webglFramebuffer,E,De,s.COLOR_ATTACHMENT0+de,Se,0),g(De)&&p(Se)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(de=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,q.__webglTexture),Be(de,M),M.mipmaps&&M.mipmaps.length>0)for(let Le=0;Le<M.mipmaps.length;Le++)ve(O.__webglFramebuffer[Le],E,M,s.COLOR_ATTACHMENT0,de,Le);else ve(O.__webglFramebuffer,E,M,s.COLOR_ATTACHMENT0,de,0);g(M)&&p(de),t.unbindTexture()}E.depthBuffer&&qe(E)}function Q(E){const M=E.textures;for(let O=0,q=M.length;O<q;O++){const ne=M[O];if(g(ne)){const Y=y(E),Ce=n.get(ne).__webglTexture;t.bindTexture(Y,Ce),p(Y),t.unbindTexture()}}}const J=[],$=[];function j(E){if(E.samples>0){if(ie(E)===!1){const M=E.textures,O=E.width,q=E.height;let ne=s.COLOR_BUFFER_BIT;const Y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=n.get(E),de=M.length>1;if(de)for(let De=0;De<M.length;De++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Le=E.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let De=0;De<M.length;De++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[De]);const oe=n.get(M[De]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,O,q,0,0,O,q,ne,s.NEAREST),c===!0&&(J.length=0,$.length=0,J.push(s.COLOR_ATTACHMENT0+De),E.depthBuffer&&E.resolveDepthBuffer===!1&&(J.push(Y),$.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,$)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let De=0;De<M.length;De++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[De]);const oe=n.get(M[De]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,oe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const M=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function he(E){return Math.min(i.maxSamples,E.samples)}function ie(E){const M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function fe(E){const M=o.render.frame;u.get(E)!==M&&(u.set(E,M),E.update())}function ke(E,M){const O=E.colorSpace,q=E.format,ne=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==yn&&O!==ms&&(ht.getTransfer(O)===bt?(q!==Dn||ne!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function Ge(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=te,this.setTextureCube=V,this.rebindTextures=st,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ie}function ES(s,e){function t(n,i=ms){let r;const o=ht.getTransfer(i);if(n===di)return s.UNSIGNED_BYTE;if(n===bh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Vp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hp)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bp)return s.BYTE;if(n===kp)return s.SHORT;if(n===ia)return s.UNSIGNED_SHORT;if(n===Sh)return s.INT;if(n===rr)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===Li)return s.HALF_FLOAT;if(n===Gp)return s.ALPHA;if(n===Wp)return s.RGB;if(n===Dn)return s.RGBA;if(n===ra)return s.DEPTH_COMPONENT;if(n===oa)return s.DEPTH_STENCIL;if(n===Th)return s.RED;if(n===Eh)return s.RED_INTEGER;if(n===Xp)return s.RG;if(n===Ah)return s.RG_INTEGER;if(n===Rh)return s.RGBA_INTEGER;if(n===Mc||n===Sc||n===bc||n===wc)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tu||n===Eu||n===Au||n===Ru)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Au)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ru)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cu||n===Pu||n===Lu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cu||n===Pu)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Du||n===Iu||n===Nu||n===Uu||n===Fu||n===Ou||n===zu||n===Bu||n===ku||n===Vu||n===Hu||n===Gu||n===Wu||n===Xu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Du)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Iu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ou)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ku)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qu||n===Yu||n===ju)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qu)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ju)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$u||n===Ku||n===Zu||n===Ju)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$u)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ku)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ju)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sa?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const AS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RS=`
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

}`;class CS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new u0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new kt({vertexShader:AS,fragmentShader:RS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class PS extends fo{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new CS,p={},y=t.getContextAttributes();let _=null,x=null;const T=[],A=[],C=new ue;let D=null;const b=new En;b.viewport=new lt;const S=new En;S.viewport=new lt;const L=[b,S],F=new Hx;let z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=T[G];return Z===void 0&&(Z=new Pl,T[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=T[G];return Z===void 0&&(Z=new Pl,T[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=T[G];return Z===void 0&&(Z=new Pl,T[G]=Z),Z.getHandSpace()};function X(G){const Z=A.indexOf(G.inputSource);if(Z===-1)return;const ve=T[Z];ve!==void 0&&(ve.update(G.inputSource,G.frame,l||o),ve.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",te);for(let G=0;G<T.length;G++){const Z=A[G];Z!==null&&(A[G]=null,T[G].disconnect(Z))}z=null,W=null,g.reset();for(const G in p)delete p[G];e.setRenderTarget(_),d=null,f=null,h=null,i=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",B),i.addEventListener("inputsourceschange",te),y.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,we=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=y.stencil?oa:ra,we=y.stencil?sa:rr);const qe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(qe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new gn(f.textureWidth,f.textureHeight,{format:Dn,type:di,depthTexture:new Zc(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ve={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new gn(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),se.setContext(i),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(G){for(let Z=0;Z<G.removed.length;Z++){const ve=G.removed[Z],we=A.indexOf(ve);we>=0&&(A[we]=null,T[we].disconnect(ve))}for(let Z=0;Z<G.added.length;Z++){const ve=G.added[Z];let we=A.indexOf(ve);if(we===-1){for(let qe=0;qe<T.length;qe++)if(qe>=A.length){A.push(ve),we=qe;break}else if(A[qe]===null){A[qe]=ve,we=qe;break}if(we===-1)break}const Te=T[we];Te&&Te.connect(ve)}}const V=new R,re=new R;function me(G,Z,ve){V.setFromMatrixPosition(Z.matrixWorld),re.setFromMatrixPosition(ve.matrixWorld);const we=V.distanceTo(re),Te=Z.projectionMatrix.elements,qe=ve.projectionMatrix.elements,st=Te[14]/(Te[10]-1),P=Te[14]/(Te[10]+1),Q=(Te[9]+1)/Te[5],J=(Te[9]-1)/Te[5],$=(Te[8]-1)/Te[0],j=(qe[8]+1)/qe[0],he=st*$,ie=st*j,fe=we/(-$+j),ke=fe*-$;if(Z.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ke),G.translateZ(fe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Te[10]===-1)G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Ge=st+fe,E=P+fe,M=he-ke,O=ie+(we-ke),q=Q*P/E*Ge,ne=J*P/E*Ge;G.projectionMatrix.makePerspective(M,O,q,ne,Ge,E),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ye(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let Z=G.near,ve=G.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),F.near=S.near=b.near=Z,F.far=S.far=b.far=ve,(z!==F.near||W!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,W=F.far),F.layers.mask=G.layers.mask|6,b.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;const we=G.parent,Te=F.cameras;ye(F,we);for(let qe=0;qe<Te.length;qe++)ye(Te[qe],we);Te.length===2?me(F,b,S):F.projectionMatrix.copy(b.projectionMatrix),Be(G,F,we)};function Be(G,Z,ve){ve===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(ve.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=to*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(G){return p[G]};let $e=null;function Je(G,Z){if(u=Z.getViewerPose(l||o),m=Z,u!==null){const ve=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let we=!1;ve.length!==F.cameras.length&&(F.cameras.length=0,we=!0);for(let P=0;P<ve.length;P++){const Q=ve[P];let J=null;if(d!==null)J=d.getViewport(Q);else{const j=h.getViewSubImage(f,Q);J=j.viewport,P===0&&(e.setRenderTargetTextures(x,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(x))}let $=L[P];$===void 0&&($=new En,$.layers.enable(P),$.viewport=new lt,L[P]=$),$.matrix.fromArray(Q.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Q.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(J.x,J.y,J.width,J.height),P===0&&(F.matrix.copy($.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),we===!0&&F.cameras.push($)}const Te=i.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const P=h.getDepthInformation(ve[0]);P&&P.isValid&&P.texture&&g.init(P,i.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let P=0;P<ve.length;P++){const Q=ve[P].camera;if(Q){let J=p[Q];J||(J=new u0,p[Q]=J);const $=h.getCameraImage(Q);J.sourceTexture=$}}}}for(let ve=0;ve<T.length;ve++){const we=A[ve],Te=T[ve];we!==null&&Te!==void 0&&Te.update(we,Z,l||o)}$e&&$e(G,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}const se=new w0;se.setAnimationLoop(Je),this.setAnimationLoop=function(G){$e=G},this.dispose=function(){}}}const Ns=new pi,LS=new Fe;function DS(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,i0(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,Ns.copy(x),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),g.envMapRotation.value.setFromMatrix4(LS.makeRotationFromEuler(Ns)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function IS(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=i[y.id];x===void 0&&(m(y),x=u(y),i[y.id]=x,y.addEventListener("dispose",g));const T=_.program;n.updateUBOMapping(y,T);const A=e.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function u(y){const _=h();y.__bindingPointIndex=_;const x=s.createBuffer(),T=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=i[y.id],x=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,C=x.length;A<C;A++){const D=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,S=D.length;b<S;b++){const L=D[b];if(d(L,A,b,T)===!0){const F=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let X=0;X<z.length;X++){const B=z[X],te=v(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,F+W,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,W),W+=te.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,_,x,T){const A=y.value,C=_+"_"+x;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const D=T[C];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return T[C]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function m(y){const _=y.uniforms;let x=0;const T=16;for(let C=0,D=_.length;C<D;C++){const b=Array.isArray(_[C])?_[C]:[_[C]];for(let S=0,L=b.length;S<L;S++){const F=b[S],z=Array.isArray(F.value)?F.value:[F.value];for(let W=0,X=z.length;W<X;W++){const B=z[W],te=v(B),V=x%T,re=V%te.boundary,me=V+re;x+=re,me!==0&&T-me<te.storage&&(x+=T-me),F.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=te.storage}}}const A=x%T;return A>0&&(x+=T-A),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){const _=y.target;_.removeEventListener("dispose",g);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class NS{constructor(e={}){const{canvas:t=nv(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=un;let A=0,C=0,D=null,b=-1,S=null;const L=new lt,F=new lt;let z=null;const W=new Xe(0);let X=0,B=t.width,te=t.height,V=1,re=null,me=null;const ye=new lt(0,0,B,te),Be=new lt(0,0,B,te);let $e=!1;const Je=new Nh;let se=!1,G=!1;const Z=new Fe,ve=new R,we=new lt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function st(){return D===null?V:1}let P=n;function Q(w,N){return t.getContext(w,N)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mh}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ae,!1),P===null){const N="webgl2";if(P=Q(N,w),P===null)throw Q(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let J,$,j,he,ie,fe,ke,Ge,E,M,O,q,ne,Y,Ce,de,Le,De,oe,Se,He,Ne,_e,Qe;function I(){J=new Wy(P),J.init(),Ne=new ES(P,J),$=new Oy(P,J,e,Ne),j=new wS(P,J),$.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),he=new Yy(P),ie=new hS,fe=new TS(P,J,j,ie,$,Ne,he),ke=new By(x),Ge=new Gy(x),E=new Qx(P),_e=new Uy(P,E),M=new Xy(P,E,he,_e),O=new $y(P,M,E,he),oe=new jy(P,$,fe),de=new zy(ie),q=new uS(x,ke,Ge,J,$,_e,de),ne=new DS(x,ie),Y=new dS,Ce=new _S(J),De=new Ny(x,ke,Ge,j,O,d,c),Le=new SS(x,O,$),Qe=new IS(P,he,$,j),Se=new Fy(P,J,he),He=new qy(P,J,he),he.programs=q.programs,x.capabilities=$,x.extensions=J,x.properties=ie,x.renderLists=Y,x.shadowMap=Le,x.state=j,x.info=he}I();const le=new PS(x,P);this.xr=le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const w=J.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=J.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(B,te,!1))},this.getSize=function(w){return w.set(B,te)},this.setSize=function(w,N,k=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,te=N,t.width=Math.floor(w*V),t.height=Math.floor(N*V),k===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(B*V,te*V).floor()},this.setDrawingBufferSize=function(w,N,k){B=w,te=N,V=k,t.width=Math.floor(w*k),t.height=Math.floor(N*k),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(ye)},this.setViewport=function(w,N,k,H){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,N,k,H),j.viewport(L.copy(ye).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(Be)},this.setScissor=function(w,N,k,H){w.isVector4?Be.set(w.x,w.y,w.z,w.w):Be.set(w,N,k,H),j.scissor(F.copy(Be).multiplyScalar(V).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(w){j.setScissorTest($e=w)},this.setOpaqueSort=function(w){re=w},this.setTransparentSort=function(w){me=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,k=!0){let H=0;if(w){let U=!1;if(D!==null){const ce=D.texture.format;U=ce===Rh||ce===Ah||ce===Eh}if(U){const ce=D.texture.type,Me=ce===di||ce===rr||ce===ia||ce===sa||ce===bh||ce===wh,Pe=De.getClearColor(),Ee=De.getClearAlpha(),Ve=Pe.r,We=Pe.g,Oe=Pe.b;Me?(m[0]=Ve,m[1]=We,m[2]=Oe,m[3]=Ee,P.clearBufferuiv(P.COLOR,0,m)):(v[0]=Ve,v[1]=We,v[2]=Oe,v[3]=Ee,P.clearBufferiv(P.COLOR,0,v))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT),k&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),De.dispose(),Y.dispose(),Ce.dispose(),ie.dispose(),ke.dispose(),Ge.dispose(),O.dispose(),_e.dispose(),Qe.dispose(),q.dispose(),le.dispose(),le.removeEventListener("sessionstart",gi),le.removeEventListener("sessionend",mf),As.stop()};function ge(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=he.autoReset,N=Le.enabled,k=Le.autoUpdate,H=Le.needsUpdate,U=Le.type;I(),he.autoReset=w,Le.enabled=N,Le.autoUpdate=k,Le.needsUpdate=H,Le.type=U}function ae(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){const N=w.target;N.removeEventListener("dispose",ee),Ie(N)}function Ie(w){Ke(w),ie.remove(w)}function Ke(w){const N=ie.get(w).programs;N!==void 0&&(N.forEach(function(k){q.releaseProgram(k)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,k,H,U,ce){N===null&&(N=Te);const Me=U.isMesh&&U.matrixWorld.determinant()<0,Pe=mm(w,N,k,H,U);j.setMaterial(H,Me);let Ee=k.index,Ve=1;if(H.wireframe===!0){if(Ee=M.getWireframeAttribute(k),Ee===void 0)return;Ve=2}const We=k.drawRange,Oe=k.attributes.position;let at=We.start*Ve,St=(We.start+We.count)*Ve;ce!==null&&(at=Math.max(at,ce.start*Ve),St=Math.min(St,(ce.start+ce.count)*Ve)),Ee!==null?(at=Math.max(at,0),St=Math.min(St,Ee.count)):Oe!=null&&(at=Math.max(at,0),St=Math.min(St,Oe.count));const Ht=St-at;if(Ht<0||Ht===1/0)return;_e.setup(U,H,Pe,k,Ee);let Ct,Tt=Se;if(Ee!==null&&(Ct=E.get(Ee),Tt=He,Tt.setIndex(Ct)),U.isMesh)H.wireframe===!0?(j.setLineWidth(H.wireframeLinewidth*st()),Tt.setMode(P.LINES)):Tt.setMode(P.TRIANGLES);else if(U.isLine){let ze=H.linewidth;ze===void 0&&(ze=1),j.setLineWidth(ze*st()),U.isLineSegments?Tt.setMode(P.LINES):U.isLineLoop?Tt.setMode(P.LINE_LOOP):Tt.setMode(P.LINE_STRIP)}else U.isPoints?Tt.setMode(P.POINTS):U.isSprite&&Tt.setMode(P.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ua("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Tt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const ze=U._multiDrawStarts,Ot=U._multiDrawCounts,dt=U._multiDrawCount,In=Ee?E.get(Ee).bytesPerElement:1,cr=ie.get(H).currentProgram.getUniforms();for(let Nn=0;Nn<dt;Nn++)cr.setValue(P,"_gl_DrawID",Nn),Tt.render(ze[Nn]/In,Ot[Nn])}else if(U.isInstancedMesh)Tt.renderInstances(at,Ht,U.count);else if(k.isInstancedBufferGeometry){const ze=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ot=Math.min(k.instanceCount,ze);Tt.renderInstances(at,Ht,Ot)}else Tt.render(at,Ht)};function Rt(w,N,k){w.transparent===!0&&w.side===cn&&w.forceSinglePass===!1?(w.side=_n,w.needsUpdate=!0,Ea(w,N,k),w.side=Ki,w.needsUpdate=!0,Ea(w,N,k),w.side=cn):Ea(w,N,k)}this.compile=function(w,N,k=null){k===null&&(k=w),p=Ce.get(k),p.init(N),_.push(p),k.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),w!==k&&w.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const H=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ce=U.material;if(ce)if(Array.isArray(ce))for(let Me=0;Me<ce.length;Me++){const Pe=ce[Me];Rt(Pe,k,U),H.add(Pe)}else Rt(ce,k,U),H.add(ce)}),p=_.pop(),H},this.compileAsync=function(w,N,k=null){const H=this.compile(w,N,k);return new Promise(U=>{function ce(){if(H.forEach(function(Me){ie.get(Me).currentProgram.isReady()&&H.delete(Me)}),H.size===0){U(w);return}setTimeout(ce,10)}J.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let mt=null;function Fi(w){mt&&mt(w)}function gi(){As.stop()}function mf(){As.start()}const As=new w0;As.setAnimationLoop(Fi),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(w){mt=w,le.setAnimationLoop(w),w===null?As.stop():As.start()},le.addEventListener("sessionstart",gi),le.addEventListener("sessionend",mf),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,N,D),p=Ce.get(w,_.length),p.init(N),_.push(p),Z.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Je.setFromProjectionMatrix(Z,Ti,N.reversedDepth),G=this.localClippingEnabled,se=de.init(this.clippingPlanes,G),g=Y.get(w,y.length),g.init(),y.push(g),le.enabled===!0&&le.isPresenting===!0){const ce=x.xr.getDepthSensingMesh();ce!==null&&ol(ce,N,-1/0,x.sortObjects)}ol(w,N,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(re,me),qe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,qe&&De.addToRenderList(g,w),this.info.render.frame++,se===!0&&de.beginShadows();const k=p.state.shadowsArray;Le.render(k,w,N),se===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,U=g.transmissive;if(p.setupLights(),N.isArrayCamera){const ce=N.cameras;if(U.length>0)for(let Me=0,Pe=ce.length;Me<Pe;Me++){const Ee=ce[Me];vf(H,U,w,Ee)}qe&&De.render(w);for(let Me=0,Pe=ce.length;Me<Pe;Me++){const Ee=ce[Me];gf(g,w,Ee,Ee.viewport)}}else U.length>0&&vf(H,U,w,N),qe&&De.render(w),gf(g,w,N);D!==null&&C===0&&(fe.updateMultisampleRenderTarget(D),fe.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(x,w,N),_e.resetDefaultState(),b=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],se===!0&&de.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ol(w,N,k,H){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Je.intersectsSprite(w)){H&&we.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Z);const Me=O.update(w),Pe=w.material;Pe.visible&&g.push(w,Me,Pe,k,we.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Je.intersectsObject(w))){const Me=O.update(w),Pe=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),we.copy(w.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),we.copy(Me.boundingSphere.center)),we.applyMatrix4(w.matrixWorld).applyMatrix4(Z)),Array.isArray(Pe)){const Ee=Me.groups;for(let Ve=0,We=Ee.length;Ve<We;Ve++){const Oe=Ee[Ve],at=Pe[Oe.materialIndex];at&&at.visible&&g.push(w,Me,at,k,we.z,Oe)}}else Pe.visible&&g.push(w,Me,Pe,k,we.z,null)}}const ce=w.children;for(let Me=0,Pe=ce.length;Me<Pe;Me++)ol(ce[Me],N,k,H)}function gf(w,N,k,H){const U=w.opaque,ce=w.transmissive,Me=w.transparent;p.setupLightsView(k),se===!0&&de.setGlobalState(x.clippingPlanes,k),H&&j.viewport(L.copy(H)),U.length>0&&Ta(U,N,k),ce.length>0&&Ta(ce,N,k),Me.length>0&&Ta(Me,N,k),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function vf(w,N,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new gn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Li:di,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const ce=p.state.transmissionRenderTarget[H.id],Me=H.viewport||L;ce.setSize(Me.z*x.transmissionResolutionScale,Me.w*x.transmissionResolutionScale);const Pe=x.getRenderTarget(),Ee=x.getActiveCubeFace(),Ve=x.getActiveMipmapLevel();x.setRenderTarget(ce),x.getClearColor(W),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),qe&&De.render(k);const We=x.toneMapping;x.toneMapping=Ms;const Oe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),se===!0&&de.setGlobalState(x.clippingPlanes,H),Ta(w,k,H),fe.updateMultisampleRenderTarget(ce),fe.updateRenderTargetMipmap(ce),J.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let St=0,Ht=N.length;St<Ht;St++){const Ct=N[St],Tt=Ct.object,ze=Ct.geometry,Ot=Ct.material,dt=Ct.group;if(Ot.side===cn&&Tt.layers.test(H.layers)){const In=Ot.side;Ot.side=_n,Ot.needsUpdate=!0,xf(Tt,k,H,ze,Ot,dt),Ot.side=In,Ot.needsUpdate=!0,at=!0}}at===!0&&(fe.updateMultisampleRenderTarget(ce),fe.updateRenderTargetMipmap(ce))}x.setRenderTarget(Pe,Ee,Ve),x.setClearColor(W,X),Oe!==void 0&&(H.viewport=Oe),x.toneMapping=We}function Ta(w,N,k){const H=N.isScene===!0?N.overrideMaterial:null;for(let U=0,ce=w.length;U<ce;U++){const Me=w[U],Pe=Me.object,Ee=Me.geometry,Ve=Me.group;let We=Me.material;We.allowOverride===!0&&H!==null&&(We=H),Pe.layers.test(k.layers)&&xf(Pe,N,k,Ee,We,Ve)}}function xf(w,N,k,H,U,ce){w.onBeforeRender(x,N,k,H,U,ce),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(x,N,k,H,w,ce),U.transparent===!0&&U.side===cn&&U.forceSinglePass===!1?(U.side=_n,U.needsUpdate=!0,x.renderBufferDirect(k,N,H,U,w,ce),U.side=Ki,U.needsUpdate=!0,x.renderBufferDirect(k,N,H,U,w,ce),U.side=cn):x.renderBufferDirect(k,N,H,U,w,ce),w.onAfterRender(x,N,k,H,U,ce)}function Ea(w,N,k){N.isScene!==!0&&(N=Te);const H=ie.get(w),U=p.state.lights,ce=p.state.shadowsArray,Me=U.state.version,Pe=q.getParameters(w,U.state,ce,N,k),Ee=q.getProgramCacheKey(Pe);let Ve=H.programs;H.environment=w.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(w.isMeshStandardMaterial?Ge:ke).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",ee),Ve=new Map,H.programs=Ve);let We=Ve.get(Ee);if(We!==void 0){if(H.currentProgram===We&&H.lightsStateVersion===Me)return yf(w,Pe),We}else Pe.uniforms=q.getUniforms(w),w.onBeforeCompile(Pe,x),We=q.acquireProgram(Pe,Ee),Ve.set(Ee,We),H.uniforms=Pe.uniforms;const Oe=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=de.uniform),yf(w,Pe),H.needsLights=vm(w),H.lightsStateVersion=Me,H.needsLights&&(Oe.ambientLightColor.value=U.state.ambient,Oe.lightProbe.value=U.state.probe,Oe.directionalLights.value=U.state.directional,Oe.directionalLightShadows.value=U.state.directionalShadow,Oe.spotLights.value=U.state.spot,Oe.spotLightShadows.value=U.state.spotShadow,Oe.rectAreaLights.value=U.state.rectArea,Oe.ltc_1.value=U.state.rectAreaLTC1,Oe.ltc_2.value=U.state.rectAreaLTC2,Oe.pointLights.value=U.state.point,Oe.pointLightShadows.value=U.state.pointShadow,Oe.hemisphereLights.value=U.state.hemi,Oe.directionalShadowMap.value=U.state.directionalShadowMap,Oe.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Oe.spotShadowMap.value=U.state.spotShadowMap,Oe.spotLightMatrix.value=U.state.spotLightMatrix,Oe.spotLightMap.value=U.state.spotLightMap,Oe.pointShadowMap.value=U.state.pointShadowMap,Oe.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=We,H.uniformsList=null,We}function _f(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Tc.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function yf(w,N){const k=ie.get(w);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function mm(w,N,k,H,U){N.isScene!==!0&&(N=Te),fe.resetTextureUnits();const ce=N.fog,Me=H.isMeshStandardMaterial?N.environment:null,Pe=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:yn,Ee=(H.isMeshStandardMaterial?Ge:ke).get(H.envMap||Me),Ve=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,We=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Oe=!!k.morphAttributes.position,at=!!k.morphAttributes.normal,St=!!k.morphAttributes.color;let Ht=Ms;H.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ht=x.toneMapping);const Ct=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Tt=Ct!==void 0?Ct.length:0,ze=ie.get(H),Ot=p.state.lights;if(se===!0&&(G===!0||w!==S)){const Mn=w===S&&H.id===b;de.setState(H,w,Mn)}let dt=!1;H.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Ot.state.version||ze.outputColorSpace!==Pe||U.isBatchedMesh&&ze.batching===!1||!U.isBatchedMesh&&ze.batching===!0||U.isBatchedMesh&&ze.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&ze.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&ze.instancing===!1||!U.isInstancedMesh&&ze.instancing===!0||U.isSkinnedMesh&&ze.skinning===!1||!U.isSkinnedMesh&&ze.skinning===!0||U.isInstancedMesh&&ze.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&ze.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&ze.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&ze.instancingMorph===!1&&U.morphTexture!==null||ze.envMap!==Ee||H.fog===!0&&ze.fog!==ce||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==de.numPlanes||ze.numIntersection!==de.numIntersection)||ze.vertexAlphas!==Ve||ze.vertexTangents!==We||ze.morphTargets!==Oe||ze.morphNormals!==at||ze.morphColors!==St||ze.toneMapping!==Ht||ze.morphTargetsCount!==Tt)&&(dt=!0):(dt=!0,ze.__version=H.version);let In=ze.currentProgram;dt===!0&&(In=Ea(H,N,U));let cr=!1,Nn=!1,yo=!1;const zt=In.getUniforms(),Vn=ze.uniforms;if(j.useProgram(In.program)&&(cr=!0,Nn=!0,yo=!0),H.id!==b&&(b=H.id,Nn=!0),cr||S!==w){j.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),zt.setValue(P,"projectionMatrix",w.projectionMatrix),zt.setValue(P,"viewMatrix",w.matrixWorldInverse);const Cn=zt.map.cameraPosition;Cn!==void 0&&Cn.setValue(P,ve.setFromMatrixPosition(w.matrixWorld)),$.logarithmicDepthBuffer&&zt.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&zt.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Nn=!0,yo=!0)}if(U.isSkinnedMesh){zt.setOptional(P,U,"bindMatrix"),zt.setOptional(P,U,"bindMatrixInverse");const Mn=U.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),zt.setValue(P,"boneTexture",Mn.boneTexture,fe))}U.isBatchedMesh&&(zt.setOptional(P,U,"batchingTexture"),zt.setValue(P,"batchingTexture",U._matricesTexture,fe),zt.setOptional(P,U,"batchingIdTexture"),zt.setValue(P,"batchingIdTexture",U._indirectTexture,fe),zt.setOptional(P,U,"batchingColorTexture"),U._colorsTexture!==null&&zt.setValue(P,"batchingColorTexture",U._colorsTexture,fe));const Hn=k.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&oe.update(U,k,In),(Nn||ze.receiveShadow!==U.receiveShadow)&&(ze.receiveShadow=U.receiveShadow,zt.setValue(P,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Vn.envMap.value=Ee,Vn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Vn.envMapIntensity.value=N.environmentIntensity),Nn&&(zt.setValue(P,"toneMappingExposure",x.toneMappingExposure),ze.needsLights&&gm(Vn,yo),ce&&H.fog===!0&&ne.refreshFogUniforms(Vn,ce),ne.refreshMaterialUniforms(Vn,H,V,te,p.state.transmissionRenderTarget[w.id]),Tc.upload(P,_f(ze),Vn,fe)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Tc.upload(P,_f(ze),Vn,fe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&zt.setValue(P,"center",U.center),zt.setValue(P,"modelViewMatrix",U.modelViewMatrix),zt.setValue(P,"normalMatrix",U.normalMatrix),zt.setValue(P,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Mn=H.uniformsGroups;for(let Cn=0,al=Mn.length;Cn<al;Cn++){const Rs=Mn[Cn];Qe.update(Rs,In),Qe.bind(Rs,In)}}return In}function gm(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function vm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,N,k){const H=ie.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ie.get(w.texture).__webglTexture=N,ie.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:k,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const k=ie.get(w);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};const xm=P.createFramebuffer();this.setRenderTarget=function(w,N=0,k=0){D=w,A=N,C=k;let H=!0,U=null,ce=!1,Me=!1;if(w){const Ee=ie.get(w);if(Ee.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(Ee.__webglFramebuffer===void 0)fe.setupRenderTarget(w);else if(Ee.__hasExternalTextures)fe.rebindTextures(w,ie.get(w.texture).__webglTexture,ie.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Oe=w.depthTexture;if(Ee.__boundDepthTexture!==Oe){if(Oe!==null&&ie.has(Oe)&&(w.width!==Oe.image.width||w.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(w)}}const Ve=w.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Me=!0);const We=ie.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[N])?U=We[N][k]:U=We[N],ce=!0):w.samples>0&&fe.useMultisampledRTT(w)===!1?U=ie.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?U=We[k]:U=We,L.copy(w.viewport),F.copy(w.scissor),z=w.scissorTest}else L.copy(ye).multiplyScalar(V).floor(),F.copy(Be).multiplyScalar(V).floor(),z=$e;if(k!==0&&(U=xm),j.bindFramebuffer(P.FRAMEBUFFER,U)&&H&&j.drawBuffers(w,U),j.viewport(L),j.scissor(F),j.setScissorTest(z),ce){const Ee=ie.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ee.__webglTexture,k)}else if(Me){const Ee=N;for(let Ve=0;Ve<w.textures.length;Ve++){const We=ie.get(w.textures[Ve]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ve,We.__webglTexture,k,Ee)}}else if(w!==null&&k!==0){const Ee=ie.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ee.__webglTexture,k)}b=-1},this.readRenderTargetPixels=function(w,N,k,H,U,ce,Me,Pe=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me]),Ee){j.bindFramebuffer(P.FRAMEBUFFER,Ee);try{const Ve=w.textures[Pe],We=Ve.format,Oe=Ve.type;if(!$.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-H&&k>=0&&k<=w.height-U&&(w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pe),P.readPixels(N,k,H,U,Ne.convert(We),Ne.convert(Oe),ce))}finally{const Ve=D!==null?ie.get(D).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,N,k,H,U,ce,Me,Pe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me]),Ee)if(N>=0&&N<=w.width-H&&k>=0&&k<=w.height-U){j.bindFramebuffer(P.FRAMEBUFFER,Ee);const Ve=w.textures[Pe],We=Ve.format,Oe=Ve.type;if(!$.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,at),P.bufferData(P.PIXEL_PACK_BUFFER,ce.byteLength,P.STREAM_READ),w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pe),P.readPixels(N,k,H,U,Ne.convert(We),Ne.convert(Oe),0);const St=D!==null?ie.get(D).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,St);const Ht=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await iv(P,Ht,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,at),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ce),P.deleteBuffer(at),P.deleteSync(Ht),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,k=0){const H=Math.pow(2,-k),U=Math.floor(w.image.width*H),ce=Math.floor(w.image.height*H),Me=N!==null?N.x:0,Pe=N!==null?N.y:0;fe.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,k,0,0,Me,Pe,U,ce),j.unbindTexture()};const _m=P.createFramebuffer(),ym=P.createFramebuffer();this.copyTextureToTexture=function(w,N,k=null,H=null,U=0,ce=null){ce===null&&(U!==0?(ua("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=U,U=0):ce=0);let Me,Pe,Ee,Ve,We,Oe,at,St,Ht;const Ct=w.isCompressedTexture?w.mipmaps[ce]:w.image;if(k!==null)Me=k.max.x-k.min.x,Pe=k.max.y-k.min.y,Ee=k.isBox3?k.max.z-k.min.z:1,Ve=k.min.x,We=k.min.y,Oe=k.isBox3?k.min.z:0;else{const Hn=Math.pow(2,-U);Me=Math.floor(Ct.width*Hn),Pe=Math.floor(Ct.height*Hn),w.isDataArrayTexture?Ee=Ct.depth:w.isData3DTexture?Ee=Math.floor(Ct.depth*Hn):Ee=1,Ve=0,We=0,Oe=0}H!==null?(at=H.x,St=H.y,Ht=H.z):(at=0,St=0,Ht=0);const Tt=Ne.convert(N.format),ze=Ne.convert(N.type);let Ot;N.isData3DTexture?(fe.setTexture3D(N,0),Ot=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(fe.setTexture2DArray(N,0),Ot=P.TEXTURE_2D_ARRAY):(fe.setTexture2D(N,0),Ot=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const dt=P.getParameter(P.UNPACK_ROW_LENGTH),In=P.getParameter(P.UNPACK_IMAGE_HEIGHT),cr=P.getParameter(P.UNPACK_SKIP_PIXELS),Nn=P.getParameter(P.UNPACK_SKIP_ROWS),yo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ct.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ct.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ve),P.pixelStorei(P.UNPACK_SKIP_ROWS,We),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Oe);const zt=w.isDataArrayTexture||w.isData3DTexture,Vn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const Hn=ie.get(w),Mn=ie.get(N),Cn=ie.get(Hn.__renderTarget),al=ie.get(Mn.__renderTarget);j.bindFramebuffer(P.READ_FRAMEBUFFER,Cn.__webglFramebuffer),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,al.__webglFramebuffer);for(let Rs=0;Rs<Ee;Rs++)zt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ie.get(w).__webglTexture,U,Oe+Rs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ie.get(N).__webglTexture,ce,Ht+Rs)),P.blitFramebuffer(Ve,We,Me,Pe,at,St,Me,Pe,P.DEPTH_BUFFER_BIT,P.NEAREST);j.bindFramebuffer(P.READ_FRAMEBUFFER,null),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(U!==0||w.isRenderTargetTexture||ie.has(w)){const Hn=ie.get(w),Mn=ie.get(N);j.bindFramebuffer(P.READ_FRAMEBUFFER,_m),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,ym);for(let Cn=0;Cn<Ee;Cn++)zt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Hn.__webglTexture,U,Oe+Cn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Hn.__webglTexture,U),Vn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mn.__webglTexture,ce,Ht+Cn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mn.__webglTexture,ce),U!==0?P.blitFramebuffer(Ve,We,Me,Pe,at,St,Me,Pe,P.COLOR_BUFFER_BIT,P.NEAREST):Vn?P.copyTexSubImage3D(Ot,ce,at,St,Ht+Cn,Ve,We,Me,Pe):P.copyTexSubImage2D(Ot,ce,at,St,Ve,We,Me,Pe);j.bindFramebuffer(P.READ_FRAMEBUFFER,null),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Vn?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(Ot,ce,at,St,Ht,Me,Pe,Ee,Tt,ze,Ct.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Ot,ce,at,St,Ht,Me,Pe,Ee,Tt,Ct.data):P.texSubImage3D(Ot,ce,at,St,Ht,Me,Pe,Ee,Tt,ze,Ct):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ce,at,St,Me,Pe,Tt,ze,Ct.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ce,at,St,Ct.width,Ct.height,Tt,Ct.data):P.texSubImage2D(P.TEXTURE_2D,ce,at,St,Me,Pe,Tt,ze,Ct);P.pixelStorei(P.UNPACK_ROW_LENGTH,dt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,In),P.pixelStorei(P.UNPACK_SKIP_PIXELS,cr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Nn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,yo),ce===0&&N.generateMipmaps&&P.generateMipmap(Ot),j.unbindTexture()},this.initRenderTarget=function(w){ie.get(w).__webglFramebuffer===void 0&&fe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?fe.setTextureCube(w,0):w.isData3DTexture?fe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?fe.setTexture2DArray(w,0):fe.setTexture2D(w,0),j.unbindTexture()},this.resetState=function(){A=0,C=0,D=null,j.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const hn={spacing:120,height:10,speed:8},Wn={cruise:16,pump:23,thrust:1.5,turn:2.5,gravity:11.5,pop:5.2,spin:7.4,cross:.74,flip:5.6},os={distance:7.6,height:2.5,fov:60},Gt={size:1},Kt={dir:new R(0,1,0),color:new Xe(1,1,1)};function US({height:s,side:e,color:t}){const n=Mt.degToRad(s),i=Mt.degToRad(e);Kt.dir.set(Math.sin(i)*Math.cos(n),Math.sin(n),-Math.cos(i)*Math.cos(n)),Kt.color.setRGB(...t)}const ah=384,gt=5200,Ye=Mt.smoothstep,ic=(s,e,t)=>{const n=Math.sin(s*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)};function Gr(s,e,t,n){const i=Math.floor(s),r=Math.floor(e);let o=s-i,a=e-r;o=o*o*(3-2*o),a=a*a*(3-2*a);const c=l=>(l%t+t)%t;return(ic(c(i),r,n)*(1-o)+ic(c(i+1),r,n)*o)*(1-a)+(ic(c(i),r+1,n)*(1-o)+ic(c(i+1),r+1,n)*o)*a}const _i=(s,e,t,n)=>1-Math.abs(Gr(s,e,t,n)*2-1);function FS(s,e,t,n,i=5,r=2,o=.38){let a=0,c=1-o,l=1,u=s/gt*t,h=e/gt*t,f=t;for(let d=0;d<i;d++){const m=Math.pow(_i(u,h,f,n+d*7),r)*l;a+=m*c,l=Math.min(1,.35+m*1.3),c*=o,u*=2,h=h*2+3.7,f*=2}return a}function hs(s,e,t,n,i=.5){const r=.35*(gt/t)*(Gr(s/gt*t*2,e/gt*t*2,t*2,n+40)-.5);return Ye(pn(s+r,e,t,n,2),.18,.86)*(1-i+i*1.35*FS(s+r,e-r,t*2,n+60,5,1.2,.42))}function pn(s,e,t,n,i=4){let r=0,o=.5,a=0,c=s/gt*t,l=e/gt*t,u=t;for(let h=0;h<i;h++)r+=o*Gr(c,l,u,n+h*5),a+=o,o*=.5,c*=2,l=l*2+1.3,u*=2;return r/a}const bs=s=>()=>(s=s*16807%2147483647,s/2147483647),Lt=128,Ue=640,Uc=hn.spacing/2,Wi=[-Uc,-46,-33,-22,-13,-7,-4.8,-3.2,-1.9,-.8,.2,1.3,2.7,4.6,7.2,10.6,15.6,26,42,Uc],Go=[12,12,11,11,11,7,7,9,10,10,9,11,13,14,14,13,14,16,16],OS=[[-Uc,0],[-46,.25],[-32,1.6],[-19.5,4.4]],zS=[[26,0],[42,0],[Uc,0]],sc=[[0,[[-10,7.4],[-4.8,9.1],[-2.6,9.55],[-1,9.65],[.4,9.5],[1.5,9.15],[2.6,8.6],[3.7,7.85],[5,6.85],[6.8,5.35],[9.1,3.6],[12.2,1.85],[16.8,.6]],[0,0,0,0,0,0,0,.02,.04,.04,.02,0,0,0,0,0,0,0,0,0]],[.35,[[-9,7.8],[-3.7,9.65],[-1.9,10.05],[-.7,10.2],[.3,10.15],[.95,9.85],[1.22,9.3],[1.3,8.4],[1.6,7],[2.6,5],[4.7,2.85],[8.3,1.1],[14.4,.2]],[0,0,0,0,0,.03,.1,.2,.3,.3,.2,.1,.05,0,0,0,0,0,0,0]],[.5,[[-8.8,7.9],[-3.4,9.75],[-1.3,10.25],[.7,10.4],[2.5,10.1],[3.9,9.25],[3.3,9.1],[1.6,8.95],[.2,7.6],[0,5.2],[2,2.65],[6.2,.85],[13.4,.1]],[0,0,0,0,.02,.12,.3,.5,.72,1,.85,.32,.1,.03,0,0,0,0,0,0]],[.68,[[-8.6,7.9],[-3.1,9.8],[-.5,10.35],[2.7,10.3],[6.1,9.1],[8.7,6.1],[8,6.15],[4.7,8.45],[.5,8.2],[-1.3,5.2],[.5,2.15],[5.1,.55],[12.8,.02]],[0,0,0,0,.05,.2,.42,.58,.76,1,1,.42,.16,.05,0,0,.05,0,0,0]],[.82,[[-8.4,7.8],[-2.9,9.65],[-.1,10.1],[4.1,9.8],[8.7,7.2],[12.1,.5],[10.9,1.1],[6.6,7],[1.2,8.1],[-1.5,5],[.3,1.95],[4.9,.42],[13.6,.12]],[0,0,0,.05,.18,.36,.55,.68,.85,1,1,.5,.22,.1,.08,.2,1,.55,.1,0]],[.92,[[-9,7],[-3.8,8.7],[-.5,9.1],[4.5,8.5],[9.9,5.7],[14.1,.3],[12.6,.5],[7.6,4.3],[2.6,5.5],[-.1,3.6],[1.5,1.5],[6,.35],[15.2,.1]],[0,0,.1,.3,.6,.75,.9,1,1,1,1,1,1,.9,.9,1,1,.8,.3,0]],[1,[[-11,5],[-5.8,6.2],[-1.3,6.7],[4.2,6.4],[10.6,4.4],[15.6,.35],[14.2,.1],[9.2,.6],[5.2,.8],[3.2,.6],[4.6,.25],[8.2,.05],[16.2,0]],[0,.1,.3,.6,.9,1,1,1,1,1,1,1,1,1,1,1,1,.9,.4,0]]].map(([s,e,t])=>({b:s,pts:[...OS,...e,...zS],foam:t}));function Wo(s,e,t){const n=s.length;if(t<=s[0])return e[0];if(t>=s[n-1])return e[n-1];let i=0;for(;t>s[i+1];)i++;const r=s[i+1]-s[i],o=(t-s[i])/r,a=u=>{const h=Math.max(0,u-1),f=Math.min(n-1,u+1);return(e[f]-e[h])/(s[f]-s[h])},c=o*o,l=c*o;return(2*l-3*c+1)*e[i]+(l-2*c+o)*r*a(i)+(-2*l+3*c)*e[i+1]+(l-c)*r*a(i+1)}function BS(s,e,t,n,i,r){const o=(h,f)=>Math.max(1e-4,Math.sqrt(Math.hypot(h[0]-f[0],h[1]-f[1]))),a=o(s,e),c=a+o(e,t),l=c+o(t,n),u=a+(c-a)*i;for(let h=0;h<2;h++){const f=((a-u)*s[h]+u*e[h])/a,d=((c-u)*e[h]+(u-a)*t[h])/(c-a),m=((l-u)*t[h]+(u-c)*n[h])/(l-c),v=((c-u)*f+u*d)/c,g=((l-u)*d+(u-a)*m)/(l-a);r[h]=((c-u)*v+(u-a)*g)/(c-a)}}const kS=Go.reduce((s,e)=>s+e,0),Yh=[];for(let s=0;s<Ue;s++){let e=s/(Ue-1)*kS,t=0;for(;t<Go.length-1&&e>Go[t];)e-=Go[t++];Yh.push([t,Math.min(1,e/Go[t])])}const C0=Wi.map((s,e)=>e),An=Float32Array.from(Yh,([s,e])=>{const t=Wi[s]+(Wi[s+1]-Wi[s])*e,n=Wo(C0,Wi,s+e);return Math.min(Wi[s+1],Math.max(Wi[s],.35*t+.65*n))}),Gd=hn.height/10,nn=new Float32Array(Lt*Ue),an=new Float32Array(Lt*Ue),jh=new Float32Array(Lt*Ue),tr=new Float32Array(Lt*Ue),$h=new Float32Array(Lt*Ue),Xo=new Float32Array(Lt*Ue),gs=new Float32Array(Lt*Ue),vs=new Float32Array(Lt*Ue),P0=new Float32Array(Lt*Ue),pa=16,ma=Math.ceil((Ue-1)/pa),qo=new Float64Array(Lt*ma*4);function VS(){for(let s=0;s<Lt;s++)for(let e=0;e<ma;e++){let t=1/0,n=-1/0,i=1/0,r=-1/0;for(let o=e*pa;o<=Math.min(Ue-1,(e+1)*pa);o++){const a=nn[s*Ue+o],c=an[s*Ue+o];a<t&&(t=a),a>n&&(n=a),c<i&&(i=c),c>r&&(r=c)}qo.set([(t+n)/2,(i+r)/2,(n-t)/2+1e-6,(r-i)/2+1e-6],(s*ma+e)*4)}}function ch(s,e,t,n,i,r,o,a=!1){o.length=0;const c=s*Ue,l=Math.abs(n),u=Math.abs(i);for(let h=0,f=s*ma*4;h<ma;h++,f+=4){if(Math.abs((qo[f]-e)*i-(qo[f+1]-t)*n)>qo[f+2]*u+qo[f+3]*l)continue;const d=c+h*pa,m=Math.min(c+Ue-1,d+pa);let v=(nn[d]-e)*i-(an[d]-t)*n;for(let g=d+1;g<=m;g++){const p=(nn[g]-e)*i-(an[g]-t)*n;if(p>0!=v>0){const y=v/(v-p),_=nn[g-1]+(nn[g]-nn[g-1])*y-e,x=an[g-1]+(an[g]-an[g-1])*y-t,T=_*n+x*i;if(T>0&&T<r&&(o.push(T),a))return o}v=p}}return o.length>1?o.sort((h,f)=>h-f):o}function HS(){const s=new Float32Array(Ue);for(let e=0;e<Lt;e++){const t=e*Ue;let n=0;for(let i=0;i<Ue;i++)s[i]=Math.exp(-.6*tr[t+i]),an[t+i]>an[t+n]&&(n=i);for(let i=n;i<Ue;i++){const r=nn[t+i],o=.45*(r-nn[t+n]-8);if(o<=0||an[t+i]>2.5)continue;let a=0,c=0;for(const l of[-1,1])for(let u=i+(l>0?1:0);u>n&&u<Ue-1;u+=l){const h=Math.abs(nn[t+u]-r)/o;if(h>=1)break;const f=(1-h*h)*Math.abs(nn[t+u+1]-nn[t+u-1]);a+=s[u]*f,c+=f}c>0&&(tr[t+i]=Math.min(40,-Math.log(Math.max(1e-9,a/c))/.6))}}}function GS(){const s=sc.map(n=>n.b),e=[0,0];for(let n=0;n<Lt;n++){const i=n/(Lt-1),r=n*Ue,o=Wi.map((c,l)=>[Wo(s,sc.map(u=>u.pts[l][0]),i)*(l>3&&l<17?Gd:1),Wo(s,sc.map(u=>u.pts[l][1]),i)*Gd]),a=Wi.map((c,l)=>Wo(s,sc.map(u=>u.foam[l]),i));for(let c=0;c<Ue;c++){const[l,u]=Yh[c],h=o[l],f=o[l+1],d=o[l-1]||[2*h[0]-f[0],h[1]],m=o[l+2]||[2*f[0]-h[0],f[1]];BS(d,h,f,m,u,e),nn[r+c]=e[0],an[r+c]=e[1],$h[r+c]=Math.min(1,Math.max(0,Wo(C0,a,l+u)))}for(const c of[0,Ue-1])nn[r+c]=An[c],an[r+c]=0;for(let c=0;c<Ue;c++){const l=r+Math.max(0,c-1),u=r+Math.min(Ue-1,c+1),h=nn[u]-nn[l],f=an[u]-an[l],d=Math.hypot(h,f)||1;gs[r+c]=-f/d,vs[r+c]=h/d,jh[r+c]=nn[r+c]-An[c]}}VS();const t=[];for(let n=0;n<Lt;n++)for(let i=0;i<Ue;i++){const r=n*Ue+i,o=nn[r]+gs[r]*.03,a=an[r]+vs[r]*.03;ch(n,nn[r]-gs[r]*.03,an[r]-vs[r]*.03,-gs[r],-vs[r],30,t),P0[r]=t.length?t[0]:30;let c=0,l=0;if(i%2===0||i===Ue-1){for(let u=0;u<12;u++){const h=(u+.5)/12*Math.PI,f=Math.cos(h),d=Math.sin(h),m=Math.max(0,f*gs[r]+d*vs[r])+.05;l+=m,ch(n,o,a,f,d,60,t,!0).length||(c+=m)}Xo[r]=c/l}}for(let n=0;n<Lt;n++)for(let i=1;i<Ue-1;i+=2){const r=n*Ue+i;Xo[r]=(Xo[r-1]+Xo[r+1])/2}}GS();function L0(s){const e=new Float32Array(Lt*Ue*4);for(let n=0;n<Lt*Ue;n++)for(let i=0;i<4;i++)e[n*4+i]=s[i][n];const t=new Kc(e,Ue,Lt,Dn,Ln);return t.minFilter=t.magFilter=vn,t.needsUpdate=!0,t}const Fc=L0([jh,an,tr,Xo]),D0=L0([$h,gs,vs,P0]);function WS(s){if(!s.extensions.has("OES_texture_float_linear"))for(const e of[Fc,D0])e.image.data=Uint16Array.from(e.image.data,e0.toHalfFloat),e.type=Li,e.needsUpdate=!0}function XS(){const s=Math.hypot(Kt.dir.z,Kt.dir.y),e=Kt.dir.z/s,t=Kt.dir.y/s,n=[];for(let o=0;o<Lt;o++)for(let a=0;a<Ue;a++){const c=o*Ue+a;ch(o,nn[c]+gs[c]*.03,an[c]+vs[c]*.03,e,t,90,n);let l=0;for(let u=0;u+1<n.length;u+=2)l+=n[u+1]-n[u];n.length%2&&(l+=30),tr[c]=Math.min(l,40)}HS();const{data:i}=Fc.image,r=i instanceof Uint16Array;for(let o=0;o<Lt*Ue;o++)i[o*4+2]=r?e0.toHalfFloat(tr[o]):tr[o];Fc.needsUpdate=!0}const js=hn.spacing,zr=[[.35,.94,.16,.3],[-.55,.83,.23,.22],[.85,.53,.31,.15],[-.92,.39,.42,.1],[.15,.99,.56,.075],[.65,-.76,.78,.05],[-.4,-.92,1.05,.034]].map(([s,e,t,n])=>({x:s,z:e,k:t,kx:s*t,kz:e*t,base:n,amp:n,omega:Math.sqrt(9.81*t)*.8,phase:0})),Xn=(s,e,t)=>s+(e-s)*t,rc=Mt.clamp,Co=Mt.smoothstep,Po=s=>{const e=Math.sin(s*127.1+311.7)*43758.5453;return e-Math.floor(e)},qS=Math.PI*2,Wd=75;class YS{constructor(){this.list=new Map,this.calm=this.size=1,this.shoulder=.33,this.boost={x:0,k:0,amount:0},this.peak=null,this.focusZ=0,this.loom=.5,this.uniforms={uAtlas0:{value:Fc},uAtlas1:{value:D0},uChopK:{value:zr.map(e=>new lt(e.kx,e.kz,e.amp,0))},uTime:{value:0},uFlow:{value:0},uSize:{value:1},uShoulder:{value:.33}},this.setTime(0)}tune({swell:e,shoulder:t,chop:n,fine:i=1,loom:r=.5}){this.loom=r,this.calm=this.size=e[0],this.uniforms.uShoulder.value=this.shoulder=t,zr.forEach((o,a)=>{const c=o.k*i;Object.assign(o,{amp:o.base*n/i,kx:o.x*c,kz:o.z*c,omega:Math.sqrt(9.81*c)*.8}),this.uniforms.uChopK.value[a].set(o.kx,o.kz,o.amp,o.phase)})}setTime(e){this.time=e,this.flow=hn.speed*e%ah;const t=this.uniforms;t.uTime.value=e,t.uFlow.value=this.flow,t.uSize.value=this.size,zr.forEach((n,i)=>{n.phase=(n.kz*hn.speed+n.omega)*e%qS,t.uChopK.value[i].w=n.phase})}grow(e){return 1+(this.size-1)*(1-(e/(js/2))**2)**2}reach(e){return e*this.grow(e)}wave(e){let t=this.list.get(e);if(!t){const n=Po(e)*40;t={k:e,zc:-e*js,seed:n,amp:.2,left:-115+(Po(e+9)-.5)*50,right:115+(Po(e+5)-.5)*50,vLeft:0,vRight:0,fresh:!0},this.list.set(e,t)}return t}open(e,t){const n=this.wave(e);n.left=t-118-Po(e+9)*40,n.right=t+118+Po(e+5)*40,n.fresh=!1}indexAt(e){return Math.round(-e/js)}update(e,t){this.setTime(this.time+e),this.focusZ=Xn(this.focusZ,t.pos.z,1-Math.exp(-e*2));const n=this.indexAt(t.pos.z),i=this.peak===null?t.pos.x:rc(this.peak,t.pos.x-Wd,t.pos.x+Wd);for(const o of this.list.keys())Math.abs(o-n)>8&&this.list.delete(o);for(let o=n-2;o<=n+5;o++){const a=this.wave(o),c=t.pos.x;(a.fresh||o>n+1)&&this.open(o,i);const l=a.zc-this.focusZ,u=1-.78*Co(l,34,92),h=1-(1-this.loom)*Co(-l,95,330);if(a.amp=u*h,o!==n&&o!==n+1)continue;const f=t.grounded&&t.height>1.2,d=(g,p)=>g<34&&p<-4?-9:g>62?9:f&&p>3?10.5:g>40?3:.8;let m=d(c-a.left,t.vel.x),v=d(a.right-c,-t.vel.x);a.right-a.left<135&&(c-a.left>a.right-c?m=-9:v=-9),a.vLeft=Xn(a.vLeft,m,1-Math.exp(-e*1.2)),a.vRight=Xn(a.vRight,v,1-Math.exp(-e*1.2)),a.left+=a.vLeft*e,a.right-=a.vRight*e,c-a.left>190&&(a.left=c-190),a.right-c>190&&(a.right=c+190)}const r=t.grounded&&t.vel.z<-2?.1:.03;this.boost.amount=Xn(this.boost.amount,r,1-Math.exp(-e*1.6)),this.boost.x=Xn(this.boost.x,t.pos.x+t.vel.x*.5,1-Math.exp(-e*3))}stage(e,t,n){const i=Math.min(e-t.left,t.right-e),r=(e-this.boost.x)/24,o=this.shoulder+.045*Math.sin(e*.045+t.seed)+.025*Math.sin(e*.11+t.seed*2.3+this.time*.2)+this.boost.amount*Math.exp(-r*r);return n.b=i>0?o+(.62-o)*Math.exp(-i/20):.62+.38*(1-Math.exp(i/28)),n.d=i,n.a=t.amp*(1+.07*Math.sin(e*.031+t.seed*1.7)+.05*Math.sin(e*.073+t.seed))*Xn(.45,1,Math.exp(Math.min(0,i+40)/95)),n.zo=2.6*Math.sin(e*.017+t.seed)+1.1*Math.sin(e*.041+t.seed*3),n}point(e,t,n,i){const r=this.wave(n),o=this.stage(e,r,jS),a=rc(o.b,0,1)*(Lt-1),c=Math.min(Lt-2,Math.floor(a)),l=a-c;t=rc(t,0,Ue-1);const u=Math.min(Ue-2,Math.floor(t)),h=t-u,f=c*Ue+u,d=f+Ue,m=S=>Xn(Xn(S[f],S[f+1],h),Xn(S[d],S[d+1],h),l),v=Xn(An[u],An[u+1],h),g=this.grow(v),p=o.a*g,y=Math.min(p,1);let _=m(gs)*y,x=Xn(1,m(vs),y);const T=Math.hypot(_,x)||1;_/=T,x/=T;const A=r.zc+v*g;let C=0;for(const S of zr)C+=S.amp*Math.sin(S.kx*e+S.kz*A+S.phase);C*=(.3+.7*x*x)*(1+1.6*Co(o.b,.85,1));const D=(1-(v/(js/2))**2)**2;i.x=e;const b=Co(o.b,.86,1)*Math.min(1,p)*x*(.9+.55*Math.sin(e*.52+v*.31+this.time*2.1)+.45*Math.sin(e*.23-v*.55-this.time*1.4))*(1-Co(Math.abs(v-1),8,22));return i.y=p*m(an)+C*x+b,i.z=A+p*m(jh)+o.zo*D+C*_,i.foam=m($h)*Math.min(1,p*1.4),i.sun=m(tr)*p/Math.sqrt(this.size),i.b=o.b,i.a=p,i.d=o.d,i}frame(e,t,n,i){return this.point(e,t,n,i.p),this.point(e+.4,t,n,Qt),this.point(e-.4,t,n,Us),i.tx.set(Qt.x-Us.x,Qt.y-Us.y,Qt.z-Us.z).normalize(),this.point(e,t+2,n,Qt),this.point(e,t-2,n,Us),i.ts.set(0,Qt.y-Us.y,Qt.z-Us.z).normalize(),i.n.crossVectors(i.ts,i.tx).normalize(),i.ts.crossVectors(i.tx,i.n).normalize(),i}nearest(e,t,n,i,r,o=60){const a=u=>(this.point(e,u,i,Qt),(Qt.z-t)**2+(Qt.y-n)**2);let c=rc(r,0,Ue-1),l=a(c);for(const u of[8,3,1,.35,.1])for(let h=0;h<o;h++){const f=a(c-u),d=a(c+u);if(f<l&&f<=d&&c-u>=0)c-=u,l=f;else if(d<l&&c+u<=Ue-1)c+=u,l=d;else break}return c}heights(e,t,n=[]){n.length=0;const i=this.indexAt(t);for(let r=i-1;r<=i+1;r++){if(Math.abs(t+r*js)>js/2+16)continue;this.point(e,0,r,Qt);let o=Qt.z,a=Qt.y;for(let c=4;c<=Ue-1+3;c+=4){const l=Math.min(c,Ue-1);if(this.point(e,l,r,Qt),o<=t!=Qt.z<=t){const u=(t-o)/(Qt.z-o);n.push({y:Xn(a,Qt.y,u),c:l-4+4*u,k:r})}o=Qt.z,a=Qt.y}}return n.sort((r,o)=>r.y-o.y)}}const jS={},Qt={},Us={},Kh=()=>({p:{},tx:new R,ts:new R,n:new R}),$S=`
uniform sampler2D uAtlas0, uAtlas1;
uniform vec4 uChopK[${zr.length}];
uniform vec4 uWave;   // tube gauche, tube droit, amplitude, graine
uniform vec3 uBoost;  // x, intensité, -
uniform float uZc, uTime, uFlow, uSize, uShoulder;
struct Stage { float b, a, d, zo, z0; }; // z0 : position de l'eau au repos, agrandissement compris
Stage waveStage(float x) {
  Stage s; float seed = uWave.w;
  s.d = min(x - uWave.x, uWave.y - x);
  float g = (x - uBoost.x) / 24.0;
  float base = uShoulder + 0.045 * sin(x * 0.045 + seed) + 0.025 * sin(x * 0.11 + seed * 2.3 + uTime * 0.2)
    + uBoost.y * exp(-g * g);
  s.b = s.d > 0.0 ? base + (0.62 - base) * exp(-s.d / 20.0) : 0.62 + 0.38 * (1.0 - exp(s.d / 28.0));
  s.a = uWave.z * (1.0 + 0.07 * sin(x * 0.031 + seed * 1.7) + 0.05 * sin(x * 0.073 + seed))
    * mix(0.45, 1.0, exp(min(0.0, s.d + 40.0) / 95.0));
  s.zo = 2.6 * sin(x * 0.017 + seed) + 1.1 * sin(x * 0.041 + seed * 3.0);
  return s;
}
float chopAt(float x, float z, float dist) {
  float h = 0.0;
  for (int i = 0; i < ${zr.length}; i++) {
    vec4 k = uChopK[i];
    h += k.z * sin(k.x * x + k.y * z + k.w) * exp(-dist * length(k.xy) * 0.0016);
  }
  return h;
}
vec2 atlasUv(float tau, float b) {
  return vec2((tau * ${(Ue-1).toFixed(1)} + 0.5) / ${Ue.toFixed(1)}, (clamp(b, 0.0, 1.0) * ${(Lt-1).toFixed(1)} + 0.5) / ${Lt.toFixed(1)});
}
vec3 wavePoint(float x, float s, float tau, float dist, out Stage st, out vec4 shape, out vec4 surf) {
  st = waveStage(x);
  float q = s / ${(js/2).toFixed(1)}, win = (1.0 - q * q) * (1.0 - q * q), size = 1.0 + (uSize - 1.0) * win;
  st.a *= size; st.z0 = uZc + s * size;
  vec2 uv = atlasUv(tau, st.b);
  shape = textureLod(uAtlas0, uv, 0.0); surf = textureLod(uAtlas1, uv, 0.0);
  vec2 n = normalize(mix(vec2(0.0, 1.0), surf.yz, min(st.a, 1.0)));
  float chop = chopAt(x, st.z0, dist) * (0.3 + 0.7 * n.y * n.y) * (1.0 + 1.6 * smoothstep(0.85, 1.0, st.b));
  float lump = smoothstep(0.86, 1.0, st.b) * min(1.0, st.a) * n.y * (0.9 + 0.55 * sin(x * 0.52 + s * 0.31 + uTime * 2.1) + 0.45 * sin(x * 0.23 - s * 0.55 - uTime * 1.4)) * (1.0 - smoothstep(8.0, 22.0, abs(s - 1.0)));
  return vec3(x, st.a * shape.y + chop * n.y + lump, st.z0 + st.a * shape.x + st.zo * win + chop * n.x);
}
`,I0=s=>"u"+s[0].toUpperCase()+s.slice(1),xo=(...s)=>Object.fromEntries(s.map(e=>[I0(e),{value:new R}]));function Wr(s,e){for(const[t,n]of Object.entries(e)){const i=s[I0(t)];Array.isArray(n)?i.value.fromArray(n):i.value=n}}function Zh(s){return()=>(s=s*1664525+1013904223>>>0,s/4294967296)}function Jh(s,e,t=8){const n=new Kc(s,e,e,Dn,di);return n.wrapS=n.wrapT=Ji,n.minFilter=li,n.magFilter=vn,n.generateMipmaps=!0,n.anisotropy=t,n.needsUpdate=!0,n}function KS(s=512){const e=Zh(7),t=new Float32Array(s*s),n=Array.from({length:s},(c,l)=>1-2*Math.pow(Math.abs(Math.fround(Math.sin(l/s*Math.PI*2))*.5+.5),.72));for(let c=0;c<90;c++){const l=2+Math.pow(e(),1.6)*34,u=(e()-.5)*2.5,h=Math.round(Math.sin(u)*l),f=Math.round(Math.cos(u)*l)||1,d=1/Math.pow(Math.hypot(h,f),1.25),m=Math.floor(e()*s),v=n.map(p=>d*p),g=(h%s+s)%s;for(let p=0;p<s;p++){let y=((f*p+m)%s+s)%s;for(let _=p*s,x=_+s;_<x;_++)t[_]+=v[y],y+=g,y>=s&&(y-=s)}}let i=1e9,r=-1e9;for(const c of t)i=Math.min(i,c),r=Math.max(r,c);const o=new Uint8Array(s*s*4),a=(c,l)=>t[(l+s)%s*s+(c+s)%s];for(let c=0;c<s;c++)for(let l=0;l<s;l++){const u=(c*s+l)*4;o[u]=128+Mt.clamp((a(l+1,c)-a(l-1,c))*330,-127,127),o[u+1]=128+Mt.clamp((a(l,c+1)-a(l,c-1))*330,-127,127),o[u+2]=(a(l,c)-i)/(r-i)*255,o[u+3]=255}return Jh(o,s,16)}function Yl(s,e,t){const n=Zh(t),i=[],r=[];for(let a=0;a<e*e;a++)i.push(n()),r.push(n());const o=new Float32Array(s*s);for(let a=0;a<s;a++)for(let c=0;c<s;c++){const l=c/s*e,u=a/s*e,h=Math.floor(l),f=Math.floor(u);let d=81,m=81;for(let v=-1;v<=1;v++)for(let g=-1;g<=1;g++){const p=(h+g+e)%e,y=(f+v+e)%e,_=y*e+p,x=h+g+i[_]-l,T=f+v+r[_]-u,A=x*x+T*T;A<d?(m=d,d=A):A<m&&(m=A)}o[a*s+c]=Math.sqrt(m)-Math.sqrt(d)}return o}function lh(s,e,t,n){const i=new Float32Array(s*s);let r=0;for(let o=0;o<t;o++){const a=e<<o,c=Zh(n+o),l=Float32Array.from({length:a*a},c),u=.5**o;r+=u;for(let h=0;h<s;h++)for(let f=0;f<s;f++){const d=f/s*a,m=h/s*a,v=Math.floor(d),g=Math.floor(m);let p=d-v,y=m-g;p=p*p*(3-2*p),y=y*y*(3-2*y);const _=(v+1)%a,x=(g+1)%a;i[h*s+f]+=u*((l[g*a+v]*(1-p)+l[g*a+_]*p)*(1-y)+(l[x*a+v]*(1-p)+l[x*a+_]*p)*y)}}for(let o=0;o<i.length;o++)i[o]/=r;return i}function jl(s){const e=new Float32Array(1024),t=n=>Math.min(1023,Math.max(0,Math.floor(n*1023)));for(const n of s)e[t(n)]++;for(let n=1;n<1024;n++)e[n]+=e[n-1];return s.map(n=>e[t(n)]/s.length)}let ZS;const N0=()=>ZS??=JS();function JS(s=512){const e=Yl(s,9,3),t=Yl(s,21,5),n=Yl(s,60,8),i=jl(lh(s,4,6,11)),r=jl(lh(s,8,5,23)),o=new Uint8Array(s*s*4),a=new Float32Array(s*s);for(let c=0;c<s;c++)for(let l=0;l<s;l++){const u=c*s+l,h=(c+Math.floor(i[u]*70))%s*s+(l+Math.floor(r[u]*70))%s;a[u]=((1-Math.min(1,e[h]*1.7))*.55+(1-Math.min(1,t[h]*1.6))*.45)*.68+i[u]*.32,o[u*4+1]=255*i[u],o[u*4+2]=255*(1-Math.min(1,n[u]*1.5)),o[u*4+3]=255*r[u]}return jl(a).forEach((c,l)=>{o[l*4]=255*c}),Jh(o,s,16)}function QS(s=512){const e=lh(s,6,6,41),t=new Uint8Array(s*s*4),n=s/2,i=new Float32Array(s*s);for(let o=0;o<s;o++)for(let a=0;a<s;a++){const c=a%n/n*2-1,l=o%n/n*2-1,u=Math.hypot(c,l),h=Mt.clamp(1-u,0,1);i[o*s+a]=Mt.smoothstep(h*1.25+(e[o*s+a]-.5)*1.5*Math.min(1,h*4),.1,.95)}for(let o=0;o<s;o++)for(let a=0;a<s;a++){const c=o*s+a,l=(u,h)=>i[Math.min(s-1,Math.max(0,h))*s+Math.min(s-1,Math.max(0,u))];t[c*4]=128+Mt.clamp((l(a-3,o)-l(a+3,o))*420,-127,127),t[c*4+1]=128+Mt.clamp((l(a,o-3)-l(a,o+3))*420,-127,127),t[c*4+3]=i[c]*255}const r=Jh(t,s,1);return r.wrapS=r.wrapT=Yi,r}const U0=`
uniform sampler2D uNoise; uniform float uAurora;
vec3 aurora(vec3 d, float t, float jitter) {
  if (d.y < 0.015) return vec3(0.0);
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${Zt?14:26}; i++) {
    float h = (float(i) + jitter) / ${Zt?"14.0":"26.0"}; vec2 p = d.xz / (d.y + 0.16) * (1.0 + h * 0.55);
    vec2 w = texture2D(uNoise, p * 0.045 + vec2(0.13, t * 0.0012)).ga - 0.5;
    vec2 q = p * vec2(0.050, 0.150) + w * vec2(0.10, 0.22) + vec2(t * 0.0018, 0.37);
    float n = texture2D(uNoise, q).g, line = pow(1.0 - abs(n * 2.0 - 1.0), 5.0);
    float rays = 0.35 + 1.1 * texture2D(uNoise, vec2(q.x * 9.0 + w.y, q.y * 1.3 + t * 0.003)).a;
    float patch_ = smoothstep(0.15, 0.55, texture2D(uNoise, p * 0.030 + vec2(t * 0.0009, 0.71)).a);
    sum += mix(vec3(0.04, 1.0, 0.40), vec3(0.55, 0.13, 0.95), smoothstep(0.18, 0.95, h)) * line * rays * patch_ * exp(-h * 2.4) * smoothstep(0.0, 0.07, h);
  }
  sum *= uAurora / ${Zt?"14.0":"26.0"} * smoothstep(0.015, 0.16, d.y); return sum / (1.0 + 0.75 * sum.g); // jamais brûlée
}`,eb=`
precision highp float;
varying vec3 vDir;
uniform vec3 uSunDir, uSunCol, uZenith, uMid, uRim, uGlow, uHalo, uShadeLow, uShadeHigh, uVeilTint, uSea; uniform vec2 uCover; uniform float uRimShare, uGlowShare, uGlowFall, uVeil, uStars, uCloudSize, uUnder;
${U0}
float hash(vec3 p) { p = fract(p * 0.3183099 + vec3(0.1, 0.27, 0.43)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
// Bosses arrondies façon chou-fleur
float billow(vec3 p, int oct) {
  float s = 0.0, a = 0.5, n = 0.0;
  for (int i = 0; i < 6; i++) { if (i >= oct) break; s += a * (1.0 - abs(noise(p) * 2.0 - 1.0)); n += a; a *= 0.5; p = p * 2.07 + 11.3; }
  return s / n;
}
const float BASE = 0.85;  // km
// Nuages posés un par un dans des cases : silhouettes nettes, base plate, sommet en dôme.
float clouds(vec3 p, int oct) {
  if (p.y < BASE - 0.12 || p.y > 5.2) return 0.0;
  vec2 cell = floor(p.xz / 4.2); float body = -1.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 c = cell + vec2(float(i), float(j));
    float r = hash2(c + 3.7), keep = hash2(c * 1.7 + 9.1);
    float far = smoothstep(9.0, 26.0, length((c + 0.5) * 4.2));
    if (keep > mix(uCover.x, uCover.y, far)) continue;
    vec2 o = (c + 0.25 + 0.5 * vec2(hash2(c + 21.0), hash2(c + 47.0))) * 4.2;
    float w = mix(0.45, 0.95, r) * mix(1.0, 1.7, far) * uCloudSize, h = mix(0.38, 0.72, r) * mix(1.0, 3.0, far * hash2(c + 5.0));
    vec3 q = vec3(p.xz - o, p.y - BASE).xzy; q.xz *= mat2(0.8, 0.6, -0.6, 0.8);
    q.x *= 0.62; float up = max(q.y, 0.0) / h, low = min(q.y, 0.0) * 9.0;
    float d = 1.0 - length(vec3(q.x / w, up + low, q.z / w));
    body = max(body, d);
  }
  if (body < -0.45) return 0.0;
  float n = billow(p * vec3(1.9, 2.1, 1.9) + 3.0, oct);
  return clamp((body + (n - 0.60) * 1.15) * 7.0, 0.0, 1.0);
}
vec3 atmosphere(vec3 d) {
  float y = max(d.y, 0.0), mu = max(dot(d, uSunDir), 0.0);
  vec3 c = mix(uMid, uZenith, 1.0 - exp(-y * 3.6));
  c = mix(c, uRim, exp(-y * 13.0) * uRimShare);
  float side = pow(max(dot(normalize(vec3(d.x, 0.001, d.z)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))) * 0.5 + 0.5, 0.0), 3.0);
  c = mix(c, uGlow, side * exp(-y * uGlowFall) * uGlowShare);
  c += uHalo * (0.10 * pow(mu, 6.0) + 0.36 * pow(mu, 40.0) + 1.1 * pow(mu, 300.0));
  return c;
}
void main() {
  vec3 d = normalize(vDir), col = atmosphere(vec3(d.x, abs(d.y), d.z));
  if (uStars > 0.0 && d.y > 0.0) { // une étoile par case, plus rare et plus pâle près de l'horizon
    vec3 g = d * 150.0, id = floor(g); float s = hash(id), far = length(fract(g) - 0.5 - 0.3 * (vec3(hash(id + 7.0), hash(id + 13.0), hash(id + 29.0)) - 0.5));
    col += uStars * mix(vec3(0.7, 0.82, 1.0), vec3(1.0, 0.86, 0.7), hash(id + 3.0)) * smoothstep(0.985, 1.0, s) * smoothstep(0.30, 0.05, far) * (0.4 + 3.0 * pow(hash(id + 17.0), 6.0)) * smoothstep(0.02, 0.3, d.y);
  }
  if (uAurora > 0.0) col += aurora(d, 0.0, 0.5);
  // Cirrus : voiles étirés, très hauts
  if (d.y > 0.03) {
    vec2 p = d.xz / (d.y + 0.12) * 1.1; p = mat2(0.86, 0.5, -0.5, 0.86) * p; 
    float w = noise(vec3(p * 1.4, 2.0));
    float s = noise(vec3(p.x * 1.1 + w, p.y * 5.0 + w * 2.2, 5.0)) * 0.55 + noise(vec3(p.x * 2.6 + w, p.y * 13.0 + w * 4.0, 7.0)) * 0.30 + noise(vec3(p.x * 5.0, p.y * 30.0, 8.0)) * 0.15;
    float m = smoothstep(0.38, 0.85, s) * smoothstep(0.45, 0.80, noise(vec3(p * 0.8, 9.0))) * smoothstep(0.03, 0.25, d.y);
    col = mix(col, uVeilTint + uSunCol * 0.8 * pow(max(dot(d, uSunDir), 0.0), 8.0), m * uVeil);
  }
  float clear = 1.0; // part du ciel lointain que les nuages laissent voir : l'aurore animée reste derrière eux
  if (d.y > 0.008) {
    float t0 = (BASE - 0.12) / d.y, t1 = min(4.4 / d.y, 60.0);
    if (t0 < 60.0) {
      const int N = 220; float dt = (t1 - t0) / float(N), t = t0 + dt * hash2(gl_FragCoord.xy), tr = 1.0; vec3 sum = vec3(0.0); float where = 0.0;
      float mu = dot(d, uSunDir), glow = 0.55 + 1.6 * pow(max(mu, 0.0), 7.0);
      for (int i = 0; i < N; i++) {
        vec3 p = d * t; float dens = clouds(p, 5);
        if (dens > 0.01) {
          float shade = 0.0, st = 0.055; vec3 q = p;
          for (int k = 0; k < 5; k++) { q += uSunDir * st; shade += clouds(q, 3) * st; st *= 1.6; }
          float beer = exp(-shade * 4.6), powder = 1.0 - exp(-shade * 7.0 - 0.35);
          float hgt = clamp((p.y - BASE) / 1.3, 0.0, 1.0);
          vec3 lit = uSunCol * (beer * 1.5 + uUnder * exp(-shade * 0.8)) * mix(1.0, powder, 0.35) * glow;
          vec3 amb = mix(uShadeLow, uShadeHigh, hgt);
          float a = 1.0 - exp(-dens * dt * 16.0);
          sum += tr * a * (lit + amb * 0.72); where += tr * a * t; tr *= 1.0 - a;
          if (tr < 0.02) break;
        }
        t += dt;
      }
      float cover = 1.0 - tr; clear = tr;
      if (cover > 0.001) {
        float haze = 1.0 - exp(-max(where / cover - 3.0, 0.0) * 0.036);
        vec3 cl = mix(sum / cover, col * 1.02, haze);
        col = mix(col, cl, cover * smoothstep(0.008, 0.03, d.y));
      }
    }
  }
  if (d.y < 0.0) col = mix(col, uSea, smoothstep(0.0, -0.25, d.y));
  gl_FragColor = vec4(col, clear);
}`,tb="varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";class nb{constructor(e,t=1536){this.renderer=e,this.target=new o0(t,{type:Li,generateMipmaps:!0,minFilter:li,magFilter:vn}),this.texture=this.target.texture;const n={uSunDir:{value:Kt.dir},uSunCol:{value:Kt.color}},i={uNoise:{value:N0()},uAurora:{value:0}};this.uniforms={...n,...i,...xo("zenith","mid","rim","glow","halo","shadeLow","shadeHigh","veilTint","sea"),uCover:{value:new ue},uUnder:{value:.22},uRimShare:{value:0},uGlowShare:{value:0},uGlowFall:{value:0},uVeil:{value:0},uStars:{value:0},uCloudSize:{value:1}},this.scene=new ar,this.scene.add(new pt(new Ii(10,10,10),new kt({vertexShader:tb,fragmentShader:eb,side:_n,depthWrite:!1,uniforms:this.uniforms}))),this.cube=new s0(.1,100,this.target),this.dome=new pt(new er(9e3,48,24),new kt({side:_n,depthWrite:!1,fog:!1,uniforms:{uSky:{value:this.texture},uTime:{value:0},uDisc:{value:26},...n,...i},vertexShader:"varying vec3 vDir; void main() { vDir = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww * vec4(1.0, 1.0, 0.99999, 1.0); }",fragmentShader:`varying vec3 vDir; uniform samplerCube uSky; uniform vec3 uSunDir, uSunCol; uniform float uTime, uDisc;
        ${U0}
        void main() { vec3 d = normalize(vDir); vec4 sky = textureLod(uSky, d, 0.0); vec3 c = sky.rgb;
          if (uAurora > 0.0) c = max(c + (aurora(d, uTime, 0.5) - aurora(d, 0.0, 0.5)) * sky.a, 0.0);
          float mu = dot(d, uSunDir); c += uSunCol * uDisc * smoothstep(0.99962, 0.99982, mu) * smoothstep(-0.01, 0.01, d.y);
          gl_FragColor = vec4(c, 1.0); }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=10}bake({disc:e=26,...t}){Wr(this.uniforms,t),this.dome.material.uniforms.uDisc.value=e,this.cube.update(this.renderer,this.scene);const n=new rh(this.renderer);this.lit=n.fromCubemap(this.texture,this.lit),this.environment=this.lit.texture,n.dispose()}}const Qh=128,Xd=`
precision highp float;
#ifndef FAR
${$S}
attribute vec4 grid; // x relatif, z au repos, colonne, z au repos de la colonne suivante
uniform float uGridX, uDTau;
#else
uniform float uFlow;
#endif
varying vec3 vW, vN; varying vec2 vM; varying vec4 vShape, vSurf; varying vec3 vStage; varying float vCrest;
void main() {
#ifndef FAR
  float x = uGridX + grid.x, dist = distance(vec3(x, 0.0, uZc + grid.y), cameraPosition);
  Stage st, s2; vec4 sh, su, sh2, su2;
  vec3 p = wavePoint(x, grid.y, grid.z, dist, st, sh, su);
  float e = 0.35 + dist * 0.004;
  vec3 px = wavePoint(x + e, grid.y, grid.z, dist, s2, sh2, su2);
  vec3 pt = wavePoint(x, grid.w, grid.z + uDTau, dist, s2, sh2, su2);
  vN = normalize(cross(pt - p, px - p));
  vW = p; vM = vec2(x, st.z0 + uFlow);
  vShape = vec4(sh.xy, sh.z * st.a / sqrt(uSize), mix(1.0, sh.w, min(st.a, 1.0))); // racine : une vague double ne doit pas virer au noir
  vSurf = vec4(su.x * min(1.0, st.a * 1.4), su.yz, su.w * st.a);
  vStage = vec3(st.b, st.a, st.d); vCrest = uZc + st.zo;
#else
  vW = vec3(position.x + cameraPosition.x, -0.55, position.z + cameraPosition.z);
  vN = vec3(0.0, 1.0, 0.0); vM = vec2(vW.x, vW.z + uFlow);
  vShape = vec4(0.0, 0.0, 0.0, 1.0); vSurf = vec4(0.0, 0.0, 1.0, 30.0); vStage = vec3(0.0, 0.0, 200.0); vCrest = -1e5;
#endif
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
}`,qd=`
precision highp float;
varying vec3 vW, vN; varying vec2 vM; varying vec4 vShape, vSurf; varying vec3 vStage; varying float vCrest;
uniform samplerCube uSky; uniform sampler2D uRipple, uFoam, uWake, uShadow; uniform mat4 uShadowMat;
uniform vec3 uSunDir, uSunCol; uniform vec2 uSpan; uniform float uTime, uShoreZ, uGridX; uniform vec3 uRider;
uniform vec3 uDeep, uBody, uLip, uAbsorb, uDeepSky, uLipSky, uAir, uHide, uHideBack, uGlow, uFoamTint, uLagoon, uHaze; uniform float uLagoonWidth, uShoreFoam, uHazeAmount, uWakeSize, uDetail;
const float PI = 3.14159265;
vec2 slope(vec2 uv) { return texture2D(uRipple, uv).xy * 2.0 - 1.003922; }
void main() {
#ifdef FAR
  if (abs(vW.x - uGridX) < 940.0 && vW.z > uSpan.x && vW.z < uSpan.y) discard;
#endif
  vec3 toCam = cameraPosition - vW; float dist = length(toCam), seen = dist * uDetail; vec3 V = toCam / dist; // seen : distance à l'échelle du surfeur
  vec3 N = normalize(vN), Tx = normalize(vec3(1.0, 0.0, 0.0) - N * N.x), Ts = cross(Tx, N);
  float steep = 1.0 - clamp(N.y, 0.0, 1.0), broken = smoothstep(0.84, 1.0, vStage.x);

  // --- Ridules : quatre échelles, les plus fines s'effacent avec la distance
  vec2 m = vM * uDetail; float t = uTime;
  vec2 g = slope(m / 48.0 + vec2(0.006, 0.004) * t) * 0.17;
  g += slope(m.yx / 24.0 - vec2(0.010, -0.007) * t) .yx * 0.17;
  g += slope(m / vec2(8.0, 12.0) + vec2(0.021, 0.017) * t) * 0.15 * exp(-seen * 0.006);
  g += slope(m.yx / 3.0 + vec2(-0.05, 0.034) * t).yx * 0.11 * exp(-seen * 0.03);
  // L'eau aspirée vers la crête s'étire en filets verticaux
  vec2 st1 = slope(vec2(m.x / 4.0, m.y / 32.0));
  g.x += st1.x * 0.24 * smoothstep(0.12, 0.7, steep) * exp(-seen * 0.012);
  g *= mix(1.0, 0.72, steep);
#ifdef FAR
  g.y += 0.10 * sin(vW.z * 0.0524 + texture2D(uRipple, m / 384.0).b * 9.0);
#endif

  // --- Sillage dynamique
  vec2 wuv = vM / uWakeSize; float near = 1.0 - smoothstep(0.36, 0.47, max(abs(vW.x - uRider.x), abs(vW.z - uRider.z)) / uWakeSize);
  vec4 wake = texture2D(uWake, wuv) * near;
  float e = 1.0 / 1024.0;
  g += vec2(texture2D(uWake, wuv + vec2(e, 0.0)).r - texture2D(uWake, wuv - vec2(e, 0.0)).r,
            texture2D(uWake, wuv + vec2(0.0, e)).r - texture2D(uWake, wuv - vec2(0.0, e)).r) * near * -0.7;

  // --- Écume
  vec4 f1 = texture2D(uFoam, m / 16.0 + g * 0.02), f2 = texture2D(uFoam, m / 4.0 + g * 0.03), f3 = texture2D(uFoam, m / 192.0);
  vec4 fs = texture2D(uFoam, vec2(m.x / 12.0, m.y / 96.0));
  if (uDetail > 1.0) { float far = 1.0 - exp(-dist * 0.035); f1 = mix(f1, texture2D(uFoam, vM / 16.0 + g * 0.02), far); f2 = mix(f2, texture2D(uFoam, vM / 4.0 + g * 0.03), far * far); fs = mix(fs, texture2D(uFoam, vec2(vM.x / 12.0, vM.y / 96.0)), far); f3 = mix(f3, texture2D(uFoam, vM / 192.0), 0.7); } // au loin, le grain fin se répéterait à vue d'œil
  float fineFoam = exp(-seen * 0.006); float lace = mix(f1.r, f1.r * 0.6 + f2.r * 0.4, fineFoam);
  float cover = vSurf.x;
  cover = max(cover, 0.62 * smoothstep(4.0, -55.0, vStage.z) * (1.0 - smoothstep(0.5, 1.0, f3.a)));       // traînée derrière le tube
  cover = max(cover, 0.34 * smoothstep(0.66, 0.92, f3.g) * (1.0 - steep));                                    // plaques au large
  cover = max(cover, 0.58 * smoothstep(0.55, 0.95, fs.g) * smoothstep(0.18, 0.7, steep) * smoothstep(1.5, 8.0, vW.y)); // filets sur le mur
#ifdef FAR
  float shore = vW.z - uShoreZ + 34.0 * (f3.g - 0.5), roll = vW.z - uShoreZ;
  float lagoon = smoothstep(-uLagoonWidth, -uLagoonWidth + 45.0, shore) * step(1.0, uLagoonWidth); // eau calme et claire entre le récif et la plage
  cover = max(cover * (1.0 - lagoon), uShoreFoam * smoothstep(-95.0, -20.0, shore + uLagoonWidth) * (1.0 - smoothstep(0.0, 60.0, shore + uLagoonWidth) * step(1.0, uLagoonWidth)) * (0.62 + 0.4 * sin(roll * 0.13 - t * 0.55 + f3.a * 8.0)));
  g *= 1.0 - 0.6 * lagoon;
#endif
  float foam = smoothstep(1.0 - cover, 1.24 - cover * 0.9, lace) * smoothstep(0.0, 0.15, cover);
  foam = max(foam, smoothstep(0.78, 1.0, cover + (lace - 0.5) * 0.35));
  float wk = wake.r; foam = max(foam, smoothstep(1.0 - wk, 1.25 - wk, lace + 0.05) * smoothstep(0.0, 0.1, wk));
  foam = clamp(foam, 0.0, 1.0);

  vec3 n = normalize(N - Tx * g.x - Ts * g.y);
  if (dot(n, V) < 0.02) n = normalize(n + V * (0.02 - dot(n, V)));

  // --- Lumière du soleil : l'épaisseur d'eau traversée donne la couleur ET l'ombre
  float depth = max(vShape.z - 0.05, 0.0) * (1.0 - 0.75 * broken), ao = mix(clamp(vShape.w, 0.05, 1.0), 0.8, broken * 0.8);
  vec4 sp = uShadowMat * vec4(vW, 1.0); vec3 sc = sp.xyz / sp.w * 0.5 + 0.5; float body = 0.0;
  if (all(greaterThan(sc.xy, vec2(0.01))) && all(lessThan(sc.xy, vec2(0.99))) && dot(vW - uRider, uSunDir) < 0.6) {
    vec2 px = vec2(1.6 / 512.0);
    body = (texture2D(uShadow, sc.xy + px).r + texture2D(uShadow, sc.xy - px).r + texture2D(uShadow, sc.xy + vec2(px.x, -px.y)).r + texture2D(uShadow, sc.xy + vec2(-px.x, px.y)).r) * 0.25;
  }
  float direct = exp(-depth * 1.3) * (1.0 - body);
  vec3 through = exp(-uAbsorb * depth) * (1.0 - 0.75 * body);
  vec3 L = uSunDir; float NL = max(dot(n, L), 0.0), mu = max(dot(-V, L), 0.0);
  vec3 sky = textureLod(uSky, normalize(N + vec3(0.0, 0.35, 0.0)), 7.0).rgb;

  float inside = smoothstep(0.0, 2.0, depth), sheet = exp(-vSurf.w * 0.42);
  float phase = (0.54 + 1.15 * pow(mu, 3.0)) * mix(1.0, mix(0.30, 1.0, smoothstep(0.02, 0.45, steep)), inside);
  vec3 albedo = mix(uDeep, uBody, inside);
  albedo = mix(albedo, uLip, sheet * 0.85);
#ifdef FAR
  albedo = mix(albedo, uLagoon, lagoon);
#endif
  float streak = 0.42 + 0.75 * fs.a * (0.55 + 0.45 * f1.g) + 0.35 * f1.a; streak *= clamp(1.0 + (g.x * 1.6 - g.y * 1.9), 0.35, 1.9);
  vec3 water = uSunCol * 2.7 * albedo * through * phase * mix(0.34 + 0.66 * NL, streak, inside);
  water += sky * ao * mix(uDeepSky, uLipSky, sheet);
  water += (uSunCol * 1.4 * max(through.g, 0.0) + sky * ao) * uAir * (wake.g * 0.75 + foam * 0.15);

  // --- Reflets
  float rough = mix(0.10, 0.34, 1.0 - exp(-seen * 0.0045));
  float F = 0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0) * (1.0 - rough * 0.9);
  vec3 R = reflect(-V, n); R.y = abs(R.y) * 0.96 + 0.03;
  vec3 refl = textureLod(uSky, normalize(R), 1.0 + rough * 11.0).rgb;
  // La vague masque une partie du ciel : son reflet sombre s'étale devant elle
  float dzc = vW.z - vCrest, rise = ${hn.height.toFixed(1)} * vStage.y - vW.y;
  if (dzc * -R.z > 0.0) {
    float hide = smoothstep(0.75, 1.15, max(rise, 0.0) / max(abs(dzc), 0.5) * abs(R.z) / max(R.y, 0.01)) * step(0.5, vStage.y * 2.0);
    refl = mix(refl, dzc > 0.0 ? uHide : uHideBack, hide * 0.92);
  }
  refl *= mix(0.35, 1.0, ao);
  vec3 H = normalize(L + V); float NH = max(dot(n, H), 0.0), a2 = rough * rough; a2 *= a2 * 1.6; a2 += 0.00012;
  float D = a2 / (PI * pow(NH * NH * (a2 - 1.0) + 1.0, 2.0)), Fs = 0.02 + 0.98 * pow(1.0 - max(dot(H, V), 0.0), 5.0);
  float spec = min(D * Fs * NL / (4.0 * max(dot(n, V), 0.12) + 0.15), 14.0);

  vec3 col = mix(water, refl, F) + uSunCol * 3.0 * spec * direct;

  // --- Écume éclairée : crème au soleil, lavande à l'ombre
  vec3 fn = normalize(n + (Tx * (f2.r - 0.5) + Ts * (f2.g - 0.5)) * (0.45 + 0.35 * broken) * fineFoam + (Tx * (f1.g - 0.5) + Ts * (f1.a - 0.5)) * 1.3 * broken);
  float wrap = max(dot(fn, L) * 0.7 + 0.3, 0.0);
  vec3 foamCol = uSunCol * 1.32 * wrap * exp(-depth * 0.9) * (1.0 - body * 0.85) + mix(vec3(dot(sky, vec3(0.3, 0.5, 0.2))), sky, 0.35) * ao * uFoamTint;
  foamCol += uSunCol * uGlow * exp(-depth * 0.16) * inside * 0.75;
  foamCol *= 0.70 + 0.42 * f2.r;
  col = mix(col, foamCol, foam * mix(0.80, 0.97, max(broken, smoothstep(0.6, 1.0, cover))));

  // --- Brume au loin
  float hz = 1.0 - exp(-max(dist - 120.0, 0.0) * 0.00030 * uHazeAmount);
  col = mix(col, textureLod(uSky, normalize(vec3(-V.x, 0.015, -V.z)), 5.0).rgb * uHaze, hz);
  gl_FragColor = vec4(min(col, vec3(40.0)), 1.0);
}`;function oc(s,e){const t=new Float32Array((s+1)*(e+1)*4),n=[],i=f=>{const d=Math.min(1,f)*(Ue-1),m=Math.min(Ue-2,Math.floor(d));return An[m]+(An[m+1]-An[m])*(d-m)},r=950,o=.55,a=s/2;let c=3;for(let f=0;f<40;f++)c=Math.asinh(r*c/(o*a));const l=r/Math.sinh(c),u=1/e;for(let f=0;f<=e;f++)for(let d=0;d<=s;d++){const m=(f*(s+1)+d)*4,v=f/e;if(t[m]=l*Math.sinh(c*(d/a-1)),t[m+1]=i(v),t[m+2]=v,t[m+3]=f===e?i(1)+1:i(v+u),d<s&&f<e){const g=f*(s+1)+d;n.push(g,g+s+1,g+1,g+1,g+s+1,g+s+2)}}const h=new Ft;return h.setAttribute("position",new At(new Float32Array((s+1)*(e+1)*3),3)),h.setAttribute("grid",new At(t,4)),h.setIndex(n),h.userData.dTau=u,h}class ib{constructor(e,t,n){this.waves=t,this.shared={...t.uniforms,uSky:{value:n.texture},uRipple:{value:KS()},uFoam:{value:N0()},uWake:{value:null},uShadow:{value:null},uShadowMat:{value:new Fe},uSunDir:{value:Kt.dir},uSunCol:{value:Kt.color},uShoreZ:{value:400},uRider:{value:new R},uWakeSize:{value:Qh},uDetail:{value:1},uGridX:{value:0},uSpan:{value:new ue},...xo("deep","body","lip","absorb","deepSky","lipSky","air","hide","hideBack","glow","foamTint","lagoon","haze"),uLagoonWidth:{value:0},uShoreFoam:{value:1},uHazeAmount:{value:1}};const i=Zt?oc(300,160):oc(460,232),r=Zt?oc(130,72):oc(220,116);this.tiles=[-2,-1,0,1,2,3,4].map(a=>{const c=Math.abs(a)<=1?i:r,l={...this.shared,uWave:{value:new lt},uBoost:{value:new R},uZc:{value:0},uDTau:{value:c.userData.dTau}},u=new pt(c,new kt({vertexShader:Xd,fragmentShader:qd,uniforms:l,side:cn}));return u.frustumCulled=!1,u.userData.offset=a,e.add(u),u});const o=new Zn(24e3,24e3,1,1).rotateX(-Math.PI/2);this.far=new pt(o,new kt({vertexShader:Xd,fragmentShader:qd,uniforms:this.shared,defines:{FAR:1}})),this.far.frustumCulled=!1,this.far.renderOrder=5,e.add(this.far)}update(e){const{waves:t}=this,n=t.indexAt(e.z);this.shared.uGridX.value=Math.round(e.x/.55)*.55,this.shared.uSpan.value.set(-(n+4.5)*hn.spacing+1,-(n-2.5)*hn.spacing-1);for(const i of this.tiles){const r=t.wave(n+i.userData.offset),o=i.material.uniforms;o.uWave.value.set(r.left,r.right,r.amp,r.seed),o.uZc.value=r.zc,o.uBoost.value.set(t.boost.x,t.boost.amount,0)}}}const F0=s=>{const e=Math.min(Ue-2,Math.max(0,Math.floor(s)));return An[e]+(An[e+1]-An[e])*(s-e)};class sb{constructor(){const e=()=>new gn(1024,1024,{type:Li,wrapS:Ji,wrapT:Ji,depthBuffer:!1});this.a=e(),this.b=e(),this.stamps=Array.from({length:8},()=>new lt),this.power=Array.from({length:8},()=>new lt),this.count=0,this.material=new kt({depthTest:!1,depthWrite:!1,uniforms:{S:{value:Qh},uPrev:{value:null},uDt:{value:0},uSeg:{value:this.stamps},uPow:{value:this.power},uCount:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 vUv; uniform sampler2D uPrev; uniform float uDt; uniform vec4 uSeg[8], uPow[8]; uniform int uCount;
        uniform float S;
        vec2 wrap(vec2 d) { return d - S * floor(d / S + 0.5); }
        void main() {
          vec2 px = vec2(1.0 / 1024.0); vec4 c = texture2D(uPrev, vUv);
          vec4 blur = (texture2D(uPrev, vUv + vec2(px.x, 0.0)) + texture2D(uPrev, vUv - vec2(px.x, 0.0)) + texture2D(uPrev, vUv + vec2(0.0, px.y)) + texture2D(uPrev, vUv - vec2(0.0, px.y))) * 0.25;
          c = mix(c, blur, 1.0 - exp(-uDt * 3.0));
          c *= vec4(exp(-uDt * 0.42), exp(-uDt * 0.30), 1.0, 1.0); c = max(c - uDt * vec4(0.035, 0.02, 0.0, 0.0), 0.0);
          vec2 p = vUv * S;
          for (int i = 0; i < 8; i++) { if (i >= uCount) break;
            vec2 a = uSeg[i].xy, d = uSeg[i].zw, q = wrap(p - a); float h = clamp(dot(q, d) / max(dot(d, d), 1e-5), 0.0, 1.0);
            float r = length(q - d * h), w = uPow[i].x;
            float rails = exp(-pow((r - w * 0.62) / (w * 0.34), 2.0)), core = smoothstep(w * 1.15, 0.0, r);
            c.r = max(c.r, uPow[i].y * max(rails, core * uPow[i].w)); c.g = max(c.g, uPow[i].z * smoothstep(w * 1.9, 0.0, r));
          }
          gl_FragColor = c; }`}),this.scene=new ar,this.scene.add(new pt(new Zn(2,2),this.material)),this.scene.children[0].frustumCulled=!1,this.camera=new _a}get size(){return this.material.uniforms.S.value}stamp(e,t,n,i,r,o,a,c){if(this.count>=8)return;const l=this.count++,{size:u}=this;this.stamps[l].set(e%u,t%u,n-e,i-t),this.power[l].set(r,o,a,c)}trail(e,t,n,i){if(!t.grounded)return null;const r=Gt.size,o=t.pos.x+n.x*.7*r,a=e.wave(t.k).zc+e.reach(F0(t.c))+n.z*.7*r+e.flow,c=Math.min(1,Math.abs(t.carve)+Math.abs(t.steer)*.5),l=Math.min(1,t.speed/14);return i&&Math.abs(a-i[1])<5&&Math.abs(o-i[0])<5&&this.stamp(i[0],i[1],o,a,(.42+c*.55)*r,(.62+.38*c)*l,.95*l,.55+c*.45),[o,a]}clear(e){this.count=0;const t=e.getRenderTarget();e.setClearColor(0,0);for(const n of[this.a,this.b])e.setRenderTarget(n),e.clear();e.setRenderTarget(t)}render(e,t){const n=this.material.uniforms;n.uPrev.value=this.a.texture,n.uDt.value=t,n.uCount.value=this.count;const i=e.getRenderTarget();return e.setRenderTarget(this.b),e.render(this.scene,this.camera),e.setRenderTarget(i),[this.a,this.b]=[this.b,this.a],this.count=0,this.a.texture}}function qt(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Ft;let l=0;for(let u=0;u<s.length;++u){const h=s[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const h=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=s[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Yd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);const m=Yd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Yd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new At(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){const v=u.getComponent(f,m);a.setComponent(f+h,m,v)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function rb(s,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let o=0;const a=Object.keys(s.attributes),c={},l={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let y=0,_=a.length;y<_;y++){const x=a[y],T=s.attributes[x];c[x]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);const A=s.morphAttributes[x];A&&(l[x]||(l[x]=[]),A.forEach((C,D)=>{const b=new C.array.constructor(C.count*C.itemSize);l[x][D]=new C.constructor(b,C.itemSize,C.normalized)}))}const d=e*.5,m=Math.log10(1/e),v=Math.pow(10,m),g=d*v;for(let y=0;y<r;y++){const _=n?n.getX(y):y;let x="";for(let T=0,A=a.length;T<A;T++){const C=a[T],D=s.getAttribute(C),b=D.itemSize;for(let S=0;S<b;S++)x+=`${~~(D[h[S]](_)*v+g)},`}if(x in t)u.push(t[x]);else{for(let T=0,A=a.length;T<A;T++){const C=a[T],D=s.getAttribute(C),b=s.morphAttributes[C],S=D.itemSize,L=c[C],F=l[C];for(let z=0;z<S;z++){const W=h[z],X=f[z];if(L[X](o,D[W](_)),b)for(let B=0,te=b.length;B<te;B++)F[B][X](o,b[B][W](_))}}t[x]=o,u.push(o),o++}}const p=s.clone();for(const y in s.attributes){const _=c[y];if(p.setAttribute(y,new _.constructor(_.array.slice(0,o*_.itemSize),_.itemSize,_.normalized)),y in l)for(let x=0;x<l[y].length;x++){const T=l[y][x];p.morphAttributes[y][x]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(u),p}function jd(s,e){if(e===Cg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Qu||e===qp){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Qu)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const xn=Math.PI;function Xt(s,e,{at:t=[0,0,0],turn:n=[0,0,0],scale:i=[1,1,1],glow:r=0,sway:o}={}){s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv"),s.applyMatrix4(new Fe().compose(new R(...t),new Jt().setFromEuler(new pi(...n)),new R(...i)));const a=s.attributes.position,c=new Float32Array(a.count*3),l=new Float32Array(a.count*2);for(let u=0;u<a.count;u++){const h=typeof e=="function"?e(a.getX(u),a.getY(u),a.getZ(u)):e;c.set(h,u*3),l[u*2]=r,l[u*2+1]=o?o(a.getX(u),a.getY(u),a.getZ(u)):0}return s.setAttribute("tint",new At(c,3)),s.setAttribute("extra",new At(l,2)),s}const ut=(s,e,t,n,i={})=>Xt(new Ii(s,e,t).translate(0,e/2,0),n,i),wt=(s,e,t,n,i={},r=8)=>Xt(new Es(e,s,t,r,1).translate(0,t/2,0),n,i),tl=(s,e,t,n={},i=8)=>Xt(new so(s,e,i).translate(0,e/2,0),t,n);function lo(s,e,t,n,i={}){const r=new Ft,o=s/2,a=t/2,c=[],l=(g,p,y,_)=>c.push(...g,...p,...y,...g,...y,..._),u=[-o,0,-a],h=[o,0,-a],f=[o,0,a],d=[-o,0,a],m=[o,e,0],v=[-o,e,0];return l(u,v,m,h),l(f,m,v,d),c.push(...h,...m,...f,...d,...v,...u),r.setAttribute("position",new At(new Float32Array(c),3)),r.computeVertexNormals(),Xt(r,n,i)}const $d=[1,.62,.22];function ob(s=1){const e=bs(s*97+5),t=[],n=13,i=2.6*(.4+e()),r=c=>[i*c*c,n*c,.6*Math.sin(c*3)*e()];for(let c=0;c<6;c++){const l=r(c/6),u=r((c+1)/6),h=Math.hypot(u[0]-l[0],u[1]-l[1]);t.push(wt(.26-c*.02,.24-c*.02,h*1.04,[.16,.12,.085],{at:l,turn:[0,0,-Math.atan2(u[0]-l[0],u[1]-l[1])],sway:(f,d)=>(d/n)**2*.35},5))}const o=r(1),a=[[.05,.13,.018],[.1,.19,.03],[.17,.21,.05]];for(let c=0;c<13;c++){const l=c*2.4+e(),u=.75-c/13*1.35,h=4.6+e()*1.2,f=[],d=(v,g)=>{const p=h*v*(1-.18*v),y=u*h*v-2.9*v*v-Math.abs(g)*.5,_=g*1.05*Math.sin(xn*Math.min(1,v*.93+.07));return[Math.cos(l)*p-Math.sin(l)*_,y,Math.sin(l)*p+Math.cos(l)*_]};for(let v=0;v<5;v++)for(const g of[-1,1]){const p=d(v/5,0),y=d((v+1)/5,0),_=d(v/5,g),x=d((v+1)/5,g);g>0?f.push(...p,..._,...y,..._,...x,...y):f.push(...p,...y,..._,..._,...y,...x)}const m=new Ft;m.setAttribute("position",new At(new Float32Array(f),3)),m.computeVertexNormals(),t.push(Xt(m,a[c%3],{at:o,sway:(v,g,p)=>.35+.18*Math.hypot(v-o[0],p)}))}return qt(t)}function ac(s,{trunk:e,leaf:t,height:n=9,spread:i=4,flat:r=.5,blobs:o=7}){const a=bs(s*131+9),c=[wt(.32,.18,n*.8,e,{turn:[0,0,(a()-.5)*.2]},5)];for(let l=0;l<o;l++){const u=a()*6.28,h=l?i*(.25+.6*a()):0,f=i*(.45+.35*a()),d=.75+a()*.5,m=n*(.82+.22*a());c.push(Xt(new ya(1,1),(v,g)=>t.map(p=>p*d*(.55+.45*Mt.smoothstep(g,m-f*r,m+f*r))),{at:[Math.cos(u)*h,m,Math.sin(u)*h],scale:[f,f*r,f],sway:()=>.18}))}return qt(c)}function ab(){const s=[.42,.44,.46],e=[];for(const t of[-2.4,2.4])for(const n of[-2,2])e.push(wt(.16,.16,12,s,{at:[t,-3,n]},5));for(const t of[1.6,4.4]){for(const n of[-2,2])e.push(ut(4.8,.14,.14,s,{at:[0,t,n]}),wt(.07,.07,5.6,s,{at:[-2.4,t-2.8,n],turn:[0,0,-1.04]},4));for(const n of[-2.4,2.4])e.push(ut(.14,.14,4,s,{at:[n,t,0]}))}return e.push(ut(6,.25,5,[.35,.24,.14],{at:[0,5.2,0]}),ut(6,1.1,.12,[.72,.74,.74],{at:[0,5.4,-2.45]}),ut(.12,1.1,5,[.72,.74,.74],{at:[3,5.4,0]}),ut(.12,1.1,5,[.72,.74,.74],{at:[-3,5.4,0]}),lo(7.2,1.5,6.4,[.55,.42,.24],{at:[0,8.8,0]})),qt(e)}function cc(s=[.75,.76,.74]){const e=new Es(1,.55,1.3,14,1).applyMatrix4(new Fe().makeScale(3.6,1,1.25)),t=e.attributes.position;for(let n=0;n<t.count;n++){const i=t.getX(n);i>1&&t.setXYZ(n,i*1.18,t.getY(n)+.28*(i-1)*.5,t.getZ(n)*(1-.22*(i-1)))}return e.computeVertexNormals(),qt([Xt(e,s,{at:[0,.35,0]}),ut(2.6,.1,2,[.85,.86,.84],{at:[-.8,2.9,0]}),...[[-2,-.9],[-2,.9],[.4,-.9],[.4,.9]].map(([n,i])=>wt(.05,.05,2.1,[.5,.5,.5],{at:[n,.8,i]},4)),ut(.7,1.1,.8,[.12,.12,.13],{at:[-3.4,.6,0]})])}function Fs({w:s=8,h:e=4,d:t=7,wall:n,roof:i,trim:r=[.7,.7,.68],lit:o=0,stilts:a=0,pitch:c=.42,glass:l=[.05,.07,.09]}){const u=[ut(s,e,t,n,{at:[0,a,0]}),lo(s+.9,t*c,t+1.1,i,{at:[0,a+e-.1,0]}),lo(s,t*c*.92,t,n,{at:[0,a+e,0]})],h=Math.max(1,Math.round(s/3.2));for(let f=0;f<h;f++){const d=(f-(h-1)/2)*(s/h);u.push(ut(1.5,1.6,.1,r,{at:[d,a+e*.36,-t/2-.05]}),ut(1.15,1.25,.1,o?$d:l,{at:[d,a+e*.36+.17,-t/2-.12],glow:o}))}for(const f of[-1,1])u.push(ut(.1,1.25,1.2,o?$d:l,{at:[f*(s/2+.06),a+e*.4,0],glow:o}));if(a)for(const f of[-s/2+.4,0,s/2-.4])for(const d of[-t/2+.4,t/2-.4])u.push(wt(.16,.16,a+2,[.1,.08,.07],{at:[f,-2,d]},5));return qt(u)}function cb(){const s=(t,n)=>{const i=.8+.25*Math.sin(t*3.1+n*5.3);return n<2.4&&Math.sin(t*1.3)>.1?[[.55,.1,.16],[.08,.34,.48],[.72,.52,.08]][Math.abs(Math.floor(t*.6))%3].map(r=>r*i):[.36*i,.34*i,.3*i]},e=(t,n,i,r)=>Xt(new Ii(t,n,i,14,5,5).translate(0,n/2,0),s,r);return qt([e(13,4.6,10,{at:[0,-1,0],turn:[.1,0,.16]}),e(15,1.5,12,{at:[-.6,3.4,0],turn:[.1,0,.16]}),ut(5,.8,.4,[.02,.02,.02],{at:[0,1.7,-5.1],turn:[.1,0,.16]})])}function lb(){const s=[.42,.29,.17],e=[ut(4.4,2.6,3.4,[.74,.75,.73],{at:[0,2.6,0]}),ut(5.6,.2,5,s,{at:[0,2.4,-.5]}),lo(5.2,1.1,4.4,[.55,.1,.07],{at:[0,5.2,0]}),ut(2.6,1.1,.1,[.05,.08,.1],{at:[0,3.6,-1.75]}),wt(.06,.05,9,[.7,.7,.7],{at:[3.2,0,-1]},5),ut(2.2,1.3,.05,[.05,.45,.16],{at:[4.35,7.5,-1],sway:t=>(t-3.2)*.12})];for(const t of[-2,2])for(const n of[-1.6,1.4])e.push(wt(.13,.13,3.6,s,{at:[t,-1,n]},5));return qt(e)}const ub=s=>qt([wt(.05,.04,5,[.75,.75,.75],{},5),...s.map((e,t)=>ut(1.5,1/s.length,.04,e,{at:[.8,4.9-(t+1)/s.length,0],sway:n=>n*.16}))]);function hb(){const s=[];for(let e=0;e<22;e++)s.push(ut(.09,1.25,.05,[.33,.26,.18],{at:[e*.42-4.6,-.2,0],turn:[0,0,Math.sin(e*7.3)*.08]}));return qt(s)}const fb=s=>qt([wt(.04,.04,2.2,[.8,.8,.8],{},4),tl(1.5,.6,s,{at:[0,1.9,0]},9)]);function db(){const s=(i,r,o)=>{const a=.85+.2*Math.sin(i*2.3+r*3.1+o*1.7);return[.46*a,.36*a,.23*a]},e=[.62,.035,.025],t=(i,r,o,a)=>Xt(new Ii(i,r,o,10,5,8).translate(0,r/2,0),s,a),n=[t(34,11,24,{at:[0,-3,0]}),t(13,9,9,{at:[-13,-3,-13],turn:[0,.6,0]}),t(13,9,9,{at:[13,-3,-13],turn:[0,-.6,0]}),t(35,1.2,1,{at:[0,8,-12]}),t(1,1.2,24,{at:[17,8,0]}),t(1,1.2,24,{at:[-17,8,0]})];return n.push(wt(2.3,2,10,e,{at:[4,8,-3]},12),wt(2.9,2.9,.5,[.75,.75,.73],{at:[4,18,-3]},12),wt(1.6,1.6,2.6,[.9,.86,.6],{at:[4,18.4,-3],glow:.5},10),tl(2.1,1.9,e,{at:[4,21,-3]},12),ut(8,4,6,[.72,.7,.66],{at:[-6,8,4]}),lo(9,1.8,7,e,{at:[-6,12,4]})),qt(n)}function pb(){const s=[.66,.055,.02],e=[.035,.03,.03],t=[];for(const i of[-1,1]){t.push(wt(.95,.72,17,s,{at:[i*6.2,-3,0],turn:[0,0,i*.045]},14),wt(1.1,1,4.2,e,{at:[i*6.25,-3,0]},14));for(const r of[-3,3])t.push(wt(.5,.42,9,s,{at:[i*6.2,-3,r]},10),ut(.5,.5,6.4,s,{at:[i*6.1,3.2,0]}))}t.push(ut(15.6,.85,.7,s,{at:[0,9.6,0]}),ut(.9,2.2,.5,e,{at:[0,10.6,0]}));const n=(i,r,o,a,c,l)=>{const u=new Ii(i,r,o,16,1,1),h=u.attributes.position;for(let f=0;f<h.count;f++)h.setY(f,h.getY(f)+l*(h.getX(f)/(i/2))**4);return u.computeVertexNormals(),Xt(u,c,{at:[0,a,0]})};return t.push(n(18.5,.9,1.3,13,s,.9),n(20.5,.75,1.9,13.8,e,1.2)),qt(t)}function mb(){const s=[ut(9,1.2,9,[.4,.39,.37])];let e=1.2;for(let t=0;t<5;t++){const n=6.6-t*.8;s.push(ut(n,2.6,n,[.55,.1,.05],{at:[0,e,0]}),Xt(new Es(n*.42,n*1.02,1.3,4,1).rotateY(xn/4),[.055,.075,.08],{at:[0,e+3.1,0]})),e+=3.7}return s.push(wt(.16,.05,6,[.6,.42,.12],{at:[0,e,0]},6)),qt(s)}function gb(){const s=new er(1,12,12),e=(t,n,i)=>i<-.12&&n<1.32?[.86,.87,.86]:n>1.22&&n<1.4&&i<.1?[.85,.52,.08]:[.02,.022,.03];return qt([Xt(s,e,{at:[0,.78,0],scale:[.4,.8,.36]}),Xt(new er(1,9,8),e,{at:[0,1.58,-.04],scale:[.21,.23,.23]}),tl(.06,.32,[.55,.22,.05],{at:[0,1.58,-.24],turn:[-xn/2,0,0]},5),...[-1,1].map(t=>Xt(new er(1,6,6),[.025,.027,.035],{at:[t*.42,.85,.02],scale:[.06,.48,.17],turn:[0,0,t*.22]})),ut(.5,.08,.34,[.4,.2,.06],{at:[0,0,-.1]})])}function vb(s,e,t){const n=bs(t*211+3),i=gb(),r=[];for(let o=0;o<s;o++){const a=n()*6.28,c=e*Math.sqrt(n()),l=1.25+.45*n(),u=new Fe().compose(new R(Math.cos(a)*c,0,Math.sin(a)*c*.65),new Jt().setFromAxisAngle(new R(0,1,0),(n()-.5)*2.6),new R(l,l,l));r.push(i.clone().applyMatrix4(u))}return qt(r)}function Yo(s,{w:e=1,h:t=1,d:n=1,lumps:i=3,flat:r=!1,detail:o=14}={}){const a=bs(s*1009+77),c=[],l=new R;for(let u=0;u<i;u++){const h=[],f=10+Math.floor(a()*6),d=u?.38+.36*a():1,m=u?[(a()-.5)*1.35,0,(a()-.5)*1.1]:[0,0,0],v=a()*9;for(let y=0;y<f;y++){const _=a()*6.283,x=r?(a()-.5)*.24:-.1+a()*.85;h.push([Math.cos(_)*Math.cos(x),Math.sin(x),Math.sin(_)*Math.cos(x),.52+.42*a()])}r&&h.push([.04*(a()-.5),1,.05*(a()-.5),u?.55:.5]);const g=rb(new ya(1,u?Math.ceil(o*.65):o).deleteAttribute("uv").deleteAttribute("normal")),p=g.attributes.position;for(let y=0;y<p.count;y++){l.fromBufferAttribute(p,y).normalize();let _=1.12;for(const x of h){const T=l.x*x[0]+l.y*x[1]+l.z*x[2];T>.05&&(_=Math.min(_,x[3]/T))}_*=1+.035*Math.sin(l.x*11+v)*Math.sin(l.y*13-v)+.03*Math.sin(l.z*23+v*2)*Math.sin(l.x*19+l.y*7)-.05*Math.max(0,Math.sin(l.x*9+l.z*14+v))**8,p.setXYZ(y,(l.x*_*d+m[0])*e,l.y*_*d*t,(l.z*_*d+m[2])*n)}g.computeVertexNormals(),c.push(g)}return qt(c)}const Ci=(s,e,t)=>{const n=.86+.14*Math.sin(s*2.1+e*.7)*Math.cos(t*1.7-e*.4);return[.56*n,.52*n,.45*n]},Ai=[.92,.56,.2],Bn={sway:()=>-1},lc=(s,e,t)=>{const n=.5+.5*Math.sin(e*.55+s*.8)*Math.cos(t*.9+e*.21);return[.16+.5*n*n,.4-.02*n,.33-.16*n]};function uh({r:s=1,h:e=10,broken:t=1,color:n=Ci,sides:i=20}={}){const r=new Es(s*.84,s,e*t,i*2,t<1?5:1).translate(0,e*t/2,0),o=r.attributes.position;for(let c=0;c<o.count;c++){const l=Math.atan2(o.getZ(c),o.getX(c)),u=Math.hypot(o.getX(c),o.getZ(c)),h=u>s*.5&&Math.round(l/Math.PI*i)%2?.9:1;o.setX(c,o.getX(c)*h),o.setZ(c,o.getZ(c)*h),t<1&&o.getY(c)>e*t-.01&&o.setY(c,o.getY(c)+s*(.9*Math.cos(l*1+e)+.45*Math.sin(l*3+s)))}r.computeVertexNormals();const a=[Xt(r,n),ut(s*2.9,s*.5,s*2.9,n,{at:[0,-s*.1,0]}),wt(s*1.3,s*1.12,s*.45,n,{at:[0,s*.4,0]},16)];return t===1&&a.push(wt(s*.86,s*1.42,s*.75,n,{at:[0,e-s*.1,0]},16),ut(s*3,s*.5,s*3,n,{at:[0,e+s*.6,0]})),qt(a)}function $l({front:s=6,side:e=8,r:t=.55,h:n=6.5}={}){const i=t*4.2,r=(s-1)*i,o=(e-1)*i,a=[],c=n+t*1.1+1.5;for(let l=0;l<3;l++)a.push(ut(r+5.4-l*1.2,.5,o+5.4-l*1.2,Ci,{at:[0,l*.5,0]}));for(let l=0;l<s;l++)for(let u=0;u<e;u++)(!l||!u||l===s-1||u===e-1)&&a.push(uh({r:t,h:n,sides:7}).translate(l*i-r/2,1.5,u*i-o/2));return a.push(ut(r*.62,n,o*.72,[.4,.33,.25],{at:[0,1.5,0]}),ut(r*.26,n*.72,.3,Ai,{at:[0,1.5,-o*.36-.1],glow:1.1})),a.push(ut(r+2.6,1.1,o+2.6,Ci,{at:[0,c,0]}),ut(r+2.9,.35,o+2.9,Ai,{...Bn,at:[0,c+1.1,0]}),lo(o+3.4,r*.24+.6,r+3.4,Ai,{...Bn,at:[0,c+1.45,0],turn:[0,xn/2,0]})),qt(a.map(l=>{const u=l.clone();for(const h of Object.keys(u.attributes))["position","normal","tint","extra"].includes(h)||u.deleteAttribute(h);return u}))}function Kl({r:s=4,h:e=4}={}){const t=[wt(s*1.35,s*1.3,.7,Ci,{},24),wt(s*.82,s*.82,e,[.5,.44,.36],{at:[0,.7,0]},24),wt(s*1.2,s*1.2,.6,Ci,{at:[0,e+.7,0]},24),Xt(new er(s*1.06,28,12,0,xn*2,0,xn/2),Ai,{...Bn,at:[0,e+1.3,0]}),tl(s*.12,s*.9,Ai,{...Bn,at:[0,e+1.2+s,0]},8)];for(let n=0;n<12;n++)t.push(wt(s*.08,s*.07,e,Ci,{at:[Math.cos(n*xn/6)*s*1.06,.7,Math.sin(n*xn/6)*s*1.06]},8));return qt(t)}const xb=(s=16)=>qt([ut(s*.16,s*.05,s*.16,Ci),Xt(new Es(s*.045,s*.075,s,4,1).rotateY(xn/4).translate(0,s/2,0),Ci),Xt(new so(s*.045,s*.09,4).rotateY(xn/4).translate(0,s*1.045,0),Ai,{...Bn,glow:.5})]);function _b({n:s=4,span:e=9,h:t=15,deep:n=3.2,ruin:i=!0}={}){const r=[];for(let o=0;o<s;o++){const a=new m0,c=i&&o===s-1,l=e*.5;a.moveTo(-l,0),a.lineTo(-l,t),c?(a.lineTo(-l*.1,t),a.lineTo(l*.05,t*.9),a.lineTo(l*.22,t*.93),a.lineTo(l*.3,t*.8),a.lineTo(l*.18,t*.745),a.absarc(0,t*.72-l*.62+l*.1,l*.62,xn*.4,xn,!1),a.lineTo(-l*.62,0)):(a.lineTo(l,t),a.lineTo(l,0),a.lineTo(l*.62,0),a.absarc(0,t*.72-l*.52,l*.62,0,xn,!1),a.lineTo(-l*.62,0)),a.closePath(),r.push(Xt(new Bh(a,{depth:n,bevelEnabled:!1,curveSegments:14}).translate(o*e,0,-n/2),Ci)),c||r.push(ut(e*1.02,t*.06,n*1.25,Ci,{at:[o*e,t,0]}))}return qt(r)}function yb(s=80){const e=s/80,t=[wt(2*e,1.7*e,50*e,lc,Bn,20),wt(3.4*e,2.4*e,3.2*e,Ai,{...Bn,at:[0,46*e,0]},20),wt(2.4*e,3.4*e,2.6*e,lc,{...Bn,at:[0,43.4*e,0]},20)];for(const n of[14,24,34])t.push(wt(2.5*e,2.5*e,1.1*e,Ai,{...Bn,at:[0,n*e,0]},20));t.push(Xt(new kh(12*e,1.7*e,14,44,xn).rotateZ(xn).translate(0,60*e,0),lc,Bn));for(const[n,i,r]of[[-12,60,12],[12,60,12],[0,48,28]])t.push(wt(1.7*e,1.35*e,r*e,lc,{...Bn,at:[n*e,i*e,0]},14),Xt(new so(3.9*e,9.5*e,4).scale(1,1,.34).translate(0,4.75*e,0),Ai,{...Bn,at:[n*e,(i+r)*e,0]}),Xt(new so(3.9*e,2.6*e,4).scale(1,1,.34).rotateX(xn).translate(0,-1.3*e,0),Ai,{...Bn,at:[n*e,(i+r)*e,0]}));return qt(t)}function On(s,e,t,n,i=o=>.8+.4*o(),r=.2){const o=bs(t),a=[];for(let c=0;c<e*(Zt?.55:1);c++){const l=n(o);l&&a.push([l[0],s.surface(...l)-r,l[1],o()*6.28,i(o)])}return a}const ti=(s,e=gt)=>(s()-.5)*e;function Kd(s,[e,t],n,i){const o=Zt?90:180,a=[],c=[];for(let h=0;h<=56;h++)for(let f=0;f<=o;f++){const d=(h/56)**1.25,m=f/o*Math.PI*2;if(a.push(Math.cos(m)*d*n,i(d,m),Math.sin(m)*d*n),f<o&&h<56){const v=h*(o+1)+f;c.push(v,v+1,v+o+1,v+1,v+o+2,v+o+1)}}const l=new Ft;l.setAttribute("position",new Ut(a,3)),l.setIndex(c),l.computeVertexNormals(),ef(l);const u=new pt(l,s);return u.position.set(e,-2,t),u}function uc(s,[e,t],n,i,r,o=.65){const a=Zt?90:150,c=new Zn(n*2,n*2,a,a).rotateX(-Math.PI/2),l=c.attributes.position;for(let h=0;h<l.count;h++){const f=l.getX(h),d=l.getZ(h),m=Ye(1-Math.hypot(f,d)/n,0,.75);l.setY(h,m?i*m*(.25+.95*hs(f+n+40,d+r*700,8,r,o)):-8)}c.computeVertexNormals(),ef(c);const u=new pt(c,s);return u.position.set(e,-4,t),u}const ef=s=>s.setAttribute("occ",new At(new Float32Array(s.attributes.position.count).fill(1),1)),tsTorre = (w, h, d, pared, borde) => {
  // edificio de Copacabana: caja, terraza plana, una banda de ventanas y un balcón por piso
  const vidrio = [.05, .07, .09], partes = [ut(w, h + 2, d, pared, { at: [0, -2, 0] }), ut(w + .8, .6, d + .8, borde, { at: [0, h, 0] })];
  for (let y = 3; y < h - 1.5; y += 3) {
    partes.push(ut(w - 1.2, 1.4, .12, vidrio, { at: [0, y, -d / 2 - .07] }));
    partes.push(ut(w + .2, .25, .9, borde, { at: [0, y - .45, -d / 2 - .4] }));
    for (const lado of [-1, 1]) partes.push(ut(.12, 1.4, d - 1.4, vidrio, { at: [lado * (w / 2 + .07), y, 0] }));
  }
  return qt(partes);
},
tsSombrilla = color => qt([wt(.05, .05, 2.3, [.8, .8, .78], {}, 5), wt(1.4, .03, .5, color, { at: [0, 2.05, 0] }, 10)]),
tsMorros = `vec3 ground(vec3 p, vec3 N, float a, float b, float c, inout float rough, inout float tree, inout float fill) {
      float cliff = smoothstep(0.62, 0.34, N.y + (a - 0.5) * 0.3);
      vec3 green = mix(vec3(0.010, 0.034, 0.010), vec3(0.075, 0.125, 0.020), a * 0.45 + tree * 0.55);
      vec3 rock = mix(vec3(0.085, 0.080, 0.075), vec3(0.20, 0.19, 0.17), b);
      return mix(mix(vec3(0.62, 0.52, 0.38), green, smoothstep(1.0, 5.0, p.y + tree * 3.0)), rock, cliff * smoothstep(8.0, 30.0, p.y)); }`,
Mb = {
  copacabana: {
    surf: -16,
    height(s, e) {
      const t = hs(s, e + 300, 9, 52, .6), n = hs(s, e + 80, 6, 33, .7);
      // arena que sube suave hasta la rambla, ciudad plana y morros verdes detrás
      return 1.6 * Ye(e, -8, 12) + 1.6 * Ye(e, 12, 58) + Ye(e, 260, 700) * (25 + 300 * t) + Ye(e, 650, 1500) * (80 + 820 * n);
    },
    ground: `vec3 ground(vec3 p, vec3 N, float a, float b, float c, inout float rough, inout float tree, inout float fill) {
      float soft = smoothstep(4.0, 1.0, length(fwidth(p))), hill = smoothstep(6.0, 16.0, p.y + tree * 4.0), cliff = smoothstep(0.62, 0.34, N.y + (a - 0.5) * 0.3);
      vec3 green = mix(vec3(0.010, 0.034, 0.010), vec3(0.075, 0.125, 0.020), a * 0.45 + tree * 0.55);
      vec3 rock = mix(vec3(0.085, 0.080, 0.075), vec3(0.20, 0.19, 0.17), b);
      vec3 sand = mix(vec3(0.70, 0.60, 0.44), vec3(0.80, 0.71, 0.55), b) * mix(0.62, 1.0, smoothstep(0.4, 2.2, p.y));
      float ola = step(0.5, fract((p.z + 1.7 * sin(p.x * 0.42)) * 0.30)); // el calçadão: ondas blancas y negras
      vec3 calcada = mix(vec3(0.42, 0.41, 0.39), mix(vec3(0.025, 0.025, 0.028), vec3(0.86, 0.84, 0.79), ola), soft);
      vec3 col = mix(sand, calcada, smoothstep(58.0, 58.6, p.z));
      col = mix(col, vec3(0.035, 0.036, 0.040), smoothstep(70.0, 70.6, p.z));
      col = mix(col, vec3(0.30, 0.29, 0.27), smoothstep(84.0, 84.6, p.z));
      rough = mix(0.85, 0.6, step(58.0, p.z));
      return mix(col, mix(green, rock, cliff * 0.7), hill); }`,
    isles(s, e) {
      const m = e.soil(tsMorros), blanco = [.86, .86, .83];
      // la cámara mira hacia +x: el Pan de Azúcar y Urca cierran la playa al fondo, el Corcovado queda detrás de la ciudad
      // el Pan de Azúcar: domo de granito, laderas casi verticales y cima redonda
      const pan = Kd(m, [2700, 980], 230, d => 420 * Math.pow(Math.max(0, 1 - Math.pow(d, 3.2)), .42));
      const urca = Kd(m, [2330, 860], 260, d => 210 * Math.pow(Math.max(0, 1 - Math.pow(d, 2.6)), .5));
      const corcovado = Kd(m, [1000, 2000], 800, d => 700 * Math.pow(Math.max(0, 1 - d), 1.5));
      // el Cristo, exagerado para que se lea de lejos
      const cristo = new pt(qt([ut(7, 46, 7, blanco), ut(40, 6, 5, blanco, { at: [0, 33, 0] }), ut(5, 6, 5, blanco, { at: [0, 46, 0] }), ut(14, 10, 14, blanco, { at: [0, -6, 0] })]), e.solid());
      cristo.position.set(1000, 694, 2000); cristo.scale.setScalar(1.8);
      return [pan, urca, corcovado, cristo];
    },
    furnish(s) {
      const e = s.solid(), R = bs(2026);
      const paredes = [[.86, .82, .72], [.82, .66, .56], [.62, .72, .80], [.90, .88, .84], [.78, .74, .58], [.66, .74, .68], [.84, .72, .66], [.92, .90, .86]];
      const tipos = Array.from({ length: 10 }, (_, i) => ({ w: 16 + R() * 10, h: 30 + R() * 30, d: 14 + R() * 5, pared: paredes[i % paredes.length] }));
      const torres = tipos.map(t => tsTorre(t.w, t.h, t.d, t.pared, t.pared.map(c => Math.min(1, c * 1.12))));
      const lugares = tipos.map(() => []);
      // la avenida Atlántica y dos filas más detrás, cada una más alta: la pared de edificios de Copacabana
      for (const [z0, esc] of [[96, 1], [126, 1.2], [160, 1.4]]) for (let x = -gt / 2; x < gt / 2;) {
        const v = Math.floor(R() * tipos.length), w = tipos[v].w * esc;
        lugares[v].push([x + w / 2, s.surface(x + w / 2, z0) - .3, z0 + R() * 4, 0, esc]);
        x += w + 1.5 + R() * 3;
      }
      torres.forEach((g, i) => s.put(g, e, lugares[i]));
      // palmeras sobre la rambla
      for (const n of [1, 2, 3, 4]) s.put(ob(n), e, Array.from({ length: 55 }, () => { const x = ti(R); return [x, s.surface(x, 63) - .2, 62 + R() * 3, R() * 6.28, .85 + .3 * R()]; }));
      // sombrillas: azul y dorado del club, y alguna blanca
      [[.05, .09, .28], [.75, .55, .12], [.85, .85, .82]].forEach((col, i) => s.put(tsSombrilla(col), e, Array.from({ length: 110 }, () => { const x = ti(R), z = 18 + 34 * R(); return [x, s.surface(x, z) - .1, z, R() * 6.28, .9 + .2 * R()]; })));
      // quioscos de la playa
      s.put(Fs({ w: 4.5, h: 2.6, d: 4, wall: [.86, .85, .8], roof: [.08, .32, .22], pitch: .3 }), e, Array.from({ length: 30 }, (_, i) => { const x = -gt / 2 + (i + R() * .5) * gt / 30; return [x, s.surface(x, 55) - .2, 55, 0, 1]; }));
      [[120, -200, .5], [-380, -190, 2.4], [700, -210, 1.1], [-1300, -195, 2.9]].forEach(([x, z, r]) => s.float(cc([.8, .8, .78]), e, [x, 0, z, r, 1.2]));
    },
  },
napali:{surf:-16,height(s,e){const t=s/gt,n=(Gr(t*26,e/260,26,3)-.5)*1.1,i=.24+.86*Math.pow(Ye(Gr(t*7+.35,.5,7,1),.18,.82),1.1),r=Math.pow(_i(t*22+n*.55,e/900,22,5),1.7),o=Math.pow(_i(t*74+n*1.5,e/520,74,8),1.3),a=_i(t*210+n*3,e/120,210,12),c=Math.pow(Ye(e,20+230*(1-r),300+330*(1-r)),1.25),l=.5+.5*r+.42*(Math.pow(_i(t*48+n,e/300,48,17),1.6)-.4);let u=470*i*c*l;return u-=(1-o)*120*c*(.25+i)*(1-.35*c)+(1-a)*30*c,u+=9*Ye(e,14,60)+1.8*Ye(e,-6,14)+Gr(t*330,e/14,330,21)*7*Ye(e,30,60),u*(1-.55*Ye(e,900,1500))},ground:`vec3 ground(vec3 p, vec3 N, float a, float b, float c, inout float rough, inout float tree, inout float fill) {
      float cliff = smoothstep(0.62, 0.36, N.y + (a - 0.5) * 0.3);
      vec3 green = mix(vec3(0.012, 0.034, 0.008), vec3(0.085, 0.125, 0.016), a * 0.45 + tree * 0.55);
      vec3 rock = mix(vec3(0.022, 0.022, 0.018), vec3(0.070, 0.058, 0.036), b);
      return mix(vec3(0.62, 0.50, 0.34), mix(green, mix(rock, green, 0.45), cliff), smoothstep(2.0, 6.0, p.y + tree * 3.0)); }`,isles:s=>[[-1900,-5200,210],[1500,-6400,260],[3600,-5600,190],[-4700,-4300,240]].map(([e,t,n],i)=>{const r=new ya(1,5),o=r.attributes.position;for(let c=0;c<o.count;c++){const l=o.getX(c),u=o.getZ(c),h=Math.hypot(l,u),f=Math.max(0,1-h),d=Math.pow(f,.75)*(.5+.6*_i(l*2.4+i*7,u*2.4+20,999,30+i));o.setXYZ(c,l*n*1.7,Math.max(d*n*.72,-4),u*n)}r.computeVertexNormals(),ef(r);const a=new pt(r,s);return a.position.set(e,-2,t),a})},tahiti:{surf:-165,depth:2600,hollow:130,height(s,e){const t=hs(s,e+500,14,40,.55),n=hs(s,e+200,8,71,.62);let i=2.2*Ye(e,-8,14)+Ye(e,70,480)*(24+330*t)+Ye(e,380,1350)*(60+1180*n);return i-=Ye(e,90,520)*40*Math.pow(1-_i(s/gt*90+t,e/420,90,9),2),i*(1-.35*Ye(e,2e3,2600))},ground:`vec3 ground(vec3 p, vec3 N, float a, float b, float c, inout float rough, inout float tree, inout float fill) {
      float cliff = smoothstep(0.50, 0.24, N.y + (a - 0.5) * 0.3);
      vec3 green = mix(vec3(0.009, 0.036, 0.009), vec3(0.066, 0.135, 0.018), a * 0.40 + tree * 0.60);
      vec3 rock = mix(vec3(0.020, 0.020, 0.018), vec3(0.055, 0.046, 0.034), b);
      vec3 col = mix(green, mix(rock, green, 0.50), cliff);
      float fall = smoothstep(0.93, 0.99, h(vec3(floor(p.x / 7.0), 3.0, 1.0))) * smoothstep(0.75, 0.55, N.y) * smoothstep(60.0, 110.0, p.y) * smoothstep(430.0, 300.0, p.y + 160.0 * a) * smoothstep(0.24, 0.06, abs(fract(p.x / 7.0) - 0.5)); // cascades
      col = mix(col, vec3(0.75, 0.82, 0.85), fall * 0.8);
      return mix(vec3(0.42, 0.35, 0.25), col, smoothstep(1.4, 2.6, p.y + tree * 1.5)); }`,isles:s=>[[5200,900,1700,820,5],[-5600,300,2e3,900,11],[-2600,-6200,1500,560,8]].map(([e,t,n,i,r])=>uc(s,[e,t],n,i,r,.7)),furnish(s){const e=s.solid();for(const n of[1,2,3,4])s.put(ob(n),e,On(s,110,50+n,i=>[ti(i),5+62*i()**1.5],i=>.95+.65*i()));[[.42,.09,.05],[.1,.22,.34],[.33,.24,.13],[.45,.45,.42]].forEach((n,i)=>s.put(Fs({w:9,h:3,d:7,wall:[.62,.58,.48],roof:n,pitch:.36}),e,On(s,11,80+i,r=>[ti(r),26+34*r()],()=>1.1).map(r=>(r[3]=r[0]%1*.5,r)))),s.put(ab(),e,[[210,0,-176,.25,1.5],[-1500,0,-170,-.2,1.5]]),[[96,-196,.5],[150,-214,2.6],[262,-204,1.1],[330,-188,3],[-360,-200,.2],[-1420,-196,.9],[1350,-198,2.2]].forEach(([n,i,r],o)=>s.float(cc([[.78,.8,.8],[.62,.16,.08],[.1,.3,.45],[.75,.6,.12]][o%4]),e,[n,0,i,r,1.25]))}},landes:{surf:-10,from:-14,depth:900,hollow:14,height(s,e){const t=.55+.75*pn(s,3,40,21,3),n=Ye(_i(s/gt*11,.3,11,5),.93,.99);return 4.5*Ye(e,-8,70)+15*t*(1-.75*n)*Ye(e,62,104)+3*(pn(s,e,130,33,3)-.5)*Ye(e,50,90)-3*Ye(e,112,170)+13*Ye(e,165,190)*(.75+.5*pn(s,e,420,44,2))+16*pn(s,e,30,18,2)*Ye(e,200,800)},ground:`vec3 ground(vec3 p, vec3 N, float a, float b, float c, inout float rough, inout float tree, inout float fill) {
      float wood = smoothstep(166.0, 178.0, p.z + (b - 0.5) * 10.0), oyat = smoothstep(0.50, 0.72, n3(p * vec3(0.30, 0.1, 0.30)) + 0.25 * a) * smoothstep(76.0, 92.0, p.z);
      vec3 sand = mix(vec3(0.52, 0.40, 0.25), vec3(0.70, 0.56, 0.37), a * 0.6 + c * 0.4) * mix(0.55, 1.0, smoothstep(0.2, 1.6, p.y + b));
      vec3 pine = mix(vec3(0.010, 0.022, 0.008), vec3(0.050, 0.072, 0.022), tree);
      rough = mix(0.35, 1.5, wood); tree = mix(0.85, tree, wood);
      return mix(mix(sand, vec3(0.20, 0.21, 0.085), oyat * 0.75), pine, wood); }`,furnish(s){const e=s.solid(),t={trunk:[.15,.075,.045],leaf:[.052,.08,.024],height:13,spread:4.6,flat:.42,blobs:8};for(const i of[1,2,3])s.put(ac(i,t),e,On(s,190,20+i,r=>[ti(r),160+34*r()],r=>.8+.5*r(),1));s.put(cb(),e,[[150,1.2,14,.5,1.6],[-330,.8,6,2.4,1.4],[-930,2,34,1.2,1.6],[1600,1,14,.2,1.5],[-2100,1.4,20,3,1.4]]),s.put(lb(),e,[[260,s.surface(260,40),40,.1,1.7],[-560,s.surface(-560,40),40,0,1.7],[1900,s.surface(1900,40),40,0,1.7]]),s.put(hb(),e,On(s,260,9,i=>[ti(i),74+12*i()],()=>1,0).map(i=>(i[3]=Math.sin(i[0]*.9)*.35,i))),[[[.72,.7,.64],[.42,.12,.06],[.33,.05,.035]],[[.7,.66,.57],[.36,.13,.07],[.04,.17,.12]],[[.75,.73,.68],[.47,.16,.08],[.04,.12,.27]]].forEach(([i,r,o],a)=>s.put(Fs({w:13,h:6,d:10,wall:i,roof:r,trim:o,pitch:.3,lit:.55}),e,On(s,12,60+a,c=>[330+640*c(),104+30*c()],c=>1.15+.45*c(),1).map(c=>(c[3]=0,c)))),[[[.75,.62,.05],[.62,.04,.03]],[[.05,.12,.45],[.05,.12,.45]]].forEach((i,r)=>s.put(ub(i),e,On(s,22,40+r,o=>[ti(o),8+20*o()],()=>1.2))),[[.65,.08,.05],[.06,.33,.45],[.75,.55,.1]].forEach((i,r)=>s.put(fb(i),e,On(s,26,70+r,o=>[250+ti(o,900),24+26*o()],()=>1.2)))}},nazare:{surf:-14,from:-250,depth:1500,hollow:40,height(s,e){const t=s>gt/2?s-gt:s,n=Math.exp(-(((t-430)/150)**2)),i=Math.exp(-(((t+1750)/260)**2)),r=pn(s,e,60,13,4),o=e+235*Math.min(1,n*1.5)+170*Math.min(1,i*1.5)+34*(r-.5),a=Ye(n+i+Ye(pn(s,2,6,28,2),.52,.66),.04,.35),c=a*(Ye(o,0,9)*.4+Ye(o,13,24)*.34+Ye(o,30,44)*.26)*(50+62*Ye(e,-130,170)+16*(pn(s,e,24,6,3)-.5)),l=4*Ye(e,-10,60)+(10+60*pn(s,e,18,41,3))*Ye(e,90,420);return Math.max(c-9*Math.pow(_i(s/gt*230,e/60,230,7),2)*Ye(o,0,20)*a,e<-10?-6:l*(1-.8*a))},ground:`vec3 ground(vec3 p, vec3 N, float a, float b, float c, inout float rough, inout float tree, inout float fill) {
      float cliff = smoothstep(0.93, 0.78, N.y + (b - 0.5) * 0.12), bands = n3(vec3(p.x * 0.015 + a, p.y * 0.33 + a * 2.0, p.z * 0.015));
      float grain = n3(vec3(p.x * 0.55, p.y * 2.4, p.z * 0.55)), split = 1.0 - abs(n3(vec3(p.x * 0.35, p.y * 0.06, p.z * 0.35)) * 2.0 - 1.0);
      vec3 rock = mix(vec3(0.17, 0.100, 0.050), vec3(0.48, 0.345, 0.195), bands * 0.45 + c * 0.20 + grain * 0.35) * (1.0 - 0.30 * pow(split, 5.0) * grain); rock *= mix(0.35, 1.0, smoothstep(1.0, 7.0, p.y + b * 4.0));
      vec3 scrub = mix(vec3(0.045, 0.055, 0.020), vec3(0.19, 0.17, 0.085), tree);
      vec3 sand = mix(vec3(0.50, 0.39, 0.25), vec3(0.64, 0.52, 0.35), c);
      return mix(mix(sand, scrub, smoothstep(5.0, 11.0, p.y + a * 4.0)), rock, cliff); }`,furnish(s){const e=s.solid();s.put(db(),e,[[430,s.surface(430,-165)-1,-165,.12,1.5],[-1750,s.surface(-1750,-100)-1,-100,-.2,1.5]]);const t=[[.78,.77,.72],[.74,.7,.6],[.8,.8,.77]],n=[[.44,.14,.06],[.38,.12,.05],[.5,.19,.09]];for(let r=0;r<3;r++)s.put(Fs({w:11,h:6+r*2,d:9,wall:t[r],roof:n[r],pitch:.24}),e,On(s,105,30+r,o=>{const a=o()<.7?430+(o()-.5)*760:-1750+(o()-.5)*600,c=-40+330*o();return s.surface(a,c)>58?[a,c]:null},o=>.8+.4*o(),2).map(o=>(o[3]=Math.round(o[0]*7)%4?.1:1.6,o)));const i=[[.7,.12,.05],[.75,.68,.1]];[[60,-170,.4],[-160,-150,2.7],[700,-170,1.2],[-1300,-160,.4]].forEach(([r,o,a],c)=>s.float(cc(i[c%2]),e,[r,0,o,a,.95]))}},japon:{surf:-12,depth:1500,hollow:30,height(s,e){const t=pn(s,2,7,90,2),n=pn(s,e,24,15,5);return 3.2*Ye(e,-8,26)+Ye(e,46,380)*(12+190*Math.pow(n,1.6)*(.35+1.1*Ye(t,.3,.7)))+5*pn(s,e,330,3,2)*Ye(e,40,80)},ground:`vec3 ground(vec3 p, vec3 N, float a, float b, float c, inout float rough, inout float tree, inout float fill) {
      float bloom = smoothstep(0.52, 0.66, n3(p * vec3(0.018, 0.02, 0.018) + 4.0) + 0.22 * (b - 0.5)) * smoothstep(95.0, 45.0, p.y);
      vec3 wood = mix(vec3(0.012, 0.030, 0.012), vec3(0.070, 0.100, 0.028), a * 0.4 + tree * 0.6), pink = mix(vec3(0.42, 0.17, 0.21), vec3(0.85, 0.50, 0.55), tree);
      return mix(vec3(0.34, 0.30, 0.25) * (0.8 + 0.4 * c), mix(wood, pink, bloom), smoothstep(2.6, 5.5, p.y + tree * 2.5)); }`,isles(s,e){const t=e.soil(`vec3 ground(vec3 p, vec3 N, float a, float b, float c, inout float rough, inout float tree, inout float fill) {
        float ang = atan(p.z, p.x), gully = n3(vec3(cos(ang) * 14.0, 2.0, sin(ang) * 14.0)); float snow = smoothstep(430.0, 640.0, p.y + 330.0 * (gully - 0.5) + 60.0 * (a - 0.5)); rough = 0.12; tree = 0.8; fill = 0.9;
        return mix(mix(vec3(0.050, 0.075, 0.095), vec3(0.11, 0.105, 0.13), gully), vec3(0.88, 0.90, 0.95), snow); }`);return[Kd(t,[5e3,1450],4200,(i,r)=>{const a=1050*(Math.exp(-i*2.9)-Math.exp(-2.9))/(1-Math.exp(-2.9));return Math.min(a,1050*.905+9*Math.sin(r*5)+6*Math.sin(r*11))-22*i*(1-i)*4*_i(r*7,i*2,999,4)**3})]},furnish(s){const e=s.solid(),t={trunk:[.05,.035,.035],leaf:[.86,.47,.54],height:6.5,spread:3.9,flat:.6,blobs:9},n={trunk:[.12,.07,.05],leaf:[.03,.062,.026],height:10,spread:3.8,flat:.55,blobs:9};s.put(pb(),e,[[205,0,-196,.35,1.5],[-330,0,-150,-.4,1.25],[1300,0,-190,.2,1.5],[-1500,0,-180,-.2,1.4],[2250,0,-160,.3,1.3]]);for(const i of[1,2,3])s.put(ac(i,t),e,On(s,120,30+i,r=>[ti(r),24+60*r()],r=>1.1+.8*r()));for(const i of[5,6])s.put(ac(i,n),e,On(s,80,30+i,r=>[ti(r),18+150*r()],r=>.9+.7*r()));s.put(mb(),e,[[-260,250],[540,300],[1750,260],[-1900,280]].map(([i,r])=>[i,s.surface(i,r)-1,r,.3,1.9]));for(const[i,r]of[[0,[.05,.06,.07]],[1,[.07,.09,.11]]])s.put(Fs({w:9,h:3.2,d:7,wall:[.55,.49,.38],roof:r,trim:[.1,.06,.04],pitch:.5,lit:.4}),e,On(s,30,85+i,o=>[ti(o),30+44*o()],()=>1.15).map(o=>(o[3]=Math.sin(o[0])*.4,o)));[[60,-130,.6],[-120,-170,2.4],[420,-140,1.2],[1500,-130,2]].forEach(([i,r,o])=>s.float(cc([.24,.13,.07]),e,[i,0,r,o,1.1]))}},lofoten:{surf:-12,depth:1900,hollow:110,height(s,e){const t=hs(s,e+700,16,52,.6),n=hs(s,e+100,9,33,.72);return 2.6*Ye(e,-8,10)+5*pn(s,e,260,5,3)*Ye(e,6,40)+Ye(e,50,300)*(10+230*t)+Ye(e,170,850)*960*n},ground:`vec3 ground(vec3 p, vec3 N, float a, float b, float c, inout float rough, inout float tree, inout float fill) {
      float soft = smoothstep(4.0, 1.0, length(fwidth(p))), snow = smoothstep(0.58, 0.78, N.y + (b - 0.5) * 0.24 * soft + (a - 0.5) * 0.22) * smoothstep(2.4, 4.2, p.y + b * 1.6); rough = mix(0.7, 0.22, snow); tree = mix(tree, 0.95, snow); fill = mix(0.75, 1.0, snow);
      return mix(mix(vec3(0.018, 0.020, 0.025), vec3(0.085, 0.085, 0.095), tree), vec3(0.80, 0.85, 0.93), snow); }`,isles:s=>[[4300,-700,1500,760,3],[5800,800,1900,980,6],[-4500,-500,1600,800,9],[-6e3,900,1900,980,14]].map(([e,t,n,i,r])=>uc(s,[e,t],n,i,r,.8)),furnish(s){const e=s.solid(),t=[.78,.83,.9],n=[150,-340,760,-1180,1500,2150,-1950],i=(r,o)=>On(s,r,o,a=>[n[Math.floor(a()*n.length)]+(a()-.5)*210,2+30*a()],a=>1.5+.6*a(),0).map(a=>(a[1]=Math.max(1.2,a[1]),a[3]=Math.sin(a[0]*.7)*.35,a));s.put(Fs({w:8,h:3.6,d:7,wall:[.4,.03,.022],roof:t,trim:[.75,.75,.75],lit:1.5,stilts:1.6,pitch:.55}),e,i(46,5)),s.put(Fs({w:6,h:3.2,d:6,wall:[.46,.28,.05],roof:t,trim:[.75,.75,.75],lit:1.5,stilts:1.6,pitch:.55}),e,i(14,8)),[[100,-120,.5],[-240,-96,2.5],[640,-110,1],[-1100,-110,.4]].forEach(([r,o,a])=>s.float(cc([.55,.56,.56]),e,[r,0,o,a,1.3]))}},antarctique:{from:-120,depth:2400,hollow:200,height(s,e){const t=e+95*(pn(s,1,26,12,4)-.5)*2,n=hs(s,e+200,8,83,.6);return-14+(14+(34+16*pn(s,4,16,6,2)))*Ye(t,-4,5)+18*Ye(t,10,300)*pn(s,e,50,8,3)+860*n*Ye(e,480,1400)},ground:`vec3 ground(vec3 p, vec3 N, float a, float b, float c, inout float rough, inout float tree, inout float fill) {
      float soft = smoothstep(4.0, 1.0, length(fwidth(p))), rock = smoothstep(0.64, 0.44, N.y + (b - 0.5) * 0.16 * soft + (a - 0.5) * 0.24) * smoothstep(90.0, 170.0, p.y), side = smoothstep(0.85, 0.55, N.y) * smoothstep(75.0, 58.0, p.y);
      float bands = n3(vec3(p.x * 0.012 + a, p.y * 0.40 + a * 3.0, p.z * 0.012)), crack = 1.0 - abs(n3(vec3(p.x * 0.09, p.y * 0.03, p.z * 0.09)) * 2.0 - 1.0);
      vec3 ice = mix(mix(vec3(0.14, 0.44, 0.70), vec3(0.52, 0.77, 0.91), bands), vec3(0.03, 0.27, 0.54), pow(crack, 9.0) * 0.6);
      rough = mix(0.16, 0.5, max(side, rock)); tree = 0.92; fill = 1.0;
      return mix(mix(vec3(0.84, 0.89, 0.95), ice, side), mix(vec3(0.030, 0.030, 0.036), vec3(0.10, 0.095, 0.10), b), rock); }`,isles(s,e){const t=e.ice();return[[2600,-900,210,1,!0],[-3e3,-700,260,2,!0],[4200,250,330,3,!0],[-4600,350,300,4,!1],[1500,-3600,330,5,!1],[-1700,-3900,380,6,!0]].map(([n,i,r,o,a])=>{const c=new pt(Yo(o+60,{w:r*1.6,h:r*(a?.55:.85),d:r,flat:a,lumps:3}),t);return c.position.set(n,0,i),c})},furnish(s){const e=s.ice(),t=s.solid(),n=bs(4242),i=Zt?9:14;[[300,-300,84,!1],[-360,-310,92,!1],[860,-330,104,!0],[-1050,-330,96,!1],[1480,-310,90,!1],[2050,-330,98,!1],[-1650,-330,108,!0],[-2250,-310,94,!1],[150,-880,90,!1],[-800,-960,110,!0],[1300,-1e3,84,!1],[-1700,-900,90,!1],[2300,-940,110,!0]].forEach(([o,a,c,l],u)=>s.put(Yo(u+1,{w:c,h:c*(l?.62:.95),d:c*.75,flat:l,lumps:l?2:5,detail:Zt?14:22}),e,[[o,l?2:-c*.12,a,u*1.3,1]]));for(let o=0;o<i;o++){const a=9+16*n();s.put(Yo(o+30,{w:a,h:a*.8,d:a*.8,lumps:3,detail:10}),e,[0,1,2].map(c=>[ti(n),-a*.1,-230-210*n(),n()*6.28,.7+.6*n()]))}[[62,-486,1],[-105,-478,2],[235,-490,3],[-420,-484,4],[610,-480,5],[1150,-486,6],[-1200,-482,7],[1850,-482,8]].forEach(([o,a,c])=>{const l=13+5*n(),u=Yo(c+100,{w:l,h:3.4,d:l*.7,flat:!0,lumps:1,detail:10});s.float(u,e,[o,1.1,a,c,1]);const h=vb(6+Math.floor(n()*9),l*.42,c);s.float(h,t,[o,2.75,a,c,1])})}},atlantide:{surf:-8,depth:1500,hollow:95,height(s,e){const t=hs(s,e+420,9,71,.3),n=hs(s,e+60,8,44,.75),i=Ye(e,-6,620)*(26+250*t),r=17,o=i/r,a=o-Math.floor(o);return 2.4*Ye(e,-8,4)+r*(Math.floor(o)+Ye(a,.7,1))+Ye(e,420,1150)*620*n},ground:`vec3 ground(vec3 p, vec3 N, float a, float b, float c, inout float rough, inout float tree, inout float fill) {
      float soft = smoothstep(5.0, 1.5, length(fwidth(p))), wall = smoothstep(0.90, 0.62, N.y), wild = smoothstep(150.0, 270.0, p.y + 70.0 * (a - 0.5));
      float course = smoothstep(0.10, 0.22, abs(fract(p.y * 0.42) - 0.5)) , niche = smoothstep(0.30, 0.36, abs(fract(p.x * 0.11) - 0.5)) + smoothstep(0.55, 0.62, abs(fract(p.y / 17.0 + 0.12) - 0.42) * 2.0);
      vec3 marble = vec3(0.40, 0.385, 0.355) * (0.80 + 0.30 * b) * mix(1.0, 0.80 + 0.20 * course, soft) * mix(0.62, 1.0, clamp(niche, 0.0, 1.0)), paving = mix(vec3(0.20, 0.19, 0.17), vec3(0.028, 0.055, 0.034), smoothstep(0.38, 0.58, a * 0.6 + b * 0.4));
      vec3 rock = mix(vec3(0.016, 0.018, 0.022), vec3(0.085, 0.080, 0.076), b * 0.6 + c * 0.4); float wet = smoothstep(8.0, 2.0, p.y + 6.0 * (b - 0.5));
      rough = mix(0.35, 0.8, wild); tree = mix(0.95, tree, wild); fill = 0.95;
      return mix(mix(paving, marble, wall), rock, wild) * mix(1.0, 0.45, wet); }`,isles(s,e){const t=a=>{const u=(1-a)*9,h=u-Math.floor(u);return 430*(Math.floor(u)+Ye(h,.72,1))/9},n=e.marble(),i=[3300,900],r=new pt($l({front:8,side:12,r:.6,h:7.5}),n);r.position.set(i[0],426,i[1]),r.scale.setScalar(8),r.rotation.y=.9;const o=[0,1,2,3,4,5].map(a=>{const c=new pt(Kl({r:4,h:5}),n),l=2.4+a*.62;return c.position.set(i[0]+Math.cos(l)*900,190,i[1]+Math.sin(l)*900),c.scale.setScalar(9),c});return[Kd(s,i,1700,t),r,...o,uc(s,[-4200,700],1500,620,12,.7),uc(s,[-6200,-400],1500,520,5,.75)]},furnish(s){const e=s.marble(),t=s.solid(),n=(l,u)=>{const h=s.surface(l,u);return h>4&&Math.abs(s.surface(l+7,u)-h)<2.2&&Math.abs(s.surface(l-7,u)-h)<2.2&&Math.abs(s.surface(l,u+6)-h)<2.5&&Math.abs(s.surface(l,u-6)-h)<2.5},i=(l,u,h,f)=>On(s,l,u,d=>{for(let m=0;m<12;m++){const v=ti(d),g=8+h*d()**1.4;if(n(v,g))return[v,g]}return null},f,.4).map(d=>(d[3]=Math.sin(d[0]*.13)*.25,d));s.put($l(),e,i(34,11,420,l=>1.5+1.3*l())),s.put(Kl(),e,i(34,12,400,l=>1.2+1.5*l())),s.put(xb(),e,i(44,13,380,l=>1.1+1.3*l()));for(const[l,u]of[[0,[.44,.17,.09]],[1,[.62,.55,.44]]])s.put(Fs({w:5,h:2.8,d:4,wall:[.64,.59,.5],roof:u,trim:[.5,.44,.34],pitch:l?.08:.4,lit:1.3}),e,i(430,14+l,400,h=>1.2+1.3*h()));const r={trunk:[.05,.04,.03],leaf:[.022,.052,.026],height:6,spread:1,flat:2.6,blobs:6};s.put(ac(7,r),t,i(320,17,400,l=>1+.9*l())),s.put(yb(92),e,[[250,-14,-118,.25,1],[-1450,-20,-120,-.35,1.05],[1950,-18,-126,.4,.95]]),s.put(_b({n:5,span:15,h:30,deep:5.5}),e,[[-250,-4,-112,.18,1],[840,-6,-108,-.2,1.1],[-2150,-5,-112,.1,1.15]]);const o=bs(77),a=[],c=[];for(const l of[60,-560,520,1300,-980,-1800,2350])for(let u=0;u<9;u++)(u%3===1||o()>.72?c:a).push([l+u*13+2*o(),-5-2*o(),-92-u%2*16-3*o(),o()*3,.95+.15*o()]);s.put(uh({r:2.5,h:27}),e,a),s.put(uh({r:2.5,h:27,broken:.62}),e,c),s.put(Kl({r:11,h:9}),e,[[-60,-11,-74,0,1.1],[1120,-12,-80,0,1.2],[-1230,-12,-78,0,1]]),s.put($l({front:6,side:9,r:1.3,h:15}),e,[[430,-9,-78,.15,1],[-760,-10,-80,-.12,1.05],[1640,-9,-76,.1,1]])}}},hc=`
uniform samplerCube uSky; uniform vec3 uSunDir, uSunCol, uFar; uniform float uHazy, uKey;
vec3 around(vec3 n, float lift) { return textureLod(uSky, vec3(n.x, abs(n.y) + lift, n.z), 7.0).rgb; }
vec3 hazed(vec3 col, vec3 p) {
  float dist = distance(p, cameraPosition), hz = 1.0 - exp(-max(dist - 150.0, 0.0) * 0.00033 * uHazy * exp(-p.y * 0.0012));
  vec3 air = textureLod(uSky, normalize(vec3(p.x - cameraPosition.x, 40.0, p.z - cameraPosition.z)), 5.0).rgb;
  return mix(col, air * uFar, hz);
}`,Zl=`
float h(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }`,Jl=`
#ifdef USE_INSTANCING
vec4 put(vec4 p) { return instanceMatrix * p; } vec3 aim(vec3 n) { return mat3(modelMatrix) * mat3(instanceMatrix) * n; }
#else
vec4 put(vec4 p) { return p; } vec3 aim(vec3 n) { return mat3(modelMatrix) * n; }
#endif
`,Sb=`
vec3 iceColor(vec3 p, vec3 N, out float cap) {
  float a = n3(p * 0.055), b = n3(p * 0.24), c = n3(p * 0.95), bands = n3(vec3(p.x * 0.012 + a, p.y * 0.42 + a * 3.0, p.z * 0.012));
  vec3 ice = mix(vec3(0.14, 0.44, 0.70), vec3(0.50, 0.75, 0.90), bands * 0.75 + 0.25 * c);
  float crack = 1.0 - abs(n3(vec3(p.x * 0.10, p.y * 0.05, p.z * 0.10) + 7.0) * 2.0 - 1.0); ice = mix(ice, vec3(0.05, 0.30, 0.54), pow(crack, 14.0) * 0.55);
  cap = smoothstep(0.42, 0.70, N.y + (b - 0.5) * 0.16); return mix(ice, vec3(0.84, 0.89, 0.95), cap);
}
vec3 iceLight(vec3 p, vec3 w, vec3 N) {
  float cap, b = n3(p * 0.24), c = n3(p * 0.95); vec3 alb = iceColor(p, N, cap), V = normalize(cameraPosition - w), L = uSunDir;
  vec3 n = normalize(N + (vec3(b, c, n3(p * 0.4 + 3.0)) - 0.5) * mix(0.55, 0.22, cap)); float NL = max(dot(n, L), 0.0), low = smoothstep(5.0, 0.0, w.y + b * 3.0);
  alb = mix(alb, vec3(0.05, 0.42, 0.55), low * 0.65 * (1.0 - cap));
  vec3 col = alb * (uSunCol * 3.6 * uKey * NL + around(n, 0.2) * 0.95);
  col += uSunCol * vec3(0.05, 0.36, 0.50) * (0.30 + 1.3 * pow(max(dot(-V, L), 0.0), 2.0)) * (1.0 - cap) * (0.45 + 0.55 * b) * (1.0 - 0.6 * NL);
  col += uSunCol * 2.2 * pow(max(dot(n, normalize(L + V)), 0.0), 70.0) * (1.0 - 0.7 * cap); return col;
}`;class bb{constructor(e,t){this.waves=t,this.hits=[],this.floats=[],this.group=new Ei,this.isles=new Ei,this.offset=400,this.shared={uSky:{value:e.texture},uSunDir:{value:Kt.dir},uSunCol:{value:Kt.color},...xo("far"),uHazy:{value:1},uKey:{value:1},uTime:{value:0}}}soil(e){return new kt({side:cn,uniforms:this.shared,vertexShader:"attribute float occ; varying float vO; varying vec3 vW, vN, vP; void main() { vO = occ; vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; varying float vO; varying vec3 vW, vN, vP; ${hc} ${Zl}
        ${e}
        void main() {
          vec3 N = normalize(vN); if (N.y < 0.0) N = -N;
          float a = n3(vP * vec3(0.05, 0.05, 0.05)), b = n3(vP * vec3(0.16, 0.10, 0.16)), c = n3(vP * 0.42), rough = 0.75, tree = b * 0.5 + c * 0.5, fill = 0.75;
          vec3 alb = ground(vP, N, a, b, c, rough, tree, fill);
          vec3 n = normalize(N + (vec3(b, c, a) - 0.5) * vec3(rough, rough * 0.4, rough));
          float NL = max(dot(n, uSunDir), 0.0);
          vec3 amb = around(n, 0.2);
          float cav = clamp(vO, 0.0, 1.2); vec3 col = alb * (uSunCol * 4.2 * uKey * NL * (0.45 + 0.55 * tree) * smoothstep(0.1, 0.95, cav) + amb * fill * cav * cav);
          gl_FragColor = vec4(hazed(col, vW), 1.0); }`})}solid(){return new kt({side:cn,uniforms:this.shared,vertexShader:`attribute vec3 tint; attribute vec2 extra; uniform float uTime; varying vec3 vC, vW, vN; varying float vGlow; ${Jl}
        void main() { vC = tint; vGlow = extra.x; vec4 w = modelMatrix * put(vec4(position, 1.0)); float gust = sin(uTime * 1.7 + w.x * 0.09) + 0.5 * sin(uTime * 3.9 + w.x * 0.31 + w.y * 0.4);
          w.xz += vec2(0.55, 0.8) * gust * extra.y * 0.55; vW = w.xyz; vN = aim(normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; varying vec3 vC, vW, vN; varying float vGlow; ${hc}
        void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float NL = dot(n, uSunDir);
          vec3 col = vC * (uSunCol * 3.6 * uKey * (max(NL, 0.0) + 0.22 * max(-NL, 0.0)) + around(n, 0.25) * 0.85) + vC * vGlow * 2.6;
          gl_FragColor = vec4(hazed(col, vW), 1.0); }`})}marble(){return new kt({side:cn,uniforms:this.shared,vertexShader:`attribute vec3 tint; attribute vec2 extra; varying vec3 vC, vW, vN, vP; varying vec2 vE; ${Jl}
        void main() { vC = tint; vE = extra; vP = position; vec4 w = modelMatrix * put(vec4(position, 1.0)); vW = w.xyz; vN = aim(normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; varying vec3 vC, vW, vN, vP; varying vec2 vE; ${hc} ${Zl}
        void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float metal = step(vE.y, -0.5), near = smoothstep(900.0, 60.0, distance(vW, cameraPosition));
          float a = n3(vW * 0.16), b = n3(vW * vec3(1.1, 0.16, 1.1)), c = n3(vW * 1.7), vein = 1.0 - abs(n3(vW * 0.42 + a * 2.0) * 2.0 - 1.0);
          n = normalize(n + (vec3(b, c, a) - 0.5) * mix(0.22, 0.16, metal) * near); float NL = max(dot(n, uSunDir), 0.0); vec3 V = normalize(cameraPosition - vW);
          float grime = smoothstep(0.35, 0.80, b * 0.65 + a * 0.45), algae = smoothstep(15.0, 2.0, vW.y + 9.0 * (b - 0.5));
          vec3 alb = vC * mix(1.0, 0.42 + 0.35 * c, grime * 0.8) * (1.0 - 0.28 * pow(vein, 9.0)); alb = mix(alb, vec3(0.030, 0.060, 0.034) * (0.6 + 0.9 * c), algae * 0.85);
          vec3 col = alb * (uSunCol * 3.4 * uKey * NL + around(n, 0.22) * 0.95);
          vec3 R = reflect(-V, n); R.y = abs(R.y); vec3 shine = vC * (textureLod(uSky, R, 4.5).rgb * 1.25 + uSunCol * 5.0 * pow(max(dot(n, normalize(uSunDir + V)), 0.0), 34.0)) * mix(1.0, 0.45, grime);
          col = mix(col, shine + col * 0.22, metal * (1.0 - algae)) + vC * max(vE.x, 0.0) * 2.4;
          gl_FragColor = vec4(hazed(col, vW), 1.0); }`})}ice(){return new kt({uniforms:this.shared,vertexShader:`varying vec3 vP, vW, vN; ${Jl}
        void main() { vec4 p = put(vec4(position, 1.0)); vP = p.xyz; vec4 w = modelMatrix * p; vW = w.xyz; vN = aim(normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; varying vec3 vP, vW, vN; ${hc} ${Zl} ${Sb}
        void main() { gl_FragColor = vec4(hazed(iceLight(vP, vW, normalize(vN)), vW), 1.0); }`})}put(e,t,n){const i=new Ih(e,t,n.length*2),r=new Fe,o=new Jt,a=new R(0,1,0);return n.forEach(([c,l,u,h=0,f=1],d)=>{o.setFromAxisAngle(a,h);for(const[m,v]of[[0,0],[1,c>0?-gt:gt]])i.setMatrixAt(d*2+m,r.compose(new R(c+v,l,u),o,new R().setScalar(f)))}),i.frustumCulled=!1,this.group.add(i),i}float(e,t,[n,i,r,o=0,a=1]){for(const c of[0,n>0?-gt:gt]){const l=new pt(e,t);l.position.set(n+c,i,r),l.rotation.y=o,l.scale.setScalar(a),l.userData.draft=i,this.group.add(l),this.floats.push(l)}}build({coast:e,offset:t,haze:n,far:i,key:r}){for(const l of[this.group,this.isles])l.traverse(u=>{u.geometry?.dispose(),u.material?.dispose(),u.dispose?.()}),l.clear();const o=Mb[e];this.offset=t,this.floats=[],Wr(this.shared,{hazy:n,far:i,key:r});const a=this.soil(o.ground);this.surface=(l,u)=>o.height((l%gt+gt)%gt,u)-.8;const c=new pt(wb(o),a);c.frustumCulled=!1,this.group.add(c),o.surf!==void 0&&this.group.add(this.surfLine(o.surf));for(const l of o.isles?.(a,this)??[])l.frustumCulled=!1,this.isles.add(l);o.furnish?.(this)}surfLine(e){const t=new Zn(gt*2,1,900,6);t.translate(0,.5,0);const n=new pt(t,new kt({transparent:!0,depthWrite:!1,side:cn,uniforms:this.shared,vertexShader:`uniform float uTime; varying vec2 vP; varying float vD; float h(float n) { return fract(sin(n) * 43758.5453); } float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h(i), h(i + 1.0), f); }
        void main() { vec3 p = position; float t = uTime * 0.22; vP = vec2(p.x, p.y); p.y *= 3.0 + 9.0 * n1(p.x * 0.012 + t) * n1(p.x * 0.05 - t * 0.7) + 2.0 * n1(p.x * 0.2 + t * 3.0); p.y -= 1.0; vec4 w = modelMatrix * vec4(p, 1.0); vD = distance(w.xyz, cameraPosition); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform vec3 uSunCol; uniform float uTime; varying vec2 vP; varying float vD; float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        float n2(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main() { float n = n2(vec2(vP.x * 0.10 + uTime * 0.2, vP.y * 2.6 - uTime * 0.5)) * 0.6 + n2(vec2(vP.x * 0.32, vP.y * 6.0 - uTime)) * 0.4; float a = smoothstep(1.0, 0.25, vP.y + (n - 0.5) * 0.9) * 0.95;
          gl_FragColor = vec4(mix(uSunCol * 1.15 + 0.12, vec3(0.70, 0.80, 0.92), 1.0 - exp(-vD * 0.00035)) * (0.72 + 0.4 * n), a); if (a < 0.01) discard; }`}));return n.position.z=e,n.frustumCulled=!1,n.renderOrder=20,n}update(e,t=0){this.shared.uTime.value=t,this.group.position.set(Math.round(e.x/gt)*gt,0,e.z+this.offset),this.isles.position.set(e.x*.97,0,e.z);for(const n of this.floats){const i=n.position.x+this.group.position.x;if(n.visible=Math.abs(i-e.x)<1500,!n.visible||Math.abs(i-e.x)>700)continue;const r=this.waves.heights(i,n.position.z+this.group.position.z,this.hits);r.length&&(n.position.y=n.userData.draft+r[0].y),n.rotation.z=.05*Math.sin(t*.7+i*.05),n.rotation.x=.04*Math.sin(t*.55+i*.09)}}}function wb({height:s,from:e=-12,depth:t=1500,hollow:n=75}){const[i,r]=Zt?[860,66]:[1500,110],o=gt*2,a=new Float32Array((i+1)*(r+1)*3),c=[];for(let h=0;h<=r;h++){const f=e+t*Math.pow(h/r,1.7);for(let d=0;d<=i;d++){const m=(h*(i+1)+d)*3,v=(d/i-.5)*o;if(a[m]=v,a[m+1]=s((v%gt+gt)%gt,f)-.8,a[m+2]=f,d<i&&h<r){const g=h*(i+1)+d;c.push(g,g+i+1,g+1,g+1,g+i+1,g+i+2)}}}const l=new Ft;l.setAttribute("position",new At(a,3)),l.setIndex(c),l.computeVertexNormals();const u=new Float32Array((i+1)*(r+1));for(let h=0;h<=r;h++)for(let f=0;f<=i;f++){const d=(v,g)=>a[(Mt.clamp(g,0,r)*(i+1)+(v%i+i)%i)*3+1];let m=0;for(const v of[2,5,9])m+=(d(f-v,h)+d(f+v,h))/2-d(f,h);u[h*(i+1)+f]=Mt.clamp(1-m/n,.12,1.25)}return l.setAttribute("occ",new At(u,1)),l}const Zd=Zt?700:1500,as=34,Tb={snow:{share:1,fall:1.9,size:.03,flutter:.5,tint:[.92,.95,1],solid:.85,petal:0},rain:{share:1,fall:15,size:.022,flutter:.1,tint:[.75,.84,.92],solid:.7,petal:0},petals:{share:.6,fall:.9,size:.055,flutter:1.5,tint:[1,.56,.66],solid:.95,petal:1}};class Eb{constructor(e){const t=new Zn(1,1),n=new Gh;n.index=t.index,n.setAttribute("position",t.attributes.position);const i=new Float32Array(Zd*4);for(let h=0;h<i.length;h++)i[h]=Math.sin(h*12.9898+4.1)*43758.5453%1;n.setAttribute("seed",new io(i.map(Math.abs),4)),n.instanceCount=0;const{uDepth:r,uRes:o,uNear:a,uFar:c,uSunCol:l,uFill:u}=e.material.uniforms;this.uniforms={uDepth:r,uRes:o,uNear:a,uFar:c,uSunCol:l,uFill:u,...xo("tint","drift","camVel"),uTime:{value:0},uSize:{value:0},uFlutter:{value:0},uSolid:{value:1},uPetal:{value:0},uUnit:{value:1}},this.mesh=new pt(n,new kt({transparent:!0,depthTest:!1,depthWrite:!1,blending:Yc,blendSrc:sr,blendDst:Zi,blendSrcAlpha:sr,blendDstAlpha:Zi,uniforms:this.uniforms,vertexShader:`attribute vec4 seed; uniform vec3 uDrift, uCamVel; uniform float uTime, uSize, uFlutter, uPetal, uUnit; varying vec2 vQ; varying float vZ, vA, vTurn;
        void main() { float s = seed.w * 6.283; vec3 p = seed.xyz * ${as.toFixed(1)} + uDrift * uTime * (0.75 + 0.5 * seed.w) + uFlutter * vec3(sin(uTime * 1.3 + s), 0.35 * sin(uTime * 2.1 + s * 3.0), cos(uTime * 1.1 + s * 2.0));
          vec3 o = p - cameraPosition / uUnit + ${(as/2).toFixed(1)}; o -= ${as.toFixed(1)} * floor(o / ${as.toFixed(1)}); vec4 c = viewMatrix * vec4(cameraPosition + (o - ${(as/2).toFixed(1)}) * uUnit, 1.0);
          vec3 v = mat3(viewMatrix) * (uDrift - uCamVel / uUnit); vec2 d = v.xy; float l = length(d); d = l > 0.01 ? d / l : vec2(0.0, 1.0); float size = uSize * (0.6 + 0.8 * seed.y), turn = uTime * (2.0 + 3.0 * seed.x) + s; vTurn = abs(cos(turn)) * 0.8 + 0.2;
          float cs = cos(turn * 0.6), sn = sin(turn * 0.6); vec2 q = mix(position.xy, mat2(cs, sn, -sn, cs) * (position.xy * vec2(1.0, mix(1.0, vTurn, uPetal))), uPetal);
          c.xy += (d * dot(q, d) * (1.0 + min(l * 0.018 / max(size, 0.01), 7.0) * (1.0 - 0.7 * uPetal)) + vec2(-d.y, d.x) * dot(q, vec2(-d.y, d.x))) * size * uUnit;
          vQ = position.xy * 2.0; vZ = -c.z; vA = smoothstep(0.5, 2.0, -c.z / uUnit) * smoothstep(${(as/2).toFixed(1)}, ${(as*.32).toFixed(1)}, length(o - ${(as/2).toFixed(1)})); gl_Position = projectionMatrix * c; }`,fragmentShader:`varying vec2 vQ; varying float vZ, vA, vTurn; uniform sampler2D uDepth; uniform vec2 uRes; uniform float uNear, uFar, uSolid, uPetal; uniform vec3 uSunCol, uTint, uFill;
        void main() { float d = texture2D(uDepth, gl_FragCoord.xy / uRes).r, z = uNear * uFar / (uFar - d * (uFar - uNear)); if (vZ > z) discard;
          float a = smoothstep(1.0, mix(0.1, 0.7, uPetal), length(vQ * mix(vec2(1.0), vec2(1.0, 1.35), uPetal))) * vA * uSolid; if (a < 0.01) discard;
          gl_FragColor = vec4(uTint * (uSunCol * mix(0.9, 0.75 * vTurn + 0.3, uPetal) + vec3(0.42, 0.50, 0.62) * uFill) * a, a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.scene.add(this.mesh)}set(e){const t=Tb[e];if(this.mesh.visible=!!t,!t)return;const{share:n,fall:i,...r}=t;this.mesh.geometry.instanceCount=Math.round(Zd*n),Wr(this.uniforms,{...r,drift:[1.4,-i,-8*.8]})}update(e,t){this.uniforms.uTime.value=e,this.uniforms.uUnit.value=Gt.size,this.uniforms.uCamVel.value.copy(t)}}const Jd=90;class Ab{constructor(e){const t=new Ft;this.points=new Float32Array(Jd*18),t.setAttribute("position",new At(this.points,3)),t.setDrawRange(0,0),this.mesh=new pt(t,new kt({side:cn,transparent:!0,depthWrite:!1,blending:pu,uniforms:{uPower:{value:0}},vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uPower; void main() { gl_FragColor = vec4(vec3(11.0, 13.0, 17.0) * uPower, 1.0); }"})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh),this.set(!1)}set(e){this.on=e,this.wait=3+4*Math.random(),this.age=9,this.light=0,this.mesh.visible=!1}strike(e){const t=e.getWorldDirection(new R),n=Math.atan2(t.x,t.z)+(Math.random()-.5)*1.1,i=1700+1500*Math.random(),r=[Math.cos(n),-Math.sin(n)],o=this.points;let a=0;const c=(l,u,h,f,d)=>{for(;u>f&&a<Jd;){const m=l+(Math.random()-.5)*95+d*26,v=u-28-34*Math.random(),g=h*.965;[[l-h,u],[l+h,u],[m+g,v],[l-h,u],[m+g,v],[m-g,v]].forEach(([y,_],x)=>o.set([y*r[0],_,y*r[1]],(a*6+x)*3)),a++,!d&&Math.random()<.16&&c(m,v,h*.45,v-260*Math.random(),Math.random()<.5?-1:1),l=m,u=v,h=g}};c((Math.random()-.5)*300,1150,4.2,-10,0),this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,a*6),this.mesh.position.set(e.position.x+Math.sin(n)*i,0,e.position.z+Math.cos(n)*i),this.age=0}update(e,t){if(!this.on)return!1;this.wait-=e,this.age+=e;const n=this.wait<=0;n&&(this.strike(t),this.wait=7+8*Math.random());const i=this.age;return this.light=i<.1?1:i<.2?.25:i<.32?.8:Math.max(0,.8-(i-.32)*2.2),this.mesh.visible=this.light>.02,this.mesh.material.uniforms.uPower.value=this.light,n}}const Qd=Zt?110:230,ep=260,tp=(s,e)=>s-e*Math.round(s/e),Rb=s=>{let e=0,t=Ue-1;for(;t-e>1;){const n=e+t>>1;An[n]<=s?e=n:t=n}return e+(s-An[e])/(An[t]-An[e]||1)};class Cb{constructor(e,t){this.waves=e,this.frame=Kh();const n=bs(777);this.bits=Array.from({length:Qd},()=>({x:n()*ep,m:n()*ah,size:.16+.75*n()**3,turn:n()*6.28,spin:(n()-.5)*.3})),this.mesh=new Ih(Yo(9,{w:1,h:.75,d:.8,lumps:2,detail:4}),t,Qd),this.mesh.frustumCulled=!1}update(e,t){const{waves:n,frame:i,mesh:r}=this,o=e.pos;this.bits.forEach((a,c)=>{const l=o.z+tp(a.m-n.flow-o.z,ah),u=o.x+tp(a.x-o.x,ep),h=n.indexAt(l),f=Rb(l+h*hn.spacing),d=Math.hypot(u-o.x,l-o.z);d<60?n.frame(u,f,h,i):(n.point(u,f,h,i.p),i.n.set(0,1,0),i.tx.set(1,0,0),i.ts.set(0,0,1));const m=Mt.smoothstep(Math.hypot(i.p.x-o.x,i.p.y-o.y,i.p.z-o.z),.7,2.2),v=a.size*m*(1-Mt.smoothstep(d,105,128))*(i.p.b>.6?.4:1);np.makeBasis(i.tx,i.n,i.ts),ip.setFromRotationMatrix(np).multiply(Lb.setFromAxisAngle(Db,a.turn+a.spin*t)),r.setMatrixAt(c,Pb.compose(Ib.set(i.p.x,i.p.y,i.p.z).addScaledVector(i.n,.12*v),ip,Nb.setScalar(Math.max(v,1e-4))))}),r.instanceMatrix.needsUpdate=!0}}const np=new Fe,Pb=new Fe,ip=new Jt,Lb=new Jt,Db=new R(0,1,0),Ib=new R,Nb=new R,{clamp:vi,smoothstep:Lo,damp:Dt}=Mt,Pi=()=>new R,fc=Object.keys(xh),Ub={run:8.5,top:12.5},Ql=Math.PI*2,eu=new R(0,1,0),Fb=48,Ob={steer:0,pump:!1,brake:!1,flip:0,jump:!1,grab:!1,power:null},nl=s=>{let e=0;for(;e<Ue-1&&An[e]<s;)e++;return e},Tr=Pi(),Er=Pi(),tu=Pi(),en=Pi(),zb=Pi(),ni=Pi(),sp=Pi(),nu={},dc=new Fe,cs=new Jt,bn=new Jt;class Bb{constructor(e){this.waves=e,this.frame=Kh(),this.events=[],this.pos=Pi(),this.vel=Pi(),this.q=new Jt,this.normal=new R(0,1,0),this.spinRate=Pi(),this.newRun(),this.reset(0,0,1)}newRun(){this.score=0,this.combo=1,this.comboTime=0,this.done=new Map,this.last="",this.bonus=1,this.mana=0,this.tried=fc.map(()=>0)}get pace(){return Math.sqrt(this.waves.size)}get crest(){return hn.height*this.waves.size}reset(e,t,n){this.waves.open(e,t),this.k=e,this.c=nl(27),this.psi=n>0?.35:Math.PI-.35,this.waves.frame(t,this.c,e,this.frame),this.pos.set(t,this.frame.p.y,this.frame.p.z),this.vel.set(n*15,0,-2),this.normal.copy(this.frame.n),Object.assign(this,{grounded:!0,wiped:0,airTime:0,steer:0,lean:0,carve:0,crouch:.35,charge:0,revert:0,sun:1,foam:0,tube:0,tubeTime:0,lost:0,boardRoll:0,boardYaw:0,boardOut:0,tuck:0,rise:0,five:0,lay:0,style:null,styleTime:0,speed:15,height:0,yaw:0,flip:0,grabTime:0,grabbing:!1,peak:0,impact:0,pumping:0,airLeft:0,shield:1.2,boost:0,feat:null,stunt:null,pose:0,featIn:0,featSpin:0}),this.orient(1)}axes(e){Tr.copy(e.tx).multiplyScalar(Math.cos(this.psi)).addScaledVector(e.ts,Math.sin(this.psi)),Er.crossVectors(Tr,e.n)}orient(e){this.axes(this.frame),dc.makeBasis(Er,this.frame.n,ni.copy(Tr).negate()),cs.setFromRotationMatrix(dc),cs.multiply(bn.setFromAxisAngle(ni.set(0,1,0),this.revert)),cs.multiply(bn.setFromAxisAngle(ni.set(0,0,1),-this.lean*.62)),this.q.slerp(cs,e)}step(e,t){this.tap=t.jump&&!this.held,this.held=t.jump,this.flick=!!t.power&&!this.power,this.power=t.power,this.boost=Math.max(0,this.boost-e),this.comboTime=Math.max(0,this.comboTime-e),this.comboTime||(this.combo=1),this.shield=Math.max(0,this.shield-e),this.impact=Dt(this.impact,0,5,e),this.wiped>0?this.tumble(e):this.grounded?this.ground(e,t):this.air(e,t)}ground(e,t){const n=this.frame;this.waves.frame(this.pos.x,this.c,this.k,n),this.axes(n);const i=vi(n.p.y/this.crest,0,1);tu.copy(n.ts).multiplyScalar(-8*(1-.5*i)),en.copy(this.vel).sub(tu);let r=en.dot(Tr);const o=en.dot(Er);this.flick&&this.surge();const a=Lo(this.boost,0,.6);this.steer=Dt(this.steer,t.steer,9,e),this.psi+=this.steer*Wn.turn*(.45+.55*Lo(r,2,12))*e,this.charge=t.jump?Math.min(1,this.charge+e*1.8):this.charge,this.pumping=Dt(this.pumping,t.pump?1:0,6,e);const c=t.brake?6:((t.pump?Wn.pump:Wn.cruise)+this.charge*2)*this.pace*(1+.3*a),l=r<c?Wn.thrust*(1+a)*(c-r):-(t.brake?1.1:.32)*(r-c),u=-5*o,h=sp.set(0,-11.5,0);h.addScaledVector(n.n,-h.dot(n.n)),this.vel.addScaledVector(Tr,(l+Math.min(7,Math.abs(u)*.42))*e).addScaledVector(Er,u*e).addScaledVector(h,e),this.carve=Dt(this.carve,vi(-o/7,-1.4,1.4),12,e),this.lean=Dt(this.lean,vi(this.steer*Lo(r,2,14)*.95+this.carve*.15,-1.1,1.1),7,e),this.revert=Dt(this.revert,0,7,e),zb.copy(this.pos),this.pos.addScaledVector(this.vel,e),this.c=this.waves.nearest(this.pos.x,this.pos.z,this.pos.y,this.k,this.c);const f=hn.spacing/2,d=this.waves.wave(this.k).zc;this.pos.z<d-f?(this.k++,this.c=this.waves.nearest(this.pos.x,this.pos.z,this.pos.y,this.k,Ue-2)):this.pos.z>d+f&&(this.k--,this.c=this.waves.nearest(this.pos.x,this.pos.z,this.pos.y,this.k,1)),this.waves.frame(this.pos.x,this.c,this.k,n);const m=this.vel.dot(n.n),v=this.vel.y>5,g=!t.jump&&this.charge>0;if(g||m>Fb*e&&v||n.n.y<-.12&&this.vel.y>1)return g&&this.vel.addScaledVector(n.n.y>.5?n.n:eu,Wn.pop*(.75+.55*this.charge)),this.charge=0,this.launch();if(n.n.y<-.35)return this.launch();const p=this.vel.length();this.vel.addScaledVector(n.n,-m);const y=this.vel.length();y>.1&&m<0&&this.vel.multiplyScalar(Math.min(1.02,1+.9*(p/y-1))),this.pos.set(n.p.x,n.p.y,n.p.z),this.normal.copy(n.n),this.speed=en.copy(this.vel).sub(tu).length(),this.height=n.p.y,this.sun=Dt(this.sun,Math.exp(-n.p.sun*.6),8,e),this.foam=n.p.foam,this.rise=Dt(this.rise,v||this.vel.y>3?Lo(i,.5,.95):0,7,e);const _=vi(.34+(.42+.22*(1-i))*Math.abs(this.steer)+.3*this.charge+.16*this.pumping+this.impact*.5-.5*this.rise,0,1);this.crouch=Dt(this.crouch,_,8,e),this.orient(1-Math.exp(-e*20)),this.stylish(e,t),this.hazards(e,n)}hazards(e,t){const n=this.waves.heights(this.pos.x,this.pos.z,this.hits??=[]),i=n.length>=3?n[1].y-this.pos.y:99,r=i<9*this.waves.size&&this.pos.y<n[1]?.y;if(this.tube=Dt(this.tube,r?1:0,r?5:3,e),r?this.tubeTime+=e:this.tube<.2&&this.leaveTube(),this.shield>0)return;if(i<.75&&t.p.b>.72&&this.pos.y<4)return this.wipe("Te cayó el labio de la ola encima");const o=t.p.b>.9&&t.p.foam>.75&&t.p.a>.35&&this.pos.y>.5;this.lost=Math.max(0,this.lost+(o?e:-e*2)),o&&this.vel.multiplyScalar(1-e*.8),this.lost>.8&&this.wipe("Te tragó la espuma")}leaveTube(){this.tubeTime>.5&&this.award({tube:this.tubeTime},`Tubo ${this.tubeTime.toFixed(1).replace(".",",")} s`,Mm(this.tubeTime),{since:this.tubeTime}),this.tubeTime=0}stylish(e,t){const n=t.grab&&!t.jump&&this.speed>7&&!this.tubeTime?Math.abs(this.steer)<.45?"five":"lay":null;this.five=Dt(this.five,n==="five"?1:0,5,e),this.lay=Dt(this.lay,n==="lay"?1:0,6,e),n!==this.style&&(this.endStyle(),this.style=n),n&&(this.styleTime+=e)}endStyle(){this.style&&this.styleTime>=Sm&&this.award({style:this.style,held:this.styleTime},bm[this.style],wm(this.styleTime),{hop:!0,since:this.styleTime}),this.style=null,this.styleTime=0}surge(){if(this.charge=0,this.mana<zo.boost-1e-6)return this.events.push({type:"dry"});this.mana=Math.max(0,this.mana-zo.boost),this.boost=zo.time,this.vel.addScaledVector(Tr,7),this.events.push({type:"boost"})}launch(){this.leaveTube(),this.endStyle();const e=this.pos.z,t=this.waves.wave(this.k).zc,n=this.pos.y>5&&this.vel.y>3;Object.assign(this,{grounded:!1,airTime:0,yaw:0,flip:0,grabTime:0,peak:0,tube:0,takeoff:this.pos.y,over:!1,clear:!1,under:0,move:null,moves:[],feat:null,stunt:null,five:0,lay:0}),this.spinRate.set(0,0,0);const i=this.boost>0,r=8*this.pace*(i?1.18:1);if(i&&(this.vel.y*=1.06),this.vel.y>r&&(this.vel.y=r+(this.vel.y-r)*.32),n){const o=this.vel.y**2,a=this.pos.y+o/(2*Wn.gravity);this.over=-Math.sin(this.psi)>Wn.cross&&a>this.crest+1;const c=(this.vel.y+Math.sqrt(o+2*Wn.gravity*Math.max(0,this.pos.y-(this.over?2.5:0))))/Wn.gravity;this.vel.z=(t+this.waves.reach(this.over?-30:23)-e)/c,this.vel.x*=.8}this.events.push({type:"launch",power:vi(this.vel.y/12,.2,1)})}air(e,t){this.monster(e,t),this.feat&&(t=Ob);const n=Wn.gravity;if(this.airTime+=e,this.vel.y-=n*e,this.pos.addScaledVector(this.vel,e),this.speed=this.vel.length(),this.height=this.pos.y,this.peak=Math.max(this.peak,this.pos.y-this.crest),this.airLeft=Math.max(0,(this.vel.y+Math.sqrt(Math.max(0,this.vel.y**2+2*n*this.pos.y)))/n),this.lean=Dt(this.lean,0,5,e),this.revert=Dt(this.revert,0,8,e),this.sun=Dt(this.sun,1,5,e),this.steer=Dt(this.steer,t.steer,9,e),this.rise=Dt(this.rise,0,1.6,e),this.grabbing=t.grab&&!this.move,this.grabbing&&(this.grabTime+=e),this.crouch=Dt(this.crouch,t.grab||t.flip||t.steer?.92:this.airLeft<.45?.3:.62,7,e),t.steer||t.flip)this.spinRate.x=Dt(this.spinRate.x,t.flip*Wn.flip,7,e),this.spinRate.y=Dt(this.spinRate.y,-t.steer*Wn.spin,7,e),this.spinRate.z=Dt(this.spinRate.z,0,7,e);else{en.copy(this.vel),en.z+=hn.speed,en.y=0,en.lengthSq()<1&&en.set(1,0,0),en.normalize(),Er.crossVectors(en,eu),dc.makeBasis(Er,eu,ni.copy(en).negate()),cs.setFromRotationMatrix(dc),bn.copy(this.q).invert().multiply(cs),bn.w<0&&bn.set(-bn.x,-bn.y,-bn.z,-bn.w);const m=2*Math.acos(vi(bn.w,-1,1)),v=Math.sqrt(Math.max(1e-8,1-bn.w*bn.w)),g=Math.min(9,m*(1.6+7*Lo(1.3-this.airLeft,0,1.1)));ni.set(bn.x,bn.y,bn.z).multiplyScalar(g/v),this.spinRate.lerp(ni,1-Math.exp(-e*9))}this.feat||this.boardTrick(e,t),this.flip+=this.spinRate.x*e,this.yaw+=this.spinRate.y*e;const r=this.spinRate.length();r>1e-4&&this.q.multiply(cs.setFromAxisAngle(ni.copy(this.spinRate).divideScalar(r),r*e)).normalize();const o=this.waves.indexAt(this.pos.z);if(o!==this.k&&(this.c=o>this.k?Ue-2:1,this.k=o),this.c=this.waves.nearest(this.pos.x,this.pos.z,this.pos.y,o,this.c,90),this.airTime<.12)return;const a=this.waves.heights(this.pos.x,this.pos.z,this.hits??=[]),c=this.pos.y;if(this.over&&!this.clear){const m=a.at(-1)?.y??-99;if(this.under=Math.max(this.under,m-c),c>m+.2)this.clear=!0,this.events.push({type:"crest",pierced:this.under>1.2});else if(this.airTime<1.3&&this.vel.y>-3)return}const l=a.length>=3&&c>a[1].y&&c<a[2].y,u=a.length&&c<a[0].y;if(!l&&!u)return;const h=l?a[2]:a[0];if(h.k===o){const m=this.waves.nearest(this.pos.x,this.pos.z,c,o,h.c,90),v=g=>(this.waves.point(this.pos.x,g,o,nu),Math.hypot(nu.y-c,nu.z-this.pos.z));v(m)<v(this.c)&&(this.c=m)}const f=this.waves.frame(this.pos.x,this.c,o,this.frame);if(Math.hypot(f.p.y-c,f.p.z-this.pos.z)<1.5){if(f.n.y<-.1&&this.vel.y>0)return;this.vel.dot(f.n)<0&&this.land({c:this.c,k:o})}else this.vel.y<2.5&&(h.y-c>1.2?this.vel.y=10*this.pace:this.land(h))}monster(e,t){if(this.flick&&!this.feat){const o=this.airLeft<mn.start+mn.hold+mn.end+.2;if(this.mana<1-1e-6||o)this.events.push({type:"dry",late:o&&this.mana>=1-1e-6});else{const a=fc.findIndex(l=>xh[l].key===t.power),c=a<0?this.tried.indexOf(Math.min(...this.tried)):a;this.tried[c]++,Object.assign(this,{mana:0,move:null,boardRoll:0,boardYaw:0,pose:c+1,feat:{id:fc[c],t:0,held:0,out:0,spin:0}}),this.events.push({type:"monster",id:fc[c]})}}const n=this.feat;if(!n)return;const i=o=>o*o*(3-2*o),r=Ub[n.id]??0;if(n.t<mn.start?n.t+=e:!n.out&&(n.held<mn.hold||t.power)?n.held+=e:n.out+=e,this.featIn=n.out?1-i(Math.min(1,n.out/mn.end)):i(Math.min(1,n.t/mn.start)),!n.out)n.spin+=r*this.featIn*e;else{n.from??=n.spin,n.goal??=Math.ceil((n.spin+r*mn.end*.35)/Ql)*Ql;const o=Math.min(1,n.out/mn.end);n.spin=n.from+(n.goal-n.from)*(1-(1-o)**2)}this.featSpin=n.spin%Ql,n.out>=mn.end&&this.endFeat()}endFeat(){this.stunt={id:this.feat.id,held:this.feat.held},this.feat=null,this.pose=this.featIn=this.featSpin=0}boardTrick(e,t){if(this.tap&&!this.move){const l=Math.abs(t.steer)>.5?"shuv":t.flip>.5?"varial":t.flip<-.5?"super":"kick";this.airLeft>cl[l].time*.85&&(this.move={id:l,t:0,dir:Math.sign(t.steer)||1})}const n=this.move;if(!n){this.boardOut=Dt(this.boardOut,0,12,e),this.tuck=Dt(this.tuck,0,10,e);return}const i=cl[n.id].time;n.id==="super"&&t.jump&&this.airLeft>.5&&n.t>=i*.5||(n.t+=e);const o=Math.min(1,n.t/i),a=o*o*(3-2*o)*Math.PI*2,c=Math.sin(Math.PI*o);this.boardRoll=n.id==="kick"||n.id==="varial"?a*n.dir:0,this.boardYaw=n.id==="shuv"||n.id==="varial"?a*-n.dir:0,this.boardOut=n.id==="super"?vi(c*1.5,0,1):0,this.tuck=n.id==="super"?0:c,o>=1&&(this.moves.push(n.id),this.move=null,this.boardRoll=this.boardYaw=0)}land({c:e,k:t}){this.k=t,this.c=e;const n=this.frame;this.waves.frame(this.pos.x,e,t,n),ni.set(0,1,0).applyQuaternion(this.q);const i=ni.dot(n.n),r=-this.vel.dot(n.n),o=sp.set(0,0,-1).applyQuaternion(this.q);o.addScaledVector(n.n,-o.dot(n.n)).normalize(),en.copy(this.vel),en.z+=hn.speed,en.addScaledVector(n.n,-en.dot(n.n));const a=en.length()>3?o.dot(en)/en.length():1,c=this.vel.length();this.pos.set(n.p.x,n.p.y,n.p.z),this.vel.addScaledVector(n.n,Math.max(0,r)),n.n.y<.85&&this.vel.multiplyScalar(Math.min(1.6,1+.6*(c/Math.max(1,this.vel.length())-1)));const l=ni.y>.6&&n.n.y>-.1,u=this.move&&this.move.t/cl[this.move.id].time<.72;if(this.move&&!u&&this.moves.push(this.move.id),this.move=null,this.boardRoll=this.boardYaw=0,this.feat)if(this.feat.out/mn.end>=.7)this.endFeat();else return this.events.push({type:"land",power:1}),this.wipe("¡Soltaste muy tarde!");if(u)return this.events.push({type:"land",power:1}),this.wipe("La tabla no estaba bajo tus pies");if(i<.38&&!l)return this.events.push({type:"land",power:1}),this.wipe(i<-.2?"Caíste de cabeza":"Caíste de canto");this.psi=Math.atan2(o.dot(n.ts),o.dot(n.tx)),this.revert=0,a<-.2&&(this.psi+=Math.PI,this.revert=Math.PI),Object.assign(this,{grounded:!0,impact:vi(r/14,0,1),lost:0,charge:0,shield:.5,grabbing:!1}),this.events.push({type:"land",power:vi(r/14,.1,1)});const h=Math.round(Math.abs(this.yaw)/Math.PI)*180,f=Math.trunc((this.flip+Math.sign(this.flip)*1.5)/(Math.PI*2));if(this.airTime<.75&&!f&&h<360&&!this.moves.length&&!this.stunt)return;const d={spin:f&&h<360?0:h,flips:f,grab:this.grabTime,air:this.airTime,height:this.peak,clean:vi((Math.max(i,l?.7:0)-.38)/.5,0,1)*(.5+.5*Math.abs(a)),...this.moves.length&&{board:this.moves},...this.stunt&&{monster:this.stunt}};this.award(d,Tm(d),Em(d),{hop:this.takeoff<Bo.from,since:this.airTime,note:d.clean>.85?"Perfecto":d.clean>.5?"":"Al límite"})}award(e,t,n,{note:i="",hop:r=!1,since:o=0}){const a=Am(e),c=this.done.get(a)??0,l=Pm(c),u=r?1:this.combo,h=Rm(n,c,u,this.bonus);this.score+=h,this.done.set(a,c+1),!e.monster&&this.mana<1&&(this.mana=Math.min(1,this.mana+Cm(n,c)),this.mana===1&&this.events.push({type:"full"})),this.bonus>1&&(i=[i,`Ola gigante ×${this.bonus}`].filter(Boolean).join("  ·  ")),c&&(i=[i,`${c+1}ª vez −${Math.round((1-l)*100)} %`].filter(Boolean).join("  ·  ")),this.events.push({type:"trick",name:t,points:h,combo:u,note:i,tube:e.tube??0,since:o,log:{...e,hop:r,combo:u,bonus:this.bonus}}),e.style&&this.combo>1&&(this.comboTime=Bo.time),!r&&(a!==this.last&&(this.combo=Math.min(Bo.max,this.combo+1)),this.last=a,this.comboTime=Bo.time)}wipe(e){this.events.push({type:"wipe",reason:e}),this.grounded=!1,this.wiped=2.1,this.combo=1,this.comboTime=0,this.tube=0,this.tubeTime=0,this.grabbing=!1,this.style=null,this.styleTime=this.five=this.lay=0,this.mana*=zo.fall,this.boost=0,this.feat=this.stunt=null,this.pose=this.featIn=this.featSpin=0,this.spinRate.set(5+Math.random()*4,(Math.random()-.5)*8,(Math.random()-.5)*7)}tumble(e){this.wiped-=e,this.vel.multiplyScalar(1-e*1.6),this.vel.z+=(6-this.vel.z)*e*.5,this.vel.y=0,this.pos.addScaledVector(this.vel,e);const t=this.waves.heights(this.pos.x,this.pos.z,this.hits??=[]);t.length&&(this.pos.y=Dt(this.pos.y,t[0].y-.25,6,e)),this.spinRate.multiplyScalar(1-e*.9);const n=this.spinRate.length();if(this.q.multiply(cs.setFromAxisAngle(ni.copy(this.spinRate).divideScalar(n||1),n*e)).normalize(),this.wiped<=0){let i=this.waves.indexAt(this.pos.z);this.pos.z<this.waves.wave(i).zc&&i++;const r=this.meet?.()??{k:i,x:this.pos.x,dir:Math.random()<.5?-1:1};this.reset(r.k,r.x,r.dir),this.events.push({type:"respawn"})}}}class kb extends go{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xb(t)}),this.register(function(t){return new qb(t)}),this.register(function(t){return new tw(t)}),this.register(function(t){return new nw(t)}),this.register(function(t){return new iw(t)}),this.register(function(t){return new jb(t)}),this.register(function(t){return new $b(t)}),this.register(function(t){return new Kb(t)}),this.register(function(t){return new Zb(t)}),this.register(function(t){return new Wb(t)}),this.register(function(t){return new Jb(t)}),this.register(function(t){return new Yb(t)}),this.register(function(t){return new ew(t)}),this.register(function(t){return new Qb(t)}),this.register(function(t){return new Hb(t)}),this.register(function(t){return new sw(t)}),this.register(function(t){return new rw(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Qo.extractUrlBase(e);o=Qo.resolveURL(l,this.path)}else o=Qo.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new S0(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===O0){try{o[ot.KHR_BINARY_GLTF]=new ow(e)}catch(h){i&&i(h);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new _w(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ot.KHR_MATERIALS_UNLIT:o[h]=new Gb;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[h]=new aw(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[h]=new cw;break;case ot.KHR_MESH_QUANTIZATION:o[h]=new lw;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Vb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Hb{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Xe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],yn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new b0(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Bx(u),l.distance=h;break;case"spot":l=new Ox(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),yi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Gb{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return xs}extendParams(e,t,n){const i=[];e.color=new Xe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],yn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,un))}return Promise.all(i)}}class Wb{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Xb{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(a,a)}return Promise.all(r)}}class qb{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ui}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Yb{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class jb{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],yn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,un)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class $b{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Kb{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(a[0],a[1],a[2],yn),Promise.all(r)}}class Zb{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ui}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Jb{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(a[0],a[1],a[2],yn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,un)),Promise.all(r)}}class Qb{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class ew{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class tw{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class nw{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class iw{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class sw{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}}class rw{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==qn.TRIANGLES&&l.mode!==qn.TRIANGLE_STRIP&&l.mode!==qn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(const m of h){const v=new Fe,g=new R,p=new Jt,y=new R(1,1,1),_=new Ih(m.geometry,m.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,v.compose(g,p,y));for(const x in c)if(x==="_COLOR_0"){const T=c[x];_.instanceColor=new io(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);Nt.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const O0="glTF",Do=12,rp={JSON:1313821514,BIN:5130562};class ow{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Do),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==O0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Do,r=new DataView(e,Do);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===rp.JSON){const l=new Uint8Array(e,Do+o,a);this.content=n.decode(l)}else if(c===rp.BIN){const l=Do+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class aw{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=hh[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=hh[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],d=Xr[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(const m in d.attributes){const v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}h(d)},a,l,yn,f)})})}}class cw{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class lw{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}}class z0 extends Ma{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,y=1-g,_=p-f+h;for(let x=0;x!==a;x++){const T=o[v+x+a],A=o[v+x+c]*u,C=o[m+x+a],D=o[m+x]*u;r[x]=y*T+_*A+g*C+p*D}return r}}const uw=new Jt;class hw extends z0{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return uw.fromArray(r).normalize().toArray(r),r}}const qn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Xr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},op={9728:Rn,9729:vn,9984:zp,9985:yc,9986:ko,9987:li},ap={33071:Yi,33648:Pc,10497:Ji},iu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fw={CUBICSPLINE:void 0,LINEAR:ca,STEP:aa},su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Vh({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ki})),s.DefaultMaterial}function Os(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function pw(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function mw(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gw(s){let e;const t=s.extensions&&s.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ru(t.attributes):e=s.indices+":"+ru(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ru(s.targets[n]);return e}function ru(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function fh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vw(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const xw=new Fe;class _w{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Vb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Nx(this.options.manager):this.textureLoader=new Vx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new S0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Os(r,a,i),yi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Qo.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=iu[i.type],a=Xr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new At(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=iu[i.type],l=Xr[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let v,g;if(d&&d!==h){const p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let _=t.cache.get(y);_||(v=new l(a,p*d,i.count*d/u),_=new Cv(v,d/u),t.cache.add(y,_)),g=new Lh(_,c,f%d/u,m)}else a===null?v=new l(i.count*c):v=new l(a,f,i.count*c),g=new At(v,c,m);if(i.sparse!==void 0){const p=iu.SCALAR,y=Xr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,T=new y(o[1],_,i.sparse.count*p),A=new l(o[2],x,i.sparse.count*c);a!==null&&(g=new At(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,D=T.length;C<D;C++){const b=T[C];if(g.setX(b,A[C*c]),c>=2&&g.setY(b,A[C*c+1]),c>=3&&g.setZ(b,A[C*c+2]),c>=4&&g.setW(b,A[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=op[f.magFilter]||vn,u.minFilter=op[f.minFilter]||li,u.wrapS=ap[f.wrapS]||Ji,u.wrapT=ap[f.wrapT]||Ji,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Rn&&u.minFilter!==vn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){const g=new ln(v);g.needsUpdate=!0,f(g)}),t.load(Qo.resolveURL(h,r.path),m,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),yi(h,o),h.userData.mimeType=o.mimeType||vw(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new l0,Ri.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new c0,Ri.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Vh}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){const h=i[ot.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],yn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,un)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=cn);const u=r.alphaMode||su.OPAQUE;if(u===su.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===su.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==xs&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==xs&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==xs){const h=r.emissiveFactor;a.emissive=new Xe().setRGB(h[0],h[1],h[2],yn)}return r.emissiveTexture!==void 0&&o!==xs&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,un)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),yi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Os(i,h,r),h})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return cp(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=gw(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=cp(new Ft,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?dw(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){const v=u[d],g=o[d];let p;const y=l[d];if(g.mode===qn.TRIANGLES||g.mode===qn.TRIANGLE_STRIP||g.mode===qn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Lv(v,y):new pt(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===qn.TRIANGLE_STRIP?p.geometry=jd(p.geometry,qp):g.mode===qn.TRIANGLE_FAN&&(p.geometry=jd(p.geometry,Qu));else if(g.mode===qn.LINES)p=new Ov(v,y);else if(g.mode===qn.LINE_STRIP)p=new Uh(v,y);else if(g.mode===qn.LINE_LOOP)p=new zv(v,y);else if(g.mode===qn.POINTS)p=new Bv(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&mw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),yi(p,r),g.extensions&&Os(i,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Os(i,h[0],r),h[0];const f=new Ei;r.extensions&&Os(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new En(Mt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Qc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const f=new Fe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Dh(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){const d=i.channels[h],m=i.samplers[d.sampler],v=d.target,g=v.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],m=h[2],v=h[3],g=h[4],p=[];for(let _=0,x=f.length;_<x;_++){const T=f[_],A=d[_],C=m[_],D=v[_],b=g[_];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const S=n._createAnimationTracks(T,A,C,D,b);if(S)for(let L=0;L<S.length;L++)p.push(S[L])}const y=new Ax(r,void 0,p);return yi(y,i),y})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,xw)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new a0:l.length>1?u=new Ei:l.length===1?u=l[0]:u=new Nt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),yi(u,r),r.extensions&&Os(n,u,r),r.matrix!==void 0){const h=new Fe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Ei;n.name&&(r.name=i.createUniqueName(n.name)),yi(r,n),n.extensions&&Os(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[f,d]of i.associations)(f instanceof Ri||f instanceof ln)&&h.set(f,d);return u.traverse(f=>{const d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];ls[r.path]===ls.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ls[r.path]){case ls.weights:l=oo;break;case ls.rotation:l=ao;break;case ls.translation:case ls.scale:l=co;break;default:n.itemSize===1?l=oo:l=co;break}const u=i.interpolation!==void 0?fw[i.interpolation]:ca,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const m=new l(c[f]+"."+ls[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=fh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ao?hw:z0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function yw(s,e,t){const n=e.attributes,i=new Qi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),a.normalized){const u=fh(Xr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new R,c=new R;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const v=fh(Xr[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Di;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function cp(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=hh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ht.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),yi(s,e),yw(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?pw(s,e.targets,t):s})}function lp(s){const e=new Map,t=new Map,n=s.clone();return B0(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function B0(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)B0(s.children[n],e.children[n],t)}var jn=Uint8Array,Br=Uint16Array,Mw=Int32Array,k0=new jn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),V0=new jn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Sw=new jn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),H0=function(s,e){for(var t=new Br(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new Mw(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},G0=H0(k0,2),W0=G0.b,bw=G0.r;W0[28]=258,bw[258]=28;var ww=H0(V0,0),Tw=ww.b,dh=new Br(32768);for(var Pt=0;Pt<32768;++Pt){var us=(Pt&43690)>>1|(Pt&21845)<<1;us=(us&52428)>>2|(us&13107)<<2,us=(us&61680)>>4|(us&3855)<<4,dh[Pt]=((us&65280)>>8|(us&255)<<8)>>1}var ea=(function(s,e,t){for(var n=s.length,i=0,r=new Br(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new Br(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new Br(1<<e);var c=15-e;for(i=0;i<n;++i)if(s[i])for(var l=i<<4|s[i],u=e-s[i],h=o[s[i]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[dh[h]>>c]=l}else for(a=new Br(n),i=0;i<n;++i)s[i]&&(a[i]=dh[o[s[i]-1]++]>>15-s[i]);return a}),Sa=new jn(288);for(var Pt=0;Pt<144;++Pt)Sa[Pt]=8;for(var Pt=144;Pt<256;++Pt)Sa[Pt]=9;for(var Pt=256;Pt<280;++Pt)Sa[Pt]=7;for(var Pt=280;Pt<288;++Pt)Sa[Pt]=8;var X0=new jn(32);for(var Pt=0;Pt<32;++Pt)X0[Pt]=5;var Ew=ea(Sa,9,1),Aw=ea(X0,5,1),ou=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},ii=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},au=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},Rw=function(s){return(s+7)/8|0},Cw=function(s,e,t){return(t==null||t>s.length)&&(t=s.length),new jn(s.subarray(e,t))},Pw=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],si=function(s,e,t){var n=new Error(e||Pw[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,si),!t)throw n;return n},Lw=function(s,e,t,n){var i=s.length,r=0;if(!i||e.f&&!e.l)return t||new jn(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new jn(i*3));var l=function(qe){var st=t.length;if(qe>st){var P=new jn(Math.max(st*2,qe));P.set(t),t=P}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,m=e.d,v=e.m,g=e.n,p=i*8;do{if(!d){u=ii(s,h,1);var y=ii(s,h+1,3);if(h+=3,y)if(y==1)d=Ew,m=Aw,v=9,g=5;else if(y==2){var A=ii(s,h,31)+257,C=ii(s,h+10,15)+4,D=A+ii(s,h+5,31)+1;h+=14;for(var b=new jn(D),S=new jn(19),L=0;L<C;++L)S[Sw[L]]=ii(s,h+L*3,7);h+=C*3;for(var F=ou(S),z=(1<<F)-1,W=ea(S,F,1),L=0;L<D;){var X=W[ii(s,h,z)];h+=X&15;var _=X>>4;if(_<16)b[L++]=_;else{var B=0,te=0;for(_==16?(te=3+ii(s,h,3),h+=2,B=b[L-1]):_==17?(te=3+ii(s,h,7),h+=3):_==18&&(te=11+ii(s,h,127),h+=7);te--;)b[L++]=B}}var V=b.subarray(0,A),re=b.subarray(A);v=ou(V),g=ou(re),d=ea(V,v,1),m=ea(re,g,1)}else si(1);else{var _=Rw(h)+4,x=s[_-4]|s[_-3]<<8,T=_+x;if(T>i){c&&si(0);break}a&&l(f+x),t.set(s.subarray(_,T),f),e.b=f+=x,e.p=h=T*8,e.f=u;continue}if(h>p){c&&si(0);break}}a&&l(f+131072);for(var me=(1<<v)-1,ye=(1<<g)-1,Be=h;;Be=h){var B=d[au(s,h)&me],$e=B>>4;if(h+=B&15,h>p){c&&si(0);break}if(B||si(2),$e<256)t[f++]=$e;else if($e==256){Be=h,d=null;break}else{var Je=$e-254;if($e>264){var L=$e-257,se=k0[L];Je=ii(s,h,(1<<se)-1)+W0[L],h+=se}var G=m[au(s,h)&ye],Z=G>>4;G||si(3),h+=G&15;var re=Tw[Z];if(Z>3){var se=V0[Z];re+=au(s,h)&(1<<se)-1,h+=se}if(h>p){c&&si(0);break}a&&l(f+131072);var ve=f+Je;if(f<re){var we=r-re,Te=Math.min(re,ve);for(we+f<0&&si(3);f<Te;++f)t[f]=n[we+f]}for(;f<ve;++f)t[f]=t[f-re]}}e.l=d,e.p=Be,e.b=f,e.f=u,d&&(u=1,e.m=v,e.d=m,e.n=g)}while(!u);return f!=t.length&&o?Cw(t,0,f):t.subarray(0,f)},Dw=new jn(0),Iw=function(s,e){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&si(6,"invalid zlib data"),(s[1]>>5&1)==1&&si(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function Nw(s,e){return Lw(s.subarray(Iw(s),-4),{i:2},e,e)}var Uw=typeof TextDecoder<"u"&&new TextDecoder,Fw=0;try{Uw.decode(Dw,{stream:!0}),Fw=1}catch{}const Ow={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16},zw={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};function Bw(s){const{geometry:e,pack:t,...n}=JSON.parse(s),i=atob(e),r=new Uint8Array(i.length);for(let u=0;u<r.length;u++)r[u]=i.charCodeAt(u);const o=Nw(r),a=[];let c=0,l=0;return n.bufferViews=[],n.accessors.forEach((u,h)=>{const f=Ow[u.type],d=u.count*f,m=new zw[u.componentType](d),{raw:v,lo:g,span:p}=t[h];if(v)m.set(new Float32Array(o.slice(c,c+d*4).buffer)),c+=d*4;else{for(let y=0;y<f;y++){let _=0;const x=g?.[y]??0,T=p?.[y]??1;for(let A=y;A<d;A+=f,c++){const C=o[c]|o[c+d]<<8;_=_+(C&1?-(C+1>>1):C>>1)&65535,m[A]=x+_*T}}c+=d}u.bufferView=h,n.bufferViews.push({buffer:0,byteOffset:l,byteLength:m.byteLength}),a.push(m),l+=m.byteLength}),n.buffers=[{byteLength:l}],{scene:n,parts:a}}const pe=(s=0,e=0,t=0)=>new R(s,e,t),Tn=()=>new Jt,{damp:zs,lerp:Ar,clamp:Rr,smoothstep:up}=Mt,Ir=pe(0,1,0),pc=pe(1,0,0),kw=new Fe,qr=pe(),Io=pe(),hp=pe(),Bs=Tn(),Vw=Tn(),fp=["index","middle","ring","pinky"];function ks(s,e,t){return Io.copy(s).normalize(),qr.copy(e).addScaledVector(Io,-e.dot(Io)).normalize(),hp.crossVectors(qr,Io),t.setFromRotationMatrix(kw.makeBasis(qr,Io,hp))}function dp(s,e,t,n,i,r){const o=r.copy(e).sub(s);let a=o.length();const c=(t+n)*.985;a>c&&(e.copy(s).addScaledVector(o,c/a),a=c),o.divideScalar(a);const l=(t*t-n*n+a*a)/(2*a),u=Math.sqrt(Math.max(0,t*t-l*l)),h=qr.copy(i).addScaledVector(o,-i.dot(o)).normalize();return r.multiplyScalar(l).add(s).addScaledVector(h,u)}const pp={Peau:`vec3 scatter = (1.0 - suit) * vec3(0.22, 0.062, 0.026) * smoothstep(-0.45, 0.10, nl) * (1.0 - smoothstep(0.05, 0.55, nl)) * mix(0.35, 1.0, lit);
    reflectedLight.directDiffuse += scatter * sunCol * diffuseColor.rgb * RECIPROCAL_PI;`,Cheveux:`float through = pow(saturate(dot(geometryViewDir, -sunDir)), 3.0) * 0.9 + 0.22 * saturate(0.6 - abs(nl));
    reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.74, 0.42) * sunCol * through * mix(0.25, 1.0, lit) * RECIPROCAL_PI;`,Short:"reflectedLight.directDiffuse += vec3(0.020, 0.022, 0.026) * sunCol * pow(1.0 - saturate(dot(normal, geometryViewDir)), 3.0) * lit;"};function Hw(s,e,t,n){s.onBeforeCompile=i=>{if(Object.assign(i.uniforms,t),e==="Peau"&&(i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position;`).replace("#include <common>",`#include <common>
varying vec3 vRest;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; uniform float uSuit; uniform vec4 uLycra;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          float suit = uSuit * step(vRest.y, 1.515 + 0.20 * vRest.x);
          { float arm = smoothstep(0.24, 0.26, abs(vRest.z)), band = step(1.13, vRest.y) * step(vRest.y, 1.30) * (1.0 - arm);
            vec3 cloth = mix(vec3(0.012, 0.014, 0.018), vec3(0.010, 0.30, 0.34), band); diffuseColor.rgb = mix(diffuseColor.rgb, cloth, suit); roughnessFactor = mix(roughnessFactor, 0.46, suit); }
          { float top = uLycra.a * step(vRest.y, 1.500 + 0.20 * vRest.x) * step(0.90, vRest.y) * step(abs(vRest.z), 0.37); suit = max(suit, top); // le lycra de compétition, manches courtes
            diffuseColor.rgb = mix(diffuseColor.rgb, uLycra.rgb * (0.90 + 0.10 * sin(vRest.y * 46.0 + sin(vRest.z * 19.0) * 2.2)), top); roughnessFactor = mix(roughnessFactor, 0.58, top); }`)),e==="Short"&&(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSuit;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012, 0.014, 0.018), uSuit); roughnessFactor = mix(roughnessFactor, 0.46, uSuit);`)),n){i.vertexShader=`uniform vec2 uWind;
`+i.vertexShader,i.fragmentShader=`uniform float uLit;
`+i.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
        float lit = uLit; reflectedLight.directDiffuse *= lit; reflectedLight.directSpecular *= lit;
        { vec3 sunDir = directionalLights[0].direction, sunCol = directionalLights[0].color; float nl = dot(normal, sunDir); ${pp[e]??""} }`).replace("#include <dithering_fragment>","gl_FragColor.a = 0.0;");return}i.vertexShader=`varying vec3 vSunPos;
uniform mat4 uSelfMat;
uniform vec2 uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        ${e==="Cheveux"?"float loose = uv.y * uv.y * uWind.y; transformed += vec3(sin(uWind.x * 13.0 + position.z * 60.0), sin(uWind.x * 17.0 + position.x * 70.0), sin(uWind.x * 11.0 + position.y * 80.0)) * 0.007 * loose;":""}`).replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 w = modelMatrix * vec4(transformed, 1.0); vec3 wn = inverseTransformDirection(transformedNormal, viewMatrix); vec4 c = uSelfMat * vec4(w.xyz + wn * 0.012, 1.0); vSunPos = c.xyz * 0.5 + 0.5; }`),i.fragmentShader=`varying vec3 vSunPos;
uniform sampler2D uSelf;
      float bodyLight() {
        float a = 6.2831 * fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584)))), sum = 0.0; mat2 turn = mat2(cos(a), sin(a), -sin(a), cos(a));
        for (int i = 0; i < 8; i++) { float r = sqrt((float(i) + 0.5) / 8.0), t = float(i) * 2.39996; sum += step(vSunPos.z - 0.00022, texture2D(uSelf, vSunPos.xy + turn * vec2(cos(t), sin(t)) * r * 0.0032).r); }
        return sum / 8.0;
      }
`+i.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
        float lit = bodyLight(); reflectedLight.directDiffuse *= lit; reflectedLight.directSpecular *= lit;
        { vec3 sunDir = directionalLights[0].direction, sunCol = directionalLights[0].color; float nl = dot(normal, sunDir); ${pp[e]??""} }`).replace("#include <dithering_fragment>","gl_FragColor.a = 0.0;")},s.customProgramCacheKey=()=>(n?"adversaire-":"surfeur-")+e}async function Gw(s,e){const{scene:t,parts:n}=Bw(await e),i=new kb;return i.register(()=>({name:"geometrie",loadBufferView:async r=>n[r].buffer})),i.parseAsync(t,s)}const cu=Tn().setFromAxisAngle(Ir,Math.PI/2),Vs=s=>Tn().setFromAxisAngle(pe(1,0,0),s),mc=s=>Tn().setFromAxisAngle(pe(0,0,1),s),Ww=pe(1,.05,0),Xw=[null,function(e){const t=.62+.2*Math.sin(e*3.1),n=Math.sin(e*9)*.1,i=Vs(-t).multiply(cu),r=pe(.06,1.99,0),o=pe(0,2.15,-.12),a=o.clone().sub(r.clone().applyQuaternion(i));return{pelvis:pe(0,.93,0),twist:0,pitch:-.08,roll:0,look:pe(1,.2,0),feet:{l:pe(-.1+n,.13,-.1),r:pe(-.1-n,.16,.1)},knees:{l:pe(1,0,-.2),r:pe(1,0,.2)},hands:{l:pe(.06,1.99,-.24),r:pe(.06,1.99,.24)},elbows:{l:pe(.2,0,-1),r:pe(.2,0,1)},fist:1,toes:0,point:1.1,tilt:i,place:a,hop:0,aside:.95,board:pe(0,2.17+.05*Math.sin(e*3.1+1),-.12),deck:Vs(.34+.1*Math.sin(e*3.1+.6)).multiply(mc(.16*Math.sin(e*2.3)))}},function(e,t){const n=e*12.5,i=o=>pe(.46*Math.sin(o)-.02,.1+.36*Math.max(0,Math.cos(o))+.06*Math.abs(Math.sin(o)),0),r=(o,a,c)=>pe(.06+.34*Math.sin(o),a+.14*Math.sin(o),c);return{pelvis:pe(0,.88+.035*Math.sin(n*2),0),twist:.16*Math.sin(n),pitch:.3,roll:0,look:Ww,feet:{l:i(n).setZ(-.09),r:i(n+Math.PI).setZ(.09)},knees:{l:pe(1,.1,0),r:pe(1,.1,0)},hands:{l:r(n+Math.PI,1.13,-.25),r:r(n,1.13,.25)},elbows:{l:pe(-.8,-.7,-.3),r:pe(-.8,-.7,.3)},fist:.9,toes:0,point:.35,tilt:Vs(-.06).multiply(cu),place:pe(.58,.28,-.05),hop:.1,board:pe(-.55,.62,0),deck:Vs(.12).multiply(mc(t))}},function(e){const t=.05*Math.sin(e*3.4),n=.1*Math.sin(e*1.9);return{pelvis:pe(-.06,.155,0),twist:0,pitch:-.02,roll:n*.6,look:pe(1,.12,0),feet:{l:pe(.3,.095,.15),r:pe(.4,.095,-.13)},knees:{l:pe(.35,.3,-1),r:pe(.35,.3,1)},hands:{l:pe(.23,.47,.15),r:pe(.27,.42,-.15)},elbows:{l:pe(.45,-.5,-.9),r:pe(.45,-.5,.9)},fist:.5,toes:0,point:.5,tilt:mc(n).multiply(cu),place:pe(0,.02+t,.05),hop:.12,board:pe(0,t,0),deck:Vs(.1+.08*Math.sin(e*3.4+1.2)).multiply(mc(n))}},function(e,t){const n=.1*Math.sin(e*4.2);return{pelvis:pe(0,.95,0),twist:0,pitch:-.1,roll:0,look:pe(1,.2,0),feet:{l:pe(.1,.52+n,-.72),r:pe(-.06,.52-n,.72)},knees:{l:pe(1,.3,-.3),r:pe(1,.3,.3)},hands:{l:pe(.05,1.95,-.23),r:pe(.05,1.95,.23)},elbows:{l:pe(.3,0,-1),r:pe(.3,0,1)},fist:.05,toes:0,point:1.2,tilt:Vs(Math.PI),place:pe(0,2.05,0),hop:.35,whirl:t,board:pe(0,0,0),deck:Vs(.06*Math.sin(e*5))}}],qw=(s,e,t)=>Xw[s](e,t);class tf{suit={value:0};lycra={value:new lt};wear(e){this.suit.value=e?1:0}race(e){this.lycra.value.set(...e?.rgb??[0,0,0],e?1:0)}async refine(){const e=new Map;this.root.traverse(n=>{for(const i of Object.values(n.material??{}))i?.isTexture&&i.name&&i.image&&/\.webp$/.test(i.userData.uri??"")&&e.set(i.uuid,i)});const t=new Map;for(const n of e.values())t.set(n.userData.uri,[...t.get(n.userData.uri)??[],n]);for(const[n,i]of t)try{const r=await(await fetch("models/detail/"+n)).blob(),o=await createImageBitmap(r,{premultiplyAlpha:"none",colorSpaceConversion:"none"});for(const a of i)a.dispose(),a.image=o,a.needsUpdate=!0;await new Promise(a=>setTimeout(a,400))}catch{}}async load(e,t,n){const i=await Gw("models/",n),r=i.parser.json.images;return i.parser.associations.forEach((o,a)=>{a.isTexture&&(a.userData.uri=r[i.parser.json.textures[o.textures].source??i.parser.json.textures[o.textures].extensions?.EXT_texture_webp?.source]?.uri)}),this.seed=lp(i.scene),this.assemble(i.scene,e,t)}rival(e,t){const n=new tf,i=lp(this.seed);return n.suit=this.suit,n.lit={value:1},i.traverse(r=>{if(!r.isMesh)return;const o=new Ft;for(const[a,c]of Object.entries(r.geometry.attributes))o.setAttribute(a,c);o.setIndex(t[r.material.name.split(".")[0]]),r.geometry=o,r.material=r.material.clone()}),n.assemble(i,e,{uLit:n.lit},!0)}assemble(e,t,n,i=!1){this.root=new Ei,this.rig=e,this.root.add(this.rig),this.board=this.rig.getObjectByName("planche"),this.root.add(this.board),this.wind={value:new ue};const r={...n,uWind:this.wind,uSuit:this.suit,uLycra:this.lycra};this.rig.updateMatrixWorld(!0),this.bones={},this.rig.traverse(c=>{if(!c.isBone)return;const l=Tn(),u=pe();c.matrixWorld.decompose(u,l,pe()),this.bones[c.name]={o:c,q0:l,p0:u,q:l.clone(),p:u.clone(),l0:c.quaternion.clone(),at0:c.position.clone()}}),this.root.traverse(c=>{if(!c.isMesh)return;const l=c.material,u=l.name.split(".")[0];c.frustumCulled=!1,l.envMap=t,l.side=cn,l.envMapIntensity={Peau:1,Cheveux:.8,Short:.9,Yeux:1.6}[u]??1.2,l.map&&!i&&(l.map.anisotropy=8),(u==="Peau"||u==="Cheveux")&&(window.TS_MATS||=[]).push({u,l,c,o:l.color.clone()}),u==="Peau"&&(l.color.setRGB(...(window.TS_LOOK?.piel??[.8,.8,.82])),l.roughness=.92),u==="Cheveux"&&window.TS_LOOK?.pelo&&l.color.setRGB(...window.TS_LOOK.pelo),u==="Cheveux"&&window.TS_LOOK?.sinPelo&&(c.visible=!1),(u==="Cils"||u==="Sourcils")&&(l.transparent=!1,l.alphaTest=.35,l.depthWrite=!0),Hw(l,u,r,i)});const o=c=>this.bones[c].p0,a=(c,l)=>pe().subVectors(o(l),o(c));this.len={};for(const c of["l","r"]){const l=a("upperarm_"+c,"lowerarm_"+c),u=a("upperarm_"+c,"hand_"+c).normalize();l.addScaledVector(u,-l.dot(u));const h=a("pinky_01_"+c,"index_01_"+c);this.rest("upperarm_"+c,"lowerarm_"+c,l),Object.assign(this.bones["upperarm_"+c],{reach:u,elbow:l.clone().normalize()}),this.rest("lowerarm_"+c,"hand_"+c,l,h),this.rest("hand_"+c,"middle_01_"+c,h),this.rest("thigh_"+c,"calf_"+c,pc),this.rest("calf_"+c,"foot_"+c,pc),this.len["arm"+c]=[a("upperarm_"+c,"lowerarm_"+c).length(),a("lowerarm_"+c,"hand_"+c).length()],this.len["leg"+c]=[a("thigh_"+c,"calf_"+c).length(),a("calf_"+c,"foot_"+c).length()];const f=a("ball_"+c,"foot_"+c);this.bones["foot_"+c].ankle=f;for(const d of fp)for(const m of[1,2,3]){const v=this.bones[`${d}_0${m}_${c}`];v.axis=h.clone().normalize().applyQuaternion(Tn().copy(v.q0).invert())}}return this.state={pelvis:pe(0,.75,0),l:pe(.25,1.1,-.4),r:pe(-.05,1.3,.4),curl:.3,grab:0,flail:0,twist:.5,pitch:.5,roll:0,look:pe(.2,0,-1),heel:.3},this}rest(e,t,n,i){const r=this.bones[e],o=pe().subVectors(this.bones[t].p0,r.p0);r.fix=ks(o,n,Tn()).invert().multiply(r.q0),i&&(r.fix2=ks(o,i,Tn()).invert().multiply(r.q0))}place(e){const t=this.bones[e],n=this.bones[t.o.parent.name];return t.o.quaternion.copy(n.q).invert().multiply(t.q),t.p.copy(t.o.position).applyQuaternion(n.q).add(n.p),t}aim(e,t,n,i){const r=this.bones[e];return ks(t,n,r.q).multiply(r.fix),i&&r.q.slerp(ks(t,i,Bs).multiply(r.fix2),.55),this.place(e)}turn(e,t){const n=this.bones[e];return n.q.copy(t).multiply(n.q0),this.place(e)}update(e,t,n){const i=this.state,r=se=>1-Math.exp(-e*se),o=!t.grounded&&!t.wiped,a=t.crouch,c=t.lean,l=o&&t.grabbing,u=pe();this.root.scale.setScalar(Gt.size),this.root.position.copy(t.pos).addScaledVector(t.normal,t.grounded?.03*Gt.size:0),this.root.quaternion.copy(t.q),i.flail=zs(i.flail,t.wiped>0?1:0,6,e),this.wind.value.set(n,Rr(t.speed/16,.15,1.3)),i.grab=zs(i.grab,l?1:0,l?9:6,e);const h=o?t.boardOut??0:0,f=o?t.tuck??0:0,d=t.rise??0,m=t.five??0,v=t.lay??0,g=t.featIn??0,p=g>.001&&t.pose?qw(t.pose,n,t.featSpin??0):null;p?.whirl&&this.root.quaternion.multiply(Bs.setFromAxisAngle(Ir,p.whirl));const y=(se,G)=>Math.sin(n*se+G),_=Rr(t.speed/20,0,1),x=o?0:t.pumping*y(9,0),T=Math.max(0,c),A=Math.max(0,-c);i.pelvis.lerp(u.set(-.1-.13*a+c*.2+i.grab*.08,Ar(.89,.45,a)-i.grab*.05+y(2.1,0)*.012-Math.abs(c)*.06+x*.065+h*.1+m*.1-v*.1,.04+.06*a+x*.07-m*.42),r(14)),i.twist=zs(i.twist,Rr(.88+.16*_-c*.35+t.steer*(o?.45:.3)-v*.3,.25,1.55),7,e),i.pitch=zs(i.pitch,.24+.46*a+.1*_+T*.16-A*.12+i.grab*.42+x*.09-d*.3-h*.35-m*.28-v*(c<0?.75:-.35),9,e),i.roll=zs(i.roll,c*(.22+.3*v)+i.grab*.42+y(1.6,2)*.03+(o?t.steer*.12:0),7,e),i.look.lerp(u.set(.3+t.steer*.8,o?-.4:-.02,-1),r(7));const C=(se,G)=>p?Ar(se,p[G],g):se,D=pe().copy(i.pelvis),b=C(i.twist,"twist"),S=C(i.pitch,"pitch"),L=C(i.roll,"roll"),F=pe().copy(i.look);p&&(D.lerp(p.pelvis,g),F.lerp(p.look,g));const z=this.bones,W=(se,G,Z)=>{const ve=pe(Math.cos(se),0,-Math.sin(se)),we=pe().copy(ve).multiplyScalar(Math.sin(G)).addScaledVector(Ir,Math.cos(G));return we.x+=Z,ks(we,ve,Tn()).multiply(this.base??=ks(Ir,pc,Tn()).invert())},X=W(b*.42,S*.55+.1*a*(1-g),L*.4),B=W(b,S,L),te=Tn();z.pelvis.p.copy(D),z.pelvis.q.copy(X).multiply(z.pelvis.q0),z.pelvis.o.quaternion.copy(Bs.copy(z.Root.q).invert()).multiply(z.pelvis.q),z.pelvis.o.position.copy(u.copy(D).sub(z.Root.p).applyQuaternion(Bs)),this.turn("spine_01",te.slerpQuaternions(X,B,.3)),this.turn("spine_02",te.slerpQuaternions(X,B,.65)),this.turn("spine_03",B);const V=ks(u.set(.1,1,-.1),F,Tn()).multiply(this.base);i.flail>.05&&V.slerp(B,i.flail),V.multiply(Vw.setFromAxisAngle(u.set(0,0,1),Rr(F.y,-.5,.2)*.8));const re=B.angleTo(V);re>1.15&&V.slerp(B,1-1.15/re),this.turn("neck_01",te.slerpQuaternions(B,V,.45)),this.turn("head",V),i.heel=zs(i.heel,o?.45:Rr(.1+.55*a+T*.25,0,.7),8,e);for(const[se,G,Z,ve,we,Te,qe]of[["l",.075,-.4,.72,0,1,-.75],["r",.085,.36,.1,i.heel,1,-.42-.25*a]]){const st=z["foot_"+se],P=z["ball_"+se],Q=this.turn("thigh_"+se,X).p.clone(),J=Tn().setFromAxisAngle(Ir,p?Ar(ve,p.toes,g):ve),$=Tn().setFromAxisAngle(pe(0,0,-1),p?Ar(we,p.point,g):we).premultiply(J),j=pe(G,.052,Z).add(u.set(0,.27*f+.02*h,0)).lerp(qr.set(se==="l"?.02:-.16,se==="l"?-.02:.1,se==="l"?-.12:.34),h).add(u.set(0,0,m*(se==="l"?-.36:-.62))).add(u.set(y(7,Z*9)*.22,.14+y(9,Z*5)*.14,y(8,Z*7)*.12).multiplyScalar(i.flail)).add(u.copy(st.ankle).applyQuaternion($)),he=pe(Te,.15,qe),[ie,fe]=this.len["leg"+se];p&&(j.lerp(p.feet[se],g),he.lerp(p.knees[se],g));const ke=dp(Q,j,ie,fe,he,pe());this.aim("thigh_"+se,pe().subVectors(ke,Q),he),this.aim("calf_"+se,pe().subVectors(j,ke),he),this.turn("foot_"+se,$),P.q.copy(J).multiply(P.q0),this.place("ball_"+se)}const me=pe(.2+T*.06,-.17-.06*a+y(1.7,1)*.03+x*.15+d*.55-m*.1,-.38),ye=pe(.1-T*.12-m*.2,.03+.05*a+y(1.3,2)*.03-x*.15+d*.5,.36);if(c>.5&&me.lerp(u.set(.34,-.36,-.16),up(c,.5,.8)),c<-.5){const se=up(-c,.5,.8);ye.lerp(u.set(-.3,-.22,.3),se),me.lerp(u.set(.16,.06,-.42),se)}if(v>.05&&(c<0?ye.lerp(u.set(-.42,-.42,.22),v):me.lerp(u.set(.42,-.44,-.1),v)),o){const se=t.steer*.22;me.set(.12+se,.14+y(3.4,0)*.09+d*.42+f*.2,-.42),ye.set(.02-se,.2+y(3,1.4)*.09+d*.4+f*.2,.4)}i.flail>.05&&(me.set(y(9,0)*.4,y(7,1)*.4,-.3+y(8,3)*.2),ye.set(y(8,4)*.4,y(10,2)*.4,.3+y(7,5)*.2));const Be=pc.clone().applyQuaternion(B),$e=pe(0,0,1).applyQuaternion(B);for(const[se,G]of[[me,-1],[ye,1]]){const Z=Math.max(0,-.09-se.dot(Be));se.addScaledVector(Be,Z).addScaledVector($e,Z*G*.9)}i.curl=zs(i.curl,l?1:o?.12:.28,9,e);for(const[se,G,Z,ve]of[["l",me,"l",10],["r",ye,"r",l?12:9]]){const we=z["clavicle_"+se],Te=Rr(G.y*.9+.12,0,.45),qe=se==="l"?1:-1;we.q.copy(B).multiply(Bs.setFromAxisAngle(u.set(1,0,0),Te*qe)).multiply(we.q0),this.place("clavicle_"+se);const st=this.turn("upperarm_"+se,B).p.clone();G.add(st),l&&se==="r"&&G.set(.335,.085,.07),h>.02&&(se==="l"?G.lerp(u.set(.3,1.16,-.66),h):G.lerp(u.copy(st).add(qr.set(.04,.42,.36)),h)),p&&G.lerp(p.hands[se],g),i[Z].lerp(G,r(Ar(ve,40,g)));const P=i[Z].clone(),Q=(se==="l"?pe(-.35,-1,.15):pe(l?-.2:-.45,l?.3:-.9,.35)).normalize(),[J,$]=this.len["arm"+se],j=z["upperarm_"+se],he=j.reach.clone().applyQuaternion(B),ie=j.elbow.clone().applyQuaternion(B).applyQuaternion(Bs.setFromUnitVectors(he,u.subVectors(P,st).normalize()));p&&Q.lerp(p.elbows[se],g),Q.lerp(ie,.6-.35*g);const fe=dp(st,P,J,$,Q,pe()),ke=pe().subVectors(P,fe),Ge=pe().subVectors(P,st).setY(0).normalize().cross(Ir).multiplyScalar(qe),E=l&&se==="r"?pe(0,0,-1):Ge.setY(.25);this.aim("upperarm_"+se,pe().subVectors(fe,st),Q),this.aim("lowerarm_"+se,ke,Q,E);const M=ke.clone().normalize();!l||se==="l"?M.y+=.1:M.set(-.45,-1,0),this.aim("hand_"+se,M,E);for(const[O,q]of fp.entries())for(const ne of[1,2,3]){const Y=z[`${q}_0${ne}_${se}`],Ce=Ar(i.curl,p?.fist??0,g)*(se==="l"&&l?.25:1)*(.75+.12*O)*(ne===1?.7:.95)*-qe;Y.o.quaternion.copy(Y.l0).multiply(Bs.setFromAxisAngle(Y.axis,Ce))}}const Je=t.wiped>0?2.1-t.wiped:0;this.board.position.set(Je*1.4,Math.min(.6,Je*.8),Je*1.1),this.board.rotation.set(Je*2.4,Je*1.6,Je*3.1),!Je&&o&&(this.board.rotation.set(h*Math.PI/2,t.boardYaw??0,t.boardRoll??0),this.board.position.set(.1*h,1.16*h-.17*f,-.8*h)),this.rig.position.set(0,-Je*.45,0),this.rig.quaternion.identity(),p&&(this.rig.position.lerp(p.place,g),this.rig.position.y+=p.hop*Math.sin(Math.PI*g),this.rig.quaternion.slerp(p.tilt,g),this.board.position.lerp(p.board,g),this.board.position.x+=(p.aside??0)*Math.sin(Math.PI*g),this.board.quaternion.slerp(p.deck,g))}}const gc=5200,Hs=16,be=(s=1,e)=>e===void 0?(Math.random()-.5)*2*s:s+Math.random()*(e-s),Yw=nl(-2.2),jw=nl(.2),$w=nl(15);class Kw{constructor(e){this.waves=e,this.data=new Float32Array(gc*Hs),this.count=0,this.cursor=0,this.acc={};const t=new Zn(1,1),n=new Gh;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv),this.buffers=["aPos","aVel","aMisc"].map(i=>{const r=new io(new Float32Array(gc*4),4);return r.setUsage($p),n.setAttribute(i,r),r}),this.material=new kt({transparent:!0,depthTest:!1,depthWrite:!1,blending:Yc,blendSrc:sr,blendDst:Zi,blendSrcAlpha:sr,blendDstAlpha:Zi,uniforms:{uMist:{value:QS()},uDepth:{value:null},uRes:{value:new ue},uNear:{value:.3},uFar:{value:14e3},uSunDir:{value:Kt.dir},uSunCol:{value:Kt.color},uCamVel:{value:new R},uUnit:{value:1},...xo("fill")},vertexShader:`attribute vec4 aPos, aVel, aMisc; uniform vec3 uCamVel; uniform float uUnit; varying vec2 vUv, vQ; varying vec4 vMisc; varying float vA, vZ; varying vec3 vW; varying float vRot;
        void main() { vec4 c = viewMatrix * vec4(aPos.xyz, 1.0); vec2 q = position.xy; vQ = q * 2.0; float drop = aMisc.w; vRot = aMisc.x;
          if (drop > 0.5) { vec3 v = mat3(viewMatrix) * (aVel.xyz - uCamVel); vec2 d = v.xy; float l = length(d); d = l > 0.01 ? d / l : vec2(1.0, 0.0);
            c.xy += (d * q.x * (1.0 + min(l * 0.55, 9.0)) + vec2(-d.y, d.x) * q.y) * aPos.w; vUv = uv; }
          else { float s = sin(vRot), k = cos(vRot); c.xy += mat2(k, s, -s, k) * q * aPos.w; vUv = (uv * 0.96 + 0.02 + vec2(mod(aMisc.y, 2.0), floor(aMisc.y * 0.5))) * 0.5; }
          vMisc = aMisc; vA = aVel.w * smoothstep(0.4, 3.0 * uUnit, -c.z); vZ = -c.z; vW = aPos.xyz; gl_Position = projectionMatrix * c; }`,fragmentShader:`varying vec2 vUv, vQ; varying vec4 vMisc; varying float vA, vZ, vRot; varying vec3 vW; uniform sampler2D uMist, uDepth; uniform vec2 uRes; uniform float uNear, uFar; uniform vec3 uSunDir, uSunCol, uFill;
        void main() { float d = texture2D(uDepth, gl_FragCoord.xy / uRes).r, z = uNear * uFar / (uFar - d * (uFar - uNear));
          vec3 V = normalize(cameraPosition - vW); float mu = max(dot(-V, uSunDir), 0.0), sun = vMisc.z, a; vec3 col;
          if (vMisc.w > 0.5) { a = smoothstep(1.0, 0.2, length(vQ)) * step(vZ, z) * vA; col = uSunCol * (1.0 + 4.0 * pow(mu, 6.0)) * sun + vec3(0.50, 0.62, 0.78) * 0.7 * uFill; }
          else { vec4 t = texture2D(uMist, vUv); vec2 n = (t.rg * 2.0 - 1.0); float s = sin(vRot), k = cos(vRot); n = mat2(k, s, -s, k) * n;
            float soft = clamp((z - vZ) / (0.35 + 0.0), 0.0, 1.0); a = t.a * vA * soft;
            vec3 L = (viewMatrix * vec4(uSunDir, 0.0)).xyz; float nl = 0.62 + 0.55 * dot(normalize(vec3(n, 0.75)), L);
            col = uSunCol * (0.98 * nl + 1.25 * pow(mu, 5.0) * (1.0 - t.a * 0.55)) * sun + vec3(0.42, 0.50, 0.66) * uFill * (0.50 + 0.25 * n.y); }
          gl_FragColor = vec4(col * a, a); }`}),this.mesh=new pt(n,this.material),this.mesh.frustumCulled=!1,this.scene=new ar,this.scene.add(this.mesh)}add(e,t,n,i,r,o,a,c,l,u,h,f=0){let d;this.count<gc?d=this.count++:d=this.cursor=(this.cursor+1)%gc;const m=d*Hs,v=this.data;v[m]=e,v[m+1]=t,v[m+2]=n,v[m+3]=i,v[m+4]=r,v[m+5]=o,v[m+6]=a,v[m+7]=c,v[m+8]=l,v[m+9]=l,v[m+10]=u,v[m+11]=be(3.14),v[m+12]=Math.floor(Math.random()*4),v[m+13]=h,v[m+14]=f,v[m+15]=be(.7)}rate(e,t,n){const i=(this.acc[e]||0)+t*n,r=Math.floor(i);return this.acc[e]=i-r,r}burst(e,t,n,i){const r=Gt.size;for(let o=0;o<40+90*n;o++){const a=Math.random()*6.28,c=Math.random()**3,l=be(.2,1),u=(1.5+6.5*l*(1-c*.7))*n,h=be(.25,.75);this.add(e.x+Math.cos(a)*l*.9*r,e.y+be(0,.3)*r,e.z+Math.sin(a)*l*.9*r,t.x*h+Math.cos(a)*u*r,(1+(2.5+11*c)*n*be(.6,1.1))*r,t.z*h+Math.sin(a)*u*r,be(.2,.55)*(1.3-c)*r,be(1.3,4.2)*(.5+n*.6)*(1.2-c*.6)*r,be(.5,1.8),be(.12,.34),i)}for(let o=0;o<60+160*n;o++){const a=Math.random()*6.28,c=be(1,7)*n*r;this.add(e.x,e.y+.2*r,e.z,t.x*.5+Math.cos(a)*c,(be(2,11)*n+1)*r,t.z*.5+Math.sin(a)*c,be(.02,.055)*r,0,be(.6,1.5),.9,i,1)}}clear(e,t=16*Gt.size){const n=this.data;for(let i=0;i<this.count;i++){const r=i*Hs;n[r+14]<.5&&Math.hypot(n[r]-e.x,n[r+1]-e.y,n[r+2]-e.z)<t&&(n[r+8]=Math.min(n[r+8],.12))}}rider(e,t,n,i){if(!e.grounded||e.speed<4)return;const r=Gt.size,o=Mt.clamp((e.speed-4)/16,0,1.3),a=Math.min(1.3,Math.abs(e.carve)+Math.abs(e.steer)*.55*o),c=-Math.sign(e.steer||e.carve||1),l=e.normal,u=.25+.75*e.sun,h=(d,m)=>[e.pos.x+(n.x*d+i.x*m+l.x*.05)*r,e.pos.y+(n.y*d+i.y*m+l.y*.05)*r,e.pos.z+(n.z*d+i.z*m+l.z*.05)*r],f=(d,m,v)=>[e.vel.x*.45+(n.x*d+i.x*m+l.x*v)*r,e.vel.y*.45+(n.y*d+i.y*m+l.y*v)*r,e.vel.z*.45+(n.z*d+i.z*m+l.z*v)*r];for(let d=this.rate("tail",46*o,t);d>0;d--)this.add(...h(be(.6,1),be(.2)),...f(be(1,4),be(1.4),be(1,3.2)*o),be(.18,.4)*r,be(.9,1.9)*r,be(.45,1),be(.16,.34),u);if(a>.18){for(let d=this.rate("fan",230*a*o,t);d>0;d--){const m=Math.random();this.add(...h(be(-.2,.9),c*.2),...f(be(0,3),c*be(3,9.5)*a*(.4+m),be(2,7.5)*a*(1.1-m*.5)),be(.25,.6)*r,be(1.6,3.6)*r,be(.6,1.5),be(.22,.46),u)}for(let d=this.rate("fanDrops",420*a*o,t);d>0;d--)this.add(...h(be(-.3,.9),c*.22),...f(be(0,3),c*be(4,13)*a,be(2,9)*a),be(.015,.045)*r,0,be(.5,1.2),.9,u,1)}for(let d=this.rate("drops",90*o,t);d>0;d--)this.add(...h(be(.3,.9),be(.25)),...f(be(0,3),be(2.5),be(1,5)*o),be(.012,.03)*r,0,be(.4,.9),.85,u,1)}wave(e,t){const n={},i=this.waves.indexAt(e.z),r=Math.sqrt(this.waves.size);for(const o of[i,i+1]){const a=this.waves.wave(o);if(!(a.amp<.6||Math.abs(a.zc-e.z)>110)){for(let c=this.rate("crest"+(o&1),150,t);c>0;c--){const l=e.x+be(1)*be(20,120);this.waves.point(l,Yw,o,n);const u=Mt.smoothstep(n.b,.33,.6);Math.random()>.22+u||n.b>.95||this.add(n.x,n.y+.1,n.z+be(.5),be(1),(be(1.5,3.5)+u*3.5)*r,be(-7,-2),be(.4,1)*r,(be(1.6,3.2)+u)*r,be(.8,2.2),be(.08,.2)+u*.14,1)}for(const[c,l]of[[1,a.right],[-1,a.left]])if(!(Math.abs(l-e.x)>170)){for(let u=this.rate(`tip${c}${o&1}`,150,t);u>0;u--){const h=l+c*be(-9,16);this.waves.point(h,jw,o,n),this.add(n.x,n.y,n.z,be(.6),be(-1,1.5),be(1,4),be(.03,.08),0,be(.5,1.1),.8,.8,1)}for(let u=this.rate(`hit${c}${o&1}`,130,t);u>0;u--){const h=l+c*(10+110*Math.random()**1.7);this.waves.point(h,$w,o,n),this.add(h,n.y+be(.2,1.5),n.z+be(-3,2),-c*be(0,3),be(3,11)*r,be(-1,5)*r,be(1,2.2)*r,be(2.2,5)*r,be(.9,2.3),be(.22,.5),.75)}}}}}update(e,t){const n=this.data,i=-11,r=Gt.size;let o=0;for(let u=0;u<this.count;u++){const h=u*Hs,f=n[h+8]-e;if(f<=0)continue;const d=n[h+14]>.5,m=1-Math.exp(-e*(d?.35:1.5));n[h+8]=f,n[h+3]-=n[h+3]*m,n[h+4]+=-n[h+4]*m-(d?9.8:2.9)*r*e,n[h+5]+=(i*(d?.4:.75)-n[h+5])*m,n[h]+=n[h+3]*e,n[h+1]+=n[h+4]*e,n[h+2]+=n[h+5]*e,n[h+6]+=n[h+7]*e,n[h+7]*=1-e*.7,n[h+11]+=n[h+15]*e,o!==u&&n.copyWithin(o*Hs,h,h+Hs),o++}this.count=o;const[a,c,l]=this.buffers.map(u=>u.array);for(let u=0;u<o;u++){const h=u*Hs,f=u*4,d=1-n[h+8]/n[h+9],m=n[h+14]>.5;a[f]=n[h],a[f+1]=n[h+1],a[f+2]=n[h+2],a[f+3]=n[h+6],c[f]=n[h+3],c[f+1]=n[h+4],c[f+2]=n[h+5],c[f+3]=n[h+10]*(m?Math.min(1,(1-d)*3):Math.min(1,d*9)*(1-d)**1.35),l[f]=n[h+11],l[f+1]=n[h+12],l[f+2]=n[h+13],l[f+3]=n[h+14]}for(const u of this.buffers)u.clearUpdateRanges(),u.addUpdateRange(0,o*4),u.needsUpdate=!0;this.mesh.geometry.instanceCount=o,this.material.uniforms.uCamVel.value.copy(t),this.material.uniforms.uUnit.value=r}}const{damp:zn,clamp:mp,smoothstep:Zw}=Mt,vc=new R,Gs=new R,Cr=new R,gp=new R,Jw=s=>Math.atan2(Math.sin(s),Math.cos(s));class Qw{constructor(e){this.waves=e,this.camera=new En(os.fov,1,.3,14e3),this.yaw=0,this.dist=os.distance,this.lift=os.height,this.pos=new R(0,4,40),this.look=new R,this.vel=new R,this.shake=0,this.roll=0,this.fov=os.fov,this.snap=!0,this.hero=0}wide(){this.snap=!0,this.hero=0,this.fov=os.fov}update(e,t,n){gp.copy(this.pos);const i=Gt.size,r=1+(1-i)*.45,o=vc.set(0,0,-1).applyQuaternion(t.q),a=!t.grounded;let c=t.vel.x*.075+(a?0:o.x*.45),l=t.vel.z*.05+(a?0:o.z*.35)-(a?.55:.42);t.tube>.3&&(l*=.35);const u=Math.atan2(c,-l),h=t.wiped>0?.3:a?1.1:2.6;this.yaw=this.snap?u:this.yaw+Jw(u-this.yaw)*(1-Math.exp(-e*h));const f=this.waves.size-1,d=mp((t.speed-10)/16,0,1),m=t.grounded?Zw(t.height,1.5,9+9*f):0;this.dist=zn(this.dist,os.distance+d*1.6+(a?3.2:0)+m*1.2-t.tube*3.4+f*(2.2-t.tube*1.2),2.4,e),this.lift=zn(this.lift,os.height-m*1.9-t.tube*1.5+(a?mp(-t.vel.y*.16,-1.6,2.4):0),2.6,e),this.hero=zn(this.hero,t.feat?1:0,t.feat?13:3,e);const v=this.hero,g=this.yaw+v*(.75+.35*Math.sin(t.airTime*1.6));vc.set(Math.sin(g),0,-Math.cos(g)),Gs.copy(t.pos).addScaledVector(vc,(-this.dist*r+v*(this.dist*r-4.9))*i),Gs.y+=(this.lift*(1-v)-.2*v)*i,m>0&&t.tube<.3&&(Gs.z+=m*3.5*(1+f)*i),this.snap&&this.pos.copy(Gs),this.pos.x=zn(this.pos.x,Gs.x,14/i,e),this.pos.z=zn(this.pos.z,Gs.z,14/i,e),this.pos.y=zn(this.pos.y,Gs.y,(a?5+9*v:6.5)/i,e);const p=this.waves.heights(this.pos.x,this.pos.z,this.hits??=[]);if(p.length){const x=p.length>=3&&this.pos.y<p[2].y?p[1].y:1/0;x<1/0&&this.pos.y>x-.7*i&&(this.pos.y=t.pos.y>p[2].y-i?p[2].y+i:x-.7*i);const T=(x===1/0?p[p.length-1].y:p[0].y)+.95*i;this.pos.y<T&&(this.pos.y=zn(this.pos.y,T,22,e),this.pos.y=Math.max(this.pos.y,T-.5*i))}Cr.copy(t.pos).addScaledVector(vc,(3.2-2.9*v)*i),Cr.y+=(1.5+m*1.1+(a?.4:0)-.75*v)*i,this.snap&&this.look.copy(Cr),this.look.x=zn(this.look.x,Cr.x,16/i,e),this.look.z=zn(this.look.z,Cr.z,16/i,e),this.look.y=zn(this.look.y,Cr.y,(9+12*v)/i,e),this.snap=!1,this.vel.copy(this.pos).sub(gp).divideScalar(Math.max(e,.001)),this.shake=zn(this.shake,0,3.4,e);const y=this.shake*.42+d*.022+t.tube*.03,_=this.camera;_.position.copy(this.pos),_.position.x+=Math.sin(n*31)*y*.5*i,_.position.y+=Math.sin(n*37+1)*y*.6*i,_.lookAt(this.look),this.roll=zn(this.roll,-t.lean*.075,4,e),_.rotateZ(this.roll+Math.sin(n*23)*y*.03),this.fov=zn(this.fov,os.fov+d*9+t.tube*12+(a?3:0)+(t.boost>0?11:0),t.boost>0?6:3,e),_.fov=this.fov/(_.aspect<1?.8:1),_.updateProjectionMatrix(),_.updateMatrixWorld()}}const lu=260,q0=.1,e2=q0;class t2{constructor(){this.target=new gn(512,288,{depthBuffer:!1}),this.list=Array.from({length:lu},()=>({life:0})),this.cursor=0,this.film=0,this.aspect=16/9;const e=new Zn(2,2),t=new Gh;t.index=e.index,t.setAttribute("position",e.attributes.position),this.buffers=["aDrop","aLook"].map(n=>{const i=new io(new Float32Array(lu*4),4);return i.setUsage($p),t.setAttribute(n,i),i}),this.material=new kt({transparent:!0,depthTest:!1,depthWrite:!1,blending:Yc,blendSrc:sr,blendDst:Zi,blendSrcAlpha:sr,blendDstAlpha:Zi,uniforms:{uAspect:{value:1.78}},vertexShader:`attribute vec4 aDrop, aLook; uniform float uAspect; varying vec2 vP; varying vec4 vLook; varying float vR;
        void main() { vP = position.xy; vLook = aLook; vR = aDrop.z; vec2 c = aDrop.xy + position.xy * vec2(aDrop.z / uAspect, aDrop.z * aLook.y); gl_Position = vec4(c * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`varying vec2 vP; varying vec4 vLook; varying float vR;
        void main() { float a = atan(vP.y, vP.x), wob = 1.0 + 0.10 * sin(a * 2.0 + vLook.z) + 0.06 * sin(a * 3.0 + vLook.z * 2.7); vec2 q = vP; q.x *= 1.0 + 0.32 * smoothstep(-0.2, 1.0, vP.y) * step(1.05, vLook.y); // une goutte qui coule est plus fine en haut
          float r = length(q) / (0.86 * wob); if (r > 1.0) discard; float k = smoothstep(1.0, vLook.w, r) * vLook.x; gl_FragColor = vec4((q / max(length(q), 1e-3) * r * 0.5 + 0.5) * k, vR / ${q0.toFixed(2)} * k, k); }`}),this.mesh=new pt(t,this.material),this.mesh.frustumCulled=!1,this.scene=new ar,this.scene.add(this.mesh),this.camera=new _a}setAspect(e){this.aspect=e,this.target.setSize(Math.round(288*Math.min(2.4,Math.max(1,e))),e<1?Math.round(288/Math.max(.45,e)):288),this.material.uniforms.uAspect.value=e}dry(){for(const e of this.list)e.life=0;this.film=0}add(e,t,n,i,r=0){const o=this.list[this.cursor=(this.cursor+1)%lu];return Object.assign(o,{x:e,y:t,r:n,life:i,long:i,run:r,vy:0,wait:Math.random()*.4,mark:t,seed:Math.random()*6.3,soft:n<.009?0:.15+Math.random()*.45}),o}wet(e,t=1){for(let n=0;n<e;n++){const i=Math.random(),r=(i<.62?.004+Math.random()*.005:i<.9?.009+Math.random()*.01:.02+Math.random()*.022)*t;this.add(Math.random(),.05+Math.random()*.95,r,2.2+Math.random()*3.4,r>.014?.35+Math.random():0)}}sheet(e=1){this.film=Math.max(this.film,e);for(let t=0;t<9*e;t++)this.add(Math.random(),.45+Math.random()*.6,.016+Math.random()*.02,1.8+Math.random()*1.6,1+Math.random()*1.4);this.wet(56*e,1)}render(e,t,n){this.film=Math.max(0,this.film-t*1.25);const[i,r]=this.buffers.map(a=>a.array);let o=0;for(const a of this.list){if(a.life<=0)continue;if(a.life-=t,a.run){a.wait-=t,a.wait<0&&Math.random()<t*1.4&&(a.wait=.1+Math.random()*.35);const l=a.wait>0?.015:.42*a.run;a.vy+=(l-a.vy)*Math.min(1,t*7),a.y-=a.vy*t,a.x+=Math.sin(a.seed+a.y*34)*a.vy*t*.1,a.mark-a.y>a.r*1.5&&(a.mark=a.y,a.r*=.955,a.r>.006&&this.add(a.x+(Math.random()-.5)*a.r*.5,a.y+a.r*1.3,a.r*(.16+Math.random()*.22),.7+Math.random()*.9))}else a.x+=(a.x-.5)*n*t*.1,a.y+=(a.y-.5)*n*t*.1;if(a.y<-.08||a.x<-.05||a.x>1.05){a.life=0;continue}const c=o++*4;i[c]=a.x,i[c+1]=a.y,i[c+2]=a.r,i[c+3]=0,r[c]=Math.min(1,a.life/(a.long*.45))*Math.min(1,(a.long-a.life)*14+.2),r[c+1]=1+Math.min(1.1,a.vy*2.6),r[c+2]=a.seed,r[c+3]=a.soft}for(const a of this.buffers)a.clearUpdateRanges(),a.addUpdateRange(0,o*4),a.needsUpdate=!0;this.mesh.geometry.instanceCount=o,e.setRenderTarget(this.target),e.setClearColor(0,0),e.clear(),o&&e.render(this.scene,this.camera)}}const n2="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";class ri{constructor(e,t){this.uniforms=t,this.material=new kt({vertexShader:n2,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}),this.scene=new ar;const n=new pt(ri.quad,this.material);n.frustumCulled=!1,this.scene.add(n)}render(e,t){e.setRenderTarget(t),e.render(this.scene,ri.camera)}}ri.quad=new Zn(2,2);ri.camera=new _a;const ct=s=>({value:s});class i2{constructor(e){this.renderer=e;const t={type:Li,depthBuffer:!1};this.sceneTarget=new gn(4,4,{type:Li,samples:Zt?2:4}),this.sceneTarget.depthTexture=new Zc(4,4,Ln),this.sprayTarget=new gn(4,4,t),this.blurTarget=new gn(4,4,t),this.raysTarget=new gn(4,4,t),this.down=Array.from({length:6},()=>new gn(4,4,t)),this.up=Array.from({length:5},()=>new gn(4,4,t)),this.prevViewProj=new Fe,this.first=!0,this.lens=new t2,this.sun=new R,this.flash=0,this.motion=new ri(`varying vec2 vUv; uniform sampler2D uScene, uSpray, uDepth; uniform mat4 uInv, uPrev; uniform float uShutter, uFlowBack, uSeaTop; uniform vec2 uRes;
      float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
      void main() {
        float d = texture2D(uDepth, vUv).r; vec4 c = texture2D(uScene, vUv);
        vec4 w = uInv * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); w /= w.w;
        vec4 p = uPrev * vec4(w.xyz + vec3(0.0, 0.0, d < 0.9999 && w.y < uSeaTop ? uFlowBack : 0.0), 1.0);
        vec2 vel = (vUv - (p.xy / p.w * 0.5 + 0.5)) * uShutter;
        float l = length(vel * uRes), cap = 0.045 * uRes.x; if (l > cap) vel *= cap / l;
        float j = ign(gl_FragCoord.xy) - 0.5; vec3 sum = c.rgb; float n = 1.0; vec4 sp = texture2D(uSpray, vUv); float sn = 1.0;
        if (l > 0.7) for (int i = 0; i < 14; i++) {
          vec2 o = vUv + vel * ((float(i) + 0.5 + j) / 14.0 - 0.5); 
          sp += texture2D(uSpray, o); sn += 1.0;
          if (c.a > 0.5) { vec4 s = texture2D(uScene, o); float k = step(0.98, s.a); sum += min(s.rgb, 12.0) * k; n += k; }
        }
        vec3 col = sum / n; sp /= sn;
        gl_FragColor = vec4(col * (1.0 - sp.a) + sp.rgb, 1.0); }`,{uScene:ct(this.sceneTarget.texture),uSpray:ct(this.sprayTarget.texture),uDepth:ct(this.sceneTarget.depthTexture),uInv:ct(new Fe),uPrev:ct(new Fe),uShutter:ct(.6),uFlowBack:ct(0),uSeaTop:ct(14),uRes:ct(new ue)}),this.downPass=new ri(`varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uPx; uniform float uFirst;
      vec3 s(vec2 o) { vec3 c = texture2D(uTex, vUv + o * uPx).rgb; if (uFirst > 0.5) { float l = max(c.r, max(c.g, c.b)); c = min(c, vec3(20.0)) * smoothstep(0.75, 2.2, l) / (1.0 + 0.06 * l); } return c; }
      void main() { vec3 c = s(vec2(0.0)) * 0.25 + (s(vec2(-1.0, -1.0)) + s(vec2(1.0, -1.0)) + s(vec2(-1.0, 1.0)) + s(vec2(1.0, 1.0))) * 0.125 + (s(vec2(-2.0, 0.0)) + s(vec2(2.0, 0.0)) + s(vec2(0.0, 2.0)) + s(vec2(0.0, -2.0))) * 0.0625; gl_FragColor = vec4(c, 1.0); }`,{uTex:ct(null),uPx:ct(new ue),uFirst:ct(0)}),this.upPass=new ri(`varying vec2 vUv; uniform sampler2D uTex, uBase; uniform vec2 uPx;
      void main() { vec3 c = vec3(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { float w = (2.0 - abs(float(x))) * (2.0 - abs(float(y))); c += texture2D(uTex, vUv + vec2(float(x), float(y)) * uPx).rgb * w; }
        gl_FragColor = vec4(texture2D(uBase, vUv).rgb + c / 16.0 * 0.86, 1.0); }`,{uTex:ct(null),uBase:ct(null),uPx:ct(new ue)}),this.rays=new ri(`varying vec2 vUv; uniform sampler2D uScene, uDepth, uSpray; uniform vec3 uSun; uniform float uAspect;
      float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
      void main() { vec3 sum = vec3(0.0); vec2 step_ = (uSun.xy - vUv) / 36.0, p = vUv + step_ * ign(gl_FragCoord.xy); float w = 1.0;
        for (int i = 0; i < 36; i++) { float sky = step(0.99995, texture2D(uDepth, p).r); vec2 q = (p - uSun.xy) * vec2(uAspect, 1.0);
          float near = exp(-dot(q, q) * 7.0); vec4 s = texture2D(uSpray, p);
          sum += (min(texture2D(uScene, p).rgb, 3.0) * sky * (1.0 - s.a * 0.6) + s.rgb * 0.35) * near * w; w *= 0.965; p += step_; }
        gl_FragColor = vec4(sum / 36.0 * uSun.z, 1.0); }`,{uScene:ct(this.sceneTarget.texture),uDepth:ct(this.sceneTarget.depthTexture),uSpray:ct(this.sprayTarget.texture),uSun:ct(this.sun),uAspect:ct(1)}),this.final=new ri(`varying vec2 vUv; uniform sampler2D uImage, uBloom, uRays, uDepth, uLens; uniform vec3 uSun, uShadeTint, uLightTint, uRayTint, uFlare, uFoam; uniform float uFilm;
      #define LENS ${e2.toFixed(3)}
      uniform float uAspect, uTime, uFlash, uSpeed, uFade, uExposure, uVivid; uniform vec2 uRes;
      float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      vec3 aces(vec3 x) { x *= uExposure; vec3 a = x * (x * 2.51 + 0.03), b = x * (x * 2.43 + 0.59) + 0.14; return clamp(a / b, 0.0, 1.0); }
      float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
      float flow(vec2 p) { return vn(p) * 0.65 + vn(p * vec2(2.3, 1.6) + 7.0) * 0.35; }
      float disc(vec2 p, float r, float s) { return smoothstep(r, r * s, length(p)); }
      void main() {
        vec2 uv = vUv, a = vec2(uAspect, 1.0); float wet = 0.0, rim = 0.0, glint = 0.0;
        // Gouttes : chacune montre l'image retournée et floue, un peu assombrie au bord
        vec4 l = texture2D(uLens, vUv); if (l.a > 0.01) { vec3 d = l.rgb / l.a; vec2 q = d.xy * 2.0 - 1.0; float r = length(q); uv -= q * d.z * LENS / a * (0.6 + 1.1 * r * r) * l.a; wet = l.a; rim = (0.15 + 0.20 * smoothstep(0.25, 1.0, r)) * l.a; glint = smoothstep(0.55, 0.0, length(q - vec2(-0.3, 0.45))) * l.a * 0.06; }
        // Film d'eau : il ondule en coulant et se retire du haut vers le bas
        float film = 0.0; if (uFilm > 0.0) { vec2 p = vec2(vUv.x * uAspect * 3.4, vUv.y * 1.7 + uTime * 1.5), e = vec2(0.05, 0.0); float n0 = flow(p), lim = uFilm * 2.0 - 0.15 + (n0 - 0.5) * 0.9; film = smoothstep(-0.25, 0.55, lim - vUv.y) * smoothstep(0.0, 0.45, uFilm) * (0.35 + 0.65 * smoothstep(0.08, 0.42, length((vUv - vec2(0.5, 0.45)) * vec2(1.0, 0.8)))); // on ne perd jamais le surfeur de vue
          vec2 g = vec2(flow(p + e.xy) - n0, flow(p + e.yx) - n0) / 0.05; uv += g * vec2(0.034, 0.020) * film; wet = max(wet, film * 0.6); rim += clamp(-g.x - g.y, 0.0, 1.0) * 0.10 * film; glint += clamp(g.x + g.y - 0.2, 0.0, 1.0) * 0.10 * film; }
        vec2 c = vUv - 0.5; float edge = dot(c, c); vec2 ca = c * edge * (0.003 + 0.004 * uSpeed);
        vec3 col = vec3(texture2D(uImage, uv + ca).r, texture2D(uImage, uv).g, texture2D(uImage, uv - ca).b);
        if (wet > 0.03) { vec3 s = col; for (int i = 0; i < 8; i++) { float t = float(i) * 0.785; s += texture2D(uImage, uv + vec2(cos(t), sin(t) * uAspect) * (0.0035 + 0.0045 * float(i % 2)) * wet).rgb; } col = s / 9.0; }
        col *= 1.0 - min(rim, 0.6); col += glint; col = mix(col, uFoam, film * smoothstep(0.6, 1.1, uFilm) * 0.26);
        col += texture2D(uBloom, uv).rgb * 0.040 + texture2D(uRays, uv).rgb * uRayTint * 0.34;
        // Reflets d'objectif : le soleil doit être visible, pas caché par la vague
        float vis = 0.0; for (int i = 0; i < 9; i++) { vec2 o = vec2(float(i % 3) - 1.0, float(i / 3) - 1.0) * 0.008; vec2 s = uSun.xy + o; vis += step(0.99995, texture2D(uDepth, s).r) * step(0.0, s.x) * step(s.x, 1.0) * step(0.0, s.y) * step(s.y, 1.0); }
        vis *= uSun.z / 9.0; if (vis > 0.0) {
          vec2 s = (uSun.xy - 0.5) * a, p = c * a; vec3 f = vec3(0.0);
          f += vec3(1.0, 0.66, 0.34) * 0.12 * exp(-length(p - s) * 3.4);
          f += vec3(0.25, 0.75, 0.85) * disc(p + s * 0.38, 0.055, 0.75) * 0.030; f += vec3(0.95, 0.55, 0.30) * disc(p + s * 0.72, 0.10, 0.85) * 0.020;
          f += vec3(0.40, 0.90, 0.60) * disc(p + s * 1.15, 0.032, 0.6) * 0.040; f += vec3(0.60, 0.50, 1.0) * disc(p - s * 0.45, 0.024, 0.5) * 0.030;
          float halo = length(p - s * 0.15); f += vec3(0.9, 0.7, 0.5) * smoothstep(0.03, 0.0, abs(halo - 0.52)) * 0.010; col += f * vis * uFlare; }
        col = mix(col, vec3(0.70, 0.90, 0.92), uFlash * 0.82);
        col *= 1.0 - edge * 0.72;
        col = aces(col);
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(vec3(lum), col, uVivid); col = mix(col, col * uShadeTint, (1.0 - lum) * 0.55); col = mix(col, col * uLightTint, lum * 0.75);
        col = pow(col, vec3(1.0 / 2.2)); col = mix(col, col * col * (3.0 - 2.0 * col), 0.22);
        col += (h(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.020; col *= uFade;
        gl_FragColor = vec4(col, 1.0); }`,{uImage:ct(this.blurTarget.texture),uBloom:ct(this.up[0].texture),uRays:ct(this.raysTarget.texture),uDepth:ct(this.sceneTarget.depthTexture),uSun:ct(this.sun),...xo("shadeTint","lightTint","rayTint","flare"),uExposure:ct(.8),uVivid:ct(1.1),uLens:ct(this.lens.target.texture),uFilm:ct(0),uFoam:ct(new Xe(.62,.8,.84)),uAspect:ct(1),uTime:ct(0),uFlash:ct(0),uSpeed:ct(0),uFade:ct(1),uRes:ct(new ue)})}setSize(e,t){this.w=e,this.h=t,this.sceneTarget.setSize(e,t),this.blurTarget.setSize(e,t),this.sprayTarget.setSize(e>>1,t>>1),this.raysTarget.setSize(e>>2,t>>2),this.down.forEach((n,i)=>n.setSize(Math.max(2,e>>i+1),Math.max(2,t>>i+1))),this.up.forEach((n,i)=>n.setSize(Math.max(2,e>>i+1),Math.max(2,t>>i+1))),this.motion.uniforms.uRes.value.set(e,t),this.final.uniforms.uRes.value.set(e,t),this.rays.uniforms.uAspect.value=this.final.uniforms.uAspect.value=e/t,this.lens.setAspect(e/t),this.first=!0}async warm(e,t,n=null){const{renderer:i,lens:r}=this;for(const c of e)i.compile(c,t,n);if(!n){for(const c of[this.motion,this.rays,this.downPass,this.upPass,this.final])i.compile(c.scene,ri.camera);i.compile(r.scene,r.camera)}const o=performance.now()+4e3,a=()=>i.info.programs.some(c=>!c.isReady());for(;a()&&performance.now()<o;)i.getContext().flush(),await new Promise(c=>{const l=setTimeout(c,100);requestAnimationFrame(()=>{clearTimeout(l),setTimeout(c)})})}cut(){this.first=!0,this.lens.dry()}wet(e,t=1){this.lens.wet(e,t)}sheet(e){this.lens.sheet(e)}render(e,t,n,i,r,o){const{renderer:a}=this,c=this.motion.uniforms,l=this.final.uniforms,u=new Fe().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);this.first&&(this.prevViewProj.copy(u),this.first=!1),c.uInv.value.copy(u).invert(),c.uPrev.value.copy(this.prevViewProj),c.uFlowBack.value=hn.speed*i,c.uShutter.value=.62*Math.min(2,1/60/Math.max(i,1/240));const h=new R().copy(Kt.dir).multiplyScalar(1e3).add(n.position),f=n.getWorldDirection(new R).dot(Kt.dir);h.project(n),this.sun.set(h.x*.5+.5,h.y*.5+.5,Mt.smoothstep(f,.25,.7)),a.setRenderTarget(this.sceneTarget),a.clear(),a.render(e,n),a.setRenderTarget(this.sprayTarget),a.setClearColor(0,0),a.clear(),a.render(t,n),this.motion.render(a,this.blurTarget),this.rays.render(a,this.raysTarget);let d=this.blurTarget;this.down.forEach((m,v)=>{const g=this.downPass.uniforms;g.uTex.value=d.texture,g.uPx.value.set(1/d.width,1/d.height),g.uFirst.value=v?0:1,this.downPass.render(a,m),d=m});for(let m=4;m>=0;m--){const v=this.upPass.uniforms;v.uTex.value=d.texture,v.uBase.value=this.down[m].texture,v.uPx.value.set(1/d.width,1/d.height),this.upPass.render(a,this.up[m]),d=this.up[m]}this.lens.render(a,i,o),l.uFilm.value=this.lens.film,this.flash=Math.max(0,this.flash-i*1.3),l.uTime.value=r,l.uFlash.value=this.flash*this.flash+.1*(this.bolt??0),l.uSpeed.value=o,this.final.render(a,null),this.prevViewProj.copy(u)}}class s2{constructor(){this.phase="run",this.t=0,this.dir=1,this.trick=0,this.plan=0}read(e,t,n){const i={steer:0,pump:!1,brake:!1,flip:0,jump:!1,grab:!1,power:null};if(this.t+=n,e.wiped>0)return this.phase="run",this.t=0,i;if(!e.grounded){if(this.phase!=="air"&&(this.phase="air",this.t=0,this.plan=this.trick++%8),e.feat||e.mana>=1&&this.t>.12&&e.airLeft>1.7)return i.power=e.airLeft>.8?["up","right","down","left"][this.trick%4]:null,i;const l=Math.abs(e.yaw)/6.283,u=Math.abs(e.flip)/6.283;return e.airLeft>.55&&this.t>.1&&(this.plan===0&&u<.72&&(i.flip=1),this.plan===1&&l<.8&&(i.steer=this.dir),this.plan===2&&(i.grab=!0),this.plan===3&&u<.72&&(i.flip=-1),this.plan===4&&l<.8&&(i.steer=-this.dir,i.grab=!0),this.plan===5&&(i.jump=this.t%.9<.1),this.plan===6&&(i.flip=this.t<.25?-1:0,i.jump=this.t>.15&&this.t<1.3),this.plan===7&&(i.steer=l<.8?this.dir:0,i.jump=this.t>.2&&this.t<.3)),i}const r=t.wave(e.k),o=(e.pos.z-r.zc)/t.grow(24);this.phase==="air"&&(this.phase="run",this.t=0),this.phase==="run"&&(e.pos.x-r.left<45?this.dir=1:r.right-e.pos.x<45&&(this.dir=-1),o>0&&o<36&&this.t>1.5&&(this.phase="climb",this.t=0)),this.phase==="climb"&&this.t>5&&(this.phase="run",this.t=0);let a;this.phase==="climb"?a=this.dir>0?-1:Math.PI+1:o<0?a=this.dir>0?-.9:Math.PI+.9:a=this.dir>0?o<24?.55:.1:Math.PI-(o<24?.55:.1);const c=Math.atan2(Math.sin(a-e.psi),Math.cos(a-e.psi));return i.steer=Math.max(-1,Math.min(1,c*2.2)),Math.abs(i.steer)<.08&&(i.steer=0),i.pump=!0,i}}const vp=(s,e)=>{const t=s.sampleRate*4,n=s.createBuffer(2,t,s.sampleRate);for(let i=0;i<2;i++){const r=n.getChannelData(i);let o=0;for(let a=0;a<t;a++){const c=Math.random()*2-1;e?(o=(o+.02*c)/1.02,r[a]=o*3.4):r[a]=c*.5}for(let a=0;a<4e3;a++){const c=a/4e3;r[a]=r[a]*c+r[t-4e3+a]*(1-c)}}return n};class Y0{constructor(){this.muted=!1}start(){if(this.ctx)return this.ctx.resume();this.open(new AudioContext),addEventListener("pointerdown",()=>{this.ctx.state==="suspended"&&!document.body.matches(".paused, .studio")&&this.ctx.resume()})}get now(){return this.at??this.ctx.currentTime}open(e){this.ctx=e,this.white=vp(e,!1);const t=this.brown=vp(e,!0);this.master=e.createGain(),this.master.gain.value=0,this.lid=e.createBiquadFilter(),this.lid.type="lowpass",this.lid.frequency.value=18e3;const n=e.createDynamicsCompressor();this.lid.connect(n).connect(this.master).connect(e.destination);const i=(r,o,a,c)=>{const l=e.createBufferSource();l.buffer=r,l.loop=!0,l.loopEnd=4-4e3/e.sampleRate;const u=e.createBiquadFilter();u.type=o,u.frequency.value=a,u.Q.value=c;const h=e.createGain();return h.gain.value=0,l.connect(u).connect(h).connect(this.lid),l.start(0,Math.random()*3),{f:u,g:h}};this.ocean=i(t,"lowpass",420,.4),this.roar=i(this.white,"bandpass",620,.45),this.wind=i(this.white,"bandpass",900,.8),this.hiss=i(this.white,"highpass",2600,.5),this.master.gain.setTargetAtTime(this.muted?0:.85,this.now,.6)}mute(e){this.muted=e,this.ctx&&this.master.gain.setTargetAtTime(e?0:.85,this.ctx.currentTime,.08)}update(e,t,n=1){if(!this.ctx)return;const i=this.now,r=(f,d,m=.08)=>f.setTargetAtTime(d,i,m),o=t.wave(t.indexAt(e.pos.z)),a=Math.min(Math.abs(e.pos.x-o.left),Math.abs(o.right-e.pos.x)),c=Math.exp(-a/45),l=Math.min(1.3,e.speed/20),u=e.grounded?1:0,h=t.size-1;r(this.ocean.g.gain,.55+c*.3+h*.45,.3),r(this.roar.g.gain,.05+c*.34+e.tube*.25+h*.06,.2),r(this.roar.f.frequency,480+c*360,.3),r(this.wind.g.gain,.02+l*l*.12+(1-u)*.12),r(this.wind.f.frequency,500+l*900+(1-u)*500,.12),r(this.hiss.g.gain,u*(l*.055+Math.min(1,Math.abs(e.carve)+Math.abs(e.steer)*.5)*l*.17)),r(this.hiss.f.frequency,3400-Math.abs(e.steer)*1700),r(this.lid.frequency,e.wiped>.8?420:n<.6?1500:e.tube>.4?5200:18e3,.12)}splash(e){if(!this.ctx)return;const t=this.ctx,n=this.now,i=t.createBufferSource();i.buffer=this.white;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(5200,n),r.frequency.exponentialRampToValueAtTime(500,n+.9);const o=t.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.75*e+.05,n+.015),o.gain.exponentialRampToValueAtTime(8e-4,n+.5+e*.8),i.connect(r).connect(o).connect(this.lid),i.start(n,Math.random()*2,1.6);const a=t.createOscillator(),c=t.createGain();a.frequency.setValueAtTime(120,n),a.frequency.exponentialRampToValueAtTime(38,n+.22),c.gain.setValueAtTime(.55*e,n),c.gain.exponentialRampToValueAtTime(.001,n+.3),a.connect(c).connect(this.lid),a.start(n),a.stop(n+.32)}swell(){if(!this.ctx)return;const e=this.ctx,t=e.currentTime,n=e.createBufferSource(),i=e.createBiquadFilter(),r=e.createGain();n.buffer=this.brown,n.loop=!0,i.type="lowpass",i.frequency.setValueAtTime(70,t),i.frequency.linearRampToValueAtTime(210,t+5),i.frequency.linearRampToValueAtTime(80,t+9),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(1.7,t+4.6),r.gain.linearRampToValueAtTime(1e-4,t+9),n.connect(i).connect(r).connect(this.lid),n.start(t),n.stop(t+9.1)}tick(e){if(!this.ctx)return;const t=this.ctx,n=t.currentTime,i=t.createOscillator(),r=t.createGain(),o=e?.9:.09;i.type="triangle",i.frequency.value=e?440:880,r.gain.setValueAtTime(e?.2:.09,n),r.gain.exponentialRampToValueAtTime(5e-4,n+o),i.connect(r).connect(this.master),i.start(n),i.stop(n+o+.05)}thunder(e=1){if(!this.ctx)return;const t=this.ctx,n=t.currentTime+e,i=t.createBufferSource(),r=t.createBiquadFilter(),o=t.createGain();i.buffer=this.brown,i.loop=!0,r.type="lowpass",r.frequency.setValueAtTime(900,n),r.frequency.exponentialRampToValueAtTime(90,n+3.2),o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(1.5,n+.06);for(const[a,c]of[[.35,.5],[.7,1.15],[1.3,.55],[1.9,.8],[3,.25],[4.6,1e-4]])o.gain.linearRampToValueAtTime(c,n+a);i.connect(r).connect(o).connect(this.lid),i.start(n,Math.random()*2),i.stop(n+4.8)}wood(e,t=1,n=1){const i=this.ctx,r=i.createBufferSource(),o=i.createGain();r.buffer=this.white,o.gain.setValueAtTime(.9*t,e),o.gain.exponentialRampToValueAtTime(.001,e+.07);for(const[a,c]of[[760,9],[1480,12]]){const l=i.createBiquadFilter();l.type="bandpass",l.frequency.value=a*n,l.Q.value=c,r.connect(l).connect(o)}o.connect(this.master),r.start(e,Math.random()*2,.09)}drum(e,t=1){const n=this.ctx,i=n.createOscillator(),r=n.createGain();i.frequency.setValueAtTime(128,e),i.frequency.exponentialRampToValueAtTime(58,e+.16),r.gain.setValueAtTime(.5*t,e),r.gain.exponentialRampToValueAtTime(.001,e+.55),i.connect(r).connect(this.master),i.start(e),i.stop(e+.6)}gust(e,t,n){const i=this.ctx,r=i.createBufferSource(),o=i.createBiquadFilter(),a=i.createGain();r.buffer=this.white,o.type="bandpass",o.Q.value=.9,o.frequency.setValueAtTime(320,e),o.frequency.exponentialRampToValueAtTime(1900,e+t*.35),o.frequency.exponentialRampToValueAtTime(420,e+t),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(n,e+t*.25),a.gain.linearRampToValueAtTime(1e-4,e+t),r.connect(o).connect(a).connect(this.lid),r.start(e,Math.random()),r.stop(e+t+.05)}boost(){if(!this.ctx)return;const e=this.ctx.currentTime;this.gust(e,1.1,.9),this.drum(e,.7)}full(){if(!this.ctx)return;const e=this.ctx.currentTime;[0,.09,.18,.36].forEach((t,n)=>this.wood(e+t,n===3?.9:.6,n===3?.8:1))}monster(){if(!this.ctx)return;const e=this.ctx.currentTime;this.gust(e,1.6,.8),this.drum(e,1),this.drum(e+.42,.8);for(let t=0;t<9;t++)this.wood(e+.05+t*.062,.35+t*.06,t%3?1:.8)}dry(){this.ctx&&this.wood(this.ctx.currentTime,.35,.5)}chime(e){if(!this.ctx)return;const t=this.ctx,n=t.currentTime,i=392*2**(Math.min(e-1,7)/12);[1,1.25,1.5,2].forEach((r,o)=>{const a=t.createOscillator(),c=t.createGain(),l=n+o*.065;a.type="triangle",a.frequency.value=i*r,c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(.1,l+.01),c.gain.exponentialRampToValueAtTime(5e-4,l+.55),a.connect(c).connect(this.master),a.start(l),a.stop(l+.6)})}}const tn={x:0,y:0,jump:!1,grab:!1,power:null},nf=s=>document.querySelector(s),Oc=nf("#stick"),Qs=nf("#ring"),Pr=50;let Yr=null,Ec=0,Ac=0;function j0(s){let e=(s.clientX-Ec)/Pr,t=(s.clientY-Ac)/Pr;const n=Math.hypot(e,t);n>1&&(Ec+=(e-e/n)*Pr,Ac+=(t-t/n)*Pr,e/=n,t/=n),tn.x=e,tn.y=t,Qs.style.left=Ec+"px",Qs.style.top=Ac+"px",Qs.style.setProperty("--x",e*Pr+"px"),Qs.style.setProperty("--y",t*Pr+"px")}function $0(){Yr=null,tn.x=tn.y=0,Qs.removeAttribute("style"),Qs.classList.remove("on")}Oc.addEventListener("pointerdown",s=>{Yr===null&&(Yr=s.pointerId,Oc.setPointerCapture(Yr),Ec=s.clientX,Ac=s.clientY,Qs.classList.add("on"),j0(s))});Oc.addEventListener("pointermove",s=>{s.pointerId===Yr&&j0(s)});for(const s of["pointerup","pointercancel","lostpointercapture"])Oc.addEventListener(s,e=>{e.pointerId===Yr&&$0()});const r2=34;for(const s of["jump","grab","power"]){const e=nf("#t-"+s),t=i=>{s!=="power"&&(tn[s]=i,e.classList.toggle("on",i))};let n=null;e.addEventListener("pointerdown",i=>{e.setPointerCapture(i.pointerId),n=[i.clientX,i.clientY],t(!0)}),e.addEventListener("pointermove",i=>{if(!n||tn.power)return;const r=i.clientX-n[0],o=i.clientY-n[1];Math.hypot(r,o)<r2||(t(!1),tn.power=Math.abs(r)>Math.abs(o)?r>0?"right":"left":o>0?"down":"up")});for(const i of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(i,()=>{n&&(n=null,t(!1),tn.power=null)})}function sf(){$0(),tn.jump=tn.grab=!1,tn.power=null}addEventListener("blur",sf);addEventListener("contextmenu",s=>{document.body.classList.contains("touch")&&!(s.target instanceof HTMLInputElement)&&s.preventDefault()});const rf=s=>document.body.classList.toggle("touch",s);rf(matchMedia("(pointer: coarse)").matches);addEventListener("pointerdown",s=>rf(s.pointerType!=="mouse"),!0);addEventListener("keydown",s=>{s.target instanceof HTMLInputElement||rf(!1)});const il=new Set,zc=new Map,o2=s=>s.target instanceof HTMLInputElement;addEventListener("keydown",s=>{o2(s)||s.metaKey||s.ctrlKey||(s.repeat||of(s.code),il.add(s.code),/^(Arrow|Space)/.test(s.code)&&!/^(BUTTON|A|VIDEO)$/.test(s.target.tagName)&&s.preventDefault())});addEventListener("keyup",s=>il.delete(s.code));addEventListener("blur",()=>il.clear());const Ws=(...s)=>s.some(e=>il.has(e)),xp=s=>Math.sign(s)*Math.min(1,Math.max(0,Math.abs(s)-.14)/.6);let qi=null,_p=[],uu=!1;const yp=(s,e)=>Math.abs(s)>Math.abs(e)?s>0?"right":"left":e>0?"down":"up";function a2(){qi=navigator.getGamepads?.().find(s=>s?.connected&&s.mapping==="standard")??null,qi?.buttons.forEach((s,e)=>{s.pressed&&!_p[e]&&of("Pad"+e)}),_p=qi?qi.buttons.map(s=>s.pressed):[]}function c2(s){const e=d=>qi?.buttons[d]?.pressed??!1,t=(d=0)=>Math.abs(d)>.22?d:0,n=Ws("ArrowLeft","KeyA"),i=Ws("ArrowRight","KeyD"),r=Ws("ArrowUp","KeyW"),o=Ws("ArrowDown","KeyS"),a=t(qi?.axes[0]),c=t(qi?.axes[1]);s?Math.abs(tn.y)<.3&&(uu=!0):uu=!1;const l=uu?xp(tn.y):0,u=qi?.axes[2]??0,h=qi?.axes[3]??0,f=tn.power??(Math.hypot(u,h)>.55?yp(u,h):Ws("KeyF","KeyE")?n||i||r||o?yp((i?1:0)-(n?1:0),(o?.9:0)-(r?.9:0)):"any":null);return{steer:Math.max(-1,Math.min(1,(i?1:0)-(n?1:0)+a+xp(tn.x))),pump:r||e(7)||c<-.5||tn.y<-.4,brake:o||e(6)||c>.6||tn.y>.55,flip:s?Math.max(-1,Math.min(1,(o?1:0)-(r?1:0)+c+l)):0,jump:Ws("Space")||e(0)||tn.jump,grab:Ws("ShiftLeft","ShiftRight")||e(2)||e(5)||tn.grab,power:f}}function of(s){zc.set(s,(zc.get(s)??0)+1)}function xi(...s){return s.reduce((e,t)=>e+(zc.get(t)??0),0)}function No(){zc.clear()}var l2={rival:"adversaire.faf45745.json"};const{clamp:Mp,lerp:Lr,damp:Sp}=Mt,u2=.16,bp=["steer","lean","carve","crouch","pumping","rise","boardOut","tuck","five","lay","speed","featIn"],fs=new R,h2=new Jt,f2=new Jt,hu=new R,wp=new R,Uo=s=>s.dz-s.k*hn.spacing;class d2{constructor(e,t){this.body=e,this.tag=t,this.frame=Kh(),Object.assign(this,{pos:new R,vel:new R,normal:new R(0,1,0),q:new Jt,wiped:0,sun:1,tube:0,boardRoll:0,boardYaw:0,featSpin:0,pose:0});for(const n of bp)this[n]=0;this.off()}off(){this.j=-1,this.list=[],this.lag=null,this.last=null,this.shift=0,this.seen=!1,this.body.root.visible=!1,this.tag.hidden=!0}take(e,t){const n=t-e.t;this.lag=this.lag===null||n<this.lag?n:this.lag+(n-this.lag)*.03,!(this.list.length&&e.t<=this.list.at(-1).t)&&(this.list.push(e),this.list.length>14&&this.list.shift())}move(e,t,n,i){const r=t-this.lag-u2,o=this.list;if(!o.length)return!1;for(;o.length>2&&o[1].t<=r;)o.shift();const a=o[0],c=o[1]??a,l=c.t>a.t?Mp((r-a.t)/(c.t-a.t),0,1.8):0,u=Math.abs(a.x-c.x)>25||Math.abs(Uo(a)-Uo(c))>25,h=u||l>.5?c:a,f=this.shift-2*Math.trunc((h.k+this.shift-i)/2),d=f!==this.shift,m=u?1:Math.min(1,l),v=this.grounded,g=this.wiped>0;fs.copy(this.pos);for(const _ of bp)this[_]=Lr(a[_],c[_],m);for(const _ of["boardRoll","boardYaw","featSpin"])this[_]=Math.abs(a[_]-c[_])>3?h[_]:Lr(a[_],c[_],m);this.q.slerpQuaternions(h2.fromArray(a.q).normalize(),f2.fromArray(c.q).normalize(),m),this.shift=f,this.k=h.k+f,this.grounded=h.grounded,this.grabbing=h.grabbing,this.pose=a.pose||c.pose,this.wiped=h.wiped>0?Math.max(.01,h.wiped-Math.max(0,r-h.t)):0,this.tube=h.tube;const p=u?c.x:Lr(a.x,c.x,l);if(this.c=a.k===c.k&&!u?Mp(Lr(a.c,c.c,l),0,Ue-1):h.c,this.grounded&&!this.wiped){const _=n.frame(p,this.c,this.k,this.frame);this.pos.set(_.p.x,_.p.y,_.p.z),this.normal.copy(_.n),this.sun=Sp(this.sun,Math.exp(-_.p.sun*.6),8,e)}else this.pos.set(p,u?c.y:Lr(a.y,c.y,l),(u?Uo(c):Lr(Uo(a),Uo(c),l))-f*hn.spacing),this.normal.set(0,1,0),this.sun=Sp(this.sun,1,5,e);const y=u||d||!this.seen;return y?(this.last=null,this.vel.set(0,0,0)):this.vel.lerp(fs.sub(this.pos).divideScalar(-Math.max(e,.001)),1-Math.exp(-e*14)),this.event=y?"":this.wiped&&!g?"wipe":v&&!this.grounded&&!this.wiped?"launch":!v&&this.grounded&&!g?"land":"",this.seen=!0,!0}}class p2{constructor({scene:e,waves:t,wake:n,spray:i,surfer:r,sky:o}){Object.assign(this,{scene:e,waves:t,wake:n,spray:i,surfer:r,sky:o}),this.list=[]}ready(e){return this.job??=(async()=>{const t=await fetch("models/"+l2.rival);if(!t.ok)throw new Error(`adversaires : ${t.status}`);const n=Object.fromEntries(Object.entries(await t.json()).map(([i,r])=>{let o=0;return[i,new At(Uint32Array.from(r,a=>o+=a),1)]}));for(let i=0;i<3;i++){const r=this.surfer.rival(this.sky.environment,n),o=document.createElement("p");o.append(document.createElement("i"),document.createElement("b"),document.createElement("span")),document.querySelector("#names").append(o),this.scene.add(r.root),this.list.push(new d2(r,o))}for(const i of this.list)i.body.root.visible=!0;await e(this.list.map(i=>i.body.root));for(const i of this.list)i.j<0&&(i.body.root.visible=!1)})().catch(t=>{throw this.job=null,t})}open(e,t){this.clear();let n=0;e.forEach((i,r)=>{if(!i?.racing||r===t)return;const o=this.list[n++];o.j=r,o.body.race(_c[r]);const[a,c]=o.tag.children;a.style.background=_c[r].css,c.textContent=i.name??_c[r].name})}clear(){for(const e of this.list)e.off()}take(e,t){const n=Lm(e);this.list.find(i=>i.j===n.j)?.take(n,t)}drop(e){this.list.find(t=>t.j===e)?.off()}middle(e){let t=1,n=e;for(const i of this.list)i.j>=0&&i.seen&&(t++,n+=i.pos.x);return t>1?n/t:null}anchor(e){return this.list.filter(t=>t.j>=0&&t.j<e&&t.seen).sort((t,n)=>t.j-n.j)[0]}closest(e){return this.list.filter(t=>t.seen&&t.j>=0&&!t.wiped).sort((t,n)=>t.pos.distanceToSquared(e)-n.pos.distanceToSquared(e))[0]}update(e,t,n,i,r){for(const o of this.list){if(o.j<0||!o.move(e,t,this.waves,i.k))continue;const{body:a}=o,c=o.pos.distanceTo(i.pos);a.root.visible=!(o.wiped>0&&o.wiped<1.1)&&c<420&&o.pos.distanceTo(r)>2.6*Gt.size,a.root.visible&&(a.lit.value=o.sun,a.update(e,o,n),!(c>110)&&(hu.set(0,0,1).applyQuaternion(o.q),wp.set(1,0,0).applyQuaternion(o.q),this.spray.rider(o,e*.4,hu,wp),o.last=Math.max(Math.abs(o.pos.x-i.pos.x),Math.abs(o.pos.z-i.pos.z))<this.wake.size*.44?this.wake.trail(this.waves,o,hu,o.last):null,o.event&&this.spray.burst(o.pos,o.vel,{launch:.35,land:.6,wipe:1.1}[o.event],o.sun)))}}names(e,t,n,i){for(const r of this.list){const o=r.j>=0&&r.seen;if(r.tag.hidden===o&&(r.tag.hidden=!o),!o)continue;const a=r.pos.distanceTo(t.pos),c=Math.min(n,i)*.09+18;fs.copy(r.pos),fs.y+=2.5*Gt.size,fs.project(e);const l=fs.z>1,u=l?-1:1;let h=fs.x*u,f=fs.y*u;l&&Math.abs(h)<1&&Math.abs(f)<1&&(f=-1.2);const d=1-c*2.6/n,m=1-c*2/i,v=l||Math.abs(h)>d||Math.abs(f)>m;let g=0;if(v){g=Math.atan2(-f*i,h*n);const _=Math.min(d/Math.max(1e-6,Math.abs(h)),m/Math.max(1e-6,Math.abs(f)));h*=_,f=Math.min(f*_,.42)}r.tag.style.transform=`translate(${((h+1)/2*n).toFixed(1)}px, ${((1-f)/2*i).toFixed(1)}px) translate(-50%, ${v?"-50%":"-100%"})`,r.tag.style.setProperty("--turn",`${g.toFixed(2)}rad`),r.tag.classList.toggle("out",v);const p=a/Gt.size,y=p>25?`${Math.round(p/5)*5} m`:"";r.tag.lastChild.textContent!==y&&(r.tag.lastChild.textContent=y)}}}const{clamp:ta,lerp:Pn,damp:Tp,smoothstep:K0}=Mt,Ep=15,Z0=.8,m2=1.4,Bc=1.5,ph=["steer","lean","carve","crouch","pumping","speed","height","tube","tubeTime","sun","foam","c","airTime","airLeft","wiped","impact","charge","boardRoll","boardYaw","boardOut","tuck","rise","five","lay","featIn","featSpin","boost"],J0=["pos","vel","normal"];class g2{constructor(){this.clear()}clear(){this.riders=[],this.waves=[],this.events=[],this.cut=-1/0}rider(e,t){const n={t:e,k:t.k,grounded:t.grounded,grabbing:t.grabbing,pose:t.pose,q:t.q.clone(),n:ph.map(i=>t[i])};for(const i of J0)n[i]=t[i].clone();for(this.riders.push(n);this.riders[0].t<e-Ep;)this.riders.shift()}wave(e,t){for(this.waves.push({t:e,time:t.time,size:t.size,focusZ:t.focusZ,boostX:t.boost.x,boost:t.boost.amount,list:new Map([...t.list].map(([n,i])=>[n,[i.left,i.right,i.amp]]))});this.waves[0].t<e-Ep;)this.waves.shift()}event(e,t){this.events.push({t:e,e:t}),t.type==="respawn"&&(this.cut=e)}take(e,t){const n=e-t.since,i=t.tube>0,r=Math.max(this.cut+.05,this.riders[0].t,(i?Math.max(n,e-3.4):n)-m2-Z0),o=this.riders.filter(c=>c.t>=r),a=o.at(-1)?.t??0;return o.length<30||a-r<1.2?null:new v2({e:t,tube:i,start:Math.max(n,r),end:e,from:r,to:Math.min(a,e+Bc),riders:o,waves:this.waves.filter(c=>c.t>=r-.1),events:this.events.filter(c=>c.t>r&&c.t<=e+Bc)})}}class v2{constructor(e){Object.assign(this,e);const t=a=>this.riders.find(c=>c.t>=a)??this.riders.at(-1);this.first=Math.min(this.from+Z0,this.start),this.launch=t(this.start),this.landing=t(this.end),this.dir=Math.sign(this.landing.pos.x-this.launch.pos.x)||1;const{start:n,end:i}=this,r=i-n,o=ta(r/4.4,.28,.62);this.speeds=this.tube?[[n,.5],[i,.5],[i+.5,.8]]:[[n-.5,1],[n,o],[n+r*.55,o],[i-.45,Math.min(1,o*1.6)],[i-.05,.34],[i+.15,.34],[i+.6,.9]],this.seek(this.from)}rate(e=this.t){const t=this.speeds;if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++)if(e<t[n][0])return Pn(t[n-1][1],t[n][1],K0(e,t[n-1][0],t[n][0]));return t.at(-1)[1]}frames(e){let{t}=this,n=0;for(;t<this.to;)t+=e*this.rate(t),n++;return n}seek(e){this.t=e,this.ri=this.wi=this.ei=0}advance(e){this.t+=e;const t=[];for(;this.ei<this.events.length&&this.events[this.ei].t<=this.t;)t.push(this.events[this.ei++].e);return t}get done(){return this.t>=this.to}apply(e,t){const n=(c,l)=>{for(;l<c.length-2&&c[l+1].t<=this.t;)l++;const u=c[l],h=c[Math.min(l+1,c.length-1)];return[l,u,h,h.t>u.t?ta((this.t-u.t)/(h.t-u.t),0,1):0]};let i,r,o;[this.wi,i,r,o]=n(this.waves,this.wi),t.size=Pn(i.size,r.size,o),t.focusZ=Pn(i.focusZ,r.focusZ,o),t.boost.x=Pn(i.boostX,r.boostX,o),t.boost.amount=Pn(i.boost,r.boost,o),t.setTime(this.waves[0].time+this.t-this.waves[0].t);for(const[c,[l,u,h]]of i.list){const f=r.list.get(c)??[l,u,h],d=t.wave(c);d.left=Pn(l,f[0],o),d.right=Pn(u,f[1],o),d.amp=Pn(h,f[2],o),d.fresh=!1}[this.ri,i,r,o]=n(this.riders,this.ri);const a=o<.5?i:r;for(const c of J0)e[c].lerpVectors(i[c],r[c],o);e.q.slerpQuaternions(i.q,r.q,o),ph.forEach((c,l)=>{e[c]=/^(board[RY]|featSpin)/.test(c)&&Math.abs(i.n[l]-r.n[l])>3?a.n[l]:Pn(i.n[l],r.n[l],o)}),Object.assign(e,{k:a.k,grounded:a.grounded,grabbing:a.grabbing,pose:a.pose}),i.k!==r.k&&(e.c=a.n[ph.indexOf("c")])}}const Xs=new R,Et=new R,fu=new R;class x2{constructor(e,t){this.waves=e,this.camera=t,this.pos=new R,this.look=new R,this.vel=new R}open(e){this.film=e,this.shot=null,this.cut=!0}floor(e,t,n,i){const r=Gt.size,o=this.waves.heights(e,t,this.hits??=[]);return o.length?i&&o.length>=3?ta(n,o[0].y+.55*r,Math.max(o[0].y+.55*r,o[1].y-.6*r)):Math.max(n,o.at(-1).y+.8*r):n}update(e,t,n){const i=Gt.size,r=this.film,{t:o,dir:a}=r,c=this.waves.size,l=Math.sqrt(c),u=this.waves.wave(r.launch.k).zc,h=this.camera.aspect<1,f=r.tube?o<r.end+.1?"tube":"sortie":o<r.start+.1?"élan":o<r.end-.42?"figure":"réception",d=this.cut=this.cut||f!==this.shot;this.shot=f,Xs.set(0,(t.grounded?.95:.8)*i,0).applyQuaternion(t.q).add(t.pos);let m,v=14;if(f==="élan"){const _=K0(o,r.first,r.start);Et.set(r.launch.pos.x+a*Pn(15,11,_)*l,0,u+this.waves.reach(19)+5),Et.y=this.floor(Et.x,Et.z,1.6,!1),m=Pn(15,10,_)*l*(.4+.6*i)}else if(f==="figure"){const _=ta((o-r.start)/(r.end-r.start),0,1),x=Pn(-1.15,.5,_),T=Pn(6.4,5.4,_)*i;Et.set(Xs.x+Math.sin(x)*T*a,Xs.y+Pn(-1.5,.9,_)*i,Xs.z+Math.cos(x)*T),Et.y=this.floor(Et.x,Et.z,Et.y,!1),m=4.6*i,v=60}else f==="réception"?(Et.set(r.landing.pos.x+a*13*i,0,r.landing.pos.z+6.5*i),Et.y=this.floor(Et.x,Et.z,.9*i,!1),m=6.5*i,v=11/i):f==="tube"?(Et.set(t.pos.x+a*6.2*i,t.pos.y+.9*i,t.pos.z+.8*i),Et.y=this.floor(Et.x,Et.z,Et.y,!0),m=5.2*i):(Et.set(r.landing.pos.x+a*24*i,0,r.landing.pos.z+9*i),Et.y=this.floor(Et.x,Et.z,1.2*i,!1),m=8*i);fu.copy(this.pos),d&&(this.pos.copy(Et),this.look.copy(Xs),fu.copy(Et)),this.pos.x=Et.x,this.pos.z=Et.z,this.pos.y=Tp(this.pos.y,Et.y,12,e),this.look.lerp(Xs,1-Math.exp(-e*v)),this.vel.copy(this.pos).sub(fu).divideScalar(Math.max(e,.001));const g=this.camera,p=.012*i;g.position.copy(this.pos),g.position.x+=Math.sin(n*5.1)*p,g.position.y+=Math.sin(n*6.3+1)*p,g.lookAt(this.look),g.rotateZ(Math.sin(n*1.3)*.012-(f==="figure"?a*.05:0));const y=Mt.radToDeg(2*Math.atan(m*(h?1.35:1)/2/Math.max(i,this.pos.distanceTo(Xs))));return this.fov=d?y:Tp(this.fov,y,9,e),g.fov=ta(this.fov,14,h?88:72),g.updateProjectionMatrix(),g.updateMatrixWorld(),this.cut=!1,d}}const Q0="topsecret.ar/verano",mh=48e3,Si=Zt?{long:1280,short:720,fps:30,bitrate:9e6}:{long:1920,short:1080,fps:60,bitrate:18e6},_2=s=>({width:s?Si.short:Si.long,height:s?Si.long:Si.short,fps:Si.fps});async function y2(){if(typeof VideoEncoder>"u"||typeof VideoFrame>"u")return!1;try{return(await VideoEncoder.isConfigSupported({codec:Zt?"avc1.64001f":"avc1.64002a",width:Si.long,height:Si.short,framerate:Si.fps,bitrate:Si.bitrate})).supported}catch{return!1}}function M2(s,e,t,{place:n,name:i,points:r,shown:o,fade:a}){const c=t>e,l=Math.min(e,t)/100,u=l*(c?6.5:6),h='"Avenir Next", Futura, "Trebuchet MS", sans-serif',f=t*(c?.8:.9),d=(g,p,y,_,x,T=1)=>(s.font=`${y} ${p*l}px ${h}`,s.globalAlpha=T,s.fillText(g,_,x),s.measureText(g).width);s.save(),s.textBaseline="alphabetic",s.fillStyle="#f4efe2",s.shadowColor="rgba(3, 22, 32, .75)",s.shadowBlur=2.4*l;const m=s.createLinearGradient(0,f-30*l,0,t);m.addColorStop(0,"rgba(3, 22, 32, 0)"),m.addColorStop(1,"rgba(3, 22, 32, .62)"),s.save(),s.shadowBlur=0,s.fillStyle=m,s.fillRect(0,f-30*l,e,t),s.restore(),"letterSpacing"in s&&(s.letterSpacing=`${-.25*l}px`);const v=c?t*.115:11*l;if(d("Surf Top Secret",c?9:7,800,u,v),d(n,c?4.4:3.6,600,u,v+(c?6.4:5.2)*l,.95),o>0){const g=(1-o)*3*l;let p=c?13:12;s.font=`800 ${p*l}px ${h}`,p*=Math.min(1,(e-2*u)/s.measureText(i).width),d(i,p,800,u,f-6.5*l+g,o),d(r,c?5.6:5,600,u,f+g,o)}"letterSpacing"in s&&(s.letterSpacing="0px"),s.textAlign=c?"left":"right",d(`Top Secret FC  ·  ${Q0}`,c?3.7:3,600,c?u:e-u,c?f+6.5*l:f,.95),s.restore(),a<1&&(s.globalAlpha=1-a,s.fillStyle="#04202d",s.fillRect(0,0,e,t),s.globalAlpha=1)}const Ap=new MessageChannel,S2=()=>new Promise(s=>{Ap.port1.onmessage=s,Ap.port2.postMessage(0)});async function b2({screen:s,canvas:e,width:t,height:n,fps:i,frames:r,draw:o,sound:a,progress:c,signal:l}){const{AudioBufferSource:u,BufferTarget:h,CanvasSource:f,Mp4OutputFormat:d,Output:m,getFirstEncodableAudioCodec:v}=await Dm(async()=>{const{AudioBufferSource:T,BufferTarget:A,CanvasSource:C,Mp4OutputFormat:D,Output:b,getFirstEncodableAudioCodec:S}=await import("./video.D8XFN4jZ.js");return{AudioBufferSource:T,BufferTarget:A,CanvasSource:C,Mp4OutputFormat:D,Output:b,getFirstEncodableAudioCodec:S}},[],import.meta.url);e.width=t,e.height=n;const g=e.getContext("2d",{alpha:!1}),p=new m({format:new d({fastStart:"in-memory"}),target:new h}),y=new f(e,{codec:"avc",bitrate:Si.bitrate,keyFrameInterval:2});p.addVideoTrack(y,{frameRate:i});const _=typeof AudioEncoder>"u"?null:await v(["aac","opus"],{numberOfChannels:2,sampleRate:mh,bitrate:16e4}),x=_&&new u({codec:_,bitrate:16e4});x&&p.addAudioTrack(x);try{await p.start();for(let T=0;T<r;T++){l.throwIfAborted();const A=o(T);g.drawImage(s,0,0,t,n),M2(g,t,n,A),await y.add(T/i,1/i),c((T+1)/r),await S2()}y.close(),x&&(await x.add(await a()),x.close()),l.throwIfAborted(),await p.finalize()}catch(T){throw await p.cancel().catch(()=>{}),T}return new Blob([p.target.buffer],{type:"video/mp4"})}const w2=s=>new OfflineAudioContext(2,Math.ceil(s*mh),mh),Ae=s=>document.querySelector(s),ba=new URLSearchParams(location.search),Wt=new NS({canvas:Ae("#game"),powerPreference:"high-performance",stencil:!1});Wt.outputColorSpace=yn;Wt.autoClear=!1;Wt.info.autoReset=!1;Wt.debug.checkShaderErrors=!1;Wt.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),Wt.setAnimationLoop(null),Im(rt.id)});const je=new YS,K=new Bb(je),$n=new tf,It=new Y0,af=new s2,Bt=new Qw(je),ws=new g2,jr=new x2(je,Bt.camera);let kn,uo,ds,ui,bi,_s,$t,vt,Yn,nr,$r,Rc,cf,ga,rt=du(),tt="title",ft=new _h(rt),wa=0,ir=!1,jt=0,ps=1,kr=1,$s=1,kc=0,Nr=null,xt=null,hi=null,em=0,T2=0;async function E2(){const s=async n=>{Mf("scene",n),await Sf()};WS(Wt),ds=new nb(Wt,Zt?768:1536),Yn=new ar,await s(.12),_s=new bb(ds,je),ui=new ib(Yn,je,ds),await s(.3),bi=new sb,$t=new Kw(je),vt=new i2(Wt),await s(.42),Yn.add(ds.dome,_s.group,_s.isles),cf=new Eb($t),uo=new Ab(Yn),ga=new Cb(je,_s.ice()),Yn.add(ga.mesh),nr=new b0(Kt.color,5),$r=new Ux,Yn.add(nr,nr.target,$r),await Vc(rt),await s(.8),Rc=A2(),await $n.load(ds.environment,{uSelf:{value:Rc.target.depthTexture},uSelfMat:ui.shared.uShadowMat},km),Yn.add($n.root),await s(.95),ui.shared.uShadow.value=Rc.target.texture,kn=new p2({scene:Yn,waves:je,wake:bi,spray:$t,surfer:$n,sky:ds}),$t.material.uniforms.uDepth.value=vt.sceneTarget.depthTexture,ho(),addEventListener("resize",()=>ho()),Mf("scene",1);const e=Vm("effets",2.5);for(await vt.warm([Yn,$t.scene],Bt.camera);rt!==du();)await Vc(du());for(let n=0;n<90;n++)je.update(1/60,K);await Sf(),xa(1/60),e(),document.body.classList.remove("travel"),document.body.classList.add("ready"),Hm(lf,Ts),Gm(W2),ba.has("jouer")&&Ts();let t=performance.now();Wt.setAnimationLoop(n=>{const i=Math.min(Ze?.25:.05,(n-t)/1e3);t=n,sl||xa(i)}),setTimeout(()=>{for(const n of Wm)new Image().src=n.still;Zt||$n.refine()},2500)}const Cc=()=>new Promise(s=>setTimeout(s,0));async function Vc(s){rt=s,Gt.size=rt.body,bi.material.uniforms.S.value=ui.shared.uWakeSize.value=Qh*Gt.size,ui.shared.uDetail.value=1/Gt.size,US(rt.sun),nr.color.copy(Kt.color),XS(),await Cc(),ds.bake(rt.sky),await Cc(),_s.build(rt.land),await Cc(),je.tune(rt.wave),Wr(ui.shared,rt.water),Wr(vt.final.uniforms,rt.image),Wr($t.material.uniforms,{fill:rt.fill.spray}),$r.color.set(rt.fill.sky),$r.groundColor.set(rt.fill.ground),$r.intensity=rt.fill.power,cf.set(rt.weather),uo.set(rt.weather==="rain"),ga.mesh.visible=rt.id==="antarctique",$n.wear(rt.suit)}let Dr=null,Ss=!1,tm=!1;async function lf(s){if(!(tt!=="title"||s===(Dr??rt))&&(Dr=s,Ip(s),document.body.classList.add("travel"),!Ss)){Ss=!0;try{await new Promise(e=>setTimeout(e,320));do{for(;rt!==Dr;)await Vc(Dr);uf(),xa(1/60,!0),xa(1/60,!0),await Cc()}while(rt!==Dr)}finally{Ss=!1,Dr=null,document.body.classList.remove("travel")}tm&&Ts()}}function uf(){K.events.length=0,K.newRun(),K.reset(je.indexAt(K.pos.z),Math.round(K.pos.x/gt)*gt,1),je.size=je.calm,Bt.wide(),va=null,$t.count=0,bi.clear(Wt)}function A2(){const s=new gn(1024,1024,{depthTexture:new Zc(1024,1024,Ln)}),e=new Qc(-2.4,2.4,2.4,-2.4,26,34),t=new xs({color:16777215,side:cn}),n=new ar;return{target:s,render(){const i=Gt.size;Object.assign(e,{left:-2.4*i,right:2.4*i,top:2.4*i,bottom:-2.4*i,near:30-4*i,far:30+4*i}),e.updateProjectionMatrix(),e.position.copy(K.pos).addScaledVector(Kt.dir,30),e.lookAt(K.pos),e.updateMatrixWorld();const r=ui.shared.uShadowMat.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);return n.add($n.root),n.overrideMaterial=t,Wt.setRenderTarget(s),Wt.setClearColor(0,1),Wt.clear(),Wt.render(n,e),Yn.add($n.root),r}}}function ho({width:s,height:e}={}){if(Kr&&!s)return;const t=s??innerWidth,n=e??innerHeight,i=s?1:Math.min(devicePixelRatio,1.5)*ps;Wt.setPixelRatio(1),Wt.setSize(Math.round(t*i),Math.round(n*i),!1),vt.setSize(Math.round(t*i),Math.round(n*i)),Bt.camera.aspect=t/n,$t.material.uniforms.uRes.value.set(vt.w>>1,vt.h>>1)}const R2=Mt.smoothstep,gh=new R,Rp=new R;let va=null,xc=0,sl=!1;function xa(s,e=!1){a2(),xi("KeyP","Escape","Pad9")&&tt==="play"&&_o(!ir),xi("KeyM")&&(It.mute(!It.muted),fi(It.muted?"Sonido apagado":"Sonido activado")),xi("KeyH")&&document.body.classList.toggle("bare"),xi("KeyC")&&!Ze&&(kr=kr===1?.3:1,fi(kr===1?"Velocidad normal":"Cámara lenta"));const t=document.body.classList.contains("sheet")||document.body.classList.contains("series"),n=!t&&xi("Enter","Space","Pad0","Pad9")&&document.activeElement?.tagName!=="BUTTON";if(tt==="play"?xi("KeyR")&&!Ze:n&&(tt==="title"||tt==="over")){Ts(),No();return}if(tt==="cinema"&&(n||xi("Escape"))?hm():tt==="studio"&&xi("Escape")&&rl(),tt==="title"&&!t){const c=xi("ArrowRight","KeyD","Pad15")-xi("ArrowLeft","KeyA","Pad14");c&&lf(zm(c))}if(ir&&!Ze||Ss&&!e){No();return}if(tt==="studio"){No();return}if(xt&&(tt==="cinema"||tt==="over")){No(),sm(s),Dp(s);return}const i=tt==="play"||tt==="coda",r=Ze&&tt==="play"&&(ir||performance.now()<Ze.start),o=r?z2:tt==="play"&&!k2()?c2(!K.grounded):af.read(K,je,s);No(),$s=Mt.damp($s,(kc-=s)>0?.36:1,kc>0?16:3.2,s),$s>.985&&($s=1);const a=s*kr*$s;for(jt+=a,xc+=a,Ze&&i&&(je.time=fm+Zr()-a),je.size=i?ft.swell:Mt.damp(je.size,je.calm,.8,a),je.peak=Ze&&i?kn.middle(K.pos.x):null,je.update(a,K);xc>=1/120;)K.step(1/120,o),xc-=1/120,i&&++T2%2&&ws.rider(jt-xc,K);i&&ws.wave(jt,je),am(),tt==="play"&&U2(a),Ze&&i&&(kn.update(a,Zr(),jt,K,Bt.camera.position),Bm(K,Zr(),je),Ze.late&&kn.closest(K.pos)&&(Ze.late=!1,dm()),Ze.final===1&&K.grounded&&!K.tubeTime&&!K.charge&&G2()),hi&&jt>=hi.t+Bc&&im(),hf(a,Bt),K.grounded&&K.speed>11&&Math.random()<a*(3+16*Math.abs(K.steer))&&vt.wet(1,.8),K.tube>.5&&Math.random()<a*14&&vt.wet(1,.9),Nr&&(Nr.in-=a)<=0&&(vt.sheet(Nr.power),Bt.shake=Math.max(Bt.shake,.55*Nr.power),Nr=null),nm(a,Bt),Ze&&i&&kn.names(Bt.camera,K,innerWidth,innerHeight),It.update(K,je,$s),N2(s),Dp(s),tt==="coda"&&jt>=em&&O2()}function hf(s,e){$n.update(s,K,jt),$n.root.visible=!(K.wiped>0&&K.wiped<1.1),e.update(s,K,jt)&&vt.cut(),gh.set(0,0,1).applyQuaternion(K.q),Rp.set(1,0,0).applyQuaternion(K.q),$t.rider(K,s,gh,Rp),$t.wave(K.pos,s),$t.update(s,e.vel),cf.update(jt,e.vel),uo.update(s,e.camera)&&It.thunder(.5+1.2*Math.random()),ga.mesh.visible&&ga.update(K,jt),C2(s)}function nm(s,e){ui.shared.uRider.value.copy(K.pos),ui.shared.uShoreZ.value=je.focusZ+_s.offset,Rc.render(),ui.update(e.camera.position),_s.update({x:e.camera.position.x,z:je.focusZ},jt),vt.motion.uniforms.uSeaTop.value=14*je.size,nr.position.copy(K.pos).addScaledVector(Kt.dir,50),nr.target.position.copy(K.pos),nr.intensity=.5+4.3*K.sun,vt.bolt=uo.light,$r.intensity=rt.fill.power*(1+1.6*uo.light),ds.dome.material.uniforms.uTime.value=jt,Wt.info.reset(),vt.render(Yn,$t.scene,e.camera,s,jt,Math.min(1,K.speed/26))}function im(){xt=ws.take(hi.t,hi.e)??xt,hi=null}function Hc(){for(xt.seek(xt.from),$t.count=0,bi.clear(Wt),va=null,Js=0,jr.open(xt);xt.t<xt.first;){jt+=1/60;const s=xt.advance(1/60);xt.apply(K,je),df(s),hf(1/60,jr)}jr.cut=!0,vt.flash=.45}function sm(s,e=It){xt.done&&(tt==="cinema"&&pf(),Hc());const t=xt.rate(),n=s*t;jt+=n;const i=xt.advance(n);xt.apply(K,je),df(i,e),hf(n,jr),i.some(r=>r.type==="land")&&vt.wet(9,1.1),nm(n,jr),e.update(K,je,t)}function C2(s){const e=bi.count+4;if(va=bi.trail(je,K,gh,va),Js){const t=je.wave(K.k).zc+je.reach(F0(K.c))+je.flow,n=Math.atan2(K.vel.z+hn.speed,K.vel.x);for(let i=0;i<7&&bi.count<e;i++){const r=Math.random()**.6*(.8+Js*2.4)*Gt.size,o=n+(Math.random()-.5)*(i?5.2:0),a=(.5+Math.random()*1.6*Js)*Gt.size,c=K.pos.x+Math.cos(o)*r,l=t+Math.sin(o)*r;bi.stamp(c,l,c+Math.cos(o)*a,l+Math.sin(o)*a,(.35+Math.random()*.5*(1+Js))*Gt.size,.55+Math.random()*.45,.7,.8)}Js=0}ui.shared.uWake.value=bi.render(Wt,s)}let Js=0,Kr=null,ci=null,na=Zt||innerWidth<innerHeight;async function rm(){const{width:s,height:e,fps:t}=_2(na),n=new Y0;let i=null;tt="studio",om(),It.ctx?.suspend(),Kr=new AbortController,document.body.classList.add("studio","shooting"),Ae("#studio").classList.toggle("tall",na),Ae("#v-turn").textContent=na?"Rehacer en horizontal":"Rehacer en vertical",Ae("#v-stop").focus();try{ho({width:s,height:e}),Hc(),vt.flash=0;const r=xt.frames(1/t),o=w2(r/t);n.at=0,n.open(o);const a={place:`${rt.name}, ${rt.place}`,name:xt.e.name,points:`${wi(xt.e.points)} puntos`},c=await b2({screen:Wt.domElement,canvas:Ae("#proof"),width:s,height:e,fps:t,frames:r,signal:Kr.signal,draw(l){return n.at=l/t,sm(1/t,n),{...a,shown:R2(xt.t,xt.end,xt.end+.25),fade:Math.min(1,(l+1)/t/.3,(r-l)/t/.35)}},sound:()=>o.startRendering(),progress(l){Ae("#studio progress").value=l,Ae("#percent").textContent=`${Math.floor(l*100)} %`}});ci={url:URL.createObjectURL(c),file:new File([c],`deferlante-${xt.e.name.normalize("NFD").replace(/[^a-z0-9]+/gi,"-").toLowerCase()}.mp4`,{type:"video/mp4"})},Ae("#studio video").src=ci.url,Ae("#studio video").play().catch(()=>{}),Ae("#v-save").href=ci.url,Ae("#v-save").download=ci.file.name,Ae("#v-share").hidden=!navigator.canShare?.({files:[ci.file]}),document.body.classList.remove("shooting"),Ae("#studio .done button:not([hidden]), #studio .done .button:not([hidden])").focus()}catch(r){i=r}Kr=null,ho(),Hc(),i&&(i.name!=="AbortError"&&(console.error(i),fi("No se pudo crear el video")),rl())}function om(){ci&&URL.revokeObjectURL(ci.url),ci=null,Ae("#studio video").removeAttribute("src")}function rl(){if(Kr)return Kr.abort();om(),It.ctx?.resume(),tt="over",wa=performance.now(),document.body.classList.remove("studio","shooting"),Ae("#make").focus()}Ae("#make").addEventListener("click",rm);Ae("#v-stop").addEventListener("click",rl);Ae("#v-close").addEventListener("click",rl);Ae("#v-turn").addEventListener("click",()=>{na=!na,rm()});Ae("#v-share").addEventListener("click",()=>navigator.share({files:[ci.file],text:`${xt.e.name} : ${wi(xt.e.points)} puntos ${rt.at} en Surf Top Secret. Te toca: https://${Q0}/?spot=${rt.id}`}).catch(()=>{}));y2().then(s=>{Ae("#make").hidden=!s});let vh=null;function ff(s){vh=s,Ae("#v-save").hidden=yh&&!vh,Ae("#v-site").hidden=!Ae("#v-save").hidden}ff(null);yh&&window.claude?.use?.("downloads").then(ff,()=>{});Ae("#v-save").addEventListener("click",s=>{yh&&(s.preventDefault(),vh.save({filename:ci.file.name,data:ci.file}).catch(({code:e})=>{e!=="declined"&&(e==="rate_limited"?fi("Probá de nuevo en un rato"):ff(null))}))});function df(s,e){for(const t of s)t.type==="launch"&&($t.burst(K.pos,K.vel,.35+t.power*.45,K.sun),e?.splash(.35)),t.type==="crest"&&($t.burst(K.pos,K.vel,(t.pierced?1.7:1.1)*(K.pose?.3:1),1),e?.splash(t.pierced?.9:.45)),t.type==="land"&&($t.burst(K.pos,K.vel,.4+t.power*.9,K.sun),e?.splash(.35+t.power*.65),Js=t.power),t.type==="wipe"&&($t.burst(K.pos,K.vel,1.5,.8),e?.splash(1))}function am(){const s=K.events.splice(0);df(s,It);for(const e of s)tt==="play"?(ws.event(jt,e),ft.note(e)&&(hi={t:jt,e}),Ze&&e.type==="trick"&&Ym(ft.log)):tt==="coda"&&ws.event(jt,e),e.type==="launch"&&(vt.wet(3+e.power*5),Bt.shake=Math.max(Bt.shake,.25)),e.type==="launch"&&tt==="play"&&K.takeoff>5&&P2(),e.type==="trick"&&e.log.board&&tt==="play"&&cm(4),e.type==="trick"&&e.log.monster&&tt==="play"&&(lm(6),It.chime(8)),e.type==="boost"&&(It.boost(),vt.flash=Math.max(vt.flash,.18),vt.wet(14,1),Bt.shake=Math.max(Bt.shake,.7),$t.burst(K.pos,K.vel,1.1,K.sun)),e.type==="monster"&&(It.monster(),Ze||(kc=.75),vt.flash=Math.max(vt.flash,.4),Bt.shake=Math.max(Bt.shake,.5),$t.clear(K.pos),Ae("#trick").className="",Ae("#feat b").textContent=xh[e.id].name),tt==="play"&&(e.type==="full"||e.type==="dry")&&D2(e),e.type==="crest"&&(Nr={in:.2,power:e.pierced?1.15:.9}),e.type==="land"&&(vt.wet(8+e.power*26,1.1),Bt.shake=Math.max(Bt.shake,e.power*.9)),e.type==="wipe"&&(vt.sheet(1),Bt.shake=1.4,vt.flash=.75,tt==="play"&&Gc(e.reason,"",!0)),e.type==="respawn"&&(Ze&&(je.focusZ=K.pos.z),Bt.snap=!0,va=null,vt.flash=1,af.dir=Math.sign(K.vel.x)),e.type==="trick"&&tt==="play"&&(Gc(e.name,`+${e.points.toLocaleString("es-AR")}${e.combo>1?` ×${e.combo}`:""}`,!1,e.note),It.chime(e.combo))}let Ur=0,Cp,Pp;function Gc(s,e,t,n=""){const i=Ae("#trick");i.querySelector("b").textContent=s,i.querySelector("span").textContent=[e,n].filter(Boolean).join("  ·  "),i.className="",i.offsetWidth,i.className=t?"show bad":"show",clearTimeout(Cp),Cp=setTimeout(()=>i.className="",2300)}function fi(s,e=1300){const t=Ae("#toast");t.textContent=s,t.classList.add("show"),clearTimeout(Pp),Pp=setTimeout(()=>t.classList.remove("show"),e)}let Wc=0;try{Wc=Number(localStorage.getItem("deferlante.astuce"))||0}catch{}const cm=s=>{Wc=s;try{localStorage.setItem("deferlante.astuce",s)}catch{}};function P2(){Wc>=4||(cm(Wc+1),fi(document.body.classList.contains("touch")?"Botón Flip: la tabla gira":"Espacio: la tabla gira",2200))}let Xc=0;try{Xc=Number(localStorage.getItem("deferlante.mana"))||0}catch{}const lm=s=>{Xc=s;try{localStorage.setItem("deferlante.mana",s)}catch{}},L2=()=>document.body.classList.contains("touch")?"deslizá desde Salto":"F y una dirección";function D2(s){const e=Ae("#mana");if(s.type==="full"){It.full(),Xc<6&&(lm(Xc+1),fi(`¡Maná lleno! En el aire, ${L2()}`,3400));return}It.dry(),e.classList.remove("dry"),e.offsetWidth,e.classList.add("dry"),s.late&&fi("Muy tarde para un monster trick")}function I2(){const s=Ae("#mana"),e=K.mana>=1,t=K.feat,n=Math.floor(K.mana/zo.boost+1e-6);s.style.setProperty("--mana",K.mana.toFixed(3)),s.classList.toggle("full",e),s.classList.toggle("spent",K.boost>0),s.ariaValueNow!==String(n)&&(s.ariaValueNow=n);const i=e?"Monster trick listo":K.boost>0?"Boost":"Mana";s.lastChild.textContent!==i&&(s.lastChild.textContent=i),document.body.classList.toggle("charged",e&&!K.grounded&&!K.wiped),document.body.classList.toggle("rush",K.boost>0||!!t);const r=Ae("#feat");if(r.classList.toggle("show",!!t&&tt==="play"),!t)return;const o=!t.out&&K.airLeft<mn.end+.42,a=Math.round((mn.points+Math.min(t.held,mn.most)*mn.second)/10)*10;r.classList.toggle("late",o),r.lastChild.textContent=o?"¡Soltá!":`${wi(a)}${t.out?"":t.held>=mn.most?", al máximo":", aguantá"}`}function N2(s){I2(),Ur+=(K.score-Ur)*Math.min(1,s*9),K.score-Ur<1&&(Ur=K.score),Ae("#score").textContent=Math.round(Ur).toLocaleString("es-AR"),Ae("#speed").textContent=Math.round(K.speed*3.6/Math.sqrt(Gt.size)),Ae("#combo").textContent=K.combo>1?`×${K.combo}`:"",Ae("#combo").style.setProperty("--left",K.comboTime/Bo.time),Ae("#t-jump").style.setProperty("--charge",K.charge);const e=K.grounded||K.wiped>0?"Salto":K.mana>=1?"Deslizá":"Flip";Ae("#t-jump").textContent!==e&&(Ae("#t-jump").textContent=e),Ae("#tube").classList.toggle("show",K.tubeTime>.3),Ae("#tube span").textContent=K.tubeTime<jm?`${wi(K.tubeTime,1)} s`:"al máximo";const t=Math.ceil(ft.left);Ae("#clock").textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`,Ae("#clock").classList.toggle("last",t<=10)}const wi=(s,e=0)=>s.toLocaleString("es-AR",{minimumFractionDigits:e,maximumFractionDigits:e});function Ts(){tm=Ss,!Ss&&(tt==="over"&&performance.now()-wa<900||(pm(),um()))}function um(){ir&&_o(!1),Xm(),tt="play",$s=1,kc=0,ft=new _h(rt),Ur=0,xt=hi=null,ws.clear(),uf(),document.body.classList.add("playing"),document.body.classList.remove("over","giant"),document.activeElement?.blur(),It.start(),vt.flash=1,Ae("#trick").className=""}function U2(s){const e=Math.ceil(ft.left),t=ft.swell===je.calm,n=!ft.giant;Ze?H2(s):(ft.left=Math.max(0,ft.left-s),ft.time+=s),(kr!==1||ba.has("auto"))&&(ft.fair=!1);const i=Math.ceil(ft.left);t&&ft.swell>je.calm&&(It.swell(),fi(Ze?"Se levanta el horizonte. ¡Todos a la misma ola!":"Se levanta el horizonte…",Ze?2400:1300)),n&&ft.giant&&(K.bonus=jo.points,document.body.classList.add("giant"),K.feat?fi(`Ola gigante: puntos ×${jo.points}`,2600):Gc("Ola gigante",`Puntos ×${jo.points} hasta el final`)),i<e&&i<=5&&It.tick(i===0),!i&&(e&&!K.grounded&&!K.wiped&&fi("¡Última figura!"),(K.grounded||K.wiped>0)&&F2())}function F2(){K.leaveTube(),am();const s=K.score,e=Km(rt.id),t=ft.close(s);Zm(ft,s),tt="coda",K.bonus=0,sf(),fi("¡Terminado!"),em=jt+Math.max(1,hi?hi.t+Bc-jt:0),Ze&&Jm(ft.log),Ae("#verdict").textContent=t?e?`Nuevo récord ${rt.at}, el anterior era ${wi(e)}`:`Tu primer récord ${rt.at}`:`Tu récord ${rt.at}: ${wi(e)}`,Ae("#verdict").classList.toggle("beaten",t),Ae("#final").textContent=wi(s),Ae("#r-best").textContent=ft.best?`${ft.best.name}, ${wi(ft.best.points)}`:"ninguna",Ae("#r-tube").textContent=ft.tube?`${wi(ft.tube,1)} s`:"ninguno",Ae("#r-falls").textContent=ft.falls||"ninguna"}function O2(){if(hi&&im(),kn?.clear(),document.body.classList.remove("playing","giant"),!xt)return pf();tt="cinema",wa=performance.now(),document.body.classList.add("cinema"),Ae("#reel b").textContent=xt.e.name,Ae("#reel span").textContent=`${wi(xt.e.points)} puntos`,Hc()}function pf(){if(tt="over",Ze)return Ze=null,document.body.classList.remove("cinema"),qm();Ae("#make").disabled=!xt,wa=performance.now(),document.body.classList.remove("cinema"),document.body.classList.add("over"),Ae("#verdict").classList.contains("beaten")&&It.chime(6)}function hm(){performance.now()-wa>900&&pf()}function qc(){ir&&_o(!1),tt="title",xt=hi=null,ws.clear(),ft=new _h(rt),document.body.classList.remove("playing","over","giant","cinema"),Ae("#trick").className="",pm(),uf(),!Om()&&(Ip(rt),Ae("#spots [aria-checked=true]").focus({preventScroll:!0}))}Ae("#elsewhere").addEventListener("click",qc);Ae("#leave").addEventListener("click",()=>Ze?Nm():qc());function _o(s){ir=s,sf(),document.body.classList.toggle("paused",s),It.ctx&&!Ze&&(s?It.ctx.suspend():It.ctx.resume())}Ae("#again").addEventListener("click",Ts);Ae("#resume").addEventListener("click",()=>_o(!1));Ae("#t-pause").addEventListener("click",()=>_o(!0));Ae("#t-sound").addEventListener("click",()=>{of("KeyM"),setTimeout(()=>{Ae("#t-sound").textContent=It.muted?"Activar sonido":"Silenciar"},60)});Ae("#t-restart").addEventListener("click",()=>{Ze||Ts()});Ae("#reel").addEventListener("click",hm);document.addEventListener("visibilitychange",()=>{document.hidden&&tt==="play"&&!ir&&!sl&&!Ze&&_o(!0)});let Ze=null;const z2={steer:0,pump:!1,brake:!1,flip:0,jump:!1,grab:!1,power:null},fm=100,B2=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),k2=()=>ba.has("auto")&&(!Ze||B2),Zr=()=>Np-(Ze.end-performance.now())/1e3;function V2({start:s,end:e,players:t,me:n,seen:i}){um(),kr=1,Ze={start:performance.now()+s,end:performance.now()+e,late:s<-4e3,seen:i,on:!1,me:n,final:0};const r=t.flatMap((o,a)=>o?.racing?[a]:[]);je.list.clear(),je.focusZ=0,je.boost.x=je.boost.amount=0,je.setTime(fm+Zr()),K.reset(0,(r.indexOf(n)-(r.length-1)/2)*7,1),je.open(0,0),Bt.wide(),$n.race(_c[n]),kn.open(t,n)}function H2(s){if(performance.now()<Ze.start)return;const e=Math.max(ft.time,Zr()),t=e-ft.time-s;Ze.on||(Ze.on=!0,K.newRun(),Ze.seen&&(ft.fair=!1,K.score=$m())),t>0&&(K.comboTime=Math.max(0,K.comboTime-t)),t>5&&dm(),ft.time=e,ft.left=Math.max(0,Np-e),!Ze.final&&ft.left&&ft.left<=jo.at+jo.rise&&(Ze.final=1)}K.meet=()=>{const s=Ze&&tt==="play"&&kn.closest(K.pos);return s?{k:s.pos.z<je.wave(s.k).zc?s.k+1:s.k,x:s.pos.x+(Math.random()<.5?-12:12),dir:Math.sign(s.vel.x)||1}:null};function G2(){const s=kn.anchor(Ze.me);s?.wiped>0||(Ze.final=2,!(!s||s.pos.distanceTo(K.pos)<60)&&(K.reset(s.pos.z<je.wave(s.k).zc?s.k+1:s.k,s.pos.x+(Ze.me-s.j)*9,Math.sign(s.vel.x)||1),K.events.push({type:"respawn"})))}function dm(){const s=K.meet();!s||K.wiped>0||(K.reset(s.k,s.x,s.dir),K.events.push({type:"respawn"}))}function pm(){Ze=null,kn?.clear(),$n.race(null)}const W2={free:()=>tt!=="studio"&&!Ss,at:s=>rt.id===s&&!Ss,compete:V2,solo:Ts,goTo(s){return tt!=="title"&&qc(),lf(s)},take:s=>{Ze&&kn.take(s,Zr())},prepare:()=>kn.ready(s=>vt.warm(s,Bt.camera,Yn)),home(){tt!=="title"&&qc()},count:s=>Gc(s,""),tick:s=>It.tick(s),score:s=>{K.score=s}},Lp=Zt?.4:.55;let Fo=0,Oo=0;function Dp(s){sl||ba.has("fixe")||(s>1/48?(Fo++,Oo=0):(Fo=Math.max(0,Fo-.5),Oo++),Fo>45&&ps>Lp?(ps=Math.max(Lp,ps-.12),Fo=0,Oo=0,ho()):Oo>900&&ps<1&&(ps=Math.min(1,ps+.1),Oo=0,ho()))}ba.has("essai")&&(window.surf={get rivals(){return kn},get storm(){return uo},get heat(){return Ze},series:Um,settle:Vc,get spot(){return rt},get land(){return _s},get run(){return ft},rider:K,surfer:$n,waves:je,chase:Bt,renderer:Wt,get spray(){return $t},get post(){return vt},get quality(){return ps},play:Ts,pilot:af,recorder:ws,director:jr,get film(){return xt},get mode(){return tt},manual(s){sl=s},advance(s,e=60){for(let t=0;t<s*e;t++)xa(1/e)}});E2().catch(s=>{console.error(s),Fm("El juego no pudo arrancar. Revisá tu conexión y probá de nuevo.")});
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/
