var Ed=Object.defineProperty;var wd=(n,t,e)=>t in n?Ed(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Pt=(n,t,e)=>wd(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nl="170",bd=0,ql=1,Td=2,Nu=1,Ad=2,Jn=3,Ri=0,Ye=1,Xe=2,bi=0,Ki=1,Ds=2,Yl=3,$l=4,Rd=5,Wi=100,Cd=101,Pd=102,Ld=103,Id=104,Dd=200,Ud=201,Nd=202,zd=203,ec=204,nc=205,Fd=206,Od=207,Bd=208,kd=209,Hd=210,Vd=211,Gd=212,Wd=213,Xd=214,ic=0,sc=1,rc=2,Us=3,ac=4,oc=5,cc=6,lc=7,zu=0,qd=1,Yd=2,Ti=0,$d=1,Kd=2,Zd=3,Jd=4,jd=5,Qd=6,tp=7,Fu=300,Ns=301,zs=302,hc=303,uc=304,$a=306,Ar=1e3,qi=1001,fc=1002,hn=1003,ep=1004,$r=1005,Bn=1006,lo=1007,Yi=1008,ai=1009,Ou=1010,Bu=1011,Rr=1012,il=1013,ji=1014,kn=1015,Br=1016,sl=1017,rl=1018,Fs=1020,ku=35902,Hu=1021,Vu=1022,Ln=1023,Gu=1024,Wu=1025,As=1026,Os=1027,al=1028,ol=1029,Xu=1030,cl=1031,ll=1033,wa=33776,ba=33777,Ta=33778,Aa=33779,dc=35840,pc=35841,mc=35842,gc=35843,_c=36196,xc=37492,vc=37496,Mc=37808,yc=37809,Sc=37810,Ec=37811,wc=37812,bc=37813,Tc=37814,Ac=37815,Rc=37816,Cc=37817,Pc=37818,Lc=37819,Ic=37820,Dc=37821,Ra=36492,Uc=36494,Nc=36495,qu=36283,zc=36284,Fc=36285,Oc=36286,np=3200,ip=3201,Yu=0,sp=1,yi="",De="srgb",Xs="srgb-linear",Ka="linear",pe="srgb",is=7680,Kl=519,rp=512,ap=513,op=514,$u=515,cp=516,lp=517,hp=518,up=519,Bc=35044,Zl="300 es",ei=2e3,Na=2001;class qs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ho=Math.PI/180,kc=180/Math.PI;function Ai(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function qe(n,t,e){return Math.max(t,Math.min(e,n))}function fp(n,t){return(n%t+t)%t}function uo(n,t,e){return(1-e)*n+e*t}function On(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,i,s,r,a,o,c,l){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],M=s[4],_=s[7],T=s[2],w=s[5],A=s[8];return r[0]=a*x+o*v+c*T,r[3]=a*m+o*M+c*w,r[6]=a*p+o*_+c*A,r[1]=l*x+h*v+u*T,r[4]=l*m+h*M+u*w,r[7]=l*p+h*_+u*A,r[2]=f*x+d*v+g*T,r[5]=f*m+d*M+g*w,r[8]=f*p+d*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fo.makeScale(t,e)),this}rotate(t){return this.premultiply(fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fo=new Gt;function Ku(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dp(){const n=Cr("canvas");return n.style.display="block",n}const Jl={};function dr(n){n in Jl||(Jl[n]=!0,console.warn(n))}function pp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function mp(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gp(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=ii(n.r),n.g=ii(n.g),n.b=ii(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=Rs(n.r),n.g=Rs(n.g),n.b=Rs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===yi?Ka:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const jl=[.64,.33,.3,.6,.15,.06],Ql=[.2126,.7152,.0722],th=[.3127,.329],eh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[Xs]:{primaries:jl,whitePoint:th,transfer:Ka,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:Ql,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:jl,whitePoint:th,transfer:pe,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:Ql,outputColorSpaceConfig:{drawingBufferColorSpace:De}}});let ss;class _p{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ss===void 0&&(ss=Cr("canvas")),ss.width=t.width,ss.height=t.height;const i=ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Cr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ii(e[i]/255)*255):e[i]=ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xp=0;class Zu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(po(s[a].image)):r.push(po(s[a]))}else r=po(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function po(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_p.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vp=0;class $e extends qs{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=qi,s=qi,r=Bn,a=Yi,o=Ln,c=ai,l=$e.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Ai(),this.name="",this.source=new Zu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ar:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ar:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Fu;$e.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,i=0,s=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(d+1)/2,T=(p+1)/2,w=(h+f)/4,A=(u+x)/4,R=(g+m)/4;return M>_&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=A/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=R/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mp extends qs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new $e(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Zu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends Mp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ju extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yp extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ys{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-o;const p=c*f+l*d+h*g+u*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),w=Math.atan2(T,p*v);m=Math.sin(m*w)/T,o=Math.sin(o*w)/T}const _=o*v;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-o){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ih.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mo.copy(this).projectOnVector(t),this.sub(mo)}reflect(t){return this.sub(mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mo=new P,ih=new Ys;class Ii{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kr.copy(i.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),Zr.subVectors(this.max,ir),rs.subVectors(t.a,ir),as.subVectors(t.b,ir),os.subVectors(t.c,ir),ui.subVectors(as,rs),fi.subVectors(os,as),Ui.subVectors(rs,os);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Ui.z,Ui.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Ui.z,0,-Ui.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Ui.y,Ui.x,0];return!go(e,rs,as,os,Zr)||(e=[1,0,0,0,1,0,0,0,1],!go(e,rs,as,os,Zr))?!1:(Jr.crossVectors(ui,fi),e=[Jr.x,Jr.y,Jr.z],go(e,rs,as,os,Zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const qn=[new P,new P,new P,new P,new P,new P,new P,new P],bn=new P,Kr=new Ii,rs=new P,as=new P,os=new P,ui=new P,fi=new P,Ui=new P,ir=new P,Zr=new P,Jr=new P,Ni=new P;function go(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ni.fromArray(n,r);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),c=t.dot(Ni),l=e.dot(Ni),h=i.dot(Ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Sp=new Ii,sr=new P,_o=new P;class kr{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Sp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(sr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(_o)),this.expandByPoint(sr.copy(t.center).sub(_o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yn=new P,xo=new P,jr=new P,di=new P,vo=new P,Qr=new P,Mo=new P;class Ep{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xo.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),di.copy(this.origin).sub(xo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(jr),o=di.dot(this.direction),c=-di.dot(jr),l=di.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xo).addScaledVector(jr,f),d}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const i=Yn.dot(this.direction),s=Yn.dot(Yn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,i,s,r){vo.subVectors(e,t),Qr.subVectors(i,t),Mo.crossVectors(vo,Qr);let a=this.direction.dot(Mo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,t);const c=o*this.direction.dot(Qr.crossVectors(di,Qr));if(c<0)return null;const l=o*this.direction.dot(vo.cross(di));if(l<0||c+l>a)return null;const h=-o*di.dot(Mo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,i,s,r,a,o,c,l,h,u,f,d,g,x,m){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,f,d,g,x,m)}set(t,e,i,s,r,a,o,c,l,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wp,t,bp)}lookAt(t,e,i){const s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),pi.crossVectors(i,rn),pi.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),pi.crossVectors(i,rn)),pi.normalize(),ta.crossVectors(rn,pi),s[0]=pi.x,s[4]=ta.x,s[8]=rn.x,s[1]=pi.y,s[5]=ta.y,s[9]=rn.y,s[2]=pi.z,s[6]=ta.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],M=i[7],_=i[11],T=i[15],w=s[0],A=s[4],R=s[8],S=s[12],y=s[1],L=s[5],B=s[9],F=s[13],q=s[2],Y=s[6],X=s[10],j=s[14],G=s[3],st=s[7],ht=s[11],St=s[15];return r[0]=a*w+o*y+c*q+l*G,r[4]=a*A+o*L+c*Y+l*st,r[8]=a*R+o*B+c*X+l*ht,r[12]=a*S+o*F+c*j+l*St,r[1]=h*w+u*y+f*q+d*G,r[5]=h*A+u*L+f*Y+d*st,r[9]=h*R+u*B+f*X+d*ht,r[13]=h*S+u*F+f*j+d*St,r[2]=g*w+x*y+m*q+p*G,r[6]=g*A+x*L+m*Y+p*st,r[10]=g*R+x*B+m*X+p*ht,r[14]=g*S+x*F+m*j+p*St,r[3]=v*w+M*y+_*q+T*G,r[7]=v*A+M*L+_*Y+T*st,r[11]=v*R+M*B+_*X+T*ht,r[15]=v*S+M*F+_*j+T*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*f+i*l*f+s*o*d-i*c*d)+x*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+m*(+e*l*u-e*o*d-r*a*u+i*a*d+r*o*h-i*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*a*u-i*a*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*l-x*f*l+x*c*d-o*m*d-u*c*p+o*f*p,M=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,_=h*x*l-g*u*l+g*o*d-a*x*d-h*o*p+a*u*p,T=g*u*c-h*x*c-g*o*f+a*x*f+h*o*m-a*u*m,w=e*v+i*M+s*_+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=v*A,t[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*A,t[2]=(o*m*r-x*c*r+x*s*l-i*m*l-o*s*p+i*c*p)*A,t[3]=(u*c*r-o*f*r-u*s*l+i*f*l+o*s*d-i*c*d)*A,t[4]=M*A,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*A,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*A,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*A,t[8]=_*A,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*A,t[10]=(a*x*r-g*o*r+g*i*l-e*x*l-a*i*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*i*l+e*u*l+a*i*d-e*o*d)*A,t[12]=T*A,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*m+e*u*m)*A,t[14]=(g*o*s-a*x*s-g*i*c+e*x*c+a*i*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*i*c-e*u*c-a*i*f+e*o*f)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,v=c*l,M=c*h,_=c*u,T=i.x,w=i.y,A=i.z;return s[0]=(1-(x+p))*T,s[1]=(d+_)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+M)*A,s[9]=(m-v)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=cs.set(s[0],s[1],s[2]).length();const a=cs.set(s[4],s[5],s[6]).length(),o=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);const l=1/r,h=1/a,u=1/o;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ei){const c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let d,g;if(o===ei)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Na)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ei){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*l,d=(i+s)*h;let g,x;if(o===ei)g=(a+r)*u,x=-2*u;else if(o===Na)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const cs=new P,Tn=new ue,wp=new P(0,0,0),bp=new P(1,1,1),pi=new P,ta=new P,rn=new P,sh=new ue,rh=new Ys;class Vn{constructor(t=0,e=0,i=0,s=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class ju{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tp=0;const ah=new P,ls=new Ys,$n=new ue,ea=new P,rr=new P,Ap=new P,Rp=new Ys,oh=new P(1,0,0),ch=new P(0,1,0),lh=new P(0,0,1),hh={type:"added"},Cp={type:"removed"},hs={type:"childadded",child:null},yo={type:"childremoved",child:null};class ye extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new P,e=new Vn,i=new Ys,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Gt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(ch,t)}rotateZ(t){return this.rotateOnAxis(lh,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(ch,t)}translateZ(t){return this.translateOnAxis(lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ea.copy(t):ea.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(rr,ea,this.up):$n.lookAt(ea,rr,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ls.setFromRotationMatrix($n),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),yo.child=t,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,Ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ye.DEFAULT_UP=new P(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new P,Kn=new P,So=new P,Zn=new P,us=new P,fs=new P,uh=new P,Eo=new P,wo=new P,bo=new P,To=new _e,Ao=new _e,Ro=new _e;class _n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),An.subVectors(t,e),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){An.subVectors(s,e),Kn.subVectors(i,e),So.subVectors(t,e);const a=An.dot(An),o=An.dot(Kn),c=An.dot(So),l=Kn.dot(Kn),h=Kn.dot(So),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(a,Zn.y),c.addScaledVector(o,Zn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return To.setScalar(0),Ao.setScalar(0),Ro.setScalar(0),To.fromBufferAttribute(t,e),Ao.fromBufferAttribute(t,i),Ro.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(To,r.x),a.addScaledVector(Ao,r.y),a.addScaledVector(Ro,r.z),a}static isFrontFacing(t,e,i,s){return An.subVectors(i,e),Kn.subVectors(t,e),An.cross(Kn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),An.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return _n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;us.subVectors(s,i),fs.subVectors(r,i),Eo.subVectors(t,i);const c=us.dot(Eo),l=fs.dot(Eo);if(c<=0&&l<=0)return e.copy(i);wo.subVectors(t,s);const h=us.dot(wo),u=fs.dot(wo);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(us,a);bo.subVectors(t,r);const d=us.dot(bo),g=fs.dot(bo);if(g>=0&&d<=g)return e.copy(r);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(fs,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return uh.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(uh,o);const p=1/(m+x+f);return a=x*p,o=f*p,e.copy(i).addScaledVector(us,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},na={h:0,s:0,l:0};function Co(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Yt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=fp(t,1),e=qe(e,0,1),i=qe(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Co(a,r,t+1/3),this.g=Co(a,r,t),this.b=Co(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=De){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){const i=Qu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return ne.fromWorkingColorSpace(Je.copy(this),t),Math.round(qe(Je.r*255,0,255))*65536+Math.round(qe(Je.g*255,0,255))*256+Math.round(qe(Je.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Je.copy(this),e);const i=Je.r,s=Je.g,r=Je.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=De){ne.fromWorkingColorSpace(Je.copy(this),t);const e=Je.r,i=Je.g,s=Je.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(na);const i=uo(mi.h,na.h,e),s=uo(mi.s,na.s,e),r=uo(mi.l,na.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Yt;Yt.NAMES=Qu;let Pp=0;class $s extends qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Ai(),this.name="",this.blending=Ki,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=nc,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ec&&(i.blendSrc=this.blendSrc),this.blendDst!==nc&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ae extends $s{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new P,ia=new ot;class Mn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bc&&(t.usage=this.usage),t}}class tf extends Mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ef extends Mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends Mn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Lp=0;const pn=new ue,Po=new ye,ds=new P,an=new Ii,ar=new Ii,Ge=new P;class Oe extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?ef:tf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return Po.lookAt(t),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(an.min,ar.min),an.expandByPoint(Ge),Ge.addVectors(an.max,ar.max),an.expandByPoint(Ge)):(an.expandByPoint(ar.min),an.expandByPoint(ar.max))}an.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ge.fromBufferAttribute(o,l),c&&(ds.fromBufferAttribute(t,l),Ge.add(ds)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new P,c[R]=new P;const l=new P,h=new P,u=new P,f=new ot,d=new ot,g=new ot,x=new P,m=new P;function p(R,S,y){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[R].add(x),o[S].add(x),o[y].add(x),c[R].add(m),c[S].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,S=v.length;R<S;++R){const y=v[R],L=y.start,B=y.count;for(let F=L,q=L+B;F<q;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const M=new P,_=new P,T=new P,w=new P;function A(R){T.fromBufferAttribute(s,R),w.copy(T);const S=o[R];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(w,S);const L=_.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,S=v.length;R<S;++R){const y=v[R],L=y.start,B=y.count;for(let F=L,q=L+B;F<q;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Mn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fh=new ue,zi=new Ep,sa=new kr,dh=new P,ra=new P,aa=new P,oa=new P,Lo=new P,ca=new P,ph=new P,la=new P;class tt extends ye{constructor(t=new Oe,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Lo.fromBufferAttribute(u,t),a?ca.addScaledVector(Lo,h):ca.addScaledVector(Lo.sub(e),h))}e.add(ca)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(sa.containsPoint(zi.origin)===!1&&(zi.intersectSphere(sa,dh)===null||zi.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(fh.copy(r).invert(),zi.copy(t.ray).applyMatrix4(fh),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=M;_<T;_+=3){const w=o.getX(_),A=o.getX(_+1),R=o.getX(_+2);s=ha(this,p,t,i,l,h,u,w,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=ha(this,a,t,i,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=M;_<T;_+=3){const w=_,A=_+1,R=_+2;s=ha(this,p,t,i,l,h,u,w,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=m,M=m+1,_=m+2;s=ha(this,a,t,i,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ip(n,t,e,i,s,r,a,o){let c;if(t.side===Ye?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Ri,o),c===null)return null;la.copy(o),la.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(la);return l<e.near||l>e.far?null:{distance:l,point:la.clone(),object:n}}function ha(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,ra),n.getVertexPosition(c,aa),n.getVertexPosition(l,oa);const h=Ip(n,t,e,i,ra,aa,oa,ph);if(h){const u=new P;_n.getBarycoord(ph,ra,aa,oa,u),s&&(h.uv=_n.getInterpolatedAttribute(s,o,c,l,u,new ot)),r&&(h.uv1=_n.getInterpolatedAttribute(r,o,c,l,u,new ot)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new P,materialIndex:0};_n.getNormal(ra,aa,oa,f.normal),h.face=f,h.barycoord=u}return h}class Pe extends Oe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(x,m,p,v,M,_,T,w,A,R,S){const y=_/A,L=T/R,B=_/2,F=T/2,q=w/2,Y=A+1,X=R+1;let j=0,G=0;const st=new P;for(let ht=0;ht<X;ht++){const St=ht*L-F;for(let Bt=0;Bt<Y;Bt++){const se=Bt*y-B;st[x]=se*v,st[m]=St*M,st[p]=q,l.push(st.x,st.y,st.z),st[x]=0,st[m]=0,st[p]=w>0?1:-1,h.push(st.x,st.y,st.z),u.push(Bt/A),u.push(1-ht/R),j+=1}}for(let ht=0;ht<R;ht++)for(let St=0;St<A;St++){const Bt=f+St+Y*ht,se=f+St+Y*(ht+1),$=f+(St+1)+Y*(ht+1),et=f+(St+1)+Y*ht;c.push(Bt,se,et),c.push(se,$,et),G+=6}o.addGroup(d,G,S),d+=G,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Bs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function tn(n){const t={};for(let e=0;e<n.length;e++){const i=Bs(n[e]);for(const s in i)t[s]=i[s]}return t}function Dp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function nf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Up={clone:Bs,merge:tn};var Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ci extends $s{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class sf extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new P,mh=new ot,gh=new ot;class on extends sf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=kc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kc*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ho*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ps=-90,ms=1;class Fp extends ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(ps,ms,t,e);s.layers=this.layers,this.add(s);const r=new on(ps,ms,t,e);r.layers=this.layers,this.add(r);const a=new on(ps,ms,t,e);a.layers=this.layers,this.add(a);const o=new on(ps,ms,t,e);o.layers=this.layers,this.add(o);const c=new on(ps,ms,t,e);c.layers=this.layers,this.add(c);const l=new on(ps,ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class rf extends $e{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ns,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Op extends Qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new rf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:bi});r.uniforms.tEquirect.value=e;const a=new tt(s,r),o=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Bn),new Fp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const Io=new P,Bp=new P,kp=new Gt;class Hi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Io.subVectors(i,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Io),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||kp.getNormalMatrix(t),s=this.coplanarPoint(Io).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fi=new kr,ua=new P;class hl{constructor(t=new Hi,e=new Hi,i=new Hi,s=new Hi,r=new Hi,a=new Hi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ei){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],M=s[14],_=s[15];if(i[0].setComponents(c-r,f-l,m-d,_-p).normalize(),i[1].setComponents(c+r,f+l,m+d,_+p).normalize(),i[2].setComponents(c+a,f+h,m+g,_+v).normalize(),i[3].setComponents(c-a,f-h,m-g,_-v).normalize(),i[4].setComponents(c-o,f-u,m-x,_-M).normalize(),e===ei)i[5].setComponents(c+o,f+u,m+x,_+M).normalize();else if(e===Na)i[5].setComponents(o,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function af(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Hp(n){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}class Ne extends Oe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const v=p*f-a;for(let M=0;M<l;M++){const _=M*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const M=v+l*p,_=v+l*(p+1),T=v+1+l*(p+1),w=v+1+l*p;d.push(M,_,w),d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.width,t.height,t.widthSegments,t.heightSegments)}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,um=`#define PI 3.141592653589793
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
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,km=`struct PhysicalMaterial {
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
}`,Hm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T0=`float getShadowMask() {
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
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,lg=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,ug=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,xg=`uniform vec3 color;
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
}`,vg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Vp,alphahash_pars_fragment:Gp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:$p,aomap_pars_fragment:Kp,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:jp,beginnormal_vertex:Qp,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:am,color_fragment:om,color_pars_fragment:cm,color_pars_vertex:lm,color_vertex:hm,common:um,cube_uv_reflection_fragment:fm,defaultnormal_vertex:dm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:_m,colorspace_fragment:xm,colorspace_pars_fragment:vm,envmap_fragment:Mm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Sm,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Um,envmap_vertex:wm,fog_vertex:bm,fog_pars_vertex:Tm,fog_fragment:Am,fog_pars_fragment:Rm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Im,lights_pars_begin:Dm,lights_toon_fragment:Nm,lights_toon_pars_fragment:zm,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:km,lights_fragment_begin:Hm,lights_fragment_maps:Vm,lights_fragment_end:Gm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:$m,map_pars_fragment:Km,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Qm,morphinstance_vertex:t0,morphcolor_vertex:e0,morphnormal_vertex:n0,morphtarget_pars_vertex:i0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:a0,normal_pars_fragment:o0,normal_pars_vertex:c0,normal_vertex:l0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:_0,project_vertex:x0,dithering_fragment:v0,dithering_pars_fragment:M0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:E0,shadowmap_pars_vertex:w0,shadowmap_vertex:b0,shadowmask_pars_fragment:T0,skinbase_vertex:A0,skinning_pars_vertex:R0,skinning_vertex:C0,skinnormal_vertex:P0,specularmap_fragment:L0,specularmap_pars_fragment:I0,tonemapping_fragment:D0,tonemapping_pars_fragment:U0,transmission_fragment:N0,transmission_pars_fragment:z0,uv_pars_fragment:F0,uv_pars_vertex:O0,uv_vertex:B0,worldpos_vertex:k0,background_vert:H0,background_frag:V0,backgroundCube_vert:G0,backgroundCube_frag:W0,cube_vert:X0,cube_frag:q0,depth_vert:Y0,depth_frag:$0,distanceRGBA_vert:K0,distanceRGBA_frag:Z0,equirect_vert:J0,equirect_frag:j0,linedashed_vert:Q0,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:ag,meshnormal_vert:og,meshnormal_frag:cg,meshphong_vert:lg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:fg,meshtoon_vert:dg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:_g,shadow_frag:xg,sprite_vert:vg,sprite_frag:Mg},at={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},zn={basic:{uniforms:tn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:tn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Yt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:tn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:tn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:tn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Yt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:tn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:tn([at.points,at.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:tn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:tn([at.common,at.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:tn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:tn([at.sprite,at.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:tn([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:tn([at.lights,at.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};zn.physical={uniforms:tn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const fa={r:0,b:0,g:0},Oi=new Vn,yg=new ue;function Sg(n,t,e,i,s,r,a){const o=new Yt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function x(v){let M=!1;const _=g(v);_===null?p(o,c):_&&_.isColor&&(p(_,1),M=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===$a)?(h===void 0&&(h=new tt(new Pe(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:Bs(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Oi.copy(M.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(Oi)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==pe,(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new tt(new Ne(2,2),new Ci({name:"BackgroundMaterial",uniforms:Bs(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ne.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,M){v.getRGB(fa,nf(n)),i.buffers.color.setClear(fa.r,fa.g,fa.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:x,addToRenderList:m}}function Eg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(y,L,B,F,q){let Y=!1;const X=u(F,B,L);r!==X&&(r=X,l(r.object)),Y=d(y,F,B,q),Y&&g(y,F,B,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(y,L,B,F),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,L,B){const F=B.wireframe===!0;let q=i[y.id];q===void 0&&(q={},i[y.id]=q);let Y=q[L.id];Y===void 0&&(Y={},q[L.id]=Y);let X=Y[F];return X===void 0&&(X=f(c()),Y[F]=X),X}function f(y){const L=[],B=[],F=[];for(let q=0;q<e;q++)L[q]=0,B[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:F,object:y,attributes:{},index:null}}function d(y,L,B,F){const q=r.attributes,Y=L.attributes;let X=0;const j=B.getAttributes();for(const G in j)if(j[G].location>=0){const ht=q[G];let St=Y[G];if(St===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),ht===void 0||ht.attribute!==St||St&&ht.data!==St.data)return!0;X++}return r.attributesNum!==X||r.index!==F}function g(y,L,B,F){const q={},Y=L.attributes;let X=0;const j=B.getAttributes();for(const G in j)if(j[G].location>=0){let ht=Y[G];ht===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor));const St={};St.attribute=ht,ht&&ht.data&&(St.data=ht.data),q[G]=St,X++}r.attributes=q,r.attributesNum=X,r.index=F}function x(){const y=r.newAttributes;for(let L=0,B=y.length;L<B;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){const B=r.newAttributes,F=r.enabledAttributes,q=r.attributeDivisors;B[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),q[y]!==L&&(n.vertexAttribDivisor(y,L),q[y]=L)}function v(){const y=r.newAttributes,L=r.enabledAttributes;for(let B=0,F=L.length;B<F;B++)L[B]!==y[B]&&(n.disableVertexAttribArray(B),L[B]=0)}function M(y,L,B,F,q,Y,X){X===!0?n.vertexAttribIPointer(y,L,B,q,Y):n.vertexAttribPointer(y,L,B,F,q,Y)}function _(y,L,B,F){x();const q=F.attributes,Y=B.getAttributes(),X=L.defaultAttributeValues;for(const j in Y){const G=Y[j];if(G.location>=0){let st=q[j];if(st===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){const ht=st.normalized,St=st.itemSize,Bt=t.get(st);if(Bt===void 0)continue;const se=Bt.buffer,$=Bt.type,et=Bt.bytesPerElement,mt=$===n.INT||$===n.UNSIGNED_INT||st.gpuType===il;if(st.isInterleavedBufferAttribute){const V=st.data,rt=V.stride,gt=st.offset;if(V.isInstancedInterleavedBuffer){for(let Rt=0;Rt<G.locationSize;Rt++)p(G.location+Rt,V.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Rt=0;Rt<G.locationSize;Rt++)m(G.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Rt=0;Rt<G.locationSize;Rt++)M(G.location+Rt,St/G.locationSize,$,ht,rt*et,(gt+St/G.locationSize*Rt)*et,mt)}else{if(st.isInstancedBufferAttribute){for(let V=0;V<G.locationSize;V++)p(G.location+V,st.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let V=0;V<G.locationSize;V++)m(G.location+V);n.bindBuffer(n.ARRAY_BUFFER,se);for(let V=0;V<G.locationSize;V++)M(G.location+V,St/G.locationSize,$,ht,St*et,St/G.locationSize*V*et,mt)}}else if(X!==void 0){const ht=X[j];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(G.location,ht);break;case 3:n.vertexAttrib3fv(G.location,ht);break;case 4:n.vertexAttrib4fv(G.location,ht);break;default:n.vertexAttrib1fv(G.location,ht)}}}}v()}function T(){R();for(const y in i){const L=i[y];for(const B in L){const F=L[B];for(const q in F)h(F[q].object),delete F[q];delete L[B]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;const L=i[y.id];for(const B in L){const F=L[B];for(const q in F)h(F[q].object),delete F[q];delete L[B]}delete i[y.id]}function A(y){for(const L in i){const B=i[L];if(B[y.id]===void 0)continue;const F=B[y.id];for(const q in F)h(F[q].object),delete F[q];delete B[y.id]}}function R(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function wg(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function bg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Ln&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===Br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ai&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==kn&&!R)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:w}}function Tg(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Hi,o=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const v=r?0:i,M=v*4;let _=p.clippingState||null;c.value=_,_=h(g,f,M,d);for(let T=0;T!==M;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Ag(n){let t=new WeakMap;function e(a,o){return o===hc?a.mapping=Ns:o===uc&&(a.mapping=zs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===hc||o===uc)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Op(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class of extends sf{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ws=4,_h=[.125,.215,.35,.446,.526,.582],Xi=20,Do=new of,xh=new Yt;let Uo=null,No=0,zo=0,Fo=!1;const Vi=(1+Math.sqrt(5))/2,gs=1/Vi,vh=[new P(-Vi,gs,0),new P(Vi,gs,0),new P(-gs,0,Vi),new P(gs,0,Vi),new P(0,Vi,-gs),new P(0,Vi,gs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Mh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uo,No,zo),this._renderer.xr.enabled=Fo,t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Br,format:Ln,colorSpace:Xs,depthBuffer:!1},s=yh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rg(r)),this._blurMaterial=Cg(r,t,e)}return s}_compileMaterial(t){const e=new tt(this._lodPlanes[0],t);this._renderer.compile(e,Do)}_sceneToCubeUV(t,e,i,s){const o=new on(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(xh),h.toneMapping=Ti,h.autoClear=!1;const d=new Ae({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new tt(new Pe,d);let x=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(xh),x=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const M=this._cubeSize;da(s,v*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ns||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;da(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Do)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vh[(s-r-1)%vh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new tt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Xi;m>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);const p=[];let v=0;for(let A=0;A<Xi;++A){const R=A/x,S=Math.exp(-R*R/2);p.push(S),A===0?v+=S:A<m&&(v+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const _=this._sizeLods[s],T=3*_*(s>M-ws?s-M+ws:0),w=4*(this._cubeSize-_);da(e,T,w,3*_,2*_),c.setRenderTarget(e),c.render(u,Do)}}function Rg(n){const t=[],e=[],i=[];let s=n;const r=n-ws+1+_h.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>n-ws?c=_h[a-n+ws-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),M=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){const A=w%3*2/3-1,R=w>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];v.set(S,x*g*w),M.set(f,m*g*w);const y=[w,w,w,w,w,w];_.set(y,p*g*w)}const T=new Oe;T.setAttribute("position",new Mn(v,x)),T.setAttribute("uv",new Mn(M,m)),T.setAttribute("faceIndex",new Mn(_,p)),t.push(T),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function yh(n,t,e){const i=new Qi(n,t,e);return i.texture.mapping=$a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function da(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Cg(n,t,e){const i=new Float32Array(Xi),s=new P(0,1,0);return new Ci({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ul(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Sh(){return new Ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ul(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Eh(){return new Ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function ul(){return`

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
	`}function Pg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===hc||c===uc,h=c===Ns||c===zs;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Mh(n)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Mh(n)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Lg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ig(n,t,e,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const v=d.array;x=d.version;for(let M=0,_=v.length;M<_;M+=3){const T=v[M+0],w=v[M+1],A=v[M+2];f.push(T,w,w,A,A,T)}}else if(g!==void 0){const v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const T=M+0,w=M+1,A=M+2;f.push(T,w,w,A,A,T)}}else return;const m=new(Ku(f)?ef:tf)(f,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Dg(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ug(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ng(n,t,e){const i=new WeakMap,s=new _e;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let y=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let T=o.attributes.position.count*_,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*w*4*u),R=new Ju(A,T,w,u);R.type=kn,R.needsUpdate=!0;const S=_*4;for(let L=0;L<u;L++){const B=p[L],F=v[L],q=M[L],Y=T*w*4*L;for(let X=0;X<B.count;X++){const j=X*S;g===!0&&(s.fromBufferAttribute(B,X),A[Y+j+0]=s.x,A[Y+j+1]=s.y,A[Y+j+2]=s.z,A[Y+j+3]=0),x===!0&&(s.fromBufferAttribute(F,X),A[Y+j+4]=s.x,A[Y+j+5]=s.y,A[Y+j+6]=s.z,A[Y+j+7]=0),m===!0&&(s.fromBufferAttribute(q,X),A[Y+j+8]=s.x,A[Y+j+9]=s.y,A[Y+j+10]=s.z,A[Y+j+11]=q.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new ot(T,w)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function zg(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class cf extends $e{constructor(t,e,i,s,r,a,o,c,l,h=As){if(h!==As&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===As&&(i=ji),i===void 0&&h===Os&&(i=Fs),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const lf=new $e,wh=new cf(1,1),hf=new Ju,uf=new yp,ff=new rf,bh=[],Th=[],Ah=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function Ks(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=bh[s];if(r===void 0&&(r=new Float32Array(s),bh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Za(n,t){let e=Th[t];e===void 0&&(e=new Int32Array(t),Th[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Og(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function Bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function Hg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Ch.set(i),n.uniformMatrix2fv(this.addr,!1,Ch),Ve(e,i)}}function Vg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Rh.set(i),n.uniformMatrix3fv(this.addr,!1,Rh),Ve(e,i)}}function Gg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Ah.set(i),n.uniformMatrix4fv(this.addr,!1,Ah),Ve(e,i)}}function Wg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function Yg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function $g(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function Zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function Jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function jg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wh.compareFunction=$u,r=wh):r=lf,e.setTexture2D(t||r,s)}function Qg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||uf,s)}function t_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ff,s)}function e_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||hf,s)}function n_(n){switch(n){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return kg;case 35674:return Hg;case 35675:return Vg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return $g;case 36294:return Kg;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function i_(n,t){n.uniform1fv(this.addr,t)}function s_(n,t){const e=Ks(t,this.size,2);n.uniform2fv(this.addr,e)}function r_(n,t){const e=Ks(t,this.size,3);n.uniform3fv(this.addr,e)}function a_(n,t){const e=Ks(t,this.size,4);n.uniform4fv(this.addr,e)}function o_(n,t){const e=Ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function c_(n,t){const e=Ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function l_(n,t){const e=Ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function h_(n,t){n.uniform1iv(this.addr,t)}function u_(n,t){n.uniform2iv(this.addr,t)}function f_(n,t){n.uniform3iv(this.addr,t)}function d_(n,t){n.uniform4iv(this.addr,t)}function p_(n,t){n.uniform1uiv(this.addr,t)}function m_(n,t){n.uniform2uiv(this.addr,t)}function g_(n,t){n.uniform3uiv(this.addr,t)}function __(n,t){n.uniform4uiv(this.addr,t)}function x_(n,t,e){const i=this.cache,s=t.length,r=Za(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||lf,r[a])}function v_(n,t,e){const i=this.cache,s=t.length,r=Za(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uf,r[a])}function M_(n,t,e){const i=this.cache,s=t.length,r=Za(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ff,r[a])}function y_(n,t,e){const i=this.cache,s=t.length,r=Za(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hf,r[a])}function S_(n){switch(n){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return y_}}class E_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}}class w_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}}class b_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Oo=/(\w+)(\])?(\[|\.)?/g;function Ph(n,t){n.seq.push(t),n.map[t.id]=t}function T_(n,t,e){const i=n.name,s=i.length;for(Oo.lastIndex=0;;){const r=Oo.exec(i),a=Oo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ph(e,l===void 0?new E_(o,n,t):new w_(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new b_(o),Ph(e,u)),e=u}}}class Ca{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);T_(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Lh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const A_=37297;let R_=0;function C_(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Ih=new Gt;function P_(n){ne._getMatrix(Ih,ne.workingColorSpace,n);const t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case Ka:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Dh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+C_(n.getShaderSource(t),a)}else return s}function L_(n,t){const e=P_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I_(n,t){let e;switch(t){case $d:e="Linear";break;case Kd:e="Reinhard";break;case Zd:e="Cineon";break;case Jd:e="ACESFilmic";break;case Qd:e="AgX";break;case tp:e="Neutral";break;case jd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pa=new P;function D_(){ne.getLuminanceCoefficients(pa);const n=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function N_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function z_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function pr(n){return n!==""}function Uh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(n){return n.replace(F_,B_)}const O_=new Map;function B_(n,t){let e=qt[t];if(e===void 0){const i=O_.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}const k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(n){return n.replace(k_,H_)}function H_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function V_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ad?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function G_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ns:case zs:t="ENVMAP_TYPE_CUBE";break;case $a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case zs:t="ENVMAP_MODE_REFRACTION";break}return t}function X_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zu:t="ENVMAP_BLENDING_MULTIPLY";break;case qd:t="ENVMAP_BLENDING_MIX";break;case Yd:t="ENVMAP_BLENDING_ADD";break}return t}function q_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Y_(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=V_(e),l=G_(e),h=W_(e),u=X_(e),f=q_(e),d=U_(e),g=N_(r),x=s.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pr).join(`
`),p.length>0&&(p+=`
`)):(m=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),p=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?qt.tonemapping_pars_fragment:"",e.toneMapping!==Ti?I_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,L_("linearToOutputTexel",e.outputColorSpace),D_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),a=Hc(a),a=Uh(a,e),a=Nh(a,e),o=Hc(o),o=Uh(o,e),o=Nh(o,e),a=zh(a),o=zh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=v+m+a,_=v+p+o,T=Lh(s,s.VERTEX_SHADER,M),w=Lh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(L){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(T).trim(),q=s.getShaderInfoLog(w).trim();let Y=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,w);else{const j=Dh(s,T,"vertex"),G=Dh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+j+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(F===""||q==="")&&(X=!1);X&&(L.diagnostics={runnable:Y,programLog:B,vertexShader:{log:F,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(T),s.deleteShader(w),R=new Ca(s,x),S=z_(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,A_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}let $_=0;class K_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Z_(t),e.set(t,i)),i}}class Z_{constructor(t){this.id=$_++,this.code=t,this.usedTimes=0}}function J_(n,t,e,i,s,r,a){const o=new ju,c=new K_,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,L,B,F){const q=B.fog,Y=F.geometry,X=S.isMeshStandardMaterial?B.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),G=j&&j.mapping===$a?j.image.height:null,st=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const ht=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,St=ht!==void 0?ht.length:0;let Bt=0;Y.morphAttributes.position!==void 0&&(Bt=1),Y.morphAttributes.normal!==void 0&&(Bt=2),Y.morphAttributes.color!==void 0&&(Bt=3);let se,$,et,mt;if(st){const fe=zn[st];se=fe.vertexShader,$=fe.fragmentShader}else se=S.vertexShader,$=S.fragmentShader,c.update(S),et=c.getVertexShaderID(S),mt=c.getFragmentShaderID(S);const V=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),gt=F.isInstancedMesh===!0,Rt=F.isBatchedMesh===!0,$t=!!S.map,It=!!S.matcap,Kt=!!j,D=!!S.aoMap,Se=!!S.lightMap,Dt=!!S.bumpMap,zt=!!S.normalMap,yt=!!S.displacementMap,Ft=!!S.emissiveMap,Lt=!!S.metalnessMap,C=!!S.roughnessMap,E=S.anisotropy>0,O=S.clearcoat>0,Z=S.dispersion>0,Q=S.iridescence>0,K=S.sheen>0,Tt=S.transmission>0,lt=E&&!!S.anisotropyMap,_t=O&&!!S.clearcoatMap,ee=O&&!!S.clearcoatNormalMap,nt=O&&!!S.clearcoatRoughnessMap,xt=Q&&!!S.iridescenceMap,Ut=Q&&!!S.iridescenceThicknessMap,Nt=K&&!!S.sheenColorMap,vt=K&&!!S.sheenRoughnessMap,Jt=!!S.specularMap,Xt=!!S.specularColorMap,xe=!!S.specularIntensityMap,U=Tt&&!!S.transmissionMap,ct=Tt&&!!S.thicknessMap,W=!!S.gradientMap,J=!!S.alphaMap,dt=S.alphaTest>0,ut=!!S.alphaHash,kt=!!S.extensions;let Ie=Ti;S.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ie=n.toneMapping);const Ke={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:se,fragmentShader:$,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&F._colorsTexture!==null,instancing:gt,instancingColor:gt&&F.instanceColor!==null,instancingMorph:gt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Xs,alphaToCoverage:!!S.alphaToCoverage,map:$t,matcap:It,envMap:Kt,envMapMode:Kt&&j.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:Se,bumpMap:Dt,normalMap:zt,displacementMap:f&&yt,emissiveMap:Ft,normalMapObjectSpace:zt&&S.normalMapType===sp,normalMapTangentSpace:zt&&S.normalMapType===Yu,metalnessMap:Lt,roughnessMap:C,anisotropy:E,anisotropyMap:lt,clearcoat:O,clearcoatMap:_t,clearcoatNormalMap:ee,clearcoatRoughnessMap:nt,dispersion:Z,iridescence:Q,iridescenceMap:xt,iridescenceThicknessMap:Ut,sheen:K,sheenColorMap:Nt,sheenRoughnessMap:vt,specularMap:Jt,specularColorMap:Xt,specularIntensityMap:xe,transmission:Tt,transmissionMap:U,thicknessMap:ct,gradientMap:W,opaque:S.transparent===!1&&S.blending===Ki&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:dt,alphaHash:ut,combine:S.combine,mapUv:$t&&x(S.map.channel),aoMapUv:D&&x(S.aoMap.channel),lightMapUv:Se&&x(S.lightMap.channel),bumpMapUv:Dt&&x(S.bumpMap.channel),normalMapUv:zt&&x(S.normalMap.channel),displacementMapUv:yt&&x(S.displacementMap.channel),emissiveMapUv:Ft&&x(S.emissiveMap.channel),metalnessMapUv:Lt&&x(S.metalnessMap.channel),roughnessMapUv:C&&x(S.roughnessMap.channel),anisotropyMapUv:lt&&x(S.anisotropyMap.channel),clearcoatMapUv:_t&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(S.sheenRoughnessMap.channel),specularMapUv:Jt&&x(S.specularMap.channel),specularColorMapUv:Xt&&x(S.specularColorMap.channel),specularIntensityMapUv:xe&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:ct&&x(S.thicknessMap.channel),alphaMapUv:J&&x(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(zt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&($t||J),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:rt,skinning:F.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Bt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ie,decodeVideoTexture:$t&&S.map.isVideoTexture===!0&&ne.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:Ft&&S.emissiveMap.isVideoTexture===!0&&ne.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xe,flipSided:S.side===Ye,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:kt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&S.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)y.push(L),y.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(v(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function v(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const y=g[S.type];let L;if(y){const B=zn[y];L=Up.clone(B.uniforms)}else L=S.uniforms;return L}function T(S,y){let L;for(let B=0,F=h.length;B<F;B++){const q=h[B];if(q.cacheKey===y){L=q,++L.usedTimes;break}}return L===void 0&&(L=new Y_(n,y,S,r),h.push(L)),L}function w(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:R}}function j_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Q_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Oh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){const p=a(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){const p=a(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Q_),i.length>1&&i.sort(f||Oh),s.length>1&&s.sort(f||Oh)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function tx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Bh,n.set(i,[a])):s>=r.length?(a=new Bh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ex(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Yt};break;case"SpotLight":e={position:new P,direction:new P,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function nx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let ix=0;function sx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function rx(n){const t=new ex,e=nx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);const s=new P,r=new ue,a=new ue;function o(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,M=0,_=0,T=0,w=0,A=0;l.sort(sx);for(let S=0,y=l.length;S<y;S++){const L=l[S],B=L.color,F=L.intensity,q=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=B.r*F,u+=B.g*F,f+=B.b*F;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],F);A++}else if(L.isDirectionalLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const j=L.shadow,G=e.get(L);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=L.shadow.matrix,v++}i.directional[d]=X,d++}else if(L.isSpotLight){const X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(B).multiplyScalar(F),X.distance=q,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[x]=X;const j=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,j.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[x]=j.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=Y,_++}x++}else if(L.isRectAreaLight){const X=t.get(L);X.color.copy(B).multiplyScalar(F),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=X,m++}else if(L.isPointLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const j=L.shadow,G=e.get(L);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=X,g++}else if(L.isHemisphereLight){const X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(F),X.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=A,i.version=ix++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const M=l[p];if(M.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=i.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function kh(n){const t=new rx(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function ax(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new kh(n),t.set(s,[o])):r>=a.length?(o=new kh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class ox extends $s{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cx extends $s{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
}`;function ux(n,t,e){let i=new hl;const s=new ot,r=new ot,a=new _e,o=new ox({depthPacking:ip}),c=new cx,l={},h=e.maxTextureSize,u={[Ri]:Ye,[Ye]:Ri,[Xe]:Xe},f=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:lx,fragmentShader:hx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Oe;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new tt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let p=this.type;this.render=function(w,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),B=n.state;B.setBlending(bi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const F=p!==Jn&&this.type===Jn,q=p===Jn&&this.type!==Jn;for(let Y=0,X=w.length;Y<X;Y++){const j=w[Y],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const st=G.getFrameExtents();if(s.multiply(st),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,G.mapSize.y=r.y)),G.map===null||F===!0||q===!0){const St=this.type!==Jn?{minFilter:hn,magFilter:hn}:{};G.map!==null&&G.map.dispose(),G.map=new Qi(s.x,s.y,St),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const ht=G.getViewportCount();for(let St=0;St<ht;St++){const Bt=G.getViewport(St);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),B.viewport(a),G.updateMatrices(j,St),i=G.getFrustum(),_(A,R,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===Jn&&v(G,R),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,L)};function v(w,A){const R=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Qi(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,R,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,R,d,x,null)}function M(w,A,R,S){let y=null;const L=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)y=L;else if(y=R.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=y.uuid,F=A.uuid;let q=l[B];q===void 0&&(q={},l[B]=q);let Y=q[F];Y===void 0&&(Y=y.clone(),q[F]=Y,A.addEventListener("dispose",T)),y=Y}if(y.visible=A.visible,y.wireframe=A.wireframe,S===Jn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=n.properties.get(y);B.light=R}return y}function _(w,A,R,S,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Jn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const F=t.update(w),q=w.material;if(Array.isArray(q)){const Y=F.groups;for(let X=0,j=Y.length;X<j;X++){const G=Y[X],st=q[G.materialIndex];if(st&&st.visible){const ht=M(w,st,S,y);w.onBeforeShadow(n,w,A,R,F,ht,G),n.renderBufferDirect(R,null,F,ht,w,G),w.onAfterShadow(n,w,A,R,F,ht,G)}}}else if(q.visible){const Y=M(w,q,S,y);w.onBeforeShadow(n,w,A,R,F,Y,null),n.renderBufferDirect(R,null,F,Y,w,null),w.onAfterShadow(n,w,A,R,F,Y,null)}}const B=w.children;for(let F=0,q=B.length;F<q;F++)_(B[F],A,R,S,y)}function T(w){w.target.removeEventListener("dispose",T);for(const R in l){const S=l[R],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const fx={[ic]:sc,[rc]:cc,[ac]:lc,[Us]:oc,[sc]:ic,[cc]:rc,[lc]:ac,[oc]:Us};function dx(n,t){function e(){let U=!1;const ct=new _e;let W=null;const J=new _e(0,0,0,0);return{setMask:function(dt){W!==dt&&!U&&(n.colorMask(dt,dt,dt,dt),W=dt)},setLocked:function(dt){U=dt},setClear:function(dt,ut,kt,Ie,Ke){Ke===!0&&(dt*=Ie,ut*=Ie,kt*=Ie),ct.set(dt,ut,kt,Ie),J.equals(ct)===!1&&(n.clearColor(dt,ut,kt,Ie),J.copy(ct))},reset:function(){U=!1,W=null,J.set(-1,0,0,0)}}}function i(){let U=!1,ct=!1,W=null,J=null,dt=null;return{setReversed:function(ut){if(ct!==ut){const kt=t.get("EXT_clip_control");ct?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const Ie=dt;dt=null,this.setClear(Ie)}ct=ut},getReversed:function(){return ct},setTest:function(ut){ut?V(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(ut){W!==ut&&!U&&(n.depthMask(ut),W=ut)},setFunc:function(ut){if(ct&&(ut=fx[ut]),J!==ut){switch(ut){case ic:n.depthFunc(n.NEVER);break;case sc:n.depthFunc(n.ALWAYS);break;case rc:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case ac:n.depthFunc(n.EQUAL);break;case oc:n.depthFunc(n.GEQUAL);break;case cc:n.depthFunc(n.GREATER);break;case lc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=ut}},setLocked:function(ut){U=ut},setClear:function(ut){dt!==ut&&(ct&&(ut=1-ut),n.clearDepth(ut),dt=ut)},reset:function(){U=!1,W=null,J=null,dt=null,ct=!1}}}function s(){let U=!1,ct=null,W=null,J=null,dt=null,ut=null,kt=null,Ie=null,Ke=null;return{setTest:function(fe){U||(fe?V(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(fe){ct!==fe&&!U&&(n.stencilMask(fe),ct=fe)},setFunc:function(fe,En,Wn){(W!==fe||J!==En||dt!==Wn)&&(n.stencilFunc(fe,En,Wn),W=fe,J=En,dt=Wn)},setOp:function(fe,En,Wn){(ut!==fe||kt!==En||Ie!==Wn)&&(n.stencilOp(fe,En,Wn),ut=fe,kt=En,Ie=Wn)},setLocked:function(fe){U=fe},setClear:function(fe){Ke!==fe&&(n.clearStencil(fe),Ke=fe)},reset:function(){U=!1,ct=null,W=null,J=null,dt=null,ut=null,kt=null,Ie=null,Ke=null}}}const r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,T=null,w=null,A=new Yt(0,0,0),R=0,S=!1,y=null,L=null,B=null,F=null,q=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=j>=2);let st=null,ht={};const St=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),se=new _e().fromArray(St),$=new _e().fromArray(Bt);function et(U,ct,W,J){const dt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(U,ut),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<W;kt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(ct+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return ut}const mt={};mt[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),V(n.DEPTH_TEST),a.setFunc(Us),Dt(!1),zt(ql),V(n.CULL_FACE),D(bi);function V(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function rt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function gt(U,ct){return u[U]!==ct?(n.bindFramebuffer(U,ct),u[U]=ct,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function Rt(U,ct){let W=d,J=!1;if(U){W=f.get(ct),W===void 0&&(W=[],f.set(ct,W));const dt=U.textures;if(W.length!==dt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,kt=dt.length;ut<kt;ut++)W[ut]=n.COLOR_ATTACHMENT0+ut;W.length=dt.length,J=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,J=!0);J&&n.drawBuffers(W)}function $t(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const It={[Wi]:n.FUNC_ADD,[Cd]:n.FUNC_SUBTRACT,[Pd]:n.FUNC_REVERSE_SUBTRACT};It[Ld]=n.MIN,It[Id]=n.MAX;const Kt={[Dd]:n.ZERO,[Ud]:n.ONE,[Nd]:n.SRC_COLOR,[ec]:n.SRC_ALPHA,[Hd]:n.SRC_ALPHA_SATURATE,[Bd]:n.DST_COLOR,[Fd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[nc]:n.ONE_MINUS_SRC_ALPHA,[kd]:n.ONE_MINUS_DST_COLOR,[Od]:n.ONE_MINUS_DST_ALPHA,[Vd]:n.CONSTANT_COLOR,[Gd]:n.ONE_MINUS_CONSTANT_COLOR,[Wd]:n.CONSTANT_ALPHA,[Xd]:n.ONE_MINUS_CONSTANT_ALPHA};function D(U,ct,W,J,dt,ut,kt,Ie,Ke,fe){if(U===bi){x===!0&&(rt(n.BLEND),x=!1);return}if(x===!1&&(V(n.BLEND),x=!0),U!==Rd){if(U!==m||fe!==S){if((p!==Wi||_!==Wi)&&(n.blendEquation(n.FUNC_ADD),p=Wi,_=Wi),fe)switch(U){case Ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFunc(n.ONE,n.ONE);break;case Yl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $l:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $l:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,M=null,T=null,w=null,A.set(0,0,0),R=0,m=U,S=fe}return}dt=dt||ct,ut=ut||W,kt=kt||J,(ct!==p||dt!==_)&&(n.blendEquationSeparate(It[ct],It[dt]),p=ct,_=dt),(W!==v||J!==M||ut!==T||kt!==w)&&(n.blendFuncSeparate(Kt[W],Kt[J],Kt[ut],Kt[kt]),v=W,M=J,T=ut,w=kt),(Ie.equals(A)===!1||Ke!==R)&&(n.blendColor(Ie.r,Ie.g,Ie.b,Ke),A.copy(Ie),R=Ke),m=U,S=!1}function Se(U,ct){U.side===Xe?rt(n.CULL_FACE):V(n.CULL_FACE);let W=U.side===Ye;ct&&(W=!W),Dt(W),U.blending===Ki&&U.transparent===!1?D(bi):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const J=U.stencilWrite;o.setTest(J),J&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ft(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(U){y!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),y=U)}function zt(U){U!==bd?(V(n.CULL_FACE),U!==L&&(U===ql?n.cullFace(n.BACK):U===Td?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),L=U}function yt(U){U!==B&&(X&&n.lineWidth(U),B=U)}function Ft(U,ct,W){U?(V(n.POLYGON_OFFSET_FILL),(F!==ct||q!==W)&&(n.polygonOffset(ct,W),F=ct,q=W)):rt(n.POLYGON_OFFSET_FILL)}function Lt(U){U?V(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function C(U){U===void 0&&(U=n.TEXTURE0+Y-1),st!==U&&(n.activeTexture(U),st=U)}function E(U,ct,W){W===void 0&&(st===null?W=n.TEXTURE0+Y-1:W=st);let J=ht[W];J===void 0&&(J={type:void 0,texture:void 0},ht[W]=J),(J.type!==U||J.texture!==ct)&&(st!==W&&(n.activeTexture(W),st=W),n.bindTexture(U,ct||mt[U]),J.type=U,J.texture=ct)}function O(){const U=ht[st];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(U){se.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),se.copy(U))}function vt(U){$.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function Jt(U,ct){let W=l.get(ct);W===void 0&&(W=new WeakMap,l.set(ct,W));let J=W.get(U);J===void 0&&(J=n.getUniformBlockIndex(ct,U.name),W.set(U,J))}function Xt(U,ct){const J=l.get(ct).get(U);c.get(ct)!==J&&(n.uniformBlockBinding(ct,J,U.__bindingPointIndex),c.set(ct,J))}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},st=null,ht={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,T=null,w=null,A=new Yt(0,0,0),R=0,S=!1,y=null,L=null,B=null,F=null,q=null,se.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:V,disable:rt,bindFramebuffer:gt,drawBuffers:Rt,useProgram:$t,setBlending:D,setMaterial:Se,setFlipSided:Dt,setCullFace:zt,setLineWidth:yt,setPolygonOffset:Ft,setScissorTest:Lt,activeTexture:C,bindTexture:E,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:xt,texImage3D:Ut,updateUBOMapping:Jt,uniformBlockBinding:Xt,texStorage2D:ee,texStorage3D:nt,texSubImage2D:K,texSubImage3D:Tt,compressedTexSubImage2D:lt,compressedTexSubImage3D:_t,scissor:Nt,viewport:vt,reset:xe}}function Hh(n,t,e,i){const s=px(i);switch(e){case Hu:return n*t;case Gu:return n*t;case Wu:return n*t*2;case al:return n*t/s.components*s.byteLength;case ol:return n*t/s.components*s.byteLength;case Xu:return n*t*2/s.components*s.byteLength;case cl:return n*t*2/s.components*s.byteLength;case Vu:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case ll:return n*t*4/s.components*s.byteLength;case wa:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:case gc:return Math.max(n,16)*Math.max(t,8)/4;case dc:case mc:return Math.max(n,8)*Math.max(t,8)/2;case _c:case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Uc:case Nc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qu:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function px(n){switch(n){case ai:case Ou:return{byteLength:1,components:1};case Rr:case Bu:case Br:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case ji:case il:case kn:return{byteLength:4,components:1};case ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function mx(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return d?new OffscreenCanvas(C,E):Cr("canvas")}function x(C,E,O){let Z=1;const Q=Lt(C);if((Q.width>O||Q.height>O)&&(Z=O/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(Z*Q.width),Tt=Math.floor(Z*Q.height);u===void 0&&(u=g(K,Tt));const lt=E?g(K,Tt):u;return lt.width=K,lt.height=Tt,lt.getContext("2d").drawImage(C,0,0,K,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+Tt+")."),lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,E,O,Z,Q=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=E;if(E===n.RED&&(O===n.FLOAT&&(K=n.R32F),O===n.HALF_FLOAT&&(K=n.R16F),O===n.UNSIGNED_BYTE&&(K=n.R8)),E===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.R8UI),O===n.UNSIGNED_SHORT&&(K=n.R16UI),O===n.UNSIGNED_INT&&(K=n.R32UI),O===n.BYTE&&(K=n.R8I),O===n.SHORT&&(K=n.R16I),O===n.INT&&(K=n.R32I)),E===n.RG&&(O===n.FLOAT&&(K=n.RG32F),O===n.HALF_FLOAT&&(K=n.RG16F),O===n.UNSIGNED_BYTE&&(K=n.RG8)),E===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RG8UI),O===n.UNSIGNED_SHORT&&(K=n.RG16UI),O===n.UNSIGNED_INT&&(K=n.RG32UI),O===n.BYTE&&(K=n.RG8I),O===n.SHORT&&(K=n.RG16I),O===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RGB8UI),O===n.UNSIGNED_SHORT&&(K=n.RGB16UI),O===n.UNSIGNED_INT&&(K=n.RGB32UI),O===n.BYTE&&(K=n.RGB8I),O===n.SHORT&&(K=n.RGB16I),O===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),O===n.UNSIGNED_INT&&(K=n.RGBA32UI),O===n.BYTE&&(K=n.RGBA8I),O===n.SHORT&&(K=n.RGBA16I),O===n.INT&&(K=n.RGBA32I)),E===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),E===n.RGBA){const Tt=Q?Ka:ne.getTransfer(Z);O===n.FLOAT&&(K=n.RGBA32F),O===n.HALF_FLOAT&&(K=n.RGBA16F),O===n.UNSIGNED_BYTE&&(K=Tt===pe?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(C,E){let O;return C?E===null||E===ji||E===Fs?O=n.DEPTH24_STENCIL8:E===kn?O=n.DEPTH32F_STENCIL8:E===Rr&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ji||E===Fs?O=n.DEPTH_COMPONENT24:E===kn?O=n.DEPTH_COMPONENT32F:E===Rr&&(O=n.DEPTH_COMPONENT16),O}function T(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==hn&&C.minFilter!==Bn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function w(C){const E=C.target;E.removeEventListener("dispose",w),R(E),E.isVideoTexture&&h.delete(E)}function A(C){const E=C.target;E.removeEventListener("dispose",A),y(E)}function R(C){const E=i.get(C);if(E.__webglInit===void 0)return;const O=C.source,Z=f.get(O);if(Z){const Q=Z[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(C),Object.keys(Z).length===0&&f.delete(O)}i.remove(C)}function S(C){const E=i.get(C);n.deleteTexture(E.__webglTexture);const O=C.source,Z=f.get(O);delete Z[E.__cacheKey],a.memory.textures--}function y(C){const E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let Q=0;Q<E.__webglFramebuffer[Z].length;Q++)n.deleteFramebuffer(E.__webglFramebuffer[Z][Q]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const O=C.textures;for(let Z=0,Q=O.length;Z<Q;Z++){const K=i.get(O[Z]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(O[Z])}i.remove(C)}let L=0;function B(){L=0}function F(){const C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function q(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function Y(C,E){const O=i.get(C);if(C.isVideoTexture&&yt(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){const Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,C,E);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+E)}function X(C,E){const O=i.get(C);if(C.version>0&&O.__version!==C.version){$(O,C,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+E)}function j(C,E){const O=i.get(C);if(C.version>0&&O.__version!==C.version){$(O,C,E);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+E)}function G(C,E){const O=i.get(C);if(C.version>0&&O.__version!==C.version){et(O,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+E)}const st={[Ar]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[fc]:n.MIRRORED_REPEAT},ht={[hn]:n.NEAREST,[ep]:n.NEAREST_MIPMAP_NEAREST,[$r]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[lo]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},St={[rp]:n.NEVER,[up]:n.ALWAYS,[ap]:n.LESS,[$u]:n.LEQUAL,[op]:n.EQUAL,[hp]:n.GEQUAL,[cp]:n.GREATER,[lp]:n.NOTEQUAL};function Bt(C,E){if(E.type===kn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Bn||E.magFilter===lo||E.magFilter===$r||E.magFilter===Yi||E.minFilter===Bn||E.minFilter===lo||E.minFilter===$r||E.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,st[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,st[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,st[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ht[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ht[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,St[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===hn||E.minFilter!==$r&&E.minFilter!==Yi||E.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function se(C,E){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",w));const Z=E.source;let Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));const K=q(E);if(K!==C.__cacheKey){Q[K]===void 0&&(Q[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[K].usedTimes++;const Tt=Q[C.__cacheKey];Tt!==void 0&&(Q[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(E)),C.__cacheKey=K,C.__webglTexture=Q[K].texture}return O}function $(C,E,O){let Z=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=n.TEXTURE_3D);const Q=se(C,E),K=E.source;e.bindTexture(Z,C.__webglTexture,n.TEXTURE0+O);const Tt=i.get(K);if(K.version!==Tt.__version||Q===!0){e.activeTexture(n.TEXTURE0+O);const lt=ne.getPrimaries(ne.workingColorSpace),_t=E.colorSpace===yi?null:ne.getPrimaries(E.colorSpace),ee=E.colorSpace===yi||lt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let nt=x(E.image,!1,s.maxTextureSize);nt=Ft(E,nt);const xt=r.convert(E.format,E.colorSpace),Ut=r.convert(E.type);let Nt=M(E.internalFormat,xt,Ut,E.colorSpace,E.isVideoTexture);Bt(Z,E);let vt;const Jt=E.mipmaps,Xt=E.isVideoTexture!==!0,xe=Tt.__version===void 0||Q===!0,U=K.dataReady,ct=T(E,nt);if(E.isDepthTexture)Nt=_(E.format===Os,E.type),xe&&(Xt?e.texStorage2D(n.TEXTURE_2D,1,Nt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Nt,nt.width,nt.height,0,xt,Ut,null));else if(E.isDataTexture)if(Jt.length>0){Xt&&xe&&e.texStorage2D(n.TEXTURE_2D,ct,Nt,Jt[0].width,Jt[0].height);for(let W=0,J=Jt.length;W<J;W++)vt=Jt[W],Xt?U&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,vt.width,vt.height,xt,Ut,vt.data):e.texImage2D(n.TEXTURE_2D,W,Nt,vt.width,vt.height,0,xt,Ut,vt.data);E.generateMipmaps=!1}else Xt?(xe&&e.texStorage2D(n.TEXTURE_2D,ct,Nt,nt.width,nt.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt.width,nt.height,xt,Ut,nt.data)):e.texImage2D(n.TEXTURE_2D,0,Nt,nt.width,nt.height,0,xt,Ut,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Xt&&xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,Nt,Jt[0].width,Jt[0].height,nt.depth);for(let W=0,J=Jt.length;W<J;W++)if(vt=Jt[W],E.format!==Ln)if(xt!==null)if(Xt){if(U)if(E.layerUpdates.size>0){const dt=Hh(vt.width,vt.height,E.format,E.type);for(const ut of E.layerUpdates){const kt=vt.data.subarray(ut*dt/vt.data.BYTES_PER_ELEMENT,(ut+1)*dt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,ut,vt.width,vt.height,1,xt,kt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,vt.width,vt.height,nt.depth,xt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,Nt,vt.width,vt.height,nt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,vt.width,vt.height,nt.depth,xt,Ut,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,W,Nt,vt.width,vt.height,nt.depth,0,xt,Ut,vt.data)}else{Xt&&xe&&e.texStorage2D(n.TEXTURE_2D,ct,Nt,Jt[0].width,Jt[0].height);for(let W=0,J=Jt.length;W<J;W++)vt=Jt[W],E.format!==Ln?xt!==null?Xt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,vt.width,vt.height,xt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,W,Nt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?U&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,vt.width,vt.height,xt,Ut,vt.data):e.texImage2D(n.TEXTURE_2D,W,Nt,vt.width,vt.height,0,xt,Ut,vt.data)}else if(E.isDataArrayTexture)if(Xt){if(xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,Nt,nt.width,nt.height,nt.depth),U)if(E.layerUpdates.size>0){const W=Hh(nt.width,nt.height,E.format,E.type);for(const J of E.layerUpdates){const dt=nt.data.subarray(J*W/nt.data.BYTES_PER_ELEMENT,(J+1)*W/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,xt,Ut,dt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Ut,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,nt.width,nt.height,nt.depth,0,xt,Ut,nt.data);else if(E.isData3DTexture)Xt?(xe&&e.texStorage3D(n.TEXTURE_3D,ct,Nt,nt.width,nt.height,nt.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Ut,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,nt.width,nt.height,nt.depth,0,xt,Ut,nt.data);else if(E.isFramebufferTexture){if(xe)if(Xt)e.texStorage2D(n.TEXTURE_2D,ct,Nt,nt.width,nt.height);else{let W=nt.width,J=nt.height;for(let dt=0;dt<ct;dt++)e.texImage2D(n.TEXTURE_2D,dt,Nt,W,J,0,xt,Ut,null),W>>=1,J>>=1}}else if(Jt.length>0){if(Xt&&xe){const W=Lt(Jt[0]);e.texStorage2D(n.TEXTURE_2D,ct,Nt,W.width,W.height)}for(let W=0,J=Jt.length;W<J;W++)vt=Jt[W],Xt?U&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,xt,Ut,vt):e.texImage2D(n.TEXTURE_2D,W,Nt,xt,Ut,vt);E.generateMipmaps=!1}else if(Xt){if(xe){const W=Lt(nt);e.texStorage2D(n.TEXTURE_2D,ct,Nt,W.width,W.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Ut,nt)}else e.texImage2D(n.TEXTURE_2D,0,Nt,xt,Ut,nt);m(E)&&p(Z),Tt.__version=K.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function et(C,E,O){if(E.image.length!==6)return;const Z=se(C,E),Q=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+O);const K=i.get(Q);if(Q.version!==K.__version||Z===!0){e.activeTexture(n.TEXTURE0+O);const Tt=ne.getPrimaries(ne.workingColorSpace),lt=E.colorSpace===yi?null:ne.getPrimaries(E.colorSpace),_t=E.colorSpace===yi||Tt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const ee=E.isCompressedTexture||E.image[0].isCompressedTexture,nt=E.image[0]&&E.image[0].isDataTexture,xt=[];for(let J=0;J<6;J++)!ee&&!nt?xt[J]=x(E.image[J],!0,s.maxCubemapSize):xt[J]=nt?E.image[J].image:E.image[J],xt[J]=Ft(E,xt[J]);const Ut=xt[0],Nt=r.convert(E.format,E.colorSpace),vt=r.convert(E.type),Jt=M(E.internalFormat,Nt,vt,E.colorSpace),Xt=E.isVideoTexture!==!0,xe=K.__version===void 0||Z===!0,U=Q.dataReady;let ct=T(E,Ut);Bt(n.TEXTURE_CUBE_MAP,E);let W;if(ee){Xt&&xe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Jt,Ut.width,Ut.height);for(let J=0;J<6;J++){W=xt[J].mipmaps;for(let dt=0;dt<W.length;dt++){const ut=W[dt];E.format!==Ln?Nt!==null?Xt?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ut.width,ut.height,Nt,ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,Jt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ut.width,ut.height,Nt,vt,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,Jt,ut.width,ut.height,0,Nt,vt,ut.data)}}}else{if(W=E.mipmaps,Xt&&xe){W.length>0&&ct++;const J=Lt(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Jt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){Xt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xt[J].width,xt[J].height,Nt,vt,xt[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Jt,xt[J].width,xt[J].height,0,Nt,vt,xt[J].data);for(let dt=0;dt<W.length;dt++){const kt=W[dt].image[J].image;Xt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,kt.width,kt.height,Nt,vt,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,Jt,kt.width,kt.height,0,Nt,vt,kt.data)}}else{Xt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Nt,vt,xt[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Jt,Nt,vt,xt[J]);for(let dt=0;dt<W.length;dt++){const ut=W[dt];Xt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,Nt,vt,ut.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,Jt,Nt,vt,ut.image[J])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),K.__version=Q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function mt(C,E,O,Z,Q,K){const Tt=r.convert(O.format,O.colorSpace),lt=r.convert(O.type),_t=M(O.internalFormat,Tt,lt,O.colorSpace),ee=i.get(E),nt=i.get(O);if(nt.__renderTarget=E,!ee.__hasExternalTextures){const xt=Math.max(1,E.width>>K),Ut=Math.max(1,E.height>>K);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,_t,xt,Ut,E.depth,0,Tt,lt,null):e.texImage2D(Q,K,_t,xt,Ut,0,Tt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),zt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,Q,nt.__webglTexture,0,Dt(E)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,Q,nt.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function V(C,E,O){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){const Z=E.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,K=_(E.stencilBuffer,Q),Tt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=Dt(E);zt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,K,E.width,E.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,K,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,K,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,C)}else{const Z=E.textures;for(let Q=0;Q<Z.length;Q++){const K=Z[Q],Tt=r.convert(K.format,K.colorSpace),lt=r.convert(K.type),_t=M(K.internalFormat,Tt,lt,K.colorSpace),ee=Dt(E);O&&zt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,_t,E.width,E.height):zt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,_t,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,_t,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);const Q=Z.__webglTexture,K=Dt(E);if(E.depthTexture.format===As)zt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(E.depthTexture.format===Os)zt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function gt(C){const E=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=Z}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");rt(E.__webglFramebuffer,C)}else if(O){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=n.createRenderbuffer(),V(E.__webglDepthbuffer[Z],C,!1);else{const Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),V(E.__webglDepthbuffer,C,!1);else{const Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,Q)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(C,E,O){const Z=i.get(C);E!==void 0&&mt(Z.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&gt(C)}function $t(C){const E=C.texture,O=i.get(C),Z=i.get(E);C.addEventListener("dispose",A);const Q=C.textures,K=C.isWebGLCubeRenderTarget===!0,Tt=Q.length>1;if(Tt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=E.version,a.memory.textures++),K){O.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer[lt]=[];for(let _t=0;_t<E.mipmaps.length;_t++)O.__webglFramebuffer[lt][_t]=n.createFramebuffer()}else O.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer=[];for(let lt=0;lt<E.mipmaps.length;lt++)O.__webglFramebuffer[lt]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let lt=0,_t=Q.length;lt<_t;lt++){const ee=i.get(Q[lt]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&zt(C)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let lt=0;lt<Q.length;lt++){const _t=Q[lt];O.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[lt]);const ee=r.convert(_t.format,_t.colorSpace),nt=r.convert(_t.type),xt=M(_t.internalFormat,ee,nt,_t.colorSpace,C.isXRRenderTarget===!0),Ut=Dt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,xt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,O.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),V(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Bt(n.TEXTURE_CUBE_MAP,E);for(let lt=0;lt<6;lt++)if(E.mipmaps&&E.mipmaps.length>0)for(let _t=0;_t<E.mipmaps.length;_t++)mt(O.__webglFramebuffer[lt][_t],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t);else mt(O.__webglFramebuffer[lt],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let lt=0,_t=Q.length;lt<_t;lt++){const ee=Q[lt],nt=i.get(ee);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture),Bt(n.TEXTURE_2D,ee),mt(O.__webglFramebuffer,C,ee,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,0),m(ee)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,Z.__webglTexture),Bt(lt,E),E.mipmaps&&E.mipmaps.length>0)for(let _t=0;_t<E.mipmaps.length;_t++)mt(O.__webglFramebuffer[_t],C,E,n.COLOR_ATTACHMENT0,lt,_t);else mt(O.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,lt,0);m(E)&&p(lt),e.unbindTexture()}C.depthBuffer&&gt(C)}function It(C){const E=C.textures;for(let O=0,Z=E.length;O<Z;O++){const Q=E[O];if(m(Q)){const K=v(C),Tt=i.get(Q).__webglTexture;e.bindTexture(K,Tt),p(K),e.unbindTexture()}}}const Kt=[],D=[];function Se(C){if(C.samples>0){if(zt(C)===!1){const E=C.textures,O=C.width,Z=C.height;let Q=n.COLOR_BUFFER_BIT;const K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(C),lt=E.length>1;if(lt)for(let _t=0;_t<E.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let _t=0;_t<E.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[_t]);const ee=i.get(E[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,O,Z,0,0,O,Z,Q,n.NEAREST),c===!0&&(Kt.length=0,D.length=0,Kt.push(n.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Kt.push(K),D.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let _t=0;_t<E.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[_t]);const ee=i.get(E[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Dt(C){return Math.min(s.maxSamples,C.samples)}function zt(C){const E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function yt(C){const E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Ft(C,E){const O=C.colorSpace,Z=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Xs&&O!==yi&&(ne.getTransfer(O)===pe?(Z!==Ln||Q!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),E}function Lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=Rt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=zt}function gx(n,t){function e(i,s=yi){let r;const a=ne.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ku)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ou)return n.BYTE;if(i===Bu)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===il)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===Br)return n.HALF_FLOAT;if(i===Hu)return n.ALPHA;if(i===Vu)return n.RGB;if(i===Ln)return n.RGBA;if(i===Gu)return n.LUMINANCE;if(i===Wu)return n.LUMINANCE_ALPHA;if(i===As)return n.DEPTH_COMPONENT;if(i===Os)return n.DEPTH_STENCIL;if(i===al)return n.RED;if(i===ol)return n.RED_INTEGER;if(i===Xu)return n.RG;if(i===cl)return n.RG_INTEGER;if(i===ll)return n.RGBA_INTEGER;if(i===wa||i===ba||i===Ta||i===Aa)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===xc||i===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_c||i===xc)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Mc||i===yc||i===Sc||i===Ec||i===wc||i===bc||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc||i===Lc||i===Ic||i===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ec)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ic)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ra||i===Uc||i===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ra)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qu||i===zc||i===Fc||i===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class _x extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class le extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xx={type:"move"};class Bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`;class yx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new $e,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ci({vertexShader:vx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tt(new Ne(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sx extends qs{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=new yx,m=e.getContextAttributes();let p=null,v=null;const M=[],_=[],T=new ot;let w=null;const A=new on;A.viewport=new _e;const R=new on;R.viewport=new _e;const S=[A,R],y=new _x;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let et=M[$];return et===void 0&&(et=new Bo,M[$]=et),et.getTargetRaySpace()},this.getControllerGrip=function($){let et=M[$];return et===void 0&&(et=new Bo,M[$]=et),et.getGripSpace()},this.getHand=function($){let et=M[$];return et===void 0&&(et=new Bo,M[$]=et),et.getHandSpace()};function F($){const et=_.indexOf($.inputSource);if(et===-1)return;const mt=M[et];mt!==void 0&&(mt.update($.inputSource,$.frame,l||a),mt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<M.length;$++){const et=_[$];et!==null&&(_[$]=null,M[$].disconnect(et))}L=null,B=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,se.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Qi(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,mt=null,V=null;m.depth&&(V=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Os:As,mt=m.stencil?Fs:ji);const rt={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Qi(f.textureWidth,f.textureHeight,{format:Ln,type:ai,depthTexture:new cf(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y($){for(let et=0;et<$.removed.length;et++){const mt=$.removed[et],V=_.indexOf(mt);V>=0&&(_[V]=null,M[V].disconnect(mt))}for(let et=0;et<$.added.length;et++){const mt=$.added[et];let V=_.indexOf(mt);if(V===-1){for(let gt=0;gt<M.length;gt++)if(gt>=_.length){_.push(mt),V=gt;break}else if(_[gt]===null){_[gt]=mt,V=gt;break}if(V===-1)break}const rt=M[V];rt&&rt.connect(mt)}}const X=new P,j=new P;function G($,et,mt){X.setFromMatrixPosition(et.matrixWorld),j.setFromMatrixPosition(mt.matrixWorld);const V=X.distanceTo(j),rt=et.projectionMatrix.elements,gt=mt.projectionMatrix.elements,Rt=rt[14]/(rt[10]-1),$t=rt[14]/(rt[10]+1),It=(rt[9]+1)/rt[5],Kt=(rt[9]-1)/rt[5],D=(rt[8]-1)/rt[0],Se=(gt[8]+1)/gt[0],Dt=Rt*D,zt=Rt*Se,yt=V/(-D+Se),Ft=yt*-D;if(et.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ft),$.translateZ(yt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),rt[10]===-1)$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Lt=Rt+yt,C=$t+yt,E=Dt-Ft,O=zt+(V-Ft),Z=It*$t/C*Lt,Q=Kt*$t/C*Lt;$.projectionMatrix.makePerspective(E,O,Z,Q,Lt,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function st($,et){et===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(et.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let et=$.near,mt=$.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),y.near=R.near=A.near=et,y.far=R.far=A.far=mt,(L!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,B=y.far),A.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,y.layers.mask=A.layers.mask|R.layers.mask;const V=$.parent,rt=y.cameras;st(y,V);for(let gt=0;gt<rt.length;gt++)st(rt[gt],V);rt.length===2?G(y,A,R):y.projectionMatrix.copy(A.projectionMatrix),ht($,y,V)};function ht($,et,mt){mt===null?$.matrix.copy(et.matrixWorld):($.matrix.copy(mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(et.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=kc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let St=null;function Bt($,et){if(h=et.getViewerPose(l||a),g=et,h!==null){const mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let V=!1;mt.length!==y.cameras.length&&(y.cameras.length=0,V=!0);for(let gt=0;gt<mt.length;gt++){const Rt=mt[gt];let $t=null;if(d!==null)$t=d.getViewport(Rt);else{const Kt=u.getViewSubImage(f,Rt);$t=Kt.viewport,gt===0&&(t.setRenderTargetTextures(v,Kt.colorTexture,f.ignoreDepthValues?void 0:Kt.depthStencilTexture),t.setRenderTarget(v))}let It=S[gt];It===void 0&&(It=new on,It.layers.enable(gt),It.viewport=new _e,S[gt]=It),It.matrix.fromArray(Rt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Rt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set($t.x,$t.y,$t.width,$t.height),gt===0&&(y.matrix.copy(It.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),V===!0&&y.cameras.push(It)}const rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")){const gt=u.getDepthInformation(mt[0]);gt&&gt.isValid&&gt.texture&&x.init(t,gt,s.renderState)}}for(let mt=0;mt<M.length;mt++){const V=_[mt],rt=M[mt];V!==null&&rt!==void 0&&rt.update(V,et,l||a)}St&&St($,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const se=new af;se.setAnimationLoop(Bt),this.setAnimationLoop=function($){St=$},this.dispose=function(){}}}const Bi=new Vn,Ex=new ue;function wx(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,nf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,Bi.copy(_),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(Bi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bx(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const _=M.program;i.uniformBlockBinding(v,_)}function l(v,M){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));const T=M.program;i.updateUBOMapping(v,T);const w=t.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){const M=u();v.__bindingPointIndex=M;const _=n.createBuffer(),T=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const M=s[v.id],_=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,A=_.length;w<A;w++){const R=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,y=R.length;S<y;S++){const L=R[S];if(d(L,w,S,T)===!0){const B=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let q=0;for(let Y=0;Y<F.length;Y++){const X=F[Y],j=x(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,B+q,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,q),q+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,M,_,T){const w=v.value,A=M+"_"+_;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{const R=T[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(v){const M=v.uniforms;let _=0;const T=16;for(let A=0,R=M.length;A<R;A++){const S=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,L=S.length;y<L;y++){const B=S[y],F=Array.isArray(B.value)?B.value:[B.value];for(let q=0,Y=F.length;q<Y;q++){const X=F[q],j=x(X),G=_%T,st=G%j.boundary,ht=G+st;_+=st,ht!==0&&T-ht<j.storage&&(_+=T-ht),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=j.storage}}}const w=_%T;return w>0&&(_+=T-w),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Tx{constructor(t={}){const{canvas:e=dp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=Ti,this.toneMappingExposure=1;const _=this;let T=!1,w=0,A=0,R=null,S=-1,y=null;const L=new _e,B=new _e;let F=null;const q=new Yt(0);let Y=0,X=e.width,j=e.height,G=1,st=null,ht=null;const St=new _e(0,0,X,j),Bt=new _e(0,0,X,j);let se=!1;const $=new hl;let et=!1,mt=!1;const V=new ue,rt=new ue,gt=new P,Rt=new _e,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function Kt(){return R===null?G:1}let D=i;function Se(b,N){return e.getContext(b,N)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nl}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),D===null){const N="webgl2";if(D=Se(N,b),D===null)throw Se(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Dt,zt,yt,Ft,Lt,C,E,O,Z,Q,K,Tt,lt,_t,ee,nt,xt,Ut,Nt,vt,Jt,Xt,xe,U;function ct(){Dt=new Lg(D),Dt.init(),Xt=new gx(D,Dt),zt=new bg(D,Dt,t,Xt),yt=new dx(D,Dt),zt.reverseDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),Ft=new Ug(D),Lt=new j_,C=new mx(D,Dt,yt,Lt,zt,Xt,Ft),E=new Ag(_),O=new Pg(_),Z=new Hp(D),xe=new Eg(D,Z),Q=new Ig(D,Z,Ft,xe),K=new zg(D,Q,Z,Ft),Nt=new Ng(D,zt,C),nt=new Tg(Lt),Tt=new J_(_,E,O,Dt,zt,xe,nt),lt=new wx(_,Lt),_t=new tx,ee=new ax(Dt),Ut=new Sg(_,E,O,yt,K,d,c),xt=new ux(_,K,zt),U=new bx(D,Ft,zt,yt),vt=new wg(D,Dt,Ft),Jt=new Dg(D,Dt,Ft),Ft.programs=Tt.programs,_.capabilities=zt,_.extensions=Dt,_.properties=Lt,_.renderLists=_t,_.shadowMap=xt,_.state=yt,_.info=Ft}ct();const W=new Sx(_,D);this.xr=W,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=Dt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Dt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(X,j,!1))},this.getSize=function(b){return b.set(X,j)},this.setSize=function(b,N,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,j=N,e.width=Math.floor(b*G),e.height=Math.floor(N*G),k===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(X*G,j*G).floor()},this.setDrawingBufferSize=function(b,N,k){X=b,j=N,G=k,e.width=Math.floor(b*k),e.height=Math.floor(N*k),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(St)},this.setViewport=function(b,N,k,H){b.isVector4?St.set(b.x,b.y,b.z,b.w):St.set(b,N,k,H),yt.viewport(L.copy(St).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(Bt)},this.setScissor=function(b,N,k,H){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,N,k,H),yt.scissor(B.copy(Bt).multiplyScalar(G).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(b){yt.setScissorTest(se=b)},this.setOpaqueSort=function(b){st=b},this.setTransparentSort=function(b){ht=b},this.getClearColor=function(b){return b.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(b=!0,N=!0,k=!0){let H=0;if(b){let z=!1;if(R!==null){const it=R.texture.format;z=it===ll||it===cl||it===ol}if(z){const it=R.texture.type,ft=it===ai||it===ji||it===Rr||it===Fs||it===sl||it===rl,Et=Ut.getClearColor(),wt=Ut.getClearAlpha(),Ot=Et.r,Ht=Et.g,bt=Et.b;ft?(g[0]=Ot,g[1]=Ht,g[2]=bt,g[3]=wt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Ot,x[1]=Ht,x[2]=bt,x[3]=wt,D.clearBufferiv(D.COLOR,0,x))}else H|=D.COLOR_BUFFER_BIT}N&&(H|=D.DEPTH_BUFFER_BIT),k&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),_t.dispose(),ee.dispose(),Lt.dispose(),E.dispose(),O.dispose(),K.dispose(),xe.dispose(),U.dispose(),Tt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ol),W.removeEventListener("sessionend",Bl),Di.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const b=Ft.autoReset,N=xt.enabled,k=xt.autoUpdate,H=xt.needsUpdate,z=xt.type;ct(),Ft.autoReset=b,xt.enabled=N,xt.autoUpdate=k,xt.needsUpdate=H,xt.type=z}function ut(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function kt(b){const N=b.target;N.removeEventListener("dispose",kt),Ie(N)}function Ie(b){Ke(b),Lt.remove(b)}function Ke(b){const N=Lt.get(b).programs;N!==void 0&&(N.forEach(function(k){Tt.releaseProgram(k)}),b.isShaderMaterial&&Tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,k,H,z,it){N===null&&(N=$t);const ft=z.isMesh&&z.matrixWorld.determinant()<0,Et=Md(b,N,k,H,z);yt.setMaterial(H,ft);let wt=k.index,Ot=1;if(H.wireframe===!0){if(wt=Q.getWireframeAttribute(k),wt===void 0)return;Ot=2}const Ht=k.drawRange,bt=k.attributes.position;let ie=Ht.start*Ot,ve=(Ht.start+Ht.count)*Ot;it!==null&&(ie=Math.max(ie,it.start*Ot),ve=Math.min(ve,(it.start+it.count)*Ot)),wt!==null?(ie=Math.max(ie,0),ve=Math.min(ve,wt.count)):bt!=null&&(ie=Math.max(ie,0),ve=Math.min(ve,bt.count));const Ee=ve-ie;if(Ee<0||Ee===1/0)return;xe.setup(z,H,Et,k,wt);let en,oe=vt;if(wt!==null&&(en=Z.get(wt),oe=Jt,oe.setIndex(en)),z.isMesh)H.wireframe===!0?(yt.setLineWidth(H.wireframeLinewidth*Kt()),oe.setMode(D.LINES)):oe.setMode(D.TRIANGLES);else if(z.isLine){let At=H.linewidth;At===void 0&&(At=1),yt.setLineWidth(At*Kt()),z.isLineSegments?oe.setMode(D.LINES):z.isLineLoop?oe.setMode(D.LINE_LOOP):oe.setMode(D.LINE_STRIP)}else z.isPoints?oe.setMode(D.POINTS):z.isSprite&&oe.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)oe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const At=z._multiDrawStarts,Xn=z._multiDrawCounts,ce=z._multiDrawCount,wn=wt?Z.get(wt).bytesPerElement:1,ns=Lt.get(H).currentProgram.getUniforms();for(let sn=0;sn<ce;sn++)ns.setValue(D,"_gl_DrawID",sn),oe.render(At[sn]/wn,Xn[sn])}else if(z.isInstancedMesh)oe.renderInstances(ie,Ee,z.count);else if(k.isInstancedBufferGeometry){const At=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Xn=Math.min(k.instanceCount,At);oe.renderInstances(ie,Ee,Xn)}else oe.render(ie,Ee)};function fe(b,N,k){b.transparent===!0&&b.side===Xe&&b.forceSinglePass===!1?(b.side=Ye,b.needsUpdate=!0,Yr(b,N,k),b.side=Ri,b.needsUpdate=!0,Yr(b,N,k),b.side=Xe):Yr(b,N,k)}this.compile=function(b,N,k=null){k===null&&(k=b),p=ee.get(k),p.init(N),M.push(p),k.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),b!==k&&b.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const H=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const it=z.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){const Et=it[ft];fe(Et,k,z),H.add(Et)}else fe(it,k,z),H.add(it)}),M.pop(),p=null,H},this.compileAsync=function(b,N,k=null){const H=this.compile(b,N,k);return new Promise(z=>{function it(){if(H.forEach(function(ft){Lt.get(ft).currentProgram.isReady()&&H.delete(ft)}),H.size===0){z(b);return}setTimeout(it,10)}Dt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let En=null;function Wn(b){En&&En(b)}function Ol(){Di.stop()}function Bl(){Di.start()}const Di=new af;Di.setAnimationLoop(Wn),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(b){En=b,W.setAnimationLoop(b),b===null?Di.stop():Di.start()},W.addEventListener("sessionstart",Ol),W.addEventListener("sessionend",Bl),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,N,R),p=ee.get(b,M.length),p.init(N),M.push(p),rt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(rt),mt=this.localClippingEnabled,et=nt.init(this.clippingPlanes,mt),m=_t.get(b,v.length),m.init(),v.push(m),W.enabled===!0&&W.isPresenting===!0){const it=_.xr.getDepthSensingMesh();it!==null&&co(it,N,-1/0,_.sortObjects)}co(b,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(st,ht),It=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,It&&Ut.addToRenderList(m,b),this.info.render.frame++,et===!0&&nt.beginShadows();const k=p.state.shadowsArray;xt.render(k,b,N),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,z=m.transmissive;if(p.setupLights(),N.isArrayCamera){const it=N.cameras;if(z.length>0)for(let ft=0,Et=it.length;ft<Et;ft++){const wt=it[ft];Hl(H,z,b,wt)}It&&Ut.render(b);for(let ft=0,Et=it.length;ft<Et;ft++){const wt=it[ft];kl(m,b,wt,wt.viewport)}}else z.length>0&&Hl(H,z,b,N),It&&Ut.render(b),kl(m,b,N);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(_,b,N),xe.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],et===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function co(b,N,k,H){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||$.intersectsSprite(b)){H&&Rt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(rt);const ft=K.update(b),Et=b.material;Et.visible&&m.push(b,ft,Et,k,Rt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||$.intersectsObject(b))){const ft=K.update(b),Et=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Rt.copy(b.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Rt.copy(ft.boundingSphere.center)),Rt.applyMatrix4(b.matrixWorld).applyMatrix4(rt)),Array.isArray(Et)){const wt=ft.groups;for(let Ot=0,Ht=wt.length;Ot<Ht;Ot++){const bt=wt[Ot],ie=Et[bt.materialIndex];ie&&ie.visible&&m.push(b,ft,ie,k,Rt.z,bt)}}else Et.visible&&m.push(b,ft,Et,k,Rt.z,null)}}const it=b.children;for(let ft=0,Et=it.length;ft<Et;ft++)co(it[ft],N,k,H)}function kl(b,N,k,H){const z=b.opaque,it=b.transmissive,ft=b.transparent;p.setupLightsView(k),et===!0&&nt.setGlobalState(_.clippingPlanes,k),H&&yt.viewport(L.copy(H)),z.length>0&&qr(z,N,k),it.length>0&&qr(it,N,k),ft.length>0&&qr(ft,N,k),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Hl(b,N,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Qi(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?Br:ai,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const it=p.state.transmissionRenderTarget[H.id],ft=H.viewport||L;it.setSize(ft.z,ft.w);const Et=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(q),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),It&&Ut.render(k);const wt=_.toneMapping;_.toneMapping=Ti;const Ot=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),et===!0&&nt.setGlobalState(_.clippingPlanes,H),qr(b,k,H),C.updateMultisampleRenderTarget(it),C.updateRenderTargetMipmap(it),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let bt=0,ie=N.length;bt<ie;bt++){const ve=N[bt],Ee=ve.object,en=ve.geometry,oe=ve.material,At=ve.group;if(oe.side===Xe&&Ee.layers.test(H.layers)){const Xn=oe.side;oe.side=Ye,oe.needsUpdate=!0,Vl(Ee,k,H,en,oe,At),oe.side=Xn,oe.needsUpdate=!0,Ht=!0}}Ht===!0&&(C.updateMultisampleRenderTarget(it),C.updateRenderTargetMipmap(it))}_.setRenderTarget(Et),_.setClearColor(q,Y),Ot!==void 0&&(H.viewport=Ot),_.toneMapping=wt}function qr(b,N,k){const H=N.isScene===!0?N.overrideMaterial:null;for(let z=0,it=b.length;z<it;z++){const ft=b[z],Et=ft.object,wt=ft.geometry,Ot=H===null?ft.material:H,Ht=ft.group;Et.layers.test(k.layers)&&Vl(Et,N,k,wt,Ot,Ht)}}function Vl(b,N,k,H,z,it){b.onBeforeRender(_,N,k,H,z,it),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(_,N,k,H,b,it),z.transparent===!0&&z.side===Xe&&z.forceSinglePass===!1?(z.side=Ye,z.needsUpdate=!0,_.renderBufferDirect(k,N,H,z,b,it),z.side=Ri,z.needsUpdate=!0,_.renderBufferDirect(k,N,H,z,b,it),z.side=Xe):_.renderBufferDirect(k,N,H,z,b,it),b.onAfterRender(_,N,k,H,z,it)}function Yr(b,N,k){N.isScene!==!0&&(N=$t);const H=Lt.get(b),z=p.state.lights,it=p.state.shadowsArray,ft=z.state.version,Et=Tt.getParameters(b,z.state,it,N,k),wt=Tt.getProgramCacheKey(Et);let Ot=H.programs;H.environment=b.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(b.isMeshStandardMaterial?O:E).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ot===void 0&&(b.addEventListener("dispose",kt),Ot=new Map,H.programs=Ot);let Ht=Ot.get(wt);if(Ht!==void 0){if(H.currentProgram===Ht&&H.lightsStateVersion===ft)return Wl(b,Et),Ht}else Et.uniforms=Tt.getUniforms(b),b.onBeforeCompile(Et,_),Ht=Tt.acquireProgram(Et,wt),Ot.set(wt,Ht),H.uniforms=Et.uniforms;const bt=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(bt.clippingPlanes=nt.uniform),Wl(b,Et),H.needsLights=Sd(b),H.lightsStateVersion=ft,H.needsLights&&(bt.ambientLightColor.value=z.state.ambient,bt.lightProbe.value=z.state.probe,bt.directionalLights.value=z.state.directional,bt.directionalLightShadows.value=z.state.directionalShadow,bt.spotLights.value=z.state.spot,bt.spotLightShadows.value=z.state.spotShadow,bt.rectAreaLights.value=z.state.rectArea,bt.ltc_1.value=z.state.rectAreaLTC1,bt.ltc_2.value=z.state.rectAreaLTC2,bt.pointLights.value=z.state.point,bt.pointLightShadows.value=z.state.pointShadow,bt.hemisphereLights.value=z.state.hemi,bt.directionalShadowMap.value=z.state.directionalShadowMap,bt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,bt.spotShadowMap.value=z.state.spotShadowMap,bt.spotLightMatrix.value=z.state.spotLightMatrix,bt.spotLightMap.value=z.state.spotLightMap,bt.pointShadowMap.value=z.state.pointShadowMap,bt.pointShadowMatrix.value=z.state.pointShadowMatrix),H.currentProgram=Ht,H.uniformsList=null,Ht}function Gl(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=Ca.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Wl(b,N){const k=Lt.get(b);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function Md(b,N,k,H,z){N.isScene!==!0&&(N=$t),C.resetTextureUnits();const it=N.fog,ft=H.isMeshStandardMaterial?N.environment:null,Et=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xs,wt=(H.isMeshStandardMaterial?O:E).get(H.envMap||ft),Ot=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ht=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),bt=!!k.morphAttributes.position,ie=!!k.morphAttributes.normal,ve=!!k.morphAttributes.color;let Ee=Ti;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ee=_.toneMapping);const en=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,oe=en!==void 0?en.length:0,At=Lt.get(H),Xn=p.state.lights;if(et===!0&&(mt===!0||b!==y)){const dn=b===y&&H.id===S;nt.setState(H,b,dn)}let ce=!1;H.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Xn.state.version||At.outputColorSpace!==Et||z.isBatchedMesh&&At.batching===!1||!z.isBatchedMesh&&At.batching===!0||z.isBatchedMesh&&At.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&At.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&At.instancing===!1||!z.isInstancedMesh&&At.instancing===!0||z.isSkinnedMesh&&At.skinning===!1||!z.isSkinnedMesh&&At.skinning===!0||z.isInstancedMesh&&At.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&At.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&At.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&At.instancingMorph===!1&&z.morphTexture!==null||At.envMap!==wt||H.fog===!0&&At.fog!==it||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==nt.numPlanes||At.numIntersection!==nt.numIntersection)||At.vertexAlphas!==Ot||At.vertexTangents!==Ht||At.morphTargets!==bt||At.morphNormals!==ie||At.morphColors!==ve||At.toneMapping!==Ee||At.morphTargetsCount!==oe)&&(ce=!0):(ce=!0,At.__version=H.version);let wn=At.currentProgram;ce===!0&&(wn=Yr(H,N,z));let ns=!1,sn=!1,er=!1;const we=wn.getUniforms(),Nn=At.uniforms;if(yt.useProgram(wn.program)&&(ns=!0,sn=!0,er=!0),H.id!==S&&(S=H.id,sn=!0),ns||y!==b){yt.buffers.depth.getReversed()?(V.copy(b.projectionMatrix),mp(V),gp(V),we.setValue(D,"projectionMatrix",V)):we.setValue(D,"projectionMatrix",b.projectionMatrix),we.setValue(D,"viewMatrix",b.matrixWorldInverse);const li=we.map.cameraPosition;li!==void 0&&li.setValue(D,gt.setFromMatrixPosition(b.matrixWorld)),zt.logarithmicDepthBuffer&&we.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&we.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,sn=!0,er=!0)}if(z.isSkinnedMesh){we.setOptional(D,z,"bindMatrix"),we.setOptional(D,z,"bindMatrixInverse");const dn=z.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),we.setValue(D,"boneTexture",dn.boneTexture,C))}z.isBatchedMesh&&(we.setOptional(D,z,"batchingTexture"),we.setValue(D,"batchingTexture",z._matricesTexture,C),we.setOptional(D,z,"batchingIdTexture"),we.setValue(D,"batchingIdTexture",z._indirectTexture,C),we.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&we.setValue(D,"batchingColorTexture",z._colorsTexture,C));const nr=k.morphAttributes;if((nr.position!==void 0||nr.normal!==void 0||nr.color!==void 0)&&Nt.update(z,k,wn),(sn||At.receiveShadow!==z.receiveShadow)&&(At.receiveShadow=z.receiveShadow,we.setValue(D,"receiveShadow",z.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Nn.envMap.value=wt,Nn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Nn.envMapIntensity.value=N.environmentIntensity),sn&&(we.setValue(D,"toneMappingExposure",_.toneMappingExposure),At.needsLights&&yd(Nn,er),it&&H.fog===!0&&lt.refreshFogUniforms(Nn,it),lt.refreshMaterialUniforms(Nn,H,G,j,p.state.transmissionRenderTarget[b.id]),Ca.upload(D,Gl(At),Nn,C)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ca.upload(D,Gl(At),Nn,C),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&we.setValue(D,"center",z.center),we.setValue(D,"modelViewMatrix",z.modelViewMatrix),we.setValue(D,"normalMatrix",z.normalMatrix),we.setValue(D,"modelMatrix",z.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const dn=H.uniformsGroups;for(let li=0,hi=dn.length;li<hi;li++){const Xl=dn[li];U.update(Xl,wn),U.bind(Xl,wn)}}return wn}function yd(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Sd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,N,k){Lt.get(b.texture).__webglTexture=N,Lt.get(b.depthTexture).__webglTexture=k;const H=Lt.get(b);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){const k=Lt.get(b);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,k=0){R=b,w=N,A=k;let H=!0,z=null,it=!1,ft=!1;if(b){const wt=Lt.get(b);if(wt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(wt.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(wt.__hasExternalTextures)C.rebindTextures(b,Lt.get(b.texture).__webglTexture,Lt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const bt=b.depthTexture;if(wt.__boundDepthTexture!==bt){if(bt!==null&&Lt.has(bt)&&(b.width!==bt.image.width||b.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}const Ot=b.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(ft=!0);const Ht=Lt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ht[N])?z=Ht[N][k]:z=Ht[N],it=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?z=Lt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ht)?z=Ht[k]:z=Ht,L.copy(b.viewport),B.copy(b.scissor),F=b.scissorTest}else L.copy(St).multiplyScalar(G).floor(),B.copy(Bt).multiplyScalar(G).floor(),F=se;if(yt.bindFramebuffer(D.FRAMEBUFFER,z)&&H&&yt.drawBuffers(b,z),yt.viewport(L),yt.scissor(B),yt.setScissorTest(F),it){const wt=Lt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,wt.__webglTexture,k)}else if(ft){const wt=Lt.get(b.texture),Ot=N||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.__webglTexture,k||0,Ot)}S=-1},this.readRenderTargetPixels=function(b,N,k,H,z,it,ft){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ft!==void 0&&(Et=Et[ft]),Et){yt.bindFramebuffer(D.FRAMEBUFFER,Et);try{const wt=b.texture,Ot=wt.format,Ht=wt.type;if(!zt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-H&&k>=0&&k<=b.height-z&&D.readPixels(N,k,H,z,Xt.convert(Ot),Xt.convert(Ht),it)}finally{const wt=R!==null?Lt.get(R).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(b,N,k,H,z,it,ft){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ft!==void 0&&(Et=Et[ft]),Et){const wt=b.texture,Ot=wt.format,Ht=wt.type;if(!zt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-H&&k>=0&&k<=b.height-z){yt.bindFramebuffer(D.FRAMEBUFFER,Et);const bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.bufferData(D.PIXEL_PACK_BUFFER,it.byteLength,D.STREAM_READ),D.readPixels(N,k,H,z,Xt.convert(Ot),Xt.convert(Ht),0);const ie=R!==null?Lt.get(R).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,ie);const ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await pp(D,ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,it),D.deleteBuffer(bt),D.deleteSync(ve),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,k=0){b.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);const H=Math.pow(2,-k),z=Math.floor(b.image.width*H),it=Math.floor(b.image.height*H),ft=N!==null?N.x:0,Et=N!==null?N.y:0;C.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,k,0,0,ft,Et,z,it),yt.unbindTexture()},this.copyTextureToTexture=function(b,N,k=null,H=null,z=0){b.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1],N=arguments[2],z=arguments[3]||0,k=null);let it,ft,Et,wt,Ot,Ht,bt,ie,ve;const Ee=b.isCompressedTexture?b.mipmaps[z]:b.image;k!==null?(it=k.max.x-k.min.x,ft=k.max.y-k.min.y,Et=k.isBox3?k.max.z-k.min.z:1,wt=k.min.x,Ot=k.min.y,Ht=k.isBox3?k.min.z:0):(it=Ee.width,ft=Ee.height,Et=Ee.depth||1,wt=0,Ot=0,Ht=0),H!==null?(bt=H.x,ie=H.y,ve=H.z):(bt=0,ie=0,ve=0);const en=Xt.convert(N.format),oe=Xt.convert(N.type);let At;N.isData3DTexture?(C.setTexture3D(N,0),At=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),At=D.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),At=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const Xn=D.getParameter(D.UNPACK_ROW_LENGTH),ce=D.getParameter(D.UNPACK_IMAGE_HEIGHT),wn=D.getParameter(D.UNPACK_SKIP_PIXELS),ns=D.getParameter(D.UNPACK_SKIP_ROWS),sn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ee.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ot),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ht);const er=b.isDataArrayTexture||b.isData3DTexture,we=N.isDataArrayTexture||N.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const Nn=Lt.get(b),nr=Lt.get(N),dn=Lt.get(Nn.__renderTarget),li=Lt.get(nr.__renderTarget);yt.bindFramebuffer(D.READ_FRAMEBUFFER,dn.__webglFramebuffer),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let hi=0;hi<Et;hi++)er&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(b).__webglTexture,z,Ht+hi),b.isDepthTexture?(we&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,z,ve+hi),D.blitFramebuffer(wt,Ot,it,ft,bt,ie,it,ft,D.DEPTH_BUFFER_BIT,D.NEAREST)):we?D.copyTexSubImage3D(At,z,bt,ie,ve+hi,wt,Ot,it,ft):D.copyTexSubImage2D(At,z,bt,ie,ve+hi,wt,Ot,it,ft);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else we?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(At,z,bt,ie,ve,it,ft,Et,en,oe,Ee.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(At,z,bt,ie,ve,it,ft,Et,en,Ee.data):D.texSubImage3D(At,z,bt,ie,ve,it,ft,Et,en,oe,Ee):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,z,bt,ie,it,ft,en,oe,Ee.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,z,bt,ie,Ee.width,Ee.height,en,Ee.data):D.texSubImage2D(D.TEXTURE_2D,z,bt,ie,it,ft,en,oe,Ee);D.pixelStorei(D.UNPACK_ROW_LENGTH,Xn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ce),D.pixelStorei(D.UNPACK_SKIP_PIXELS,wn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ns),D.pixelStorei(D.UNPACK_SKIP_IMAGES,sn),z===0&&N.generateMipmaps&&D.generateMipmap(At),yt.unbindTexture()},this.copyTextureToTexture3D=function(b,N,k=null,H=null,z=0){return b.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,b=arguments[2],N=arguments[3],z=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,k,H,z)},this.initRenderTarget=function(b){Lt.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),yt.unbindTexture()},this.resetState=function(){w=0,A=0,R=null,yt.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class fl{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=i}clone(){return new fl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ax extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bc,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qe=new P;class za{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new za(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class df extends $s{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let _s;const or=new P,xs=new P,vs=new P,Ms=new ot,cr=new ot,pf=new ue,ma=new P,lr=new P,ga=new P,Vh=new ot,ko=new ot,Gh=new ot;class Cx extends ye{constructor(t=new df){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new Oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Rx(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new za(i,3,0,!1)),_s.setAttribute("uv",new za(i,2,3,!1))}this.geometry=_s,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),pf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-vs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;_a(ma.set(-.5,-.5,0),vs,a,xs,s,r),_a(lr.set(.5,-.5,0),vs,a,xs,s,r),_a(ga.set(.5,.5,0),vs,a,xs,s,r),Vh.set(0,0),ko.set(1,0),Gh.set(1,1);let o=t.ray.intersectTriangle(ma,lr,ga,!1,or);if(o===null&&(_a(lr.set(-.5,.5,0),vs,a,xs,s,r),ko.set(0,1),o=t.ray.intersectTriangle(ma,ga,lr,!1,or),o===null))return;const c=t.ray.origin.distanceTo(or);c<t.near||c>t.far||e.push({distance:c,point:or.clone(),uv:_n.getInterpolation(or,ma,lr,ga,Vh,ko,Gh,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function _a(n,t,e,i,s,r){Ms.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(cr.x=r*Ms.x-s*Ms.y,cr.y=s*Ms.x+r*Ms.y):cr.copy(Ms),n.copy(t),n.x+=cr.x,n.y+=cr.y,n.applyMatrix4(pf)}class Px extends $e{constructor(t=null,e=1,i=1,s,r,a,o,c,l=hn,h=hn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wh extends Mn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ys=new ue,Xh=new ue,xa=[],qh=new Ii,Lx=new ue,hr=new tt,ur=new kr;class Yh extends tt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Lx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),qh.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(qh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),ur.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(i),t.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),Xh.multiplyMatrices(i,ys),hr.matrixWorld=Xh,hr.raycast(t,xa);for(let a=0,o=xa.length;a<o;a++){const c=xa[a];c.instanceId=r,c.object=this,e.push(c)}xa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Px(new Float32Array(s*this.count),s,this.count,al,kn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ci extends $e{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ot:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new P,s=[],r=[],a=[],o=new P,c=new ue;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class dl extends Gn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ot){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ix extends dl{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function pl(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const va=new P,Ho=new pl,Vo=new pl,Go=new pl;class Dx extends Gn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(va.subVectors(s[0],s[1]).add(s[0]),l=va);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ho.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Vo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Go.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ho.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Vo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Go.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Ho.calc(c),Vo.calc(c),Go.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $h(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function Ux(n,t){const e=1-n;return e*e*t}function Nx(n,t){return 2*(1-n)*n*t}function zx(n,t){return n*n*t}function xr(n,t,e,i){return Ux(n,t)+Nx(n,e)+zx(n,i)}function Fx(n,t){const e=1-n;return e*e*e*t}function Ox(n,t){const e=1-n;return 3*e*e*n*t}function Bx(n,t){return 3*(1-n)*n*n*t}function kx(n,t){return n*n*n*t}function vr(n,t,e,i,s){return Fx(n,t)+Ox(n,e)+Bx(n,i)+kx(n,s)}class mf extends Gn{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(vr(t,s.x,r.x,a.x,o.x),vr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hx extends Gn{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(vr(t,s.x,r.x,a.x,o.x),vr(t,s.y,r.y,a.y,o.y),vr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gf extends Gn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vx extends Gn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _f extends Gn{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(xr(t,s.x,r.x,a.x),xr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gx extends Gn{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(xr(t,s.x,r.x,a.x),xr(t,s.y,r.y,a.y),xr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xf extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set($h(o,c.x,l.x,h.x,u.x),$h(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var Kh=Object.freeze({__proto__:null,ArcCurve:Ix,CatmullRomCurve3:Dx,CubicBezierCurve:mf,CubicBezierCurve3:Hx,EllipseCurve:dl,LineCurve:gf,LineCurve3:Vx,QuadraticBezierCurve:_f,QuadraticBezierCurve3:Gx,SplineCurve:xf});class Wx extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kh[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Kh[s.type]().fromJSON(s))}return this}}class Xx extends Wx{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new gf(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new _f(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new mf(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new xf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){const l=new dl(t,e,i,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Hr extends Oe{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=qe(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new P,f=new ot,d=new P,g=new P,x=new P;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){const M=i+v*h*s,_=Math.sin(M),T=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*T,a.push(u.x,u.y,u.z),f.x=v/e,f.y=w/(t.length-1),o.push(f.x,f.y);const A=c[3*w+0]*_,R=c[3*w+1],S=c[3*w+0]*T;l.push(A,R,S)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const _=M+v*t.length,T=_,w=_+t.length,A=_+t.length+1,R=_+1;r.push(T,w,R),r.push(A,R,w)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hr(t.points,t.segments,t.phiStart,t.phiLength)}}class Pr extends Hr{constructor(t=1,e=1,i=4,s=8){const r=new Xx;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new Pr(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ja extends Oe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new P,h=new ot;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class de extends Oe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=i/2;let p=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function v(){const _=new P,T=new P;let w=0;const A=(e-t)/i;for(let R=0;R<=r;R++){const S=[],y=R/r,L=y*(e-t)+t;for(let B=0;B<=s;B++){const F=B/s,q=F*c+o,Y=Math.sin(q),X=Math.cos(q);T.x=L*Y,T.y=-y*i+m,T.z=L*X,u.push(T.x,T.y,T.z),_.set(Y,A,X).normalize(),f.push(_.x,_.y,_.z),d.push(F,1-y),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const y=x[S][R],L=x[S+1][R],B=x[S+1][R+1],F=x[S][R+1];(t>0||S!==0)&&(h.push(y,L,F),w+=3),(e>0||S!==r-1)&&(h.push(L,B,F),w+=3)}l.addGroup(p,w,0),p+=w}function M(_){const T=g,w=new ot,A=new P;let R=0;const S=_===!0?t:e,y=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const L=g;for(let B=0;B<=s;B++){const q=B/s*c+o,Y=Math.cos(q),X=Math.sin(q);A.x=S*X,A.y=m*y,A.z=S*Y,u.push(A.x,A.y,A.z),f.push(0,y,0),w.x=Y*.5+.5,w.y=X*.5*y+.5,d.push(w.x,w.y),g++}for(let B=0;B<s;B++){const F=T+B,q=L+B;_===!0?h.push(q,q+1,F):h.push(q+1,q,F),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vr extends de{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Vr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ja extends Oe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new P,_=new P,T=new P;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],_),d(e[w+2],T),c(M,_,T,v)}function c(v,M,_,T){const w=T+1,A=[];for(let R=0;R<=w;R++){A[R]=[];const S=v.clone().lerp(_,R/w),y=M.clone().lerp(_,R/w),L=w-R;for(let B=0;B<=L;B++)B===0&&R===w?A[R][B]=S:A[R][B]=S.clone().lerp(y,B/L)}for(let R=0;R<w;R++)for(let S=0;S<2*(w-R)-1;S++){const y=Math.floor(S/2);S%2===0?(f(A[R][y+1]),f(A[R+1][y]),f(A[R][y])):(f(A[R][y+1]),f(A[R+1][y+1]),f(A[R+1][y]))}}function l(v){const M=new P;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const v=new P;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const _=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;a.push(_,1-T)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const M=a[v+0],_=a[v+2],T=a[v+4],w=Math.max(M,_,T),A=Math.min(M,_,T);w>.9&&A<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const v=new P,M=new P,_=new P,T=new P,w=new ot,A=new ot,R=new ot;for(let S=0,y=0;S<r.length;S+=9,y+=6){v.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),w.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),R.set(a[y+4],a[y+5]),T.copy(v).add(M).add(_).divideScalar(3);const L=m(T);x(w,y+0,v,L),x(A,y+2,M,L),x(R,y+4,_,L)}}function x(v,M,_,T){T<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ja(t.vertices,t.indices,t.radius,t.details)}}class ml extends ja{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ml(t.radius,t.detail)}}class gl extends ja{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gl(t.radius,t.detail)}}class Zs extends Oe{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new P,g=new ot;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){const p=r+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){const m=x*(i+1);for(let p=0;p<i;p++){const v=p+m,M=v,_=v+i+1,T=v+i+2,w=v+1;o.push(M,_,w),o.push(_,T,w)}}this.setIndex(o),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ge extends Oe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new P,f=new P,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const v=[],M=p/i;let _=0;p===0&&a===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const w=T/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-M),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){const M=h[p][v+1],_=h[p][v],T=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&d.push(M,_,w),(p!==i-1||c<Math.PI)&&d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class yn extends Oe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const x=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;a.push(x,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ae extends $s{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Zh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class qx{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const Yx=new qx;class _l{constructor(t){this.manager=t!==void 0?t:Yx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}_l.DEFAULT_MATERIAL_NAME="__DEFAULT";class $x extends _l{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Zh.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Cr("img");function c(){h(),Zh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class vf extends _l{constructor(t){super(t)}load(t,e,i,s){const r=new $e,a=new $x(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class xl extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Kx extends xl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wo=new ue,Jh=new P,jh=new P;class Mf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jh),jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jh),e.updateMatrixWorld(),Wo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Qh=new ue,fr=new P,Xo=new P;class Zx extends Mf{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),fr.setFromMatrixPosition(t.matrixWorld),i.position.copy(fr),Xo.copy(i.position),Xo.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Xo),i.updateMatrixWorld(),s.makeTranslation(-fr.x,-fr.y,-fr.z),Qh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh)}}class Jx extends xl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class jx extends Mf{constructor(){super(new of(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qx extends xl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new jx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nl);let Ss=null;function tv(){if(!Ss){const n=document.createElement("input");n.type="checkbox",n.setAttribute("switch",""),n.id="hapticSw",Ss=document.createElement("label"),Ss.htmlFor="hapticSw";for(const t of[n,Ss])t.style.cssText="position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0;pointer-events:none";document.body.append(n,Ss)}Ss.click()}function vl(n){if(typeof navigator.vibrate=="function"){navigator.vibrate(n);return}let t=0;n.forEach((e,i)=>{if(i%2===0)for(let s=0;s<e;s+=45)setTimeout(tv,t+s);t+=e})}function ks(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Sn(n,t,e){const i=Math.floor(t),s=Math.floor(e);return i<0||s<0||i>=n.w||s>=n.h?!0:n.cells[s*n.w+i]===1}function Qa(n,t,e){if(!n.kind)return Sn(n,t,e);const i=Math.floor(t),s=Math.floor(e);return i<0||s<0||i>=n.w||s>=n.h?!0:n.kind[s*n.w+i]===3}function Pi(n,t,e,i=.2){const s=e.x-t.x,r=e.z-t.z,a=Math.ceil(Math.hypot(s,r)/i);for(let o=1;o<a;o++)if(Qa(n,t.x+s*o/a,t.z+r*o/a))return!1;return!0}function yf(n,t,e,i=.2){const s=e.x-t.x,r=e.z-t.z,a=Math.ceil(Math.hypot(s,r)/i);for(let o=1;o<a;o++)if(Sn(n,t.x+s*o/a,t.z+r*o/a))return!1;return!0}function Li(n,t,e){for(let i=0;i<2;i++)for(let s=Math.floor(t.z-e);s<=Math.floor(t.z+e);s++)for(let r=Math.floor(t.x-e);r<=Math.floor(t.x+e);r++){if(!Sn(n,r+.5,s+.5))continue;const a=Math.max(r,Math.min(t.x,r+1)),o=Math.max(s,Math.min(t.z,s+1)),c=t.x-a,l=t.z-o,h=Math.hypot(c,l);h<e&&h>1e-6&&(t.x+=c/h*(e-h),t.z+=l/h*(e-h))}}const ev=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];class nv{constructor(t){Pt(this,"clear");Pt(this,"prev");Pt(this,"stamp");Pt(this,"queue");Pt(this,"gen",0);this.m=t;const{w:e,h:i,cells:s}=t;this.clear=new Uint8Array(e*i);for(let r=1;r<i-1;r++)for(let a=1;a<e-1;a++){let o=1;for(let c=-1;c<=1&&o;c++)for(let l=-1;l<=1;l++)if((!t.kind||!l||!c)&&s[(r+c)*e+a+l]){o=0;break}this.clear[r*e+a]=o}this.prev=new Int32Array(e*i),this.stamp=new Uint32Array(e*i),this.queue=new Int32Array(e*i)}nearest(t){const{w:e,h:i}=this.m,s=Math.floor(t.x),r=Math.floor(t.z);for(let a=0;a<6;a++)for(let o=-a;o<=a;o++)for(let c=-a;c<=a;c++){const l=s+c,h=r+o;if(l>=0&&h>=0&&l<e&&h<i&&this.clear[h*e+l])return h*e+l}return-1}path(t,e){const{w:i}=this.m,s=this.nearest(t),r=this.nearest(e);if(s<0||r<0)return[];const{prev:a,stamp:o,queue:c}=this,l=++this.gen;a[s]=s,o[s]=l,c[0]=s;let h=1;for(let f=0;f<h&&o[r]!==l;f++){const d=c[f],g=d%i,x=Math.floor(d/i);for(const[m,p]of ev){const v=(x+p)*i+g+m;!this.clear[v]||o[v]===l||m&&p&&(!this.clear[x*i+g+m]||!this.clear[(x+p)*i+g])||(a[v]=d,o[v]=l,c[h++]=v)}}if(o[r]!==l)return[];const u=[];for(let f=r;f!==s;f=a[f])u.push({x:f%i+.5,z:Math.floor(f/i)+.5});return u.reverse(),u.push({...e}),u}}const Sf=0,Ef=1,wf=2,Lr=3,iv=20,Fn={x:177,z:151},Mi=17,sv=Mi+3,rv=[[-8,-3],[-8,2],[7,-3],[7,2],[-2,-2],[-1,-2],[0,-2],[1,-2]];let bf=null;async function av(n="stages/town.png"){const t=new Image;t.src=n,await t.decode();const e=document.createElement("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(t,0,0);const s=i.getImageData(0,0,e.width,e.height).data,r=new Uint8Array(e.width*e.height);for(let a=0;a<r.length;a++)r[a]=Math.min(3,Math.round(s[a*4]/80));for(let a=Fn.z-21;a<=Fn.z+12;a++)for(let o=Fn.x-21;o<=Fn.x+21;o++)Math.hypot(o+.5-Fn.x,a+.5-Fn.z)<21&&r[a*e.width+o]===Lr&&(r[a*e.width+o]=wf);bf={w:e.width,h:e.height,kind:r}}function ov(n){const{w:t,h:e,kind:i}=bf,s=new Uint8Array(t*e);for(let M=0;M<s.length;M++)s[M]=i[M]===Lr?1:0;for(const[M,_]of rv)s[(Fn.z+_)*t+Fn.x+M]=1;const r=M=>{const _=M%t,T=Math.floor(M/t);if(_<2||T<2||_>=t-2||T>=e-2)return!1;for(let w=-1;w<=1;w++)for(let A=-1;A<=1;A++)if(s[M+w*t+A]||i[M+w*t+A]===Sf)return!1;return!0},a=M=>{const _=new Int32Array(t*e).fill(-1);_[M]=0;const T=new Int32Array(t*e);let w=0,A=0;for(T[A++]=M;w<A;){const R=T[w++],S=R%t;for(const y of[R+1,R-1,R+t,R-t])y<0||y>=t*e||s[y]||_[y]>=0||y===R+1&&S===t-1||y===R-1&&S===0||(_[y]=_[R]+1,T[A++]=y)}return _},o=ks(n),c=Math.floor(e/2)*t+Math.floor(t/2);let l=-1;for(let M=0;M<t*e&&l<0;M++){const _=(c+M*7919)%(t*e);r(_)&&(l=_)}let h=a(l),u=0;for(const M of h)M>=0&&u++;if(u<t*e/4){let M=-1;for(let _=0;_<40;_++){const T=Math.floor(o()*t*e);if(!r(T))continue;const w=a(T);let A=0;for(const R of w)R>=0&&A++;A>M&&(M=A,h=w)}}const f=[];for(let M=0;M<t*e;M++)h[M]>=0&&r(M)&&f.push(M);const d=M=>({x:M%t+.5,z:Math.floor(M/t)+.5}),g=f[Math.floor(o()*f.length)],x=a(g),m=f.filter(M=>x[M]>=0).sort((M,_)=>x[_]-x[M]),p=m[Math.floor(o()*Math.max(1,Math.floor(m.length*.15)))],v=[];for(let M=5;M<e;M+=10)for(let _=5;_<t;_+=10){let T=-1;for(let w=0;w<9&&T<0;w++){const A=(M+Math.floor(o()*7)-3)*t+_+Math.floor(o()*7)-3;A>=0&&A<t*e&&x[A]>=0&&r(A)&&(T=A)}T>=0&&v.push({p:d(T),depth:Math.round(x[T]/9)})}return{w:t,h:e,cells:s,start:d(g),goal:d(p),spots:v,kind:i,vision:iv}}function tu(n,t){return n.map(e=>Math.max(0,Math.min(255,e*t)))}function cv(n){const{w:t,h:e,kind:i}=n,s=document.createElement("canvas");s.width=t,s.height=e;const r=s.getContext("2d"),a=r.createImageData(t,e),o=[[52,128,178],[118,178,82],[226,190,166],[180,170,160]];for(let d=0;d<t*e;d++){const g=o[i[d]];a.data.set([g[0],g[1],g[2],255],d*4)}r.putImageData(a,0,0);const c=4,l=document.createElement("canvas");l.width=t*c,l.height=e*c;const h=l.getContext("2d");h.imageSmoothingEnabled=!0,h.drawImage(s,0,0,t*c,e*c);const u=ks(7);for(let d=0;d<t*e*1.5;d++){const g=u()*t,x=u()*e,m=i[Math.floor(x)*t+Math.floor(g)];if(m===Ef)h.fillStyle=`rgba(${u()<.5?"70,130,50":"160,210,110"},0.35)`;else if(m===wf)h.fillStyle=`rgba(${u()<.5?"190,150,130":"245,215,195"},0.4)`;else if(m===Sf)h.fillStyle="rgba(170,220,255,0.25)";else continue;h.fillRect(g*c,x*c,1+u()*2,1+u()*2)}const f=new ci(l);return f.colorSpace=De,f.anisotropy=8,f}function lv(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,64,64),t.fillStyle="#e4ddd4",t.fillRect(0,58,64,6),t.fillStyle="#5b6470",t.fillRect(14,16,14,26),t.fillRect(38,16,14,26),t.fillStyle="#9fb3c4",t.fillRect(16,18,10,10),t.fillRect(40,18,10,10);const e=new ci(n);return e.wrapS=e.wrapT=Ar,e.colorSpace=De,e.anisotropy=4,e}const Pa=[{at:{x:165,z:50},walls:[[178,86,64],[160,78,58],[196,110,80]],roofs:[[196,98,56],[150,62,48]]},{at:{x:85,z:140},walls:[[245,245,240],[236,226,208],[226,222,214]],roofs:[[52,84,90],[40,70,76]]},{at:{x:270,z:60},walls:[[150,110,86],[205,182,150],[130,96,74]],roofs:[[96,98,104],[70,72,78]]},{at:{x:165,z:200},walls:[[200,224,236],[236,242,246],[176,206,224]],roofs:[[86,120,150],[120,130,140]]},{at:{x:90,z:285},walls:[[246,190,200],[250,226,150],[180,226,200]],roofs:[[214,90,96],[160,80,60]]},{at:{x:18,z:180},walls:[[250,226,150],[246,190,200],[236,226,208]],roofs:[[180,70,60],[90,100,110]]},{at:{x:240,z:285},walls:[[190,230,210],[244,236,214],[210,232,200]],roofs:[[70,130,110],[110,112,118]]}];function hv(n){const{w:t,h:e,kind:i}=n,s=new Int32Array(t*e).fill(-1),r=[];for(let v=0;v<t*e;v++){if(i[v]!==Lr||s[v]>=0)continue;const M=r.length,_=[v];s[v]=M;let T=0,w=0;for(let A=0;A<_.length;A++){const R=_[A],S=R%t;T+=S,w+=Math.floor(R/t);for(const y of[S<t-1?R+1:-1,S>0?R-1:-1,R+t,R-t])y>=0&&y<t*e&&i[y]===Lr&&s[y]<0&&(s[y]=M,_.push(y))}r.push({n:_.length,cx:T/_.length,cz:w/_.length})}const a=ks(99),o=r.map(v=>{const M=Pa.reduce((_,T)=>Math.hypot(T.at.x-v.cx,T.at.z-v.cz)<Math.hypot(_.at.x-v.cx,_.at.z-v.cz)?T:_);return{h:Math.min(18,5+a()*5+Math.sqrt(v.n)*.25),wall:M.walls[Math.floor(a()*M.walls.length)],roof:M.roofs[Math.floor(a()*M.roofs.length)]}}),c=v=>v<0?0:o[v].h,l=[],h=[],u=[],f=[],d=[],g=(v,M,_,T,w,A)=>{for(const R of[0,1,2,0,2,3])v.push(...T[R]),M.push(_[0]/255,_[1]/255,_[2]/255),w&&A.push(...w[R])};for(let v=0;v<e;v++)for(let M=0;M<t;M++){const _=s[v*t+M];if(_<0)continue;const T=o[_].h,w=tu(o[_].roof,.92+(M*7+v*13)%5*.03);g(f,d,w,[[M,T,v],[M,T,v+1],[M+1,T,v+1],[M+1,T,v]]);const A=[[1,0,[[M+1,0,v+1],[M+1,0,v],[M+1,1,v],[M+1,1,v+1]],v],[-1,0,[[M,0,v],[M,0,v+1],[M,1,v+1],[M,1,v]],v],[0,1,[[M,0,v+1],[M+1,0,v+1],[M+1,1,v+1],[M,1,v+1]],M],[0,-1,[[M+1,0,v],[M,0,v],[M,1,v],[M+1,1,v]],M]];for(const[R,S,y,L]of A){const B=M+R,F=v+S,q=B<0||F<0||B>=t||F>=e?-1:s[F*t+B];if(q===_)continue;const Y=c(q);if(Y>=T)continue;const X=y.map(st=>[st[0],st[1]?T:Y,st[2]]),j=tu(o[_].wall,R?.86:1),G=[L/3,(L+1)/3];g(l,h,j,X,[[G[0],Y/3],[G[1],Y/3],[G[1],T/3],[G[0],T/3]],u)}}const x=new le,m=new Oe;m.setAttribute("position",new te(l,3)),m.setAttribute("color",new te(h,3)),m.setAttribute("uv",new te(u,2)),m.computeVertexNormals(),x.add(new tt(m,new ae({vertexColors:!0,map:lv(),roughness:.85})));const p=new Oe;return p.setAttribute("position",new te(f,3)),p.setAttribute("color",new te(d,3)),p.computeVertexNormals(),x.add(new tt(p,new ae({vertexColors:!0,roughness:.9}))),x}const uv=[{th:1.1,shape:0,lx:1.4,ly:1.2,h:[.03,.1],sat:.75,l:[.45,.55]},{th:1.15,shape:1,lx:1.1,ly:2.4,h:[.36,.4],sat:.45,l:[.18,.24]},{th:1.1,shape:0,lx:.8,ly:2.2,h:[.24,.28],sat:.5,l:[.26,.32]},{th:1.4,shape:0,lx:2.2,ly:.7,h:[.22,.26],sat:.55,l:[.34,.42]},{th:1.1,shape:0,lx:1.6,ly:1.1,h:[.92,.97],sat:.6,l:[.76,.82]},{th:1.8,shape:0,lx:2,ly:.5,h:[.18,.22],sat:.6,l:[.36,.42]},{th:1.1,shape:0,lx:1.3,ly:1.3,h:[.4,.45],sat:.45,l:[.3,.36]}],fv={th:1.1,shape:0,lx:1.4,ly:1.2,h:[.27,.33],sat:.5,l:[.25,.35]},Vc=10;let un=null;const Ir=new ue().makeScale(0,0,0),Ma=new ue,ya=new Ys,eu=new P,nu=new P,iu=new P,Sa=new P;function Ml(n){const{trees:t,trunk:e,leaves:i,hidden:s,leafHidden:r}=un,a=t[n],o=i[a.shape];if(a.gone){e.setMatrixAt(n,Ir),o.setMatrixAt(n,Ir);return}const c=a.s*(1-Math.min(1,Math.max(0,a.down-Vc)/.6));iu.set(Math.cos(a.dir),0,-Math.sin(a.dir));const l=Math.PI/2*a.fall*a.fall;ya.setFromAxisAngle(iu,l),Ma.compose(eu.set(a.p.x,0,a.p.z),ya,nu.set(c,c*a.th,c)),s.has(n)||e.setMatrixAt(n,Ma),Sa.set(0,(2.8*a.th+.8*a.ly)*c,0).applyQuaternion(ya),Ma.compose(eu.set(a.p.x+Sa.x,Math.max(a.lx*c*.9,Sa.y),a.p.z+Sa.z),ya,nu.set(a.lx*c,a.ly*c,a.lx*c)),r.has(n)||o.setMatrixAt(n,Ma)}function dv(n){const{w:t,h:e,kind:i}=n,s=ks(31),r=[],a=[];for(let f=1;f<e-1;f++)for(let d=1;d<t-1;d++){if(i[f*t+d]!==Ef||s()>.035)continue;const g=Pa.reduce((p,v,M)=>Math.hypot(v.at.x-d,v.at.z-f)<Math.hypot(Pa[p].at.x-d,Pa[p].at.z-f)?M:p,0),x=s()<.2?fv:uv[g],m=.85+s()*.3;r.push({p:{x:d+s(),z:f+s()},s:.85+s()*.5,fall:0,dir:0,falling:!1,th:x.th*(.9+s()*.2),shape:x.shape,lx:x.lx*m,ly:x.ly*m,down:0,gone:!1}),a.push(new Yt().setHSL(x.h[0]+s()*(x.h[1]-x.h[0]),x.sat,x.l[0]+s()*(x.l[1]-x.l[0])))}const o=new de(.12,.18,2.8,6);o.translate(0,1.4,0);const c=new ae({color:16777215,roughness:.9,flatShading:!0}),l=new Yh(o,new ae({color:7031342,roughness:1}),r.length),h=[new gl(1,1),new Vr(1,2,7)].map(f=>new Yh(f,c,r.length));un={trees:r,trunk:l,leaves:h,hidden:new Set,leafHidden:new Set},r.forEach((f,d)=>{for(const g of h)g.setMatrixAt(d,Ir),g.setColorAt(d,a[d]);Ml(d)});const u=new le;return u.add(l,...h),u}function Tf(){un.trunk.instanceMatrix.needsUpdate=!0;for(const n of un.leaves)n.instanceMatrix.needsUpdate=!0}function pv(n,t){if(!un)return;const{trees:e,trunk:i,leaves:s,hidden:r,leafHidden:a}=un,o=t?t.x-n.x:0,c=t?t.z-n.z:0,l=o*o+c*c;let h=!1;for(let u=0;u<e.length;u++){const f=e[u];if(f.gone)continue;let d=!1,g=!1;if(f.fall===0&&(Math.abs(f.p.x-n.x)<2.5&&Math.abs(f.p.z-n.z)<2.5&&(d=!0),t&&l>0)){const x=Math.max(0,Math.min(1,((f.p.x-n.x)*o+(f.p.z-n.z)*c)/l));Math.hypot(n.x+o*x-f.p.x,n.z+c*x-f.p.z)<1.5+f.lx*f.s&&(d=g=!0)}d===r.has(u)&&g===a.has(u)||(d?r.add(u):r.delete(u),g?a.add(u):a.delete(u),d&&i.setMatrixAt(u,Ir),g&&s[f.shape].setMatrixAt(u,Ir),Ml(u),h=!0)}h&&Tf()}function to(n,t,e){if(!un)return 0;let i=0;for(const s of un.trees)s.falling||Math.abs(s.p.x-n.x)>t||Math.abs(s.p.z-n.z)>t||Math.hypot(s.p.x-n.x,s.p.z-n.z)>t||e&&!e(s.p.x,s.p.z)||(s.falling=!0,s.dir=Math.atan2(s.p.x-n.x,s.p.z-n.z),i++);return i}function mv(n){if(!un)return;let t=!1;un.trees.forEach((e,i)=>{if(!(!e.falling||e.gone)){if(e.fall<1)e.fall=Math.min(1,e.fall+n/.7);else{if(e.down+=n,e.down<Vc)return;e.down>Vc+.6&&(e.gone=!0)}Ml(i),t=!0}}),t&&Tf()}function gv(n){const t=new le,e=new tt(new Ne(n.w,n.h),new ae({map:cv(n),roughness:.95}));e.rotation.x=-Math.PI/2,e.position.set(n.w/2,0,n.h/2),t.add(e);const i=new tt(new Ne(1200,1200),new ae({color:7317847,roughness:1}));return i.rotation.x=-Math.PI/2,i.position.set(n.w/2,-.02,n.h/2),t.add(i),t.add(hv(n)),t.add(dv(n)),t.add(_v()),t}let mr=null;function _v(){const n=new le;n.position.set(Fn.x,0,Fn.z);const t=new ae({color:16053494,roughness:.5,metalness:.3}),e=new ae({color:14212579,roughness:.4,metalness:.5}),i=new P(0,sv,0);for(const[u,f]of[[-7.5,-2.5],[-7.5,2.5],[7.5,-2.5],[7.5,2.5]]){const d=new P(u,0,f),g=d.distanceTo(i),x=new tt(new de(.25,.4,g,8),t);x.position.copy(d).add(i).multiplyScalar(.5),x.quaternion.setFromUnitVectors(new P(0,1,0),i.clone().sub(d).normalize()),n.add(x)}const s=new tt(new Pe(4,2.6,1.6),new ae({color:16743096,roughness:.7}));s.position.set(-.5,1.3,-1.5),n.add(s);const r=new le;r.position.copy(i),n.add(r);const a=new tt(new de(.6,.6,3.4,16),e);a.rotation.x=Math.PI/2,r.add(a);for(const u of[-1.2,1.2]){const f=new tt(new yn(Mi,.22,8,96),t);f.position.z=u,r.add(f);const d=new tt(new yn(Mi*.55,.14,6,64),t);d.position.z=u,r.add(d)}const o=24,c=[16735631,16763210,6211839,8118395,12093951,16751434],l=[],h=new de(.9,.9,1.6,12);for(let u=0;u<o;u++){const f=u/o*Math.PI*2,d=new tt(new Pe(.12,Mi,.12),e);d.position.set(Math.cos(f)*Mi/2,Math.sin(f)*Mi/2,0),d.rotation.z=f-Math.PI/2,r.add(d);const g=new ye;g.position.set(Math.cos(f)*Mi,Math.sin(f)*Mi,0);const x=new tt(h,new ae({color:c[u%c.length],roughness:.5}));x.rotation.x=Math.PI/2,x.position.y=-1.1,g.add(x),r.add(g),l.push(g)}return mr={rot:r,gondolas:l},n}function xv(n){if(mr){mr.rot.rotation.z+=n*.06;for(const t of mr.gondolas)t.rotation.z=-mr.rot.rotation.z}}const vv=()=>(un==null?void 0:un.trees.map(n=>({x:n.p.x,z:n.p.z,fall:n.fall,gone:n.gone})))??[],Gr=1.3/.3,su=Gr*.6,Mv=1.3,yv=1.9,ru=1.5,xn=.35,Sv=3,yl=1100,Gc=.9,au=2,Ev=1,wv=12,bv=120*Math.PI/180,Tv=2,Av=12,Rv=2,Cv=1.5,Pv=5,Lv=40,qo=2,Iv=1/15,Dv=2.5,Uv=4,Nv=6.75,zv=1.5;function Fv(n){return{...n,label:`お怒り${n.label}`,hp:n.hp*2,scale:Nv,angry:n}}const Ov={id:"mini",label:"BBmini",attack:100,hp:300,scale:1.5,speed:1.2,bias:-1,art:"monsters/bbmini.png"},Bv={id:"middle",label:"BBmiddle",attack:500,hp:500,scale:3,speed:1.5,bias:0,art:"monsters/bbmiddle.png"},kv={id:"boss",label:"BOSSBB",attack:1600,hp:1e3,scale:4.5,speed:1.2,bias:1,art:"monsters/bossbb.png"},Sl=[Ov,Bv,kv],Si={id:"goalboss",label:"ゴールのぬし",attack:600,hp:6e3,scale:6.75,speed:1,bias:1,art:"monsters/bossbb.png",guardian:!0},Wc=16,Yo=100,Hv=.5,ou=120,eo=[{id:"newdai",name:"新・ダイの剣",attack:550,kind:"sword",art:"weapons/newdai.png",cool:.3},{id:"burn",name:"バーンパレス",attack:550,kind:"gun",staff:!0,art:"weapons/burn.png",cool:.5},{id:"gauntlet",name:"魔弾丸",attack:500,kind:"gun",art:"weapons/gauntlet.png",cool:.85},{id:"dai",name:"ダイの剣",attack:450,kind:"sword",art:"weapons/dai.png",cool:.4},{id:"hasha",name:"覇者の剣",attack:300,kind:"sword",art:"weapons/hasha.png",cool:.5},{id:"dragon",name:"ドラゴンソード",attack:200,kind:"sword",art:"weapons/dragon.png",cool:.6}],Vv=5,Gv=60,Wr={fist:{name:"ヘッドダイブ",short:"スラッシュ",attack:200,arc:360,r:20,expand:.6,color:16777215},dai:{name:"メテオスラッシュ",short:"スラッシュ",attack:1200,arc:360,r:40,expand:1.4,color:6275327},hasha:{name:"ライトスラッシュ",short:"スラッシュ",attack:600,arc:360,r:30,expand:1.1,color:16765514},dragon:{name:"ドラゴンフレイム",short:"スラッシュ",attack:400,arc:360,r:20,expand:1.2,color:16738848},newdai:{name:"ギガストラッシュ",short:"スラッシュ",attack:1300,arc:360,r:40,expand:1.2,color:16769088},burn:{name:"カイザーフェニックス",short:"スラッシュ",attack:1300,arc:360,r:40,expand:4.2,color:16747040},gauntlet:{name:"ストームバレット",short:"スラッシュ",attack:1e3,arc:360,r:30,expand:1.5,color:10478591}},Af={newdai:16765466,dai:4168959,hasha:16765514,dragon:16734762},Wv={newdai:[.36,.12],dai:[.34,.11],hasha:[.26,.07],dragon:[.26,.07]},Rf=50,Xv=1.8,qv=2.5,Xc=20,Yv=30,$v=16,Kv=.6,Zv=.6,Jv=1.5,jv=5,Qv=8,tM=.5,eM=3,nM=1.5,Cf=Gr*1.4,iM=50,Pf=2.2,Lf=50,sM=1,qc=1.4,rM=9,If=.13,aM=new vf,Yc=new Map,Df=new Map,cu=new Map;async function Uf(n){await Promise.all(n.map(async t=>{if(cu.get(t.id)===t.art)return;const e=await aM.loadAsync(t.art);cu.set(t.id,t.art),e.colorSpace=De,e.anisotropy=4,Yc.set(t.id,e);const i=e.image;Df.set(t.id,i.width/i.height)}))}function oM(n){const t=new le,e=1.6*n.scale,i=e*(Df.get(n.id)??1),s=new ae({map:Yc.get(n.id)??null,alphaTest:.5,side:Xe,roughness:.9,emissive:16777215,emissiveMap:Yc.get(n.id)??null,emissiveIntensity:.03}),r=new tt(new Ne(i,e),s);return r.position.y=e/2,r.name="art",t.add(r),t}class Fa{constructor(t,e,i,s,r,a=null){Pt(this,"pos");Pt(this,"facing",0);Pt(this,"state","wander");Pt(this,"mesh");Pt(this,"r");Pt(this,"hitR");Pt(this,"hp");Pt(this,"kb",{x:0,z:0});Pt(this,"bar");Pt(this,"flashT",0);Pt(this,"mark",null);Pt(this,"path",[]);Pt(this,"lastSeen",null);Pt(this,"lostT",0);Pt(this,"t",Math.random()*10);Pt(this,"stun",0);Pt(this,"home",null);Pt(this,"guardR",0);Pt(this,"lunge",0);Pt(this,"acc",0);Pt(this,"tick",Math.floor(Math.random()*4));Pt(this,"art");Pt(this,"barBack");Pt(this,"emergeT",0);Pt(this,"emergeFrom",{x:0,z:0});Pt(this,"emergeTo",{x:0,z:0});this.type=t,this.maze=i,this.nav=s,this.rand=r,this.lurk=a,this.pos={...e},this.mesh=oM(t),this.r=xn*Math.min(t.scale,2),this.hitR=Math.max(this.r,.3*t.scale),this.hp=t.hp;const o=1.6*t.scale,c=.9*Math.min(t.scale,2.5),l=new tt(new Ne(c+.08,.16),new Ae({color:1706516,depthWrite:!1,transparent:!0,opacity:.8}));if(l.position.y=o+.3,l.renderOrder=5,this.bar=new tt(new Ne(c,.1),new Ae({color:6160266,depthWrite:!1,transparent:!0})),this.bar.geometry.translate(c/2,0,0),this.bar.position.set(-c/2,o+.3,.01),this.bar.renderOrder=6,this.mesh.add(l,this.bar),l.visible=this.bar.visible=!1,this.barBack=l,this.art=this.mesh.getObjectByName("art"),this.facing=r()*Math.PI*2,t.angry||t.guardian){t.angry&&this.art.material.color.set(12745471);const h=document.createElement("canvas");h.width=h.height=128;const u=h.getContext("2d");u.font="100px sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText(t.angry?"💢":"👑",64,70);const f=new ci(h);f.colorSpace=De,this.mark=new Cx(new df({map:f,depthWrite:!1}));const d=.5*t.scale;this.mark.scale.set(d,d,1),t.angry?this.mark.position.set(.25*o,o*.95,.05):this.mark.position.set(0,o*1.08,.05),this.mark.renderOrder=6,this.mesh.add(this.mark)}a&&(this.state="lurk",this.pos={...a.cell},this.mesh.visible=!1)}enrage(t,e){this.stun=e,this.state="chase",this.lastSeen={...t},this.barBack.visible=this.bar.visible=!0}emerge(t){!this.lurk||this.state!=="lurk"||(this.state="emerge",this.emergeT=0,this.emergeFrom={...this.lurk.cell},this.emergeTo=this.lurk.ground?{...this.lurk.cell}:{x:this.lurk.cell.x+this.lurk.n.x*2.2,z:this.lurk.cell.z+this.lurk.n.z*2.2},this.lastSeen={...t},this.mesh.visible=!0)}sees(t,e){const i=t.x-this.pos.x,s=t.z-this.pos.z,r=Math.hypot(i,s);if(r>(this.maze.vision??wv)||e&&r>Cv)return!1;if(this.state!=="chase"&&!this.home){let a=Math.atan2(i,s)-this.facing;if(a=Math.atan2(Math.sin(a),Math.cos(a)),Math.abs(a)>bv/2)return!1}return Pi(this.maze,this.pos,t)}hit(t,e,i,s=Zv,r=Jv){if(this.state==="lurk"||this.state==="emerge")return!1;this.hp=Math.max(0,this.hp-t);const a=this.pos.x-e.x,o=this.pos.z-e.z,c=Math.max(.001,Math.hypot(a,o));this.kb={x:a/c*r*8,z:o/c*r*8},this.stun=Math.max(this.stun,s),this.flashT=.25,this.barBack.visible=this.bar.visible=!0,this.state="chase",this.lastSeen={...i},this.lostT=0,this.path=[];const l=this.hp/this.type.hp;return this.bar.scale.x=Math.max(.001,l),this.bar.material.color.set(l>.5?6160266:l>.25?16763210:16726876),this.hp<=0}update(t,e,i,s=!1){this.t+=t,this.flashT=Math.max(0,this.flashT-t);const r=this.art,a=!!this.type.angry,o=!!this.type.guardian;if(r.material.emissive.set(this.flashT>0?16719936:a?10173695:o?16760880:16777215),r.material.emissiveIntensity=this.flashT>0?.6:a?.22:o?.18+.08*Math.sin(this.t*3):.03,this.mark){const g=1+.15*Math.sin(this.t*9),x=.5*this.type.scale*g;this.mark.scale.set(x,x,1)}if(this.state==="lurk")return;if(this.state==="emerge"){this.emergeT=Math.min(1,this.emergeT+t/.45);const g=1-(1-this.emergeT)**3;this.pos.x=this.emergeFrom.x+(this.emergeTo.x-this.emergeFrom.x)*g,this.pos.z=this.emergeFrom.z+(this.emergeTo.z-this.emergeFrom.z)*g;const x=this.lurk.ground?-1.6*this.type.scale*(1-g)+Math.sin(this.emergeT*Math.PI)*.4:Math.sin(this.emergeT*Math.PI)*.6;this.mesh.position.set(this.pos.x,x,this.pos.z),this.mesh.rotation.set(0,i,Math.sin(this.emergeT*20)*.15*(1-this.emergeT)),this.emergeT>=1&&(this.state="chase",this.lostT=0,this.path=[],this.stun=.5);return}!!this.home&&Math.hypot(e.x-this.home.x,e.z-this.home.z)>this.guardR?this.state==="chase"&&(this.state="search",this.lastSeen=null,this.path=[]):this.sees(e,s)?(this.state="chase",this.lastSeen={...e},this.lostT=0,this.path=[]):this.state==="chase"&&s?(this.state="search",this.lastSeen=null,this.path=[]):this.state==="chase"&&(this.lostT+=t,!this.path.length&&this.lastSeen&&(this.path=this.nav.path(this.pos,this.lastSeen)),this.lostT>Tv&&(this.state="search"));let l=null;if(this.state==="chase"&&this.lostT===0)l=e;else{for(;this.path.length>1&&yf(this.maze,this.pos,this.path[1],.3);)this.path.shift();if(this.path.length&&Math.hypot(this.path[0].x-this.pos.x,this.path[0].z-this.pos.z)<.4&&this.path.shift(),!this.path.length&&this.home)this.state==="search"&&(this.state="wander"),Math.hypot(this.home.x-this.pos.x,this.home.z-this.pos.z)>1.5&&(this.path=this.nav.path(this.pos,this.home));else if(!this.path.length){this.state==="search"&&(this.state="wander");const g=this.maze.spots;let x=g[Math.floor(this.rand()*g.length)].p;for(let m=0;m<12;m++){const p=g[Math.floor(this.rand()*g.length)].p;if(Math.hypot(p.x-this.pos.x,p.z-this.pos.z)<50){x=p;break}}this.path=this.nav.path(this.pos,x)}l=this.path[0]??null}const h=this.state==="chase"?this.type.speed*Gr:Mv;if(this.lunge=Math.max(0,this.lunge-t*3),this.stun>0&&(this.stun-=t,l=null),l===e&&Math.hypot(e.x-this.pos.x,e.z-this.pos.z)<this.hitR+xn+Gc*.8&&(l=null),l){const g=l.x-this.pos.x,x=l.z-this.pos.z,m=Math.hypot(g,x);if(m>.001){const p=Math.min(m,h*t);this.pos.x+=g/m*p,this.pos.z+=x/m*p;let M=Math.atan2(g,x)-this.facing;M=Math.atan2(Math.sin(M),Math.cos(M)),this.facing+=M*Math.min(1,t*8)}}this.pos.x+=this.kb.x*t,this.pos.z+=this.kb.z*t;const u=Math.exp(-t*8);this.kb.x*=u,this.kb.z*=u,Li(this.maze,this.pos,this.r);const f=this.state==="chase",d=f?Math.abs(Math.sin(this.t*9))*.15:Math.abs(Math.sin(this.t*4))*.06;this.mesh.position.set(this.pos.x,d+this.lunge*.3,this.pos.z),this.mesh.scale.setScalar(1+this.lunge*.15),this.mesh.rotation.set(0,i,f?Math.sin(this.t*9)*.08:Math.sin(this.t*4)*.04)}}const Oa=120,Nf=40,cM={n:{min:0,max:Nf,step:1},speed:{min:.5,max:2,step:.1},hp:{min:50,max:3e3,step:50},attack:{min:0,max:2e3,step:50},scale:{min:.5,max:6,step:.5}},El=n=>({id:n.id,label:n.label,builtin:!0,n:20,w:0,speed:1,hp:n.hp,attack:n.attack,scale:n.scale,bias:n.bias,art:n.art}),lM={n:10,w:0,speed:1,hp:500,attack:300,scale:2,bias:0};let ke=Sl.map(El);const Hs=()=>ke.reduce((n,t)=>n+t.n,0),zf=n=>({id:n.id,label:n.label,attack:n.attack,hp:n.hp,scale:n.scale,speed:n.speed,bias:n.bias,art:n.art}),Ff="bbm-roster";function no(){const n=ke.map(({art:t,...e})=>e);try{localStorage.setItem(Ff,JSON.stringify(n))}catch{}}function hM(){return new Promise((n,t)=>{const e=indexedDB.open("bbm",1);e.onupgradeneeded=()=>e.result.createObjectStore("art"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function wl(n,t){const e=await hM();return new Promise((i,s)=>{const r=t(e.transaction("art",n).objectStore("art"));r.onsuccess=()=>i(r.result),r.onerror=()=>s(r.error)})}async function uM(){let n=null;try{n=JSON.parse(localStorage.getItem(Ff)||"null")}catch{}const t=Sl.map(El);if(n)for(const e of n){if(e.builtin){const i=t.find(s=>s.id===e.id);i&&Object.assign(i,{...e,label:i.label,builtin:!0});continue}try{const i=await wl("readonly",s=>s.get(e.id));i&&t.push({...e,art:URL.createObjectURL(i)})}catch{}}else try{const e=JSON.parse(localStorage.getItem("bbm-settings")||"{}");for(const i of t)e[`n-${i.id}`]!=null&&(i.n=Number(e[`n-${i.id}`])),e[`w-${i.id}`]!=null&&(i.w=Number(e[`w-${i.id}`])),e[`s-${i.id}`]!=null&&(i.speed=Number(e[`s-${i.id}`]))}catch{}ke=t,Of()}function Of(){for(let n=ke.length-1;n>=0&&Hs()>Oa;n--)ke[n].n=Math.max(0,ke[n].n-(Hs()-Oa));for(const n of ke)n.w=Math.min(n.w,n.n)}async function fM(n,t){const e=`c${Date.now().toString(36)}`;await wl("readwrite",s=>s.put(t,e));const i={id:e,label:n,builtin:!1,...lM,art:URL.createObjectURL(t)};return i.n=Math.min(i.n,Oa-Hs()),ke.push(i),no(),i}async function dM(n){const t=ke.find(e=>e.id===n);if(!(!t||t.builtin)){ke=ke.filter(e=>e!==t),no();try{await wl("readwrite",e=>e.delete(n))}catch{}}}function pM(){const n=Sl.map(El);for(const t of ke){const e=n.find(i=>i.id===t.id);e?Object.assign(t,{...e}):Object.assign(t,{speed:1,w:0})}Of(),no()}function mM(n,t){const e=n.naturalWidth||n.width,i=n.naturalHeight||n.height,s=Math.min(1,900/Math.max(e,i)),r=Math.max(8,Math.round(e*s)),a=Math.max(8,Math.round(i*s)),o=document.createElement("canvas");o.width=r,o.height=a;const c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(n,0,0,r,a);const l=c.getImageData(0,0,r,a),h=l.data,u=r*a,f=32,d=Math.ceil(r/f),g=Math.ceil(a/f),x=new Float32Array(d*g*3),m=new Float32Array(d*g);for(let V=0;V<g;V++)for(let rt=0;rt<d;rt++){let gt=0,Rt=0;for(let zt=V*f;zt<Math.min(a,V*f+f);zt+=2)for(let yt=rt*f;yt<Math.min(r,rt*f+f);yt+=2){const Ft=(zt*r+yt)*4;gt+=h[Ft]+h[Ft+1]+h[Ft+2],Rt++}const $t=gt/Rt;let It=0,Kt=0,D=0,Se=0;for(let zt=V*f;zt<Math.min(a,V*f+f);zt+=2)for(let yt=rt*f;yt<Math.min(r,rt*f+f);yt+=2){const Ft=(zt*r+yt)*4;h[Ft]+h[Ft+1]+h[Ft+2]>=$t&&(It+=h[Ft],Kt+=h[Ft+1],D+=h[Ft+2],Se++)}const Dt=V*d+rt;x[Dt*3]=It/Se,x[Dt*3+1]=Kt/Se,x[Dt*3+2]=D/Se,m[Dt]=(It+Kt+D)/Se}const p=Array.from(m).sort((V,rt)=>V-rt),v=p[Math.floor(p.length*.75)];let M=0,_=0,T=0,w=0;for(let V=0;V<m.length;V++)m[V]>=v*.95&&(M+=x[V*3],_+=x[V*3+1],T+=x[V*3+2],w++);M/=w,_/=w,T/=w;for(let V=0;V<m.length;V++)m[V]<v*.8&&(x[V*3]=M,x[V*3+1]=_,x[V*3+2]=T);const A=new Uint8Array(u);for(let V=0;V<a;V++){const rt=Math.min(g-1,Math.max(0,(V+.5)/f-.5)),gt=Math.floor(rt),Rt=Math.min(g-1,gt+1),$t=rt-gt;for(let It=0;It<r;It++){const Kt=Math.min(d-1,Math.max(0,(It+.5)/f-.5)),D=Math.floor(Kt),Se=Math.min(d-1,D+1),Dt=Kt-D,zt=(V*r+It)*4;let yt=0;for(let Ft=0;Ft<3;Ft++){const Lt=(x[(gt*d+D)*3+Ft]*(1-Dt)+x[(gt*d+Se)*3+Ft]*Dt)*(1-$t)+(x[(Rt*d+D)*3+Ft]*(1-Dt)+x[(Rt*d+Se)*3+Ft]*Dt)*$t;yt=Math.max(yt,1-h[zt+Ft]/Math.max(1,Lt))}A[V*r+It]=yt>t?1:0}}const R=(V,rt,gt)=>{const Rt=V.slice();for(let $t=0;$t<a;$t++)for(let It=0;It<r;It++)if(V[$t*r+It]===gt)for(let Kt=-rt;Kt<=rt;Kt++)for(let D=-rt;D<=rt;D++){const Se=It+D,Dt=$t+Kt;Se>=0&&Dt>=0&&Se<r&&Dt<a&&(Rt[Dt*r+Se]=gt)}return Rt},S=R(A,2,1),y=new Uint8Array(u).fill(1),L=new Int32Array(u);let B=0;const F=V=>{y[V]&&!S[V]&&(y[V]=0,L[B++]=V)};for(let V=0;V<r;V++)F(V),F((a-1)*r+V);for(let V=0;V<a;V++)F(V*r),F(V*r+r-1);for(let V=0;V<B;V++){const rt=L[V],gt=rt%r;gt>0&&F(rt-1),gt<r-1&&F(rt+1),rt>=r&&F(rt-r),rt<u-r&&F(rt+r)}const q=R(y,2,0),Y=new Int32Array(u).fill(-1),X=[];for(let V=0;V<u;V++){if(!q[V]||Y[V]>=0)continue;const rt=X.length;let gt=0;B=0,L[B++]=V,Y[V]=rt;for(let Rt=0;Rt<B;Rt++){const $t=L[Rt],It=$t%r;gt++;for(const Kt of[It>0?$t-1:-1,It<r-1?$t+1:-1,$t-r,$t+r])Kt>=0&&Kt<u&&q[Kt]&&Y[Kt]<0&&(Y[Kt]=rt,L[B++]=Kt)}X.push(gt)}const j=Math.max(0,...X);if(j<u*.01)return null;let G=r,st=a,ht=0,St=0;for(let V=0;V<u;V++){const rt=Y[V]>=0&&X[Y[V]]>=Math.max(30,j*.02);if(h[V*4+3]=rt?255:0,rt){const gt=V%r,Rt=V/r|0;gt<G&&(G=gt),gt>ht&&(ht=gt),Rt<st&&(st=Rt),Rt>St&&(St=Rt)}}c.putImageData(l,0,0);const Bt=6;G=Math.max(0,G-Bt),st=Math.max(0,st-Bt),ht=Math.min(r-1,ht+Bt),St=Math.min(a-1,St+Bt);const se=ht-G+1,$=St-st+1,et=Math.min(1,512/Math.max(se,$)),mt=document.createElement("canvas");return mt.width=Math.round(se*et),mt.height=Math.round($*et),mt.getContext("2d").drawImage(o,G,st,se,$,0,0,mt.width,mt.height),mt}let Me=null,si=null,Vs=null;function gM(){try{if(!Me){const n=window.AudioContext||window.webkitAudioContext;Me=new n,si=Me.createGain(),si.gain.value=.5,si.connect(Me.destination),Vs=Me.createBuffer(1,Me.sampleRate,Me.sampleRate);const t=Vs.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}Me.state==="suspended"&&Me.resume()}catch{}}function bl(n,t,e,i,s,r=0){n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(e,t+i),r>0&&n.gain.setValueAtTime(e,t+i+r),n.gain.exponentialRampToValueAtTime(1e-4,t+s)}function be(n,t,e,i,s,r=1){if(!Me||!si||!Vs)return;const a=typeof r=="number"?{q:r}:r,o=Me.currentTime+(a.delay??0),c=Me.createBufferSource();c.buffer=Vs,c.loop=!0;const l=Me.createBiquadFilter();l.type=t,l.Q.value=a.q??1,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(i,o+n);const h=Me.createGain();bl(h,o,s,a.attack??.01,n,a.hold),c.connect(l).connect(h).connect(si),c.start(o),c.stop(o+n+.05)}function Re(n,t,e,i,s,r=0){if(!Me||!si)return;const a=typeof r=="number"?{delay:r}:r,o=Me.currentTime+(a.delay??0),c=Me.createOscillator();c.type=t,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(i,o+n);const l=Me.createGain();bl(l,o,s,a.attack??.005,n,a.hold),c.connect(l).connect(si),c.start(o),c.stop(o+n+.05)}function lu(n,t,e,i,s=.5,r=420){if(!Me||!si||!Vs)return;const a=Me.currentTime+t,o=Me.createBufferSource();o.buffer=Vs,o.loop=!0;const c=Me.createBiquadFilter();c.type="lowpass",c.Q.value=1.5,c.frequency.setValueAtTime(r,a),c.frequency.exponentialRampToValueAtTime(160,a+n);const l=Me.createGain();l.gain.value=1-s;const h=Me.createOscillator();h.type="sine",h.frequency.setValueAtTime(e,a),h.frequency.exponentialRampToValueAtTime(i,a+n);const u=Me.createGain();u.gain.value=s,h.connect(u).connect(l.gain);const f=Me.createGain();bl(f,a,3.2,.05,n,n*.5),o.connect(c).connect(l).connect(f).connect(si),o.start(a),o.stop(a+n+.05),h.start(a),h.stop(a+n+.05)}const he={swing:(n="dragon")=>{n==="dai"?(be(.28,"bandpass",1300,220,.75,.9),be(.3,"lowpass",700,120,.55),Re(.28,"sine",130,55,.4),Re(.35,"triangle",1150,1100,.05,.04)):n==="hasha"?(be(.2,"bandpass",2e3,420,.6,1.1),be(.2,"lowpass",900,250,.25),Re(.3,"triangle",2400,2330,.07,.03),Re(.22,"sine",3600,3500,.04,.03)):be(.15,"bandpass",2800,700,.5,1.3)},punch:()=>be(.09,"lowpass",1200,300,.4),hit:(n=!1)=>{Re(n?.22:.13,"sine",n?180:150,50,n?.9:.7),be(.06,"highpass",3e3,1500,.3)},zap:()=>{be(.3,"highpass",5e3,2500,.35),Re(.25,"square",140,70,.12),Re(.08,"sawtooth",2400,900,.1,.06)},shot:()=>{Re(.2,"sine",170,45,.85),be(.13,"lowpass",1e3,150,.6),be(.03,"highpass",4e3,2e3,.25)},defeat:()=>{Re(.12,"triangle",660,660,.25),Re(.12,"triangle",880,880,.25,.08),Re(.2,"triangle",1320,1320,.25,.16)},ready:()=>{Re(.25,"sine",1568,1568,.25),Re(.35,"sine",2093,2093,.22,.1)},fall:()=>{Re(.45,"sine",2200,300,.3),be(.45,"bandpass",3e3,800,.25,2)},cross:()=>{be(.18,"highpass",6e3,3e3,.35);for(const[n,t]of[[880,.16],[1318,.2],[1760,.2],[1764,.14],[2637,.1],[3520,.05]])Re(1.9,n===880?"triangle":"sine",n,n*.995,t,{attack:.02,hold:.5});be(1.2,"bandpass",5e3,7e3,.12,{q:4,hold:.3})},storm:()=>{be(.5,"bandpass",500,2400,.5,3),be(.5,"bandpass",900,3200,.3,5)},flame:()=>{Re(1.9,"sawtooth",75,52,.22,{attack:.06,hold:.9}),Re(1.9,"sine",110,70,.35,{attack:.06,hold:.9}),be(2,"lowpass",1100,280,.9,{attack:.08,hold:.9}),be(1.8,"bandpass",700,350,.45,{q:.8,attack:.15,hold:.7})},boom:()=>{lu(2,0,8,4,.7),Re(3.6,"sine",62,30,.85,{attack:.4,hold:1.4,delay:.3}),be(3.6,"lowpass",450,40,.45,{attack:.5,hold:1.3,delay:.3})},gogo:()=>{lu(1.8,0,9,5,.6,600),Re(2.6,"sine",95,50,.6,{attack:.3,hold:1,delay:.2}),be(2.4,"bandpass",500,1400,.35,{q:1.5,attack:.3,hold:1})},bo:()=>{be(.35,"lowpass",1400,200,.7,{attack:.01}),Re(.15,"sine",120,60,.4)},angry:()=>{Re(.9,"sawtooth",70,110,.35,{attack:.1,hold:.3}),Re(.9,"square",55,85,.18,{attack:.1,hold:.3}),be(.8,"lowpass",500,900,.5,{attack:.1,hold:.2})},jump:()=>be(.45,"bandpass",500,2600,.5,2),zubo:()=>{be(.22,"lowpass",1800,180,1),Re(.2,"sine",230,55,.9),be(.07,"bandpass",900,400,.6,{q:2,delay:.12})}},Vt=n=>document.getElementById(n),_M=[{key:"n",label:"ぜんぶのかず",fmt:String},{key:"w",label:"かべ・じめんでるかず",fmt:String},{key:"speed",label:"スピード",fmt:n=>n.toFixed(1)},{key:"hp",label:"たいりょく",fmt:String},{key:"attack",label:"こうげき",fmt:String},{key:"scale",label:"おおきさ（ロズ=1）",fmt:n=>n.toFixed(1)}];let Ba=()=>{};function xM(n,t){return t==="w"?{min:0,max:n.n,step:1}:t==="n"?{min:0,max:Math.min(Nf,n.n+Oa-Hs()),step:1}:cM[t]}function La(){const n=Vt("mList");n.textContent="";for(const t of ke){const e=document.createElement("div");e.className="mcard";const i=document.createElement("div");i.className="mhead";const s=document.createElement("img");s.src=t.art,s.alt="";const r=document.createElement("span");if(r.textContent=t.label,i.append(s,r),!t.builtin){const a=document.createElement("button");a.type="button",a.className="ghost mdel",a.textContent="けす",a.setAttribute("aria-label",`${t.label}をけす`),a.addEventListener("click",async()=>{confirm(`「${t.label}」をけしますか？`)&&(await dM(t.id),La(),Ba())}),i.append(a)}e.append(i);for(const a of _M){const o=document.createElement("label");o.className="mrow";const c=document.createElement("span");c.textContent=a.label;const l=document.createElement("input");l.type="range";const h=document.createElement("output"),u=()=>{const f=xM(t,a.key);l.min=String(f.min),l.max=String(f.max),l.step=String(f.step),l.value=String(t[a.key]),h.textContent=a.fmt(t[a.key])};u(),l.addEventListener("input",()=>{t[a.key]=Number(l.value),a.key==="n"&&(t.w=Math.min(t.w,t.n)),h.textContent=a.fmt(t[a.key]),no(),hu()}),l.sync=u,l.dataset.key=a.key,o.append(c,l,h),e.append(o)}n.append(e)}hu()}function hu(){Vt("mTotal").textContent=String(Hs()),Vt("mList").querySelectorAll("input[type=range]").forEach(n=>{var t;(n.dataset.key==="n"||n.dataset.key==="w")&&((t=n.sync)==null||t.call(n))}),Vt("mAdd").disabled=!1,Ba()}let Mr=null,ti=null;function uu(){if(!Mr)return;const n=Number(Vt("cutT").value);Vt("oCutT").textContent=n.toFixed(2),ti=mM(Mr,n);const t=Vt("cutView"),e=t.getContext("2d");if(!ti){t.width=300,t.height=160,e.clearRect(0,0,300,160),Vt("cutMsg").textContent="絵が見つかりませんでした。「けす強さ」を下げるか、白い紙の上の絵をとりなおしてね",Vt("cutOk").disabled=!0;return}t.width=ti.width,t.height=ti.height,e.clearRect(0,0,t.width,t.height),e.drawImage(ti,0,0),Vt("cutMsg").textContent="白い紙が消えて、絵だけが残ればOK（市松もようの所が消えた所）",Vt("cutOk").disabled=!1}function fu(){const n=Vt("mFile");n.value="",n.click()}function vM(n){Ba=n,Vt("mOpen").addEventListener("click",()=>{La(),Vt("title").hidden=!0,Vt("monsters").hidden=!1}),Vt("mBack").addEventListener("click",()=>{Vt("monsters").hidden=!0,Vt("title").hidden=!1,Ba()}),Vt("mReset").addEventListener("click",()=>{pM(),La()}),Vt("mAdd").addEventListener("click",fu),Vt("cutRetake").addEventListener("click",fu),Vt("mFile").addEventListener("change",()=>{var i;const t=(i=Vt("mFile").files)==null?void 0:i[0];if(!t)return;const e=new Image;e.onload=()=>{Mr=e,Vt("cutName").value||(Vt("cutName").value=`モンスター${ke.filter(s=>!s.builtin).length+1}`),Vt("monsters").hidden=!0,Vt("cut").hidden=!1,uu(),URL.revokeObjectURL(e.src)},e.onerror=()=>alert("写真を読みこめませんでした"),e.src=URL.createObjectURL(t)}),Vt("cutT").addEventListener("change",uu),Vt("cutT").addEventListener("input",()=>{Vt("oCutT").textContent=Number(Vt("cutT").value).toFixed(2)}),Vt("cutCancel").addEventListener("click",()=>{Mr=ti=null,Vt("cut").hidden=!0,Vt("monsters").hidden=!1}),Vt("cutOk").addEventListener("click",()=>{if(!ti)return;const t=(Vt("cutName").value.trim()||"モンスター").slice(0,12);Vt("cutOk").disabled=!0,ti.toBlob(async e=>{try{if(!e)throw new Error("blob");await fM(t,e),Mr=ti=null,Vt("cutName").value="",Vt("cut").hidden=!0,Vt("monsters").hidden=!1,La()}catch{alert("保存できませんでした（プライベートブラウズでは保存できないことがあります）"),Vt("cutOk").disabled=!1}},"image/png")})}function MM(){const n=ke.filter(t=>t.n>0);return n.length?`${n.map(t=>`${t.label}×${t.n}`).join("・")}（ぜんぶで${Hs()}体）`:"モンスターなし"}class yM{constructor(t,e,i,s){Pt(this,"move",{x:0,y:0});Pt(this,"run",!1);Pt(this,"lookDX",0);Pt(this,"lookDY",0);Pt(this,"keys",new Set);Pt(this,"stickId",null);Pt(this,"stickO",{x:0,y:0});Pt(this,"lookId",null);Pt(this,"lookP",{x:0,y:0});Pt(this,"runToggle",!1);Pt(this,"runBtn");Pt(this,"dragMouse",!1);this.el=t,this.knob=e,this.base=i,addEventListener("keydown",o=>{!o.repeat&&(o.code==="ShiftLeft"||o.code==="ShiftRight"||o.code==="Space")&&this.setRun(!this.runToggle),this.keys.add(o.code)}),addEventListener("keyup",o=>this.keys.delete(o.code)),addEventListener("blur",()=>this.keys.clear()),t.addEventListener("mousedown",()=>{var o;this.dragMouse=!0;try{const c=(o=t.requestPointerLock)==null?void 0:o.call(t);c instanceof Promise&&c.catch(()=>{})}catch{}}),addEventListener("mouseup",()=>this.dragMouse=!1),addEventListener("mousemove",o=>{(document.pointerLockElement===t||this.dragMouse)&&(this.lookDX+=o.movementX,this.lookDY+=o.movementY)}),this.runBtn=s;const r=o=>{o.preventDefault(),this.setRun(!this.runToggle)};s.addEventListener("touchstart",r,{passive:!1}),s.addEventListener("click",r),t.addEventListener("touchstart",o=>{o.preventDefault();for(const c of Array.from(o.changedTouches))c.clientX>=innerWidth/2&&this.stickId===null?(this.stickId=c.identifier,this.stickO={x:c.clientX,y:c.clientY},this.base.style.cssText=`display:block;left:${c.clientX}px;top:${c.clientY}px`,this.knob.style.transform="translate(-50%,-50%)"):this.lookId===null&&(this.lookId=c.identifier,this.lookP={x:c.clientX,y:c.clientY})},{passive:!1}),t.addEventListener("touchmove",o=>{o.preventDefault();for(const c of Array.from(o.changedTouches))if(c.identifier===this.stickId){let l=c.clientX-this.stickO.x,h=c.clientY-this.stickO.y;const u=Math.hypot(l,h),f=56;u>f&&(l=l/u*f,h=h/u*f),this.move={x:l/f,y:-h/f},this.knob.style.transform=`translate(calc(-50% + ${l}px),calc(-50% + ${h}px))`}else c.identifier===this.lookId&&(this.lookDX+=(c.clientX-this.lookP.x)*1.6,this.lookDY+=(c.clientY-this.lookP.y)*1.6,this.lookP={x:c.clientX,y:c.clientY})},{passive:!1});const a=o=>{for(const c of Array.from(o.changedTouches))c.identifier===this.stickId&&(this.stickId=null,this.move={x:0,y:0},this.base.style.display="none"),c.identifier===this.lookId&&(this.lookId=null)};t.addEventListener("touchend",a),t.addEventListener("touchcancel",a)}poll(){if(this.stickId===null){const t=e=>this.keys.has(e)?1:0;this.move={x:t("KeyD")+t("ArrowRight")-t("KeyA")-t("ArrowLeft"),y:t("KeyW")+t("ArrowUp")-t("KeyS")-t("ArrowDown")}}this.run=this.runToggle}setRun(t){this.runToggle=t,this.runBtn.classList.toggle("on",t),this.runBtn.textContent=t?"はしる中":"はしる"}takeLook(){const t={x:this.lookDX,y:this.lookDY};return this.lookDX=this.lookDY=0,t}reset(){this.keys.clear(),this.move={x:0,y:0},this.setRun(!1),this.stickId=this.lookId=null,this.base.style.display="none"}}const Gs=.35;function ni(n,t,e=!1){const i=document.createElement("canvas");i.width=i.height=128;const s=i.getContext("2d");s.fillStyle=n,s.fillRect(0,0,128,128),s.strokeStyle=t,s.globalAlpha=.25,s.lineWidth=1;let r=7;const a=()=>(r=(r*9301+49297)%233280)/233280;for(let c=0;c<70;c++){const l=a()*128;s.beginPath(),s.moveTo(l-30,128),s.lineTo(l+30,0),s.stroke()}if(e){s.globalAlpha=.55,s.lineWidth=2;for(let c=10;c<128;c+=21)s.beginPath(),s.moveTo(0,c),s.lineTo(128,c+2),s.stroke()}const o=new ci(i);return o.colorSpace=De,o.wrapS=o.wrapT=Ar,o}function SM(){const n=new le,t=new ae({map:ni("#f2f2ee","#666"),roughness:.95,emissive:4210752}),e=new ae({map:ni("#eeeeea","#555",!0),roughness:.95,emissive:4210752}),i=new ae({map:ni("#e6e6e2","#555"),roughness:.95,side:Xe,emissive:4210752}),s=new ae({map:ni("#a8a8a4","#333"),roughness:.95,emissive:2105376}),r=new ae({color:15262942,roughness:.9}),a=new Ae({color:2829099,side:Ye}),o=(T,w=.014)=>{const A=T.geometry.clone(),R=A.attributes.position,S=A.attributes.normal;for(let y=0;y<R.count;y++)R.setXYZ(y,R.getX(y)+S.getX(y)*w,R.getY(y)+S.getY(y)*w,R.getZ(y)+S.getZ(y)*w);return T.add(new tt(A,a)),T},c=o(new tt(new de(.29,.3,.5,16),e));c.position.y=1,n.add(c);const l=new tt(new de(.275,.275,.035,16),s);l.position.y=.76,n.add(l);const h=o(new tt(new ge(.19,18,14),r));h.position.y=1.42,n.add(h);for(const T of[-1,1]){const w=new tt(new ge(.025,8,6),new Ae({color:2236962}));w.position.set(T*.07,1.44,-.175),n.add(w)}const u=[];for(let T=0;T<=12;T++){const w=T/12,A=1.82-w*.62;u.push(new ot(.01+.21*Math.sin(Math.min(1,w*2.2)*Math.PI/2)+.16*w**3,A))}const f=new tt(new Hr(u,28,Math.PI*1.3,Math.PI*1.4),i);n.add(f);for(let T=0;T<7;T++){const w=1.72-T*.075,A=.01+.21*Math.sin(Math.min(1,(1.82-w)/.62*2.2)*Math.PI/2)+.16*((1.82-w)/.62)**3;for(const R of[-1,1]){const S=new tt(new Pe(.09,.022,.02),s);S.position.set(R*.03,w,A+.012),S.rotation.z=R*.6,n.add(S)}}for(const T of[-1,1])[[.55,.6,1.24],[.45,.3,1.19],[.34,0,1.14]].forEach(([w,A,R])=>{const S=o(new tt(new Vr(.075,w,8).translate(0,w/2,0),i));S.position.set(T*.24,R,.03),S.rotation.z=-T*(Math.PI/2-A),n.add(S)});const d=[];for(const T of[-1,1]){const w=new ye;w.position.set(T*.13,.76,0);const A=o(new tt(new de(.12,.14,.6,12).translate(0,-.3,0),t)),R=o(new tt(new ge(.12,12,8).scale(1,.5,1.4),s));R.position.set(0,-.64,-.04),w.add(A,R),n.add(w),d.push(w)}const g=[];for(const T of[-1,1]){const w=new ye;w.position.set(T*.3,1.18,0);const A=o(new tt(new de(.045,.045,.42,8).translate(0,-.21,0),t)),R=o(new tt(new ge(.075,10,8),t));R.position.y=-.46,w.add(A,R),n.add(w),g.push(w)}const x=new ye;x.position.set(0,-.48,-.05),g[1].add(x);const m=new ae({alphaTest:.5,side:Xe,roughness:.6,emissive:16777215,emissiveIntensity:.15}),p=new tt(new Ne(1,1),m);p.visible=!1,x.add(p);const v=new tt(new Ne(1,1),m);v.visible=!1,v.position.set(.02,1.1,.5),v.rotation.set(0,0,Math.PI-.45),n.add(v);let M=!1;const _=-.9;return g[1].rotation.x=_,n.scale.setScalar(Gs),{group:n,hand:x,arm:g[1],setWeapon(T,w,A,R=!1){if(M=!!T&&!A,p.visible=!!T&&A,v.visible=M,!T)return;m.map=T,m.emissiveMap=T,m.needsUpdate=!0;const S=A?R?1.9:.95:2.4;p.scale.set(S*w,S,1),A&&R?(p.position.set(.1,.2,-.5),p.rotation.set(1.2,0,0)):A?(p.position.set(.7,.55,-.3),p.rotation.set(.9,-1,0)):(p.position.set(0,-S*.4,0),p.rotation.set(0,0,Math.PI),v.scale.set(S*.85*w,S*.85,1))},animate(T,w,A=0,R=!1,S){const y=A>0;M&&(p.visible=y,v.visible=!y),g[1].rotation.x=y?_-Math.sin(A*Math.PI)*1.6:R?1.2:_;const L=R?0:Math.sin(T)*.6*w;d[0].rotation.x=R?1:L,d[1].rotation.x=R?1:-L,d[0].rotation.z=R?-.3:0,d[1].rotation.z=R?.3:0,g[0].rotation.x=R?1.2:-L*.8,S!==void 0&&(g[1].rotation.x=S,M&&(p.visible=!0,v.visible=!1)),c.position.y=1+Math.abs(Math.cos(T))*.04*w}}}const ki=.45,EM=.35*Gs;function wM(){const n=new le,t=new ae({map:ni("#e4e4e0","#555"),roughness:.95,emissive:4210752}),e=new ae({map:ni("#8c8c88","#2a2a2a"),roughness:.95,emissive:1710618}),i=new ae({map:ni("#d6f07a","#7a8a30"),roughness:.9,emissive:3818512}),s=new ae({map:ni("#fbfbf8","#888"),roughness:.9,emissive:5263440}),r=new Ae({color:2829099,side:Ye}),a=(x,m=.018)=>{const p=x.geometry.clone(),v=p.attributes.position,M=p.attributes.normal;for(let _=0;_<v.count;_++)v.setXYZ(_,v.getX(_)+M.getX(_)*m,v.getY(_)+M.getY(_)*m,v.getZ(_)+M.getZ(_)*m);return x.add(new tt(p,r)),x},o=(x,m,p,v,M,_,T=!0)=>{const w=new tt(m,p);return w.position.set(v,M,_),x.add(T?a(w):w),w},c=(x,m,p,v,M)=>{const _=new P().subVectors(p,m),T=new tt(new de(v,v,_.length(),8),M);return T.position.copy(m).addScaledVector(_,.5),T.quaternion.setFromUnitVectors(new P(0,1,0),_.normalize()),x.add(a(T,.012)),T},l=(x,m)=>{const p=new le;p.position.set(0,ki,m),o(p,new yn(ki-.1,.11,10,28).rotateY(Math.PI/2),e,0,0,0),o(p,new de(.13,.13,.12,14).rotateZ(Math.PI/2),i,0,0,0);for(let v=0;v<3;v++){const M=new tt(new Pe(.03,(ki-.12)*2,.04),t);M.rotation.x=v*Math.PI/3,p.add(M)}return x.add(p),p},h=l(n,.75);o(n,new Pr(.2,1,6,12).rotateX(Math.PI/2),t,0,.85,.05);for(const x of[-1,1])o(n,new Pe(.03,.07,.95),i,x*.2,.86,.05,!1);o(n,new Pr(.15,.45,6,12).rotateX(Math.PI/2),e,0,.97,.22),o(n,new ge(1,16,12).scale(.27,.22,.38),i,0,1.05,-.33),o(n,new Pe(.34,.22,.36),t,0,1,.78);for(const x of[-1,1]){const m=o(n,new Pe(.05,.2,.02),i,x*.07,1,.97,!1);m.rotation.z=x*.5}o(n,new Pe(.16,.07,.04),new Ae({color:16738922}),0,.88,.97,!1),o(n,new yn(ki+.06,.05,6,16,Math.PI*.55).rotateY(Math.PI/2).rotateX(-Math.PI*.05),t,0,ki,.75);const u=o(n,new de(.08,.065,.6,12).rotateX(Math.PI/2-.15),s,.26,.52,.45);u.rotation.y=.05;for(const x of[-1,1])o(n,new de(.035,.035,.18,8).rotateZ(Math.PI/2),e,x*.3,.68,-.42);const f=new le;f.position.set(0,0,-.6),n.add(f);const d=l(f,-.25);for(const x of[-1,1])c(f,new P(x*.1,ki,-.25),new P(x*.1,1.32,.08),.035,t);o(f,new ge(.12,12,10),new ae({color:16774848,emissive:16773280,emissiveIntensity:.6}),0,1.12,-.12),c(f,new P(-.42,1.38,.1),new P(.42,1.38,.1),.03,t);for(const x of[-1,1])o(f,new de(.05,.05,.16,10).rotateZ(Math.PI/2),e,x*.48,1.38,.1),c(f,new P(x*.33,1.38,.1),new P(x*.62,1.86,.1),.022,t),o(f,new de(.17,.17,.05,20).rotateX(Math.PI/2).scale(1.15,1,1),s,x*.66,1.93,.1);n.scale.setScalar(Gs);let g=0;return{group:n,update(x,m,p){g-=x*p/(ki*Gs),h.rotation.x=d.rotation.x=g,f.rotation.y+=(Math.max(-.5,Math.min(.5,-m*.35))-f.rotation.y)*(1-Math.exp(-p*8))}}}const bM=new Ae({color:2829099,side:Ye});function Bf(n,t=.016){const e=n.geometry.clone(),i=e.attributes.position,s=e.attributes.normal;for(let r=0;r<i.count;r++)i.setXYZ(r,i.getX(r)+s.getX(r)*t,i.getY(r)+s.getY(r)*t,i.getZ(r)+s.getZ(r)*t);return n.add(new tt(e,bM)),n}function Cn(n,t,e=3158064){return new ae({map:ni(n,t),roughness:.95,emissive:e})}function jt(n,t,e,i,s,r,a=!0){const o=new tt(t,e);return o.position.set(i,s,r),n.add(a?Bf(o):o),o}function du(n,t,e,i,s,r){const a=new P().subVectors(e,t),o=new tt(new de(s,i,a.length(),8),r);return o.position.copy(t).addScaledVector(a,.5),o.quaternion.setFromUnitVectors(new P(0,1,0),a.normalize()),n.add(Bf(o,.012)),o}const kf=new Ae({color:1973790}),Hf=new ae({color:16722458,roughness:.35,emissive:11538440});function TM(){const n=new le,t=Cn("#e0483c","#8a1c14",4198416),e=Cn("#fbfbf6","#999",5263440),i=Cn("#f3cf86","#a07a3a",4206616),s=Cn("#3a3a3a","#111",1052688),r=new ae({color:15779888,emissive:8413200,roughness:.6}),a=Cn("#e8cc9c","#9a7a4a",4206624),o=[];for(const T of[-1,1]){const w=new ye;w.position.set(T*.14,.74,0),jt(w,new de(.12,.13,.58,12).translate(0,-.29,0),t,0,0,0),jt(w,new ge(.13,12,8).scale(1,.6,1.4),s,0,-.64,-.05),n.add(w),o.push(w)}jt(n,new de(.3,.34,.66,16),t,0,1.06,0),jt(n,new de(.345,.345,.08,16),s,0,.82,0,!1),jt(n,new Pe(.13,.1,.03),r,0,.82,-.35,!1);for(const T of[1,1.14])jt(n,new ge(.03,8,6),r,0,T,-.31,!1);const c=new le;c.position.set(0,1.62,0),n.add(c),jt(c,new ge(.26,18,14),i,0,0,0);for(const T of[-1,1])jt(c,new ge(.06,8,6),i,T*.26,0,0),jt(c,new de(.08,.08,.03,16).rotateX(Math.PI/2),e,T*.1,.05,-.23),jt(c,new ge(.04,8,6),kf,T*.1,.05,-.255,!1);jt(c,new ge(.035,8,6),i,0,-.02,-.26),jt(c,new ge(1,14,10).scale(.25,.2,.15),e,0,-.17,-.13),jt(c,new ge(1,10,8).scale(.13,.045,.05),e,0,-.07,-.24);const l=new le;l.position.set(0,.17,.02),c.add(l),jt(l,new yn(.24,.06,8,20).rotateX(Math.PI/2),e,0,0,0);const h=jt(l,new Vr(.24,.55,14).translate(0,.27,0),t,0,.02,0);h.rotation.x=.45,jt(l,new ge(.09,10,8),e,0,.5,.22);const u=T=>{const w=new ye;return w.position.set(T*.36,1.32,0),jt(w,new de(.075,.07,.42,10).translate(0,-.21,0),t,0,0,0),jt(w,new yn(.075,.035,6,12).rotateX(Math.PI/2),e,0,-.42,0),jt(w,new ge(.075,10,8),i,0,-.49,0),n.add(w),w},f=u(1),d=u(-1),g=jt(f,new Pe(.24,.17,.2),e,0,-.56,-.05);jt(g,new Pe(.25,.04,.21),t,0,0,0,!1),jt(g,new Pe(.04,.18,.21),t,0,0,0,!1);const x=new le;x.position.set(0,-.49,0),d.add(x);const m=new le;m.position.set(.22,0,0),x.add(m),jt(m,new de(.06,.1,.16,10),a,0,-.06,.06),jt(m,new yn(.09,.025,6,12).rotateX(Math.PI/2),r,0,-.1,.07,!1);const p=[[.01,-1.65],[.35,-1.6],[.62,-1.42],[.75,-1.1],[.72,-.75],[.55,-.42],[.3,-.2],[.12,-.08],[.1,0]].map(([T,w])=>new ot(T,w)),v=jt(m,new Hr(p,16).scale(1,1,.8),a,0,-.05,.12);v.rotation.x=-.4,jt(m,new ge(.11,10,8),Cn("#e0483c","#8a1c14",4198416),-.1,-.02,.12),jt(m,new Pe(.16,.16,.16),Cn("#5cb85c","#2a6a2a",1585176),.1,0,0).rotation.set(.4,.5,0),n.scale.setScalar(Gs);const M=-2.6,_=1.5-Math.PI*2;return{group:n,hitAt:.45,animate(T,w,A){const R=Math.sin(T)*.55*w;o[0].rotation.x=R,o[1].rotation.x=-R,f.rotation.x=.35-R*.5;const S=A<=0?0:A<.45?(A/.45)**2:1-(A-.45)/.55,y=M+(_-M)*S+(1-S)*R*.15;d.rotation.x=y,x.rotation.x=-y*(1-S),c.rotation.x=S*.2,n.position.y=Math.abs(Math.cos(T))*.015*w}}}function AM(){const n=new le,t=Cn("#6e5240","#2e2018",2103312),e=Cn("#d9cbb8","#8a7058",4207656),i=Cn("#f4ecdc","#c8a070",5261368),s=Cn("#3a2c24","#111",1051656),r=[];for(const[c,l]of[[-.17,-.28],[.17,-.28],[-.17,.3],[.17,.3]]){const h=new ye;h.position.set(c,.8,l),jt(h,new de(.065,.055,.72,8).translate(0,-.36,0),t,0,0,0),jt(h,new ge(.075,8,6).scale(1,.6,1.3),s,0,-.74,-.02),n.add(h),r.push(h)}jt(n,new Pr(.3,.5,6,12).rotateX(Math.PI/2),t,0,.98,.02),jt(n,new ge(.08,8,6),e,0,1.08,.58);const a=new le;a.position.set(0,1.12,-.32),n.add(a),jt(a,new ge(.34,18,14).scale(1,1.05,.95),e,0,.18,-.22);for(const c of[-1,1])jt(a,new ge(1,10,8).scale(.06,.08,.03),kf,c*.13,.27,-.53,!1);const o=jt(a,new ge(.075,12,10),Hf,0,.1,-.55,!1);for(const c of[-1,1]){const l=new P(c*.2,.45,-.2),h=new P(c*1.05,1,-.05);du(a,l,h,.07,.04,i);for(let u=0;u<4;u++){const f=.3+u*.22,d=l.clone().lerp(h,f),g=.55-u*.06,x=.25+u*.25;du(a,d,d.clone().add(new P(c*x*g,g,.05)),.05,.012,i)}}return n.scale.setScalar(Gs),{group:n,hitAt:.42,nose:o,animate(c,l,h){const u=Math.sin(c*1.2)*.5*l;r[0].rotation.x=u,r[3].rotation.x=u,r[1].rotation.x=-u,r[2].rotation.x=-u;const f=h<=0?0:h<.35?-.5*(h/.35):h<.5?-.5+1.2*((h-.35)/.15):.7*(1-(h-.5)/.5);a.rotation.x=-f+Math.sin(c*2.4)*.04*l,n.position.y=Math.abs(Math.sin(c*1.2))*.02*l}}}const pu=new ae({color:16763210,emissive:11565584,emissiveIntensity:.6,metalness:.6,roughness:.35}),RM=new ae({color:9064226,roughness:.8,emissive:2757637,emissiveIntensity:.25}),CM=new ae({color:5911060,roughness:.85});function PM(){const n=new le,t=1,e=.65,i=.55,s=new tt(new Pe(t,i,e),RM);s.position.y=i/2,n.add(s);for(const c of[-t/2+.06,t/2-.06]){const l=new tt(new Pe(.08,i+.02,e+.02),pu);l.position.set(c,i/2,0),n.add(l)}const r=new ye;r.position.set(0,i,-e/2);const a=new tt(new Pe(t,.16,e),CM);a.position.set(0,.08,e/2),r.add(a);const o=new tt(new Pe(.16,.2,.06),pu);return o.position.set(0,-.02,e+.03),r.add(o),n.add(r),{g:n,lid:r}}function LM(n,t,e,i){for(let s=0;s<20;s++){const r={x:t.x+(e()-.5)*i*2,z:t.z+(e()-.5)*i*2};let a=!0;for(const[o,c]of[[.8,0],[-.8,0],[0,.8],[0,-.8]])Sn(n,r.x+o,r.z+c)&&(a=!1);if(a)return r}return{...t}}function IM(n,t,e,i){const s=u=>Math.hypot(u.x-n.start.x,u.z-n.start.z)<1||Math.hypot(u.x-n.goal.x,u.z-n.goal.z)<1,r=n.spots.filter(u=>!s(u.p)).map(u=>u.p),a=u=>{for(let f=u.length-1;f>0;f--){const d=Math.floor(t()*(f+1));[u[f],u[d]]=[u[d],u[f]]}return u},o=a([...r]),c=[];for(let u=0;u<e;u++){const f=LM(n,o[u%o.length],t,2.5),{g:d,lid:g}=PM();d.position.set(f.x,0,f.z),d.rotation.y=t()*Math.PI*2,i.add(d),c.push({p:f,content:"items",weapons:[],opened:!1,mesh:d,lid:g,openT:0})}const l=a(c.map((u,f)=>f));return eo.forEach((u,f)=>{c.length&&c[l[f%l.length]].weapons.push(u.id)}),{chests:c,keys:[]}}const mu=new vf,Tl=new Map,Al=new Map;async function DM(){await Promise.all(eo.map(async n=>{const t=await mu.loadAsync(n.art);t.colorSpace=De,t.anisotropy=4;const e=t.image;Tl.set(n.id,{tex:t,aspect:e.width/e.height})})),await Promise.all(["mera","phoenix"].map(async n=>{const t=await mu.loadAsync(`fx/${n}.png`);t.colorSpace=De;const e=t.image;Al.set(n,{tex:t,aspect:e.width/e.height})}))}const UM="v6.4",NM=1.2,zM=1.5,FM=2,OM=1/45,BM=1/55,kM=.25,gu=5;class HM{constructor(t){Pt(this,"pr");Pt(this,"min");Pt(this,"max");Pt(this,"t",0);Pt(this,"n",0);Pt(this,"trial",null);Pt(this,"cap",0);Pt(this,"wait",0);Pt(this,"dropped",!1);this.min=Math.min(t,NM),this.max=Math.min(t,FM),this.pr=Math.min(t,zM)}tick(t){if(t>kM)return this.t=this.n=0,!1;if(this.t+=t,this.n++,this.t<1)return!1;const e=this.t/this.n;this.t=this.n=0;const i=this.pr;if(this.trial){const s=this.trial;this.trial=null,e>s.avg*.85?(this.pr=s.pr,this.cap=e):(this.dropped=!0,this.wait=gu)}else e<this.cap*.8&&(this.cap=0),e>Math.max(OM,this.cap*1.25)?this.pr>this.min+.01&&(this.trial={pr:this.pr,avg:e},this.pr=this.min):e<BM&&--this.wait<=0&&(this.pr=Math.min(this.max,this.pr+.1),this.wait=this.dropped?gu:0,this.pr>=this.max&&(this.dropped=!1));return Math.abs(this.pr-i)>.01}}const Vf="bbm-zukan-v1";let je=VM();function VM(){try{const n=JSON.parse(localStorage.getItem(Vf)||"null");if(n&&n.mons)return{mons:n.mons,clears:n.clears??[],bossSeen:n.bossSeen??[]}}catch{}return{mons:{},clears:[],bossSeen:[]}}function ka(){try{localStorage.setItem(Vf,JSON.stringify(je))}catch{}}const gr=()=>{const n=new Date;return`${n.getFullYear()}/${n.getMonth()+1}/${n.getDate()}`};function GM(){var n,t;try{(t=(n=navigator.storage)==null?void 0:n.persist)==null||t.call(n)}catch{}}function WM(){const n=ke.filter(r=>!r.builtin),t=new Set(je.bossSeen??[]),e=[...n].reverse().find(r=>!t.has(r.id)),i=r=>r?{...Si,label:`ゴールのぬし ${r.label}`,art:r.art,src:r.id}:{...Si,src:"boss"};if(e)return{type:i(e),first:!0};const s=[null,...n];return{type:i(s[Math.floor(Math.random()*s.length)]),first:!1}}function XM(n){!n.src||n.src==="boss"||(je.bossSeen=[...new Set([...je.bossSeen??[],n.src])],ka())}function qM(n){var s,r,a,o;if(n.guardian&&n.src){let c=!1;const l=(s=je.mons)[r=Si.id]??(s[r]=(c=!0,{first:gr(),n:0}));l.n++;const h=(a=je.mons)[o=n.src]??(a[o]=(c=!0,{first:gr(),n:0}));return h.boss=(h.boss??0)+1,ka(),c}const t=n.angry??n;let e=je.mons[t.id],i=!1;return e||(e=je.mons[t.id]={first:gr(),n:0},i=!0),n.angry?(e.angry||(e.angry={first:gr(),n:0},i=!0),e.angry.n++):e.n++,ka(),i}function YM(n,t){je.clears.push({date:gr(),sec:Math.round(n),hp:t}),je.clears.length>50&&je.clears.shift(),ka()}const $M=n=>`${Math.floor(n/60)}分${n%60}秒`,_u=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function KM(n,t){const e=[...ke.map(s=>({id:s.id,label:s.label,art:s.art})),{id:Si.id,label:Si.label,art:Si.art}];let i=0;n.innerHTML=e.map(s=>{const r=je.mons[s.id],a=s.id===Si.id;r&&i++;const o=a&&je.clears.length?Math.min(...je.clears.map(l=>l.sec)):0,c=r?[...r.n?[`たおした <b>${r.n}</b>かい`]:[],`はじめて ${r.first}`,...r.angry?[`💢 お怒り <b>${r.angry.n}</b>かい`]:[],...r.boss&&!a?[`👑 ぬしとして <b>${r.boss}</b>かい`]:[],...a&&je.clears.length?[`🏁 クリア <b>${je.clears.length}</b>かい・いちばん はやい ${$M(o)}`]:[]]:["まだ たおしていない"];return`<div class="zk${r?"":" unk"}${a?" zboss":""}${r!=null&&r.angry?" angry":""}">
      <div class="zimg"><img src="${_u(s.art)}" alt="" loading="lazy">${a?'<span class="zmark">👑</span>':r!=null&&r.angry?'<span class="zmark">💢</span>':""}</div>
      <p class="zname">${r?_u(s.label):"？？？"}</p>
      ${c.map(l=>`<p class="zline">${l}</p>`).join("")}
    </div>`}).join(""),t.textContent=`${i} / ${e.length}`}const Ct=n=>document.getElementById(n),Gf=Ct("game"),Dr=new Tx({canvas:Gf,antialias:!0}),$c=new HM(devicePixelRatio);Dr.setPixelRatio($c.pr);const Dn=new Ax;Dn.background=new Yt(10474485);Dn.fog=new fl(12575479,70,230);const Qt=new on(70,1,.03,260);Qt.rotation.order="YXZ";Dn.add(Qt);const Wf=new Kx(15267071,7043664,1.4);Dn.add(Wf);const Rl=new Qx(16773853,2.2);Rl.position.set(-.5,1,.35);Dn.add(Rl);const Ia=[{id:"third",name:"うしろから"},{id:"first",name:"じぶんの目"},{id:"top",name:"うえから"}];let Hn="third";const yr=Ct("startBtn"),Te=SM();Dn.add(Te.group);const Xf=new Ii().setFromObject(Te.group).max.y;Te.group.rotation.order="YXZ";const Rn=new P,Js=new tt(new Zs(.55,.75,32),new Ae({color:16743136,transparent:!0,opacity:.85,depthWrite:!1}));Js.rotation.x=-Math.PI/2;Js.position.y=.04;Js.renderOrder=4;Te.group.add(Js);const Kc=wM(),Gi=Kc.group,ZM=EM;let Ue=!0,$o=0,Un={x:0,z:0},qf=0;const Xr=[{pal:TM(),side:-1,p:{x:0,z:0},yaw:0,speed:0,phase:0,cool:0,atk:0,target:null,hit:!1},{pal:AM(),side:1,p:{x:0,z:0},yaw:0,speed:0,phase:1.5,cool:.5,atk:0,target:null,hit:!1}];let js=!1,Ur=-1,ln=0,_i=NaN;const xi={x:0,y:0},JM=3;function Yf(){Te.group.visible=Hn!=="first",Js.visible=Hn==="top";const n=Ia.find(t=>t.id===Hn);Ct("viewName").textContent=n.name,Ct("viewBtn").setAttribute("aria-label",`してん: ${n.name}（おすと切りかえ）`)}function jM(){Hn=Ia[(Ia.findIndex(n=>n.id===Hn)+1)%Ia.length].id,Rn.set(0,0,0),Yf()}Yf();const bs=new yM(Gf,Ct("knob"),Ct("stick"),Ct("runBtn"));let pt=null,Mt,Le=[];const I={p:{x:0,z:0},yaw:0,pitch:0,hp:yl,inv:0,kb:{x:0,z:0},speed:0,turn:0};let Ce="title",Ha=0,Nr=[],Cl=[];const re={keys:0,shields:0,shieldT:0,opened:0,weapons:[],cur:-1};let Be=null,io=!1,Zc=!1,Jc=Si,$f=!1;const QM=16730730,t1=8257456;let so=[],Ei=0,Da=!1,vn=null;const ri=[],xu=10,e1=60,Kf=new Ae({color:328450}),Pl=new ae({color:7031344,roughness:1}),ro=new ml(.18,0);function n1(n){if(n.lurk.ground){i1(n);return}const{cell:t,n:e}=n.lurk,i={x:t.x+e.x*.5,z:t.z+e.z*.5},s=1.6*Math.min(n.type.scale,3),r=new tt(new Ja(1,20),Kf);r.scale.set(s*.42,s*.55,1),r.position.set(i.x+e.x*.03,s*.5,i.z+e.z*.03),r.rotation.y=Math.atan2(e.x,e.z),pt.add(r),so.push({spot:{x:i.x+e.x*(xn+.02),z:i.z+e.z*(xn+.02)},n:e,ground:!1,r:1.1});for(let a=0;a<22;a++){const o=new tt(ro,Pl);o.scale.setScalar(.5+Math.random()*1.6),o.position.set(i.x+e.x*.4+(Math.random()-.5)*s*.6,.3+Math.random()*s*.8,i.z+e.z*.4+(Math.random()-.5)*s*.6);const c=3+Math.random()*5,l=new P(e.x*c+(Math.random()-.5)*3,1+Math.random()*4,e.z*c+(Math.random()-.5)*3);pt.add(o),ri.push({m:o,v:l,rest:!1,t:0,s:o.scale.x})}Ei=.5,Wt.dmg.classList.remove("good"),Wt.dmg.textContent=`ドーン！ ${n.type.label}が かべから！`,mn=1.6}function i1(n){const{cell:t}=n.lurk,e=.9*Math.min(n.type.scale,3),i=new tt(new Ja(e,24),Kf);i.rotation.x=-Math.PI/2,i.position.set(t.x,.03,t.z),pt.add(i),so.push({spot:{...t},n:{x:0,z:0},ground:!0,r:e});for(let s=0;s<26;s++){const r=new tt(ro,Pl);r.scale.setScalar(.5+Math.random()*1.6);const a=Math.random()*Math.PI*2,o=Math.random()*e;r.position.set(t.x+Math.cos(a)*o,.2,t.z+Math.sin(a)*o);const c=1.5+Math.random()*3,l=new P(Math.cos(a)*c,5+Math.random()*5,Math.sin(a)*c);pt.add(r),ri.push({m:r,v:l,rest:!1,t:0,s:r.scale.x})}Ei=.5,Wt.dmg.classList.remove("good"),Wt.dmg.textContent=`ドーン！ ${n.type.label}が じめんから！`,mn=1.6}let _r=0;function s1(n,t,e){const i=[[1,0],[-1,0],[0,1],[0,-1]].sort(()=>t()-.5);for(const[s,r]of i)for(let a=0;a<4;a++){const o=(t()-.5)*5;let c=n.x-r*o,l=n.z+s*o;for(let f=0;f<40&&!Sn(Mt,c,l);f++)c+=s*.5,l+=r*.5;const h={x:Math.floor(c)+.5,z:Math.floor(l)+.5},u=`${h.x},${h.z}`;if(!(e.has(u)||Sn(Mt,h.x-s,h.z-r))&&!(Mt.kind&&Mt.kind[Math.floor(h.z)*Mt.w+Math.floor(h.x)]!==Lr))return e.add(u),{cell:h,n:{x:-s,z:-r}}}return null}let Sr,Er=[];function Zf(n){const t=pt.getObjectByName("gate"),e=pt.getObjectByName("goalBeam"),i=pt.getObjectByName("goalLight");e.material.color.set(n),t.material.color.set(n),t.material.emissive.set(n),i.color.set(n)}let wr=[],Jf=0;function jf(n,t,e=0){var x;pt&&Dn.remove(pt),pt=new le,Mt=ov(n),Sr=new nv(Mt),Er=[],wr=[],Qn=null,pt.add(gv(Mt));const i=new tt(new de(.9,.9,60,16,1,!0),new Ae({color:8257456,transparent:!0,opacity:.35,depthWrite:!1,side:Xe}));i.position.set(Mt.goal.x,30,Mt.goal.z),pt.add(i);const s=new tt(new yn(1.1,.12,12,40),new ae({color:8257456,emissive:4063114,emissiveIntensity:1.6}));s.position.set(Mt.goal.x,1.4,Mt.goal.z),s.name="gate",pt.add(s);const r=new Jx(6160288,3,7,1.5);r.position.set(Mt.goal.x,1.6,Mt.goal.z),r.name="goalLight",i.name="goalBeam",pt.add(r);const a=ks(n*7+1),o=Mt.spots.filter(m=>m.depth>=qo&&!Pi(Mt,Mt.start,m.p)),c=Math.max(1,...o.map(m=>m.depth));Le=[];const l=[...t].sort((m,p)=>p.type.scale-m.type.scale).flatMap(m=>Array.from({length:m.n},(p,v)=>({t:m.type,wall:v<m.w}))),h=new Map,u=new Set;for(const{t:m,wall:p}of l){if(!o.length)break;let v=o[0],M=-1/0;for(const A of o){const R=(A.depth-qo)/Math.max(1,c-qo),y=(m.bias===0?1-Math.abs(R-.5)*2:m.bias>0?R:1-R)*.6+a()*.8-(h.get(A)??0)*.7;y>M&&(M=y,v=A)}h.set(v,(h.get(v)??0)+1);let _=null;const T={x:v.p.x+(a()-.5)*1.5,z:v.p.z+(a()-.5)*1.5};p&&(_=(a()<.5?s1(v.p,a,u):null)??{cell:T,n:{x:0,z:0},ground:!0});const w=new Fa(m,T,Mt,Sr,a,_);Le.push(w),pt.add(w.mesh)}so=[];const f=IM(Mt,ks(n*13+5),e,pt);Nr=f.chests,Cl=f.keys,Object.assign(re,{keys:0,shields:0,shieldT:0,opened:0,weapons:[],cur:-1}),In=0,Zt=null,Ps=0;for(const m of Ji)pt.remove(m.m);Ji.length=0,Is.length=0,zl.length=0,Cs.length=0;for(const m of Ls)m.el.remove();Ls.length=0,Zi.length=0,zr=ts=es=0,$i=null,Xa=99,cn=Ua=0,Il(),io=!1,Zc=!1,Be=new Fa(Jc,{...Mt.goal},Mt,Sr,Math.random),Be.home={...Mt.goal},Be.guardR=Wc,Le.push(Be),pt.add(Be.mesh),Zf(QM),Dn.add(pt),I.p={...Mt.start},I.hp=yl,I.inv=0,I.kb={x:0,z:0},I.speed=I.turn=0,I.pitch=0;let d=0,g=-1;for(let m=0;m<8;m++){const p=m/8*Math.PI*2;let v=0;for(;v<30&&yf(Mt,I.p,{x:I.p.x-Math.sin(p)*v,z:I.p.z-Math.cos(p)*v});)v+=.5;v>g&&(g=v,d=p)}I.yaw=d,_r=0,js=!1,Ur=-1;for(const m of Xr)m.shot&&(pt==null||pt.remove(m.shot.m)),m.shot=null,m.regrow=void 0,(x=m.pal.nose)==null||x.scale.setScalar(1),m.pal.nose&&(m.pal.nose.visible=!0);Ue=!0,Un={...I.p},pt.add(Gi)}function Qf(){Ue&&(Ue=!1,Un={x:I.p.x+Math.cos(I.yaw)*.8,z:I.p.z-Math.sin(I.yaw)*.8},qf=I.yaw,Li(Mt,Un,.4),I.speed*=.3)}function Ll(){if(!(Ce!=="play"||oi())){if(Ue){Qf(),fn("バイクを おりた");return}Math.hypot(Un.x-I.p.x,Un.z-I.p.z)>Pf||(Ue=!0,I.p={...Un},Li(Mt,I.p,xn),fn("バイクに のった！ ぶつかって こうげき"))}}const Va=1.05,Ga=.55;function td(){js=!0;const n=Math.cos(I.yaw),t=-Math.sin(I.yaw),e=-Math.sin(I.yaw),i=-Math.cos(I.yaw);for(const s of Xr)s.p={x:I.p.x+n*s.side*Va+e*Ga,z:I.p.z+t*s.side*Va+i*Ga},Li(Mt,s.p,.3),s.yaw=I.yaw,s.atk=0,s.target=null,pt.add(s.pal.group),We(s.p.x,.5,s.p.z,16777215,16,4);he.ready(),fn("🎅 サンタと トナカイが なかまになった！ いっしょに たたかう！")}function r1(n){if(Ur>0&&(Ur-=n)<=0&&td(),!js)return;const t=-Math.sin(I.yaw),e=-Math.cos(I.yaw),i=Math.cos(I.yaw),s=-Math.sin(I.yaw);for(const r of Xr){r.cool=Math.max(0,r.cool-n);const a=I.p.x+i*r.side*Va+t*Ga,o=I.p.z+s*r.side*Va+e*Ga,c=a-r.p.x,l=o-r.p.z,h=Math.hypot(c,l);if(h>12)r.p={x:a,z:o},Li(Mt,r.p,.3),r.speed=0;else{const f=r.atk>0?0:Math.min(h*5,Math.max(Cf,Gr)*1.15);if(r.speed+=(f-r.speed)*(1-Math.exp(-n*8)),h>.001){const d=Math.min(h,r.speed*n);r.p.x+=c/h*d,r.p.z+=l/h*d}Li(Mt,r.p,.3)}if(r.atk===0&&r.cool===0){let f=null,d=1/0;for(const g of Le){if(g.state==="lurk"||g.state==="emerge")continue;const x=Math.hypot(g.pos.x-r.p.x,g.pos.z-r.p.z)-g.hitR;x<a1(r)&&x<d&&(d=x,f=g)}f&&(r.target=f,r.atk=.001,r.hit=!1)}let u=r.speed>.4?Math.atan2(-c,-l):I.yaw;if(r.atk>0){r.atk+=n/.7;const f=r.target;if(f&&Le.includes(f)&&(u=Math.atan2(-(f.pos.x-r.p.x),-(f.pos.z-r.p.z))),!r.hit&&r.atk>=r.pal.hitAt){if(r.hit=!0,r.pal.nose)c1(r,f&&Le.includes(f)?f:null);else if(f&&Le.includes(f)&&Math.hypot(f.pos.x-r.p.x,f.pos.z-r.p.z)-f.hitR<qc+.6){const d=-Math.sin(r.yaw),g=-Math.cos(r.yaw);We(r.p.x+d*.5,.2,r.p.z+g*.5,15261904,10,3),tr(f,Lf,r.p,!1,!0)}}r.atk>=1&&(r.atk=0,r.cool=sM,r.target=null)}r.yaw+=Math.atan2(Math.sin(u-r.yaw),Math.cos(u-r.yaw))*(1-Math.exp(-n*10)),r.phase+=n*Math.min(8,r.speed*4),l1(r,n)}}function a1(n){return n.pal.nose?qc*2:qc}const o1=new ge(1,14,10),Ko=new P;function c1(n,t){const e=n.pal.nose;e.getWorldPosition(Ko);const i=new tt(o1,Hf);i.scale.setScalar(If),i.position.copy(Ko),pt.add(i);const s=new P(-Math.sin(n.yaw),0,-Math.cos(n.yaw));n.shot={m:i,p:Ko.clone(),target:t,dir:s,t:0},e.visible=!1,he.bo()}function l1(n,t){const e=n.pal.nose;if(!e)return;n.regrow!==void 0&&n.regrow<1&&(n.regrow=Math.min(1,n.regrow+t/.3),e.visible=!0,e.scale.setScalar(Math.max(.01,n.regrow)));const i=n.shot;if(!i)return;i.t+=t;const s=i.target&&Le.includes(i.target)?i.target:null;s&&i.dir.set(s.pos.x-i.p.x,.55*s.type.scale-i.p.y,s.pos.z-i.p.z).normalize(),i.p.addScaledVector(i.dir,rM*t),i.m.position.copy(i.p),i.m.rotation.x+=t*20,Math.floor(i.t/.05)!==Math.floor((i.t-t)/.05)&&We(i.p.x,i.p.y,i.p.z,16747120,2,.6);let r=i.t>.6||Sn(Mt,i.p.x,i.p.z);s&&Math.hypot(s.pos.x-i.p.x,s.pos.z-i.p.z)<s.hitR+If&&(We(i.p.x,i.p.y,i.p.z,16770736,10,3),tr(s,Lf,n.p,!1,!0),r=!0),r&&(pt.remove(i.m),n.shot=null,n.regrow=0,e.scale.setScalar(.01))}function h1(){for(const n of Xr){const t=n.pal.group;if(t.visible=js&&Ce==="play"&&!vn,!t.visible)continue;const e=n.side>0&&n.atk>0?Math.sin(Math.min(1,n.atk/.5)*Math.PI)*.35:0;t.position.set(n.p.x-Math.sin(n.yaw)*e,0,n.p.z-Math.cos(n.yaw)*e),t.rotation.y=n.yaw,n.pal.animate(n.phase,Math.min(1,n.speed/2),n.atk)}}const Wt={hp:Ct("hp"),hpBar:Ct("hpBar"),alert:Ct("alert"),flash:Ct("flash"),run:Ct("runState"),dmg:Ct("dmg"),arrow:Ct("arrow")};let mn=0;function fn(n){Wt.dmg.textContent=n,Wt.dmg.classList.add("good"),mn=1.6}function u1(){var h;const n=Wr[((h=Qs())==null?void 0:h.id)??"fist"],t=Ct("spRing"),e=Ct("spBtn");t.style.display=n&&!Ue?"":"none",e.hidden=!n||Ue,Ct("atkBtn").hidden=Ue;const i=Ct("bikeBtn");i.hidden=!Ue&&(oi()||Math.hypot(Un.x-I.p.x,Un.z-I.p.z)>Pf);const s=Ue?"バイクを<br>おりる":"バイクに<br>のる";i.innerHTML!==s&&(i.innerHTML=s),t.style.setProperty("--sp",In.toFixed(3));const r=In>=1&&!Zt&&!oi();t.classList.toggle("full",r),e.classList.toggle("ready",r);const a=r?n.name.replace(/^(ヘッド|メテオ|クロス|ドラゴン|ストーム|ギガ|カイザー)/,`$1
`):n.short;n&&e.textContent!==a&&(e.textContent=a),Ct("bChest").textContent=`${re.opened}/${Nr.length}`;const o=re.shieldT>0;Ct("bShield").hidden=!o,Ct("bShield").textContent=`防御力アップ中 ${Math.ceil(re.shieldT)}秒`;const c=Ct("shieldBtn");c.disabled=o||re.shields===0;const l=`伝説の<br>ペンダント<br>×${re.shields}`;c.innerHTML!==l&&(c.innerHTML=l)}function ed(){Ce!=="play"||re.shields===0||re.shieldT>0||(re.shields--,re.shieldT=ou,fn(`伝説のペンダント！ ${ou}秒間ダメージはんぶん`))}addEventListener("keydown",n=>{(n.code==="KeyE"||n.code==="KeyQ")&&ed(),!n.repeat&&n.code==="KeyF"&&Ul(),!n.repeat&&n.code==="KeyR"&&Dl(),!n.repeat&&n.code==="KeyB"&&Ll()});const Qs=()=>re.cur>=0?eo.find(n=>n.id===re.weapons[re.cur])??null:null;function Il(){const n=Qs(),t=n?Tl.get(n.id):void 0;Te.setWeapon((t==null?void 0:t.tex)??null,(t==null?void 0:t.aspect)??1,(n==null?void 0:n.kind)==="gun",!!(n!=null&&n.staff)),Ct("weaponBtn").hidden=re.weapons.length<2;const e=Ct("bWeaponImg");e.hidden=!n,n&&(e.src=n.art),Ct("bWeaponName").textContent=n?`${n.name}（${n.attack}）`:`すで（${Rf}）`}function Dl(){Ce!=="play"||re.weapons.length<2||(re.cur=(re.cur+1)%re.weapons.length,Il(),fn(`${Qs().name}にもちかえた`))}let zr=0,ts=0,es=0;const Zi=[],f1=new ge(.14,10,8),d1=new Ae({color:16769126}),Cs=[],p1=new ae({color:11758550,roughness:.8,emissive:5906544,emissiveIntensity:.5});function Ul(){const n=Qs();if(Ce!=="play"||zr>0||oi()||Ue)return;zr=(n==null?void 0:n.cool)??Kv,ts=1,es=2;const t={x:-Math.sin(I.yaw),z:-Math.cos(I.yaw)};if((n==null?void 0:n.kind)==="gun"){let o=t,c=1/0;for(const f of Le){if(f.state==="lurk"||f.state==="emerge")continue;const d=f.pos.x-I.p.x,g=f.pos.z-I.p.z,x=Math.hypot(d,g);x>Xc||x>=c||(d*t.x+g*t.z)/Math.max(.001,x)<Math.cos(20*Math.PI/180)||!Pi(Mt,I.p,f.pos)||(c=x,o={x:d/x,z:g/x})}const l={x:I.p.x+o.x*.5,z:I.p.z+o.z*.5};if(n.staff){const f=id(1.3);f.position.set(l.x,.9,l.z),pt.add(f),Zi.push({m:f,p:l,d:o,went:0,dmg:n.attack,mera:!0}),he.bo();return}const h=new tt(f1,d1);h.position.set(l.x,.9,l.z),pt.add(h),Zi.push({m:h,p:l,d:o,went:0,dmg:n.attack});const u=new tt(sd,new Ae({color:16773280,transparent:!0,blending:Ds,depthWrite:!1}));u.scale.setScalar(4),u.position.set(l.x,.9,l.z),pt.add(u),Ji.push({m:u,v:new P,t:.08,life:.08}),he.shot();return}const e=n?qv:Xv;n?he.swing(n.id==="newdai"?"dai":n.id):he.punch();for(const o of[...Le]){if(o.state==="lurk"||o.state==="emerge")continue;const c=o.pos.x-I.p.x,l=o.pos.z-I.p.z,h=Math.hypot(c,l);h>e+o.hitR||h>.5&&(c*t.x+l*t.z)/h<.5||(tr(o,n?n.attack:Rf,I.p),(n==null?void 0:n.id)==="dai"&&br(o),(n==null?void 0:n.id)==="newdai"&&br(o,.45,!1,!0))}if(!n)return;to({x:I.p.x+t.x*1.4,z:I.p.z+t.z*1.4},1.6);const i=Af[n.id]??16777215,[s,r]=Wv[n.id]??[.26,.07],a=new le;a.add(new tt(new Oe,Fe(i,.7,!1)),new tt(new Oe,Fe(16777215,.95))),a.position.set(I.p.x+t.x*.9,0,I.p.z+t.z*.9),a.rotation.y=I.yaw,pt.add(a),Cs.push({m:a,t:nd,yaw:I.yaw,bw:s,cw:r})}const nd=.26,Ea={x:1.05,y:2.15},vu={x:-1.1,y:.2};function Mu(n,t,e){const s=[],r=[],a=vu.x-Ea.x,o=vu.y-Ea.y,c=Math.hypot(a,o),l=-o/c,h=a/c;for(let f=0;f<=14;f++){const d=t+(e-t)*f/14,g=n/2*Math.pow(Math.max(0,Math.sin(Math.PI*d)),.8),x=Ea.x+a*d,m=Ea.y+o*d;if(s.push(x+l*g,m+h*g,0,x-l*g,m-h*g,0),f<14){const p=f*2;r.push(p,p+1,p+2,p+1,p+3,p+2)}}const u=new Oe;return u.setAttribute("position",new te(s,3)),u.setIndex(r),u}function Fe(n,t,e=!0){return new Ae({color:n,transparent:!0,opacity:t,side:Xe,depthWrite:!1,blending:e?Ds:Ki})}let yu=null;function id(n,t=1){const e=Al.get("mera");yu??(yu=new Ne((e==null?void 0:e.aspect)??.55,1));const i=new Ae({map:(e==null?void 0:e.tex)??null,color:e?16777215:16747040,transparent:!0,opacity:t,alphaTest:.2,depthWrite:!1,side:Xe}),s=new tt(yu,i);return s.scale.setScalar(n),s.userData.h=n,s.renderOrder=6,s}function jc(n,t,e=0){const i=Qt.position.x-n,s=Qt.position.z-t,r=Math.hypot(i,s)||1;_d(zl,n+i/r*.3,t+s/r*.3,1,.13),We(n,.5,t,16752688,5,3),he.bo()}let Ps=0;const sd=new Ne(.12,.12),Ji=[];function We(n,t,e,i,s,r){const a=new Ae({color:i,transparent:!0,blending:Ds,depthWrite:!1,side:Xe});for(let o=0;o<s;o++){const c=new tt(sd,a);c.position.set(n,t,e),c.scale.setScalar(1+Math.random()*1.5);const l=Math.random()*Math.PI*2,h=(Math.random()-.3)*1.2,u=new P(Math.cos(l)*Math.cos(h),Math.sin(h)+.4,Math.sin(l)*Math.cos(h)).multiplyScalar(r*(.5+Math.random()));pt.add(c),Ji.push({m:c,v:u,t:.35,life:.35})}}const Ls=[],wi=new P;function Qc(n,t,e,i,s,r="",a=.9){const o=document.createElement("div");o.className=(s?"num big ":"num ")+r,o.textContent=i,Ct("nums").append(o),Ls.push({el:o,p:new P(n+(Math.random()-.5)*.6,t,e+(Math.random()-.5)*.6),t:0,life:a})}function m1(n){for(let t=Ls.length-1;t>=0;t--){const e=Ls[t];if(e.t+=n,e.t>e.life){e.el.remove(),Ls.splice(t,1);continue}wi.copy(e.p).project(Qt);const i=wi.z>1,s=(wi.x*.5+.5)*innerWidth,r=Math.max(80,(-wi.y*.5+.5)*innerHeight)-e.t*(e.life>1?15:50),a=e.t<.12?.6+e.t/.12*.6:1.2-Math.min(.2,(e.t-.12)*.8);e.el.style.transform=`translate(${s}px,${r}px) translate(-50%,-50%) scale(${a})`,e.el.style.opacity=i?"0":String(Math.min(1,(e.life-e.t)/.3))}}const g1=new Ae({color:5944575,transparent:!0,opacity:.75,depthWrite:!1}),_1=new Ae({color:15924223,transparent:!0,opacity:1,depthWrite:!1}),x1=new Pe(1,1,1),v1=new Ae({color:16765466,transparent:!0,opacity:.8,depthWrite:!1}),M1=new Ae({color:16776160,transparent:!0,opacity:1,depthWrite:!1}),Is=[];function br(n,t=.45,e=!1,i=!1){const s=new le;pt.add(s),Is.push({mo:n,t,next:0,g:s,ground:e,yellow:i}),he.zap()}const gn=new P,nn=new P,Su=new P,Zo=new P,y1=new P(0,1,0);function jn(n,t,e,i,s,r=!1,a=6){let o=t.clone();for(let c=1;c<=a;c++){const l=t.clone().lerp(e,c/a);c<a&&l.add(new P((Math.random()-.5)*i,(Math.random()-.5)*i*.5,(Math.random()-.5)*i)),l.y=Math.max(.05,l.y),Zo.subVectors(l,o);const h=Zo.length();Su.addVectors(o,l).multiplyScalar(.5);for(const[u,f]of[[r?v1:g1,s*2.6],[r?M1:_1,s]]){const d=new tt(x1,u);d.position.copy(Su),d.quaternion.setFromUnitVectors(y1,Zo.clone().normalize()),d.scale.set(f,h,f),d.renderOrder=7,n.add(d)}o=l}}function S1(n){for(let t=Is.length-1;t>=0;t--){const e=Is[t];if(e.t-=n,e.next-=n,e.t<=0){pt.remove(e.g),Is.splice(t,1);continue}if(e.next>0)continue;e.next=.05,e.g.clear();const i=e.mo.type.scale,s=1.6*i,r=e.mo.pos.x,a=e.mo.pos.z;for(let o=0;o<(e.ground?0:3);o++){const c=Math.random()*Math.PI*2,l=c+1.5+Math.random()*2;gn.set(r+Math.cos(c)*.45*i,s*(.2+Math.random()*.7),a+Math.sin(c)*.45*i),nn.set(r+Math.cos(l)*.45*i,s*(.2+Math.random()*.7),a+Math.sin(l)*.45*i),jn(e.g,gn,nn,.5*i,.035*Math.min(2,i),e.yellow)}if(!e.ground&&Math.random()<.6&&(gn.set(r+(Math.random()-.5)*i,s+1.5,a+(Math.random()-.5)*i),nn.set(r,s*.6,a),jn(e.g,gn,nn,.6,.045*Math.min(2,i),e.yellow)),e.ground)for(let o=0;o<7;o++){const c=Math.random()*Math.PI*2,l=1.2,h=3+Math.random()*6;gn.set(r+Math.cos(c)*l,.08,a+Math.sin(c)*l),nn.set(r+Math.cos(c)*(l+h),.08,a+Math.sin(c)*(l+h)),jn(e.g,gn,nn,1,.06)}}}let In=0,Zt=null;const Ts=1,Wa=2,rd=.35,Tr=6,E1=.12,ad=()=>(Zt==null?void 0:Zt.id)==="fist"&&Zt.t<Ts+Wa+rd;let cn=0,Ua=0;const od=.9,Eu=.48,wu=.8,w1=20;let cd=null;const bu=18,Tu=1.2,Jo=.45,b1=2,Es=.5,T1=.95,A1=.8;let vi=0;const R1=new Yt(10474485),C1=new Yt(1778488),P1=new Yt(12575479),L1=new Yt(2765128),Au=(()=>{const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new ci(n)})();function ld(n){return Te.hand.getWorldPosition(new P).add(new P(0,n,0))}let jo=0,Qn=null,$i=null,Nl="";const I1=Tr/2,D1=3,U1=()=>Nl==="newdai"&&cn>.02;let Xa=99;const hd=()=>!!$i||Xa<eM||!!Zt&&Zt.id!=="fist",oi=()=>ad()||hd()||cn>.02;function N1(){if(!ad())return null;const n=Zt.t,t=Xf-E1,e=s=>s*s*(3-2*s);if(n<Ts){const s=n/Ts;return{y:s<.5?Tr*(1-(1-s/.5)**2):Tr-(Tr-t)*((s-.5)/.5)**2,rx:-Math.PI*e(Math.min(1,s/.6)),kick:.3}}if(n<Ts+Wa)return{y:t,rx:-Math.PI,kick:1};const i=Math.min(1,(n-Ts-Wa)/rd);return{y:t*(1-i)+1.2*Math.sin(Math.PI*i),rx:-Math.PI-Math.PI*e(i),kick:.3}}const z1=new ge(1,48,16,0,Math.PI*2,0,Math.PI/2),F1=(()=>{const n=document.createElement("canvas");n.width=4,n.height=128;const t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,64);return e.addColorStop(0,"rgba(255,255,255,.25)"),e.addColorStop(.7,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,1)"),t.fillStyle=e,t.fillRect(0,0,4,64),t.fillStyle="#fff",t.fillRect(0,64,4,64),new ci(n)})(),O1=Array.from({length:10},(n,t)=>new yn(.25+t*.17,.03+t*.007,4,28,4.4)),B1=new Ne(.16,.09),k1=[8376426,12118406,15268863].map(n=>Fe(n,.9,!1));function H1(){const n=new le;O1.forEach((t,e)=>{const i=e%3===1?.5:.3,s=new tt(t,Fe(e%3===1?16777215:e%2?13825535:8377343,i,!1));s.material.userData.base=i,s.rotation.x=Math.PI/2,s.rotation.z=e*1.3,s.position.y=e*.34,n.add(s)});for(let t=0;t<10;t++){const e=new tt(B1,k1[t%3]),i=Math.random()*3.2,s=Math.random()*Math.PI*2,r=.4+i*.4+Math.random()*.3;e.position.set(Math.cos(s)*r,i,Math.sin(s)*r),e.rotation.set(Math.random()*3,Math.random()*3,0),e.userData.op=1,n.add(e)}return n}const V1=[1,1.4,1.8].map((n,t)=>new yn(n,.04-t*.008,4,40,3.6)),Ru=new de(.5,.5,1,24,1,!0).translate(0,.5,0);function Cu(n,t,e,i,s,r,a=.7){if(n.length>=60||Math.hypot(t-Qt.position.x,e-Qt.position.z)<2.5+s*.6)return;const o=new tt(Ru,Fe(r,1,!1));o.add(new tt(Ru,Fe(16777215,.8))),o.children[0].scale.set(.35,1,.35),o.material.map=Fr,o.position.set(t,0,e),o.scale.set(s,i,s);const c=(.18+Math.random()*.87)*(Math.random()<.5?-1:1);o.rotation.set(0,Math.random()*Math.PI*2,c),pt.add(o),n.push({m:o,v:new P,t:a,life:a,grow:0,pillar:s})}new Ne(1,1.4);const G1=(()=>{const n=document.createElement("canvas");n.width=64,n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(32,108,4,32,90,70);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,.85)"),e.addColorStop(1,"rgba(255,255,255,.35)"),t.fillStyle=e;const i=(r,a,o,c,l)=>{t.beginPath(),t.moveTo(r,a),t.quadraticCurveTo(c-2,(a+l)*.5,c,l-12),t.bezierCurveTo(c+1,l+6,o-1,l+6,o,l-12),t.quadraticCurveTo(o+2,(a+l)*.5,r,a),t.fill()};i(32,0,8,56,112),i(14,34,4,30,108),i(51,22,34,62,108);const s=new ci(n);return s.colorSpace=De,s})(),W1=100,X1=new Ne(1.1,2.6).translate(0,1.3,0);(()=>{const n=document.createElement("canvas");n.width=64,n.height=96;const t=n.getContext("2d"),e=t.createRadialGradient(32,66,2,32,60,34);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(32,2),t.bezierCurveTo(46,30,62,50,58,70),t.bezierCurveTo(54,92,10,92,6,70),t.bezierCurveTo(2,50,18,30,32,2),t.fill();const i=new ci(n);return i.colorSpace=De,i})();const qa=Wr.hasha.arc*Math.PI/180,tl=new de(1,1,2.6,72,1,!0,Math.PI-qa/2,qa).translate(0,1.3,0),ud=new de(1.002,1.002,.18,72,1,!0,Math.PI-qa/2,qa).translate(0,.5,0),Fr=(()=>{const n=document.createElement("canvas");n.width=4,n.height=64;const t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,64);return e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.6,"rgba(255,255,255,.6)"),e.addColorStop(1,"rgba(255,255,255,1)"),t.fillStyle=e,t.fillRect(0,0,4,64),new ci(n)})();new ge(.22,10,8);function fd(n){var t;In>=1||(In=Math.min(1,In+n),In>=1&&(he.ready(),fn(`${Wr[((t=Qs())==null?void 0:t.id)??"fist"].name}がたまった！`)))}function Pu(n,t,e){if(n.S.arc>=360)return!0;const i=t-n.c.x,s=e-n.c.z,r=Math.hypot(i,s);return r<1.5?!0:(i*-Math.sin(n.yaw)+s*-Math.cos(n.yaw))/r>=Math.cos(n.S.arc/2*Math.PI/180)}function dd(n){const t=n.arc*Math.PI/180,e=new tt(new Zs(.9,1,64,1,Math.PI/2-t/2,t),Fe(n.color,.9,!1));return e.rotation.x=-Math.PI/2,e.position.y=.12,e}function pd(){var t;const n=((t=Qs())==null?void 0:t.id)??"fist";Ce!=="play"||In<1||Zt||oi()||Ue||Wr[n]&&(In=0,es=2,n==="fist"?md(n):($i={id:n,t:0},Nl=n,he.jump()))}function md(n){const t=Wr[n];n!=="fist"&&(ts=1),es=2;const e={x:-Math.sin(I.yaw),z:-Math.cos(I.yaw)},i={...I.p};let s={...I.p};if(n==="dai")for(const c of[9,6,3]){const l={x:I.p.x+e.x*c,z:I.p.z+e.z*c};if(!Sn(Mt,l.x,l.z)&&!Qa(Mt,I.p.x+e.x*c*.5,I.p.z+e.z*c*.5)){s=l;break}}const r=n==="dai"&&(cd??Math.random()<.5),a=new le;a.position.set(i.x,0,i.z),a.rotation.y=I.yaw,pt.add(a);const o={S:t,id:n,c:i,yaw:I.yaw,t:0,delay:n==="dai"?r?Tu:wu:n==="gauntlet"?od:n==="fist"?Ts:0,hit:new Set,g:a,chips:0,boomed:!1,shots:[],drop:s,fl:0,parts:[],sword:null,ring:null,wall:null};if(Zt=o,n==="newdai"&&(o.delay=b1),n==="burn"&&(o.delay=A1),n==="fist")he.jump();else if(n==="newdai"){o.elec=new le,pt.add(o.elec),o.elecT=0;const c=Fe(16773258,0,!0);c.map=Au,o.glow=new tt(new Ne(1,1),c),pt.add(o.glow),o.angs=Array.from({length:16},(l,h)=>h/16*Math.PI*2+Math.random()*.3),he.jump()}else if(n==="burn"){const c=new Set;let l=t.r;Qt.updateMatrixWorld();for(const m of Le){if(m.state==="lurk"||m.state==="emerge")continue;const p=Math.hypot(m.pos.x-i.x,m.pos.z-i.z);wi.set(m.pos.x,.8*m.type.scale,m.pos.z).project(Qt);const v=wi.z<1&&Math.abs(wi.x)<1&&Math.abs(wi.y)<1&&Pi(Mt,I.p,m.pos);(p<=t.r||v)&&(c.add(m),l=Math.max(l,p))}o.targets=c,o.reach=l;const h=Al.get("phoenix"),u=7,f=new le,d=Fe(16751152,.55,!0);d.map=Au;const g=new tt(new Ne(u*1.5,u*1.5),d);g.position.z=-.05;const x=new tt(new Ne(u*((h==null?void 0:h.aspect)??.9),u),new Ae({map:(h==null?void 0:h.tex)??null,transparent:!0,alphaTest:.35,side:Xe}));x.renderOrder=6,f.add(g,x),f.scale.setScalar(.05),pt.add(f),o.bird=f,he.flame()}else if(n==="dai"){if(r){o.swords=[];for(let l=0,h=0;l<bu&&h<80;h++){const u=I.yaw+(Math.random()<.7?(Math.random()-.5)*2.4:Math.random()*Math.PI*2),f=3+Math.random()*14,d=i.x-Math.sin(u)*f,g=i.z-Math.cos(u)*f;if(Sn(Mt,d,g))continue;const x=Jo+(Tu-Jo)*(l/(bu-1))*(.85+Math.random()*.15);o.swords.push(Lu(2.4,d,g,12,1,x-Jo,x,!1)),l++}}else{const l=Lu(7.2,s.x,s.z,w1,1,0,wu,!0);o.sword=l,o.swords=[l]}he.fall()}else o.ring=dd(t),a.add(o.ring),q1(o),Wt.flash.classList.remove("hit","strash"),Wt.flash.offsetWidth,Wt.flash.classList.add("strash");fn(`${t.name}！！`)}function q1(n){const t=n.S.arc*Math.PI/180;if(n.id==="hasha"){const e=new tt(tl,Fe(Af.hasha,.85,!1));e.material.map=Fr;const i=new tt(ud,Fe(16777215,.9));e.add(i),n.g.add(e),n.wall=e;const s=new tt(tl,Fe(16774856,.7,!1));s.material.map=Fr,n.g.add(s),n.wall2=s,We(Te.group.position.x,Te.group.position.y+.3,Te.group.position.z,16769136,30,9),he.cross()}else if(n.id==="gauntlet"){for(let i=0;i<7;i++){const s=H1();pt.add(s),n.shots.push({m:s,a:n.S.arc>=360?t*i/7:-t/2+t*i/6,stop:n.S.r,whirl:i})}const e=new le;V1.forEach((i,s)=>{const r=new tt(i,Fe(s===1?16777215:12578559,.85,!1));r.rotation.set(Math.PI/2+(s-1)*.35,0,s*2),r.position.y=(s-1)*.35,e.add(r)}),pt.add(e),n.aura=e,he.gogo()}else he.flame()}new P;function gd(n,t){for(let e=n.length-1;e>=0;e--){const i=n[e];if(i.t-=t,i.m.position.addScaledVector(i.v,t),i.pillar){const s=1-Math.max(0,i.t)/i.life;i.m.scale.x=i.m.scale.z=i.pillar*(.5+s*1);const r=(1-s)**.7;i.m.material.opacity=r,i.m.children[0].material.opacity=.8*r}else if(i.base){const s=1-Math.max(0,i.t)/i.life,r=Math.sin(Math.PI*Math.min(1,s*1.1))**.6,a=i.ph+Pn;i.m.rotation.set(0,ln,0),i.m.scale.set(i.base*(.85+.15*Math.sin(a*31))*Math.max(.01,r),i.base*Math.max(.01,r)*(.8+.3*Math.sin(a*23)),1),i.m.material.opacity=.9*r}else i.m.quaternion.copy(Qt.quaternion),i.m.scale.multiplyScalar(1+i.grow*t*(i.grow>5?.15:1)),i.m.material.opacity=Math.max(0,i.t/i.life)*.9;i.t<=0&&(pt.remove(i.m),i.m.traverse(s=>{var r;return(r=s.material)==null?void 0:r.dispose()}),n.splice(e,1))}}const zl=[];function _d(n,t,e,i,s=1){if(Math.hypot(t-Qt.position.x,e-Qt.position.z)<2.5||n.length>=W1)return;const r=Fe([16730640,16742944,16756784,16769136][i%4],.92,i%4===3);r.map=G1;const a=new tt(X1,r),o=(1.6+Math.random()*1.6)*s;a.scale.setScalar(.01),a.position.set(t,0,e),pt.add(a);const c=.8+Math.random()*.5;n.push({m:a,v:new P(0,.3,0),t:c,life:c,grow:0,base:o,ph:Math.random()*10})}function Lu(n,t,e,i,s,r,a,o){const c=Tl.get("dai"),l=n*((c==null?void 0:c.aspect)??.3),h=new Ne(l,n).rotateZ(Math.PI).translate(0,n/2,0),u=new tt(h,new Ae({map:(c==null?void 0:c.tex)??null,alphaTest:.5,side:Xe,transparent:!0})),f=new tt(new Ne(l*.7,n*1.7).translate(0,n*1.85,0),Fe(12576511,.8,!1));f.material.map=Fr,u.add(f),u.visible=!1,pt.add(u);const d=new tt(new Zs(.8,1,32),Fe(8176895,.2,!1));d.rotation.x=-Math.PI/2,d.position.set(t,.06,e),d.visible=!1,pt.add(d);const g=i*.6;return u.userData={x:t,z:e,top:i,side:s,off:g,t0:r,at:a,big:o,mark:d,ms:o?1:.4,landed:!1},u}function Y1(n,t){const e=n.userData;if(e.landed||t<e.t0)return!1;const i=Math.min(1,(t-e.t0)/(e.at-e.t0)),s=.35*i+.65*i*i,r=Math.cos(ln),a=-Math.sin(ln);return n.visible=!0,n.position.set(e.x+r*e.side*e.off*(1-s),e.top*(1-s)-(e.big?1.2:.5)*i,e.z+a*e.side*e.off*(1-s)),n.rotation.set(0,ln,-e.side*Math.atan2(e.off,e.top)),n.children[0].visible=i<1,e.mark&&(e.mark.visible=!0,e.mark.scale.setScalar(e.ms*(4-2.8*i)),e.mark.material.opacity=.25+.65*i),i<1&&Math.random()<(e.big?.6:.15)&&We(n.position.x,n.position.y+.3,n.position.z,12576511,2,2),i>=1?(e.landed=!0,e.mark&&(pt.remove(e.mark),e.mark=null),!0):!1}function $1(n){if(!Zt)return;const t=Zt;if(t.t+=n,t.swords){for(const l of t.swords)Y1(l,t.t)&&!l.userData.big&&(We(l.position.x,.6,l.position.z,12576511,8,5),he.hit(!1));const c=Math.min(1,t.t/t.delay);if(!t.boomed&&c>=1){t.boomed=!0,Wt.flash.classList.remove("hit","strash"),Wt.flash.offsetWidth,Wt.flash.classList.add("strash"),he.boom(),t.ring=new tt(new Zs(.86,1,64),Fe(t.S.color,.9,!1)),t.ring.rotation.x=-Math.PI/2,t.ring.position.y=.12;const l=Fe(8176895,.75,!1);l.map=F1,t.wall=new tt(z1,l),vl([90,40,90,40,90,40,160]),t.g.add(t.ring,t.wall);const h=t.sword?t.drop:t.c;br({pos:h,type:{scale:4.5}},1.6,!0),We(h.x,1.5,h.z,16777215,30,10),We(h.x,1.5,h.z,9427199,30,8)}}if(t.id==="fist"&&!t.boomed&&t.t>=t.delay){t.boomed=!0,he.zubo(),t.ring=dd(t.S),t.ring.material.opacity=.6;const c=new tt(tl,Fe(16777215,.4,!1));c.material.map=Fr,c.add(new tt(ud,Fe(16777215,.5))),t.g.add(t.ring,c),t.wall=c,We(I.p.x,.3,I.p.z,13148272,24,5),Qc(I.p.x,1.2,I.p.z,"たすけてーー！",!0,"help",Wa)}const e=t.t-t.delay,i=Math.min(1,Math.max(0,e)/t.S.expand),s=t.S.r*(t.id==="gauntlet"||t.id==="hasha"?i:1-(1-i)**2),r=t.delay+Math.max(t.S.expand+.6,t.swords?2:0),a=e<t.S.expand?1:Math.max(0,1-(e-t.S.expand)/.6);if(t.id==="newdai"&&K1(t,n,e,s,a),t.id==="burn"&&J1(t,n,e,i),t.ring&&(t.ring.scale.set(Math.max(.01,s),Math.max(.01,s),1),t.ring.material.opacity=(t.id==="fist"?.6:.9)*a),t.wall&&(t.id==="hasha"||t.id==="fist")){t.wall.scale.set(Math.max(.01,s),1+i*1.5,Math.max(.01,s));const c=t.id==="fist"?.5:1;t.wall.material.opacity=.85*c*a,t.wall.children[0].material.opacity=.9*c*a}else t.wall&&(t.wall.scale.set(Math.max(.01,s),Math.max(.01,s*.45),Math.max(.01,s)),t.wall.material.opacity=.75*a*(1-i*.3));if(t.wall2){const c=Math.max(.01,s*.72);t.wall2.scale.set(c,.6+i*1.2,c),t.wall2.material.opacity=.7*a*Math.min(1,i*4)}if(t.id==="hasha"&&e>=0&&e<t.S.expand)for(let c=0,l=Math.floor(t.fl+=n*22);c<l;c++,t.fl--){const h=Math.random()*Math.PI*2;Cu(t.parts,t.c.x-Math.sin(h)*s,t.c.z-Math.cos(h)*s,5+Math.random()*5,.35+Math.random()*.3,c%2?16760864:16770688,.6)}if(t.aura){t.aura.position.copy(Te.group.position).setY(Te.group.position.y+.3),t.aura.rotation.y-=n*14;const c=Math.min(1,t.t/.3)*a;t.aura.children.forEach((l,h)=>{l.rotation.z+=n*(6+h*3),l.material.opacity=.85*c}),t.aura.scale.setScalar(1+Math.max(0,e)*.8)}if(t.id==="gauntlet"&&e>=0&&e<t.S.expand)for(let c=0,l=Math.floor(t.fl+=n*30);c<l;c++,t.fl--){const h=t.shots[Math.random()*t.shots.length|0];We(h.m.position.x,.2,h.m.position.z,c%2?15268863:14207136,3,4)}if(t.swords&&e>1.5)for(const c of t.swords)c.material.opacity=Math.max(0,1-(e-1.5)/.5);for(const c of t.shots){if(c.whirl!==void 0&&(c.m.rotation.y-=n*16),c.whirl!==void 0&&e<0){const m=t.t/t.delay;c.m.position.set(t.c.x-Math.sin(t.yaw)*2.5,c.whirl*Eu*m,t.c.z-Math.cos(t.yaw)*2.5);const p=.5+m*.5+c.whirl*.08;c.m.scale.set(p,.6,p),c.m.visible=!0;continue}const l=c.whirl!==void 0?(1-i)**2*.9:0;if(c.whirl!==void 0){const m=1.3+i*1.4;c.m.scale.set(m,.6+.9*Math.min(1,i*3),m)}const h=t.yaw+c.a+l,u=-Math.sin(h),f=-Math.cos(h);e>=0&&s<c.stop&&Qa(Mt,t.c.x+u*s,t.c.z+f*s)&&(c.stop=s);const d=Math.max(0,Math.min(s,c.stop)-(c.lag??0)*Math.min(1,i*3)),g=c.whirl!==void 0?c.whirl*Eu*(1-i)**2:.9;c.m.position.set(t.c.x+u*(d+.6),g,t.c.z+f*(d+.6)),c.m.visible=a>0&&(d<c.stop||e<t.S.expand);const x=c.m.userData.op??1;c.m.traverse(m=>{const p=m.material;p&&(p.opacity=(p.userData.base??(p.blending===Ds?1:.6))*x*a)})}const o=c=>{t.fl+=n*c;const l=Math.floor(t.fl);return t.fl-=l,l};if(t.id==="dragon"&&e>=0&&e<t.S.expand+.8)for(let c=0,l=o(e<t.S.expand?110:60);c<l;c++){const h=Math.random()*Math.PI*2,u=e<t.S.expand&&c%3?Math.max(1.8,s*(.75+.25*Math.random())):1.8+Math.random()*Math.max(0,s-1.8);_d(t.parts,t.c.x-Math.sin(h)*u,t.c.z-Math.cos(h)*u,c)}if(gd(t.parts,n),e>=0){for(const c of[...Le]){if(t.hit.has(c)||c.state==="lurk"||c.state==="emerge"||t.targets&&!t.targets.has(c))continue;const l=t.targets?xd(t,i):s;Math.hypot(c.pos.x-t.c.x,c.pos.z-t.c.z)>l+c.hitR||!Pu(t,c.pos.x,c.pos.z)||(t.hit.add(c),We(c.pos.x,.8*c.type.scale,c.pos.z,t.S.color,10,5),tr(c,t.S.attack,t.c,!0),t.id==="dai"&&br(c),t.id==="newdai"&&br(c,.9,!1,!0),t.id==="burn"&&jc(c.pos.x,c.pos.z,c.hitR*1.5),t.id==="hasha"&&Cu(t.parts,c.pos.x,c.pos.z,12,Math.min(1,.5*c.type.scale),16760864,.9))}if(to(t.c,s,(c,l)=>Pu(t,c,l)),e<t.S.expand&&t.chips<70)for(let c=0;c<12;c++){const l=t.yaw+(Math.random()-.5)*(Math.min(360,t.S.arc)*Math.PI/180),h=-Math.sin(l),u=-Math.cos(l),f=t.c.x+h*s,d=t.c.z+u*s;if(Sn(Mt,f,d))for(let g=0;g<2;g++){const x=new tt(ro,Pl);x.scale.setScalar(.4+Math.random()),x.position.set(f-h*.6,.5+Math.random()*3,d-u*.6);const m=new P(-h*(2+Math.random()*3),2+Math.random()*4,-u*(2+Math.random()*3));pt.add(x),ri.push({m:x,v:m,rest:!1,t:0,s:x.scale.x}),t.chips++}}}if(t.t>=r&&!t.parts.length){pt.remove(t.g);for(const c of t.swords??[])pt.remove(c),c.userData.mark&&pt.remove(c.userData.mark);t.aura&&pt.remove(t.aura),t.elec&&pt.remove(t.elec),t.glow&&pt.remove(t.glow),t.bird&&pt.remove(t.bird);for(const c of t.shots)pt.remove(c.m);Zt=null}}function K1(n,t,e,i,s){const r=ld(.75),a=n.glow.material,o=Math.min(1,Math.max(0,(n.t-Es)/T1));if(n.glow.position.copy(r),n.glow.quaternion.copy(Qt.quaternion),n.glow.scale.setScalar(e<0?.4+o*1.6+Math.sin(n.t*40)*.12:Math.max(.01,2+e*30)),a.opacity=e<0?Math.min(1,o*1.5):Math.max(0,1-e/.25),e>=0&&!n.boomed&&(n.boomed=!0,ts=1,Wt.flash.classList.remove("hit","strash"),Wt.flash.offsetWidth,Wt.flash.classList.add("strash"),he.boom(),he.zap(),vl([90,40,90,40,160]),We(r.x,r.y,r.z,16774816,40,12)),(n.elecT-=t)>0)return;n.elecT=.05;const c=n.elec;if(c.clear(),n.t>Es-.15&&n.t<Es+.45){const l=Math.cos(ln),h=-Math.sin(ln),u=-Math.sin(ln),f=-Math.cos(ln);gn.set(r.x+l*9+u*6+(Math.random()-.5)*2,r.y+16,r.z+h*9+f*6+(Math.random()-.5)*2),jn(c,gn,r,1.6,.1,!0,10),Math.random()<.6&&(nn.set(r.x+l*6+u*8,r.y+14,r.z+h*6+f*8),jn(c,nn,r,1.2,.04,!0,8)),n.t>=Es&&n.t<Es+.06&&(he.zap(),Wt.flash.classList.remove("hit","strash"),Wt.flash.offsetWidth,Wt.flash.classList.add("strash"))}if(e<0&&n.t>Es){for(let l=0;l<2+o*4;l++){const h=Math.random()*Math.PI*2,u=(Math.random()-.3)*2,f=.4+o*.9;nn.set(r.x+Math.cos(h)*Math.cos(u)*f,r.y+Math.sin(u)*f,r.z+Math.sin(h)*Math.cos(u)*f),jn(c,r,nn,.25,.02,!0,4)}Math.random()<.5&&(nn.set(Te.group.position.x,Te.group.position.y+.1,Te.group.position.z),jn(c,r,nn,.3,.02,!0,4))}if(e>=0&&s>0){const h=n.c.x,u=n.c.z;e<.35&&(gn.set(h,.1,u),jn(c,r,gn,1.2,.08,!0,8));for(const f of n.angs){if(Math.random()>.6+.4*s)continue;const d=f+(Math.random()-.5)*.15,g=Math.max(1,i*(.75+.25*Math.random()));gn.set(h,.1,u),nn.set(h+Math.cos(d)*g,.1,u+Math.sin(d)*g),jn(c,gn,nn,Math.min(5,g*.12),.07+.08*s,!0,Math.max(6,Math.min(16,Math.round(g/2.5))))}}}const Z1=5;function Qo(n,t){const e={x:-Math.sin(n.yaw),z:-Math.cos(n.yaw)},i={x:Math.cos(n.yaw),z:-Math.sin(n.yaw)},s=xd(n,t),r=Math.min(50,1.15*(s+3)),a=-r*Math.cos(Math.PI*(Z1+1)*t);return{x:n.c.x+e.x*s+i.x*a,y:5.5+s*.1,z:n.c.z+e.z*s+i.z*a,lat:a,W:r}}function xd(n,t){return 7+Math.max(0,(n.reach??n.S.r)-7)*t**1.4}function J1(n,t,e,i){const s=n.bird,r=s.children[1],a=Qo(n,0);let o,c,l,h=1,u=0;if(n.t<.6){const g=n.t/.6,x=ld(.9);o=x.x+(a.x-x.x)*g,c=x.y+(a.y-x.y)*g,l=x.z+(a.z-x.z)*g,h=.05+.95*g*g,u=-1}else if(e<0)({x:o,y:c,z:l}=a),u=-1;else{const g=Qo(n,i),x=Qo(n,Math.min(1,i+.01));({x:o,y:c,z:l}=g),u=(x.lat-g.lat)/(.01*n.S.expand)/Math.max(4,g.W*3),h=1-.3*i,n.boomed||(n.boomed=!0,he.boom(),Wt.flash.classList.remove("hit","strash"),Wt.flash.offsetWidth,Wt.flash.classList.add("strash"))}s.position.set(o,c,l),s.quaternion.copy(Qt.quaternion);const f=Math.atan2(.35,Math.max(-1,Math.min(1,u)))+Math.PI/2;n.t<.05&&(r.rotation.z=f),r.rotation.z+=(f-r.rotation.z)*(1-Math.exp(-t*14)),s.scale.set(h,h*(1+Math.sin(n.t*14)*.08),h),s.visible=e<n.S.expand+.2;const d=e<n.S.expand?1:Math.max(0,1-(e-n.S.expand)/.2);if(s.children.forEach((g,x)=>{g.material.opacity=(x===0?.55:1)*d}),s.visible&&n.t>.15&&(n.fl+=t*28)>=1&&n.parts.length<70){n.fl=0;const g=id(1.6+Math.random()*1.2,.9);g.position.set(o+(Math.random()-.5)*3*h,c+(Math.random()-.5)*3*h,l+(Math.random()-.5)*3*h),pt.add(g),n.parts.push({m:g,v:new P(0,.6,0),t:.7,life:.7,grow:.6})}}let Iu=0;function tr(n,t,e,i=!1,s=!1){const r=i?n.hit(t,e,I.p,jv,Qv):n.hit(t,e,I.p),a=1.6*n.type.scale,o=i||t>=450;if(Qc(n.pos.x,a*.75,n.pos.z,i?`${t}!!`:String(t),o),We(n.pos.x,a*.5,n.pos.z,i?12578559:o?16769658:16777215,o?14:8,o?6:4),s?he.hit(!1):i||(Ps=Math.max(Ps,o?.08:.05),he.hit(o),fd(1/Vv)),!r){Wt.dmg.classList.add("good"),Wt.dmg.textContent=`${n.type.label}に ${t} ダメージ！（のこり ${n.hp}）`,mn=1.2;return}pt.remove(n.mesh),Le.splice(Le.indexOf(n),1);for(let c=0;c<18;c++){const l=new tt(ro,p1);l.scale.setScalar(.6+Math.random()*1.4),l.position.set(n.pos.x+(Math.random()-.5)*n.r,.4+Math.random()*1.6*n.type.scale,n.pos.z+(Math.random()-.5)*n.r);const h=new P((Math.random()-.5)*5,2+Math.random()*4,(Math.random()-.5)*5);pt.add(l),ri.push({m:l,v:h,rest:!1,t:0,s:l.scale.x})}if(Pn-Iu>.15&&(he.defeat(),Iu=Pn),qM(n.type)&&Qc(n.pos.x,1.6*n.type.scale,n.pos.z,"📖 ずかんに のった！",!0,"help",1.8),n===Be){Be=null,io=!0,Zf(t1),We(Mt.goal.x,2,Mt.goal.z,8257456,40,8),he.ready(),fn(`👑 ${n.type.label}を たおした！ ゴールが ひらいた！`),mn=3;return}if(n.type.angry&&!js&&Ur<0&&(Ur=1.6),i&&Jf++,i&&!n.type.angry&&Math.random()<Iv){wr.push({t:Dv,type:Fv(n.type),p:{...n.pos}}),fn(`${n.type.label}をたおした！ …あれ？ 何かが おこってる…`);return}Er.push({t:Pv,type:n.type.angry??n.type}),fn(`${n.type.label}をたおした！`)}function j1(){const n=Ct("bossHud"),t=!!Be&&Math.hypot(I.p.x-Mt.goal.x,I.p.z-Mt.goal.z)<Wc+8;n.hidden=!t,!(!Be||!t)&&(Ct("bossFill").style.width=`${Be.hp/Be.type.hp*100}%`,Ct("bossNum").textContent=String(Be.hp),Ct("bossName").textContent=Be.type.label,!Zc&&Math.hypot(I.p.x-Mt.goal.x,I.p.z-Mt.goal.z)<Wc&&Pi(Mt,I.p,Be.pos)&&(Zc=!0,Qn={mo:Be,t:2.2},he.angry(),Wt.dmg.classList.remove("good"),Wt.dmg.textContent=$f?`👑 あたらしい ぬし「${Be.type.label.replace("ゴールのぬし ","")}」が あらわれた！`:`👑 ${Be.type.label}が あらわれた！ たおして ゴールを ひらこう！`,XM(Be.type),mn=2.5))}function Q1(n){for(let t=wr.length-1;t>=0;t--){const e=wr[t];if((e.t-=n)>0||oi())continue;wr.splice(t,1);const i=Uv+1.1*e.type.scale,s=(c,l)=>({x:I.p.x-Math.sin(I.yaw+c)*l,z:I.p.z-Math.cos(I.yaw+c)*l}),r=c=>!Sn(Mt,c.x,c.z)&&Pi(Mt,I.p,c);let a=null;for(const c of[[0,.3,-.3,.6,-.6],[1,-1,1.5,-1.5,2.2,-2.2,Math.PI]])for(let l=i;l>=3&&!a;l-=1)for(const h of c){const u=s(h,l);if(r(u)){a=u;break}}e.p=a??{...I.p};const o=new Fa(e.type,e.p,Mt,Sr,Math.random);o.enrage(I.p,zv),Qn={mo:o,t:2.2},Le.push(o),pt.add(o.mesh),We(e.p.x,1.6*e.type.scale*.5,e.p.z,11554047,40,8),he.angry(),fn(`💢 ${e.type.label}が ふっかつした！ 体力2ばい・BOSSの1.5ばいの大きさ！`)}for(let t=Er.length-1;t>=0;t--){const e=Er[t];if(e.t-=n,e.t>0)continue;const i=Mt.spots.filter(o=>Math.hypot(o.p.x-I.p.x,o.p.z-I.p.z)>=Lv&&!Pi(Mt,I.p,o.p)),s=i.length?i:Mt.spots,r=s[Math.floor(Math.random()*s.length)],a=new Fa(e.type,{x:r.p.x+(Math.random()-.5)*1.5,z:r.p.z+(Math.random()-.5)*1.5},Mt,Sr,Math.random);Le.push(a),pt.add(a.mesh),Er.splice(t,1)}}function ty(n){zr=Math.max(0,zr-n),ts=Math.max(0,ts-n/.3),es=Math.max(0,es-n);for(let t=Zi.length-1;t>=0;t--){const e=Zi[t],i=(e.mera?$v:Yv)*n;let s=!1;for(let r=0;r<i&&!s;r+=.25){if(e.p.x+=e.d.x*Math.min(.25,i-r),e.p.z+=e.d.z*Math.min(.25,i-r),e.went+=Math.min(.25,i-r),e.went>Xc||Qa(Mt,e.p.x,e.p.z)){s=!0;break}const a=Le.find(o=>o.state!=="lurk"&&o.state!=="emerge"&&Math.hypot(o.pos.x-e.p.x,o.pos.z-e.p.z)<o.hitR+.25);if(a){e.mera?jc(a.pos.x,a.pos.z,a.hitR):We(e.p.x,.6*a.type.scale,e.p.z,10478591,6,3),tr(a,e.dmg,{x:e.p.x-e.d.x,z:e.p.z-e.d.z}),s=!0;break}if(to(e.p,.45)){s=!0;break}}if(e.m.position.set(e.p.x,.9,e.p.z),e.mera){e.m.rotation.set(0,ln,0);const r=e.m.userData.h;e.m.scale.set(r*(1+Math.sin(Pn*30+t)*.1),r*(1+Math.sin(Pn*23+t)*.12),1),s&&e.went<=Xc&&jc(e.p.x,e.p.z,.6)}s&&(pt.remove(e.m),e.mera&&e.m.material.dispose(),Zi.splice(t,1))}for(let t=Cs.length-1;t>=0;t--){const e=Cs[t];e.t-=n;const i=1-Math.max(0,e.t)/nd,s=Math.min(1,i/.35),r=Math.max(0,(i-.35)/.65),a=r*.6,o=Math.max(a+.02,s),[c,l]=e.m.children;if(c.geometry.dispose(),l.geometry.dispose(),c.geometry=Mu(e.bw*1.1,a,o),l.geometry=Mu(e.cw*1.2,a,o),c.material.opacity=.7*(1-r*.85),l.material.opacity=.95*(1-r*.85),e.t<=0){pt.remove(e.m);for(const h of e.m.children)h.geometry.dispose(),h.material.dispose();Cs.splice(t,1)}}S1(n);for(let t=Ji.length-1;t>=0;t--){const e=Ji[t];e.t-=n,e.v.y-=9*n,e.m.position.addScaledVector(e.v,n),e.m.quaternion.copy(Qt.quaternion),e.m.material.opacity=Math.max(0,e.t/e.life),e.t<=0&&(pt.remove(e.m),Ji.splice(t,1))}$1(n),gd(zl,n),fd(n/Gv)}for(const[n,t]of[["atkBtn",Ul],["weaponBtn",Dl],["viewBtn",jM],["shieldBtn",ed],["spBtn",pd],["bikeBtn",Ll]]){const e=Ct(n);e.addEventListener("touchstart",i=>{i.preventDefault(),t()},{passive:!1}),e.addEventListener("click",t)}function Ws(n){Or=!1,Ct("pause").hidden=!0;for(const t of["title","over","clear","monsters","cut","zukan"])Ct(t).hidden=t!==n;document.body.classList.toggle("playing",n===null)}let Or=!1;function ao(n){n&&Ce!=="play"||(Or=n,Ct("pause").hidden=!n,bs.reset())}Ct("pauseBtn").addEventListener("click",()=>ao(!0));Ct("resumeBtn").addEventListener("click",()=>ao(!1));Ct("quitBtn").addEventListener("click",()=>{Ce="title",Ws("title")});addEventListener("keydown",n=>{!n.repeat&&(n.code==="KeyP"||n.code==="Escape")&&Ce==="play"&&ao(!Or)});document.addEventListener("visibilitychange",()=>{document.hidden&&ao(!0)});let tc=!1;async function ey(){if(gM(),tc)return;tc=!0,Rn.set(0,0,0);const n=ke.filter(t=>t.n>0).map(t=>({type:zf(t),n:t.n,w:Math.min(t.w,t.n)}));({type:Jc,first:$f}=WM());try{await Uf([...n.map(t=>t.type),Jc])}catch{}tc=!1,ri.length=0,jf(Math.floor(Math.random()*1e9),n,Number(Ct("n-chest").value)),bs.reset(),Ws(null),Ce="play"}for(const n of["startBtn","retry1","retry2"])Ct(n).addEventListener("click",ey);for(const n of["back1","back2"])Ct(n).addEventListener("click",()=>{Ce="title",Ws("title")});const Ya=Ct("n-chest");try{const n=JSON.parse(localStorage.getItem("bbm-settings")||"{}")["n-chest"];n&&(Ya.value=n)}catch{}function oo(){Ct("o-chest").textContent=Ya.value,Ct("mSummary").textContent=MM();try{const n=JSON.parse(localStorage.getItem("bbm-settings")||"{}");n["n-chest"]=Ya.value,localStorage.setItem("bbm-settings",JSON.stringify(n))}catch{}}Ya.addEventListener("input",oo);vM(oo);Ct("ver").textContent=UM;let vd="title";for(const[n,t]of[["zOpen","title"],["zOpen2","clear"]])Ct(n).addEventListener("click",()=>{vd=t,KM(Ct("zList"),Ct("zCount")),Ct(t).hidden=!0,Ct("zukan").hidden=!1});Ct("zBack").addEventListener("click",()=>{Ct("zukan").hidden=!0,Ct(vd).hidden=!1});GM();oo();function Fl(){const n=innerWidth,t=innerHeight;Dr.setSize(n,t,!1),Qt.aspect=n/t,Qt.updateProjectionMatrix()}addEventListener("resize",Fl);Fl();function ny(n){bs.poll();const t=bs.takeLook();oi()&&(t.x=t.y=0,xi.x=xi.y=0),xi.x+=t.x*.0035,xi.y+=t.y*.0035;const e=1-Math.exp(-n*12),i=JM*n,s=Math.max(-i,Math.min(i,xi.x*e)),r=Math.max(-i,Math.min(i,xi.y*e));if(xi.x-=s,xi.y-=r,I.yaw-=s,I.pitch=Math.max(-1.2,Math.min(1.2,I.pitch-r)),$i&&($i.t+=n)>=tM){const _=$i.id;$i=null,Xa=0,md(_)}Xa+=n,hd()?(cn+=((Nl==="newdai"?I1:Tr)-cn)*(1-Math.exp(-n*9)),Ua=0):cn>0&&(Ua+=20*n,cn=Math.max(0,cn-Ua*n),cn===0&&(I.inv=Math.max(I.inv,nM)));const a=oi();a&&(I.inv=Math.max(I.inv,.3));const o=a?{x:0,y:0}:bs.move,c=_=>1-Math.exp(-n*_),l=Math.max(0,(Math.abs(o.x)-.2)/.8),h=Math.sign(o.x)*l**1.5;I.turn+=(h*yv-I.turn)*c(6),I.yaw-=I.turn*n;const u=Math.min(1,Math.abs(o.y)),f=(bs.run||Ue)&&o.y>.05,d=Ue?Cf*u*(o.y>0?1:-.4):(f?Gr:su)*u*Math.sign(o.y);I.speed+=(d-I.speed)*c(8);const g=Math.abs(I.speed)>.05;g&&(I.p.x+=-Math.sin(I.yaw)*I.speed*n,I.p.z+=-Math.cos(I.yaw)*I.speed*n,Ha+=n*Math.abs(I.speed)*4),I.p.x+=I.kb.x*n,I.p.z+=I.kb.z*n;const x=Math.exp(-n*8);if(I.kb.x*=x,I.kb.z*=x,Li(Mt,I.p,xn),Wt.run.textContent="",vn=f||Ue?null:so.find(_=>Math.hypot(I.p.x-_.spot.x,I.p.z-_.spot.z)<_.r)??null,vn&&Math.hypot(o.x,o.y)<.1){const _=1-Math.exp(-n*6);I.p.x+=(vn.spot.x-I.p.x)*_,I.p.z+=(vn.spot.z-I.p.z)*_}Da=vn!==null&&es===0,Da&&(Wt.run.textContent="あなにかくれている");for(const _ of Le){if(_.state!=="lurk"||!_.lurk)continue;const T=Math.hypot(_.pos.x-I.p.x,_.pos.z-I.p.z),w={x:_.lurk.cell.x+_.lurk.n.x*.5,z:_.lurk.cell.z+_.lurk.n.z*.5},A=g&&Math.hypot(w.x-I.p.x,w.z-I.p.z)<Rv;(f&&g&&T<Av||A)&&(_.emerge(I.p),n1(_))}for(let _=ri.length-1;_>=0;_--){const T=ri[_];if(T.t+=n,T.t>xu){const w=1-(T.t-xu)/.6;if(w<=0){pt.remove(T.m),ri.splice(_,1);continue}T.m.scale.setScalar(T.s*w)}T.rest||(T.v.y-=18*n,T.m.position.addScaledVector(T.v,n),T.m.rotation.x+=T.v.z*n,T.m.rotation.z-=T.v.x*n,Sn(Mt,T.m.position.x,T.m.position.z)&&(T.v.x*=-.3,T.v.z*=-.3,T.m.position.addScaledVector(T.v,n*2)),T.m.position.y<.08&&(T.m.position.y=.08,T.v.multiplyScalar(.4),T.v.y=Math.abs(T.v.y)*.3,T.v.length()<.4&&(T.rest=!0)))}Ei=Math.max(0,Ei-n),mv(n),ty(n),Q1(n),r1(n);let m=!1,p=null,v=1/0;I.inv=Math.max(0,I.inv-n);for(const _ of Le){if(_.acc+=n,_.state!=="chase"&&_.state!=="emerge"&&Math.abs(_.pos.x-I.p.x)+Math.abs(_.pos.z-I.p.z)>e1&&++_.tick%4!==0)continue;_.update(_.acc,I.p,ln,Da),_.acc=0,_.type.scale>=4&&_.state!=="lurk"&&to(_.pos,_.hitR+.9)&&Math.hypot(_.pos.x-I.p.x,_.pos.z-I.p.z)<25&&(Ei=Math.max(Ei,.12));const w=I.p.x-_.pos.x,A=I.p.z-_.pos.z,R=Math.hypot(w,A);if(_.state==="lurk")continue;if(_.state==="chase"&&(m=!0,R<v&&(v=R,p=_)),Ue&&Math.abs(I.speed)>su*.5&&_.stun<=0&&_.state!=="emerge"&&R<_.hitR+xn+Gc+.2){I.speed*=.4;const y=Le.length;if(tr(_,iM,I.p),vl([30]),Le.length<y)continue}const S=_.hitR+xn+.3;if(R<S&&R>.001&&(I.p.x+=w/R*(S-R),I.p.z+=A/R*(S-R),Li(Mt,I.p,xn)),R<_.hitR+xn+Gc&&I.inv===0&&_.stun<=0&&_.state!=="emerge"){const y=Math.round(_.type.attack*(re.shieldT>0?Hv:1));I.hp=Math.max(0,I.hp-y),I.inv=Sv,_.stun=Ev,_.lunge=1;const L=Math.max(R,.001);I.kb={x:w/L*au*8,z:A/L*au*8},Wt.dmg.classList.remove("good"),Wt.dmg.textContent=`${_.type.label}のこうげき！ -${y}${re.shieldT>0?"（ペンダントの力）":""}`,mn=1.5,Wt.flash.classList.remove("hit"),Wt.flash.offsetWidth,Wt.flash.classList.add("hit")}}for(const _ of Cl)_.taken||(_.mesh.rotation.y+=n*2,_.mesh.position.y=.6+Math.sin(Pn*3+_.p.x)*.08,Math.hypot(_.p.x-I.p.x,_.p.z-I.p.z)<1.2&&(_.taken=!0,_.mesh.visible=!1,re.keys++,fn("たからばこのカギをひろった！")));for(const _ of Nr){const T=I.p.x-_.p.x,w=I.p.z-_.p.z,A=Math.hypot(T,w);if(A<.9&&A>.001&&(I.p.x+=T/A*(.9-A),I.p.z+=w/A*(.9-A)),_.opened){_.openT=Math.min(1,_.openT+n*2.5),_.lid.rotation.x=-1.9*_.openT;continue}if(A<1.6){if(_.opened=!0,re.opened++,re.opened>=3&&!re.weapons.length&&!_.weapons.length){const y=Nr.find(L=>!L.opened&&L.weapons.length);y&&_.weapons.push(y.weapons.shift())}I.hp+=Yo,re.shields++;const R=_.weapons.map(y=>eo.find(L=>L.id===y));for(const y of R)re.weapons.push(y.id),re.cur=re.weapons.length-1;R.length&&(Il(),Qf());const S=R.length?`${R.map(y=>y.name).join("・")}を手に入れた！ `:"";fn(R.length?`${S}HP+${Yo}・伝説のペンダントも！`:`HPかいふく +${Yo}！ 伝説のペンダントを手に入れた！`)}}if(re.shieldT=Math.max(0,re.shieldT-n),j1(),u1(),mn=Math.max(0,mn-n),Wt.dmg.hidden=mn===0,p){let T=Math.atan2(-(p.pos.x-I.p.x),-(p.pos.z-I.p.z))-I.yaw;T=Math.atan2(Math.sin(T),Math.cos(T));const w=Math.abs(T)<Qt.fov*Qt.aspect*Math.PI/360*.85;if(Wt.arrow.hidden=w,!w){const A=-T,R=innerWidth/2-60,S=innerHeight/2-70;Wt.arrow.style.transform=`translate(${Math.sin(A)*R}px,${-Math.cos(A)*S}px) rotate(${A}rad)`}}else Wt.arrow.hidden=!0;Wt.alert.hidden=!m,Wt.hp.textContent=String(I.hp),Wt.hpBar.style.width=`${Math.min(100,I.hp/yl*100)}%`,document.body.classList.toggle("inv",I.inv>0);const M=pt.getObjectByName("gate");M.rotation.y+=n,_r+=n,I.hp<=0?(Ce="over",Ws("over")):Math.hypot(I.p.x-Mt.goal.x,I.p.z-Mt.goal.z)<2.5&&!io?mn===0&&(Wt.dmg.classList.remove("good"),Wt.dmg.textContent="👑 ゴールのぬしを たおさないと ゴールできない！",mn=1.5):Math.hypot(I.p.x-Mt.goal.x,I.p.z-Mt.goal.z)<1.5&&(Ce="clear",YM(_r,I.hp),Ct("clearTime").textContent=`${Math.floor(_r/60)}分${Math.floor(_r%60)}秒 / のこりHP ${I.hp}`,Ws("clear"))}function iy(n){$c.tick(n)&&(Dr.setPixelRatio($c.pr),Fl())}let Du=0;function sy(n){const t=Math.min(.1,n-Du);Du=n;const e=-Math.sin(I.yaw),i=-Math.cos(I.yaw),s=(Qt.position.x-I.p.x)*e+(Qt.position.z-I.p.z)*i;for(const r of Le){const a=r.mesh.getObjectByName("art");if(!a)continue;const o=a.material;let c=1;if(Hn!=="first"&&!vn){const u=(r.pos.x-I.p.x)*e+(r.pos.z-I.p.z)*i,f=Math.hypot(r.pos.x-Qt.position.x,r.pos.z-Qt.position.z);u<r.r*.5&&u>s-3*r.type.scale&&(c=.22),f<1+r.r&&(c=.12)}const l=o.opacity+(c-o.opacity)*(1-Math.exp(-t*12));o.opacity=l;const h=l<.99;o.transparent!==h&&(o.transparent=h,o.depthWrite=!h,o.needsUpdate=!0),o.alphaTest=Math.max(.04,.5*l)}}let Uu=performance.now(),Pn=0,el=!1;function ry(n){const t=N1();if(el)return t;el=!0,Te.group.visible=!0,Te.group.position.set(I.p.x,((t==null?void 0:t.y)??cn)+(Ue?ZM:0),I.p.z);const e=(Zt==null?void 0:Zt.id)==="gauntlet"?Math.PI*2*Math.min(1,Zt.t/od)**.8:0;Te.group.rotation.y=I.yaw+e,Te.group.rotation.x=(t==null?void 0:t.rx)??0,Js.visible=Hn==="top"&&!t&&cn<.02,t&&(Ha+=n*14*t.kick);const i=Zt&&(Zt.id==="newdai"||Zt.id==="burn")&&Zt.t<Zt.delay?-.9-2*Math.min(1,Zt.t/.35):void 0;return Te.animate(Ha,t?t.kick:Math.min(1,Math.abs(I.speed)/2),ts,Ue&&!t,i),t}Dr.setAnimationLoop(n=>{const t=Or?0:(n-Uu)/1e3,e=Math.min(.05,t);if(Uu=n,Pn+=e,Or||iy(t),Ce==="play"&&(Ps>0?Ps=Math.max(0,Ps-t):ny(e)),m1(t>.1?.016:t),pt){const s=Ce==="play"&&vn!==null;if(Ct("holeView").hidden=!s,Ct("holeView").classList.toggle("ground",!!(vn!=null&&vn.ground)),s){const r=vn;let a,o;if(r.ground)o={x:-Math.sin(I.yaw),z:-Math.cos(I.yaw)},a=new P(r.spot.x,.3,r.spot.z);else{o=r.n;const c={x:r.spot.x-r.n.x*(xn+.02),z:r.spot.z-r.n.z*(xn+.02)};a=new P(c.x-r.n.x*.25,1,c.z-r.n.z*.25)}Rn.lerp(a,1-Math.exp(-e*8)),Qt.position.copy(Rn),Qt.lookAt(Rn.x+o.x*6,Rn.y-.1,Rn.z+o.z*6),ln=Math.atan2(-o.x,-o.z),Te.group.visible=!1}else if(Hn==="first")Te.group.visible=!1,Qt.position.set(I.p.x,ru+Math.sin(Ha)*.03,I.p.z),Qt.rotation.set(I.pitch,I.yaw,0),ln=I.yaw;else{Te.group.visible=!0;const r=ry(e),a=(r==null?void 0:r.y)??cn,o=!!r||cn>.02,c=Hn==="top",l=c?3.6:2,h=c?3.6-I.pitch*2:1.95-I.pitch*1.2;Number.isNaN(_i)||Ce!=="play"?_i=I.yaw:_i+=Math.atan2(Math.sin(I.yaw-_i),Math.cos(I.yaw-_i))*(1-Math.exp(-e*8));const u=-Math.sin(_i),f=-Math.cos(_i);let d=l+(o?U1()?D1:1.2:0);for(;d>.6&&!Pi(Mt,I.p,{x:I.p.x-u*(d+.3),z:I.p.z-f*(d+.3)},.1);)d-=.2;const g=new P(I.p.x-u*d,Math.max(.8,c?1.95+(h-1.95)*(d/l):h)+a*.6+(o?.4:0),I.p.z-f*d);Rn.lengthSq()===0||Ce!=="play"?Rn.copy(g):Rn.lerp(g,1-Math.exp(-e*10)),Qt.position.copy(Rn);const x=c?d/l:0,m=3-.8*x;$o+=((Ue?.35:0)-$o)*(1-Math.exp(-e*4));const p=1.3-.3*x+a*.8-(o?1:0)-$o,v=(Zt==null?void 0:Zt.id)==="dai"&&Zt.t<Zt.delay?Zt.sword:null;Qn&&(Qn.t-=e)<=0&&(Qn=null);const M=Qn==null?void 0:Qn.mo,_=M?Math.hypot(M.pos.x-I.p.x,M.pos.z-I.p.z):0,T=v?Math.min(5,Math.max(0,v.position.y+2-p))*.45:M?Math.min(6,Math.max(0,1.6*M.type.scale*.5-p)*Math.min(1,10/Math.max(_,1))*.6):0;jo+=(T-jo)*(1-Math.exp(-e*(v||M?5:3))),Qt.lookAt(I.p.x+u*(o?0:m),p+jo,I.p.z+f*(o?0:m)),ln=_i}}else Qt.position.set(0,ru,0);el=!1,h1(),Ue?(Gi.position.set(I.p.x,Math.sin(Pn*30)*.004*Math.min(1,Math.abs(I.speed)),I.p.z),Gi.rotation.y=I.yaw,Gi.visible=Te.group.visible,Ce==="play"&&Kc.update(I.speed,I.turn,e)):(Gi.position.set(Un.x,0,Un.z),Gi.rotation.y=qf,Gi.visible=Ce==="play"||Ce==="title",Kc.update(0,0,e)),Ei>0&&Qt.position.add(new P(Math.sin(Pn*11)*.5,Math.sin(Pn*14+1),0).multiplyScalar(Ei*.17)),Mt&&(pv(Qt.position,(Hn==="top"||oi())&&Ce==="play"?I.p:void 0),xv(e)),sy(Pn);const i=Ce==="play"&&(Zt==null?void 0:Zt.id)==="newdai"&&Zt.t<Zt.delay+1?1:0;vi+=(i-vi)*(1-Math.exp(-e*(i?5:2))),vi<.002&&(vi=0),Wf.intensity=1.4*(1-.8*vi),Rl.intensity=2.2*(1-.9*vi),Dn.background.lerpColors(R1,C1,vi),Dn.fog.color.lerpColors(P1,L1,vi),Dr.render(Dn,Qt)});Ws("title");yr.disabled=!0;yr.textContent="よみこみ中…";uM().catch(()=>{}).then(()=>(oo(),Promise.all([Uf(ke.map(zf)),av(),DM()]))).then(()=>{yr.disabled=!1,yr.textContent="はじめる",jf(12345,[])}).catch(()=>{yr.textContent="イラストや地図を読みこめませんでした"});window.__bbm={player:I,get monsters(){return Le},get maze(){return Mt},get chests(){return Nr},get keys(){return Cl},bag:re,treeInfo:vv,get hidden(){return Da},attack:Ul,nextWeapon:Dl,bullets:Zi,camera:Qt,get debris(){return ri.length},get sp(){return In},set sp(n){In=n},slashes:Cs,zaps:Is,special:pd,get wave(){return Zt},get spKills(){return Jf},set rain(n){cd=n},get riding(){return Ue},get bikeP(){return Un},toggleBike:Ll,ROZ_H:Xf,joinPals:td,get palsJoined(){return js},pals:Xr,get goalBoss(){return Be},get goalOpen(){return io},get mode(){return Ce}};
