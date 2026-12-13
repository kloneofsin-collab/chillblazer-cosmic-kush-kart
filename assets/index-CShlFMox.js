(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jc="170",d0=0,Oh=1,f0=2,Ld=1,p0=2,bi=3,Ji=0,Mn=1,pe=2,Zi=0,Cs=1,ue=2,Bh=3,zh=4,m0=5,gs=100,g0=101,v0=102,_0=103,x0=104,M0=200,y0=201,w0=202,S0=203,ec=204,nc=205,b0=206,E0=207,T0=208,A0=209,C0=210,R0=211,P0=212,L0=213,I0=214,ic=0,sc=1,rc=2,Er=3,oc=4,ac=5,lc=6,cc=7,Id=0,D0=1,U0=2,ji=0,N0=1,F0=2,O0=3,Dd=4,B0=5,z0=6,H0=7,Ud=300,Tr=301,Ar=302,Da=303,hc=304,Ya=306,_n=1e3,Yi=1001,uc=1002,Tn=1003,V0=1004,Oo=1005,li=1006,ll=1007,Ms=1008,Li=1009,Nd=1010,Fd=1011,go=1012,$c=1013,Ds=1014,ci=1015,Co=1016,Qc=1017,th=1018,Cr=1020,Od=35902,Bd=1021,zd=1022,ei=1023,Hd=1024,Vd=1025,wr=1026,Rr=1027,eh=1028,nh=1029,Gd=1030,ih=1031,sh=1033,Ea=33776,Ta=33777,Aa=33778,Ca=33779,dc=35840,fc=35841,pc=35842,mc=35843,gc=36196,vc=37492,_c=37496,xc=37808,Mc=37809,yc=37810,wc=37811,Sc=37812,bc=37813,Ec=37814,Tc=37815,Ac=37816,Cc=37817,Rc=37818,Pc=37819,Lc=37820,Ic=37821,Ra=36492,Dc=36494,Uc=36495,kd=36283,Nc=36284,Fc=36285,Oc=36286,G0=3200,k0=3201,Wd=0,W0=1,qi="",Xe="srgb",Dr="srgb-linear",Za="linear",Re="srgb",Ys=7680,Hh=519,X0=512,q0=513,Y0=514,Xd=515,Z0=516,j0=517,K0=518,J0=519,Bc=35044,gr=35048,Vh="300 es",Ti=2e3,Ua=2001;class Ur{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gh=1234567;const io=Math.PI/180,vo=180/Math.PI;function ui(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function Qe(n,t,e){return Math.max(t,Math.min(e,n))}function rh(n,t){return(n%t+t)%t}function $0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Q0(n,t,e){return n!==t?(e-n)/(t-n):0}function so(n,t,e){return(1-e)*n+e*t}function tp(n,t,e,i){return so(n,t,1-Math.exp(-e*i))}function ep(n,t=1){return t-Math.abs(rh(n,t*2)-t)}function np(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ip(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function sp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function rp(n,t){return n+Math.random()*(t-n)}function op(n){return n*(.5-Math.random())}function ap(n){n!==void 0&&(Gh=n);let t=Gh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lp(n){return n*io}function cp(n){return n*vo}function hp(n){return(n&n-1)===0&&n!==0}function up(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function dp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fp(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+i)/2),c=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),v=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*u,l*d,a*h);break;case"YZY":n.set(l*d,a*c,l*u,a*h);break;case"ZXZ":n.set(l*u,l*d,a*c,a*h);break;case"XZX":n.set(a*c,l*v,l*f,a*h);break;case"YXY":n.set(l*f,a*c,l*v,a*h);break;case"ZYZ":n.set(l*v,l*f,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ti(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Te(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Fe={DEG2RAD:io,RAD2DEG:vo,generateUUID:ui,clamp:Qe,euclideanModulo:rh,mapLinear:$0,inverseLerp:Q0,lerp:so,damp:tp,pingpong:ep,smoothstep:np,smootherstep:ip,randInt:sp,randFloat:rp,randFloatSpread:op,seededRandom:ap,degToRad:lp,radToDeg:cp,isPowerOfTwo:hp,ceilPowerOfTwo:up,floorPowerOfTwo:dp,setQuaternionFromProperEuler:fp,normalize:Te,denormalize:ti};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class re{constructor(t,e,i,s,r,o,a,l,h){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],v=i[8],M=s[0],m=s[3],p=s[6],A=s[1],T=s[4],y=s[7],P=s[2],_=s[5],O=s[8];return r[0]=o*M+a*A+l*P,r[3]=o*m+a*T+l*_,r[6]=o*p+a*y+l*O,r[1]=h*M+c*A+u*P,r[4]=h*m+c*T+u*_,r[7]=h*p+c*y+u*O,r[2]=d*M+f*A+v*P,r[5]=d*m+f*T+v*_,r[8]=d*p+f*y+v*O,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,v=e*u+i*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/v;return t[0]=u*M,t[1]=(s*h-c*i)*M,t[2]=(a*i-s*o)*M,t[3]=d*M,t[4]=(c*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=f*M,t[7]=(i*l-h*e)*M,t[8]=(o*e-i*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cl.makeScale(t,e)),this}rotate(t){return this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const cl=new re;function qd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pp(){const n=_o("canvas");return n.style.display="block",n}const kh={};function $r(n){n in kh||(kh[n]=!0,console.warn(n))}function mp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function gp(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vp(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const xe={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(n.r=Ci(n.r),n.g=Ci(n.g),n.b=Ci(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(n.r=Sr(n.r),n.g=Sr(n.g),n.b=Sr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===qi?Za:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Wh=[.64,.33,.3,.6,.15,.06],Xh=[.2126,.7152,.0722],qh=[.3127,.329],Yh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[Dr]:{primaries:Wh,whitePoint:qh,transfer:Za,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:Xh,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:Wh,whitePoint:qh,transfer:Re,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:Xh,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}});let Zs;class _p{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zs===void 0&&(Zs=_o("canvas")),Zs.width=t.width,Zs.height=t.height;const i=Zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_o("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xp=0;class Yd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hl(s[o].image)):r.push(hl(s[o]))}else r=hl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function hl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_p.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mp=0;class cn extends Ur{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,i=Yi,s=Yi,r=li,o=Ms,a=ei,l=Li,h=cn.DEFAULT_ANISOTROPY,c=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ui(),this.name="",this.source=new Yd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Ud;cn.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,i=0,s=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],v=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-M)<.01&&Math.abs(v-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+M)<.1&&Math.abs(v+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(h+1)/2,y=(f+1)/2,P=(p+1)/2,_=(c+d)/4,O=(u+M)/4,V=(v+m)/4;return T>y&&T>P?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=_/i,r=O/i):y>P?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=_/s,r=V/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=O/r,s=V/r),this.set(i,s,r,e),this}let A=Math.sqrt((m-v)*(m-v)+(u-M)*(u-M)+(d-c)*(d-c));return Math.abs(A)<.001&&(A=1),this.x=(m-v)/A,this.y=(u-M)/A,this.z=(d-c)/A,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yp extends Ur{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Yd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Us extends yp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Zd extends cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wp extends cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],v=r[o+2],M=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=M;return}if(u!==M||l!==d||h!==f||c!==v){let m=1-a;const p=l*d+h*f+c*v+u*M,A=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){const P=Math.sqrt(T),_=Math.atan2(P,p*A);m=Math.sin(m*_)/P,a=Math.sin(a*_)/P}const y=a*A;if(l=l*m+d*y,h=h*m+f*y,c=c*m+v*y,u=u*m+M*y,m===1-a){const P=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=P,h*=P,c*=P,u*=P}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[o],d=r[o+1],f=r[o+2],v=r[o+3];return t[e]=a*v+c*u+l*f-h*d,t[e+1]=l*v+c*d+h*u-a*f,t[e+2]=h*v+c*f+a*d-l*u,t[e+3]=c*v-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*v,this._y=h*f*u-d*c*v,this._z=h*c*v+d*f*u,this._w=h*c*u-d*f*v;break;case"YXZ":this._x=d*c*u+h*f*v,this._y=h*f*u-d*c*v,this._z=h*c*v-d*f*u,this._w=h*c*u+d*f*v;break;case"ZXY":this._x=d*c*u-h*f*v,this._y=h*f*u+d*c*v,this._z=h*c*v+d*f*u,this._w=h*c*u-d*f*v;break;case"ZYX":this._x=d*c*u-h*f*v,this._y=h*f*u+d*c*v,this._z=h*c*v-d*f*u,this._w=h*c*u+d*f*v;break;case"YZX":this._x=d*c*u+h*f*v,this._y=h*f*u+d*c*v,this._z=h*c*v-d*f*u,this._w=h*c*u-d*f*v;break;case"XZY":this._x=d*c*u-h*f*v,this._y=h*f*u-d*c*v,this._z=h*c*v+d*f*u,this._w=h*c*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),c=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*h+o*u-a*c,this.y=i+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ul.copy(this).projectOnVector(t),this.sub(ul)}reflect(t){return this.sub(ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ul=new U,jh=new Wn;class zs{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Br),zo.subVectors(this.max,Br),js.subVectors(t.a,Br),Ks.subVectors(t.b,Br),Js.subVectors(t.c,Br),Ni.subVectors(Ks,js),Fi.subVectors(Js,Ks),os.subVectors(js,Js);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-os.z,os.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,os.z,0,-os.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-os.y,os.x,0];return!dl(e,js,Ks,Js,zo)||(e=[1,0,0,0,1,0,0,0,1],!dl(e,js,Ks,Js,zo))?!1:(Ho.crossVectors(Ni,Fi),e=[Ho.x,Ho.y,Ho.z],dl(e,js,Ks,Js,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const vi=[new U,new U,new U,new U,new U,new U,new U,new U],jn=new U,Bo=new zs,js=new U,Ks=new U,Js=new U,Ni=new U,Fi=new U,os=new U,Br=new U,zo=new U,Ho=new U,as=new U;function dl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){as.fromArray(n,r);const a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),h=e.dot(as),c=i.dot(as);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}const Sp=new zs,zr=new U,fl=new U;class Hs{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Sp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);const e=zr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(fl)),this.expandByPoint(zr.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new U,pl=new U,Vo=new U,Oi=new U,ml=new U,Go=new U,gl=new U;class oh{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){pl.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(pl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Vo),a=Oi.dot(this.direction),l=-Oi.dot(Vo),h=Oi.lengthSq(),c=Math.abs(1-o*o);let u,d,f,v;if(c>0)if(u=o*l-a,d=o*a-l,v=r*c,u>=0)if(d>=-v)if(d<=v){const M=1/c;u*=M,d*=M,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-v?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=v?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pl).addScaledVector(Vo,d),f}intersectSphere(t,e){_i.subVectors(t.center,this.origin);const i=_i.dot(this.direction),s=_i.dot(_i)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,i,s,r){ml.subVectors(e,t),Go.subVectors(i,t),gl.crossVectors(ml,Go);let o=this.direction.dot(gl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,t);const l=a*this.direction.dot(Go.crossVectors(Oi,Go));if(l<0)return null;const h=a*this.direction.dot(ml.cross(Oi));if(h<0||l+h>o)return null;const c=-a*Oi.dot(gl);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,i,s,r,o,a,l,h,c,u,d,f,v,M,m){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,c,u,d,f,v,M,m)}set(t,e,i,s,r,o,a,l,h,c,u,d,f,v,M,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*c,f=o*u,v=a*c,M=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+v*h,e[5]=d-M*h,e[9]=-a*l,e[2]=M-d*h,e[6]=v+f*h,e[10]=o*l}else if(t.order==="YXZ"){const d=l*c,f=l*u,v=h*c,M=h*u;e[0]=d+M*a,e[4]=v*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-v,e[6]=M+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*c,f=l*u,v=h*c,M=h*u;e[0]=d-M*a,e[4]=-o*u,e[8]=v+f*a,e[1]=f+v*a,e[5]=o*c,e[9]=M-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*c,f=o*u,v=a*c,M=a*u;e[0]=l*c,e[4]=v*h-f,e[8]=d*h+M,e[1]=l*u,e[5]=M*h+d,e[9]=f*h-v,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*h,v=a*l,M=a*h;e[0]=l*c,e[4]=M-d*u,e[8]=v*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+v,e[10]=d-M*u}else if(t.order==="XZY"){const d=o*l,f=o*h,v=a*l,M=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+M,e[5]=o*c,e[9]=f*u-v,e[2]=v*u-f,e[6]=a*c,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bp,t,Ep)}lookAt(t,e,i){const s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Bi.crossVectors(i,Pn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Bi.crossVectors(i,Pn)),Bi.normalize(),ko.crossVectors(Pn,Bi),s[0]=Bi.x,s[4]=ko.x,s[8]=Pn.x,s[1]=Bi.y,s[5]=ko.y,s[9]=Pn.y,s[2]=Bi.z,s[6]=ko.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],v=i[2],M=i[6],m=i[10],p=i[14],A=i[3],T=i[7],y=i[11],P=i[15],_=s[0],O=s[4],V=s[8],L=s[12],S=s[1],x=s[5],W=s[9],k=s[13],Z=s[2],J=s[6],K=s[10],ot=s[14],et=s[3],vt=s[7],yt=s[11],At=s[15];return r[0]=o*_+a*S+l*Z+h*et,r[4]=o*O+a*x+l*J+h*vt,r[8]=o*V+a*W+l*K+h*yt,r[12]=o*L+a*k+l*ot+h*At,r[1]=c*_+u*S+d*Z+f*et,r[5]=c*O+u*x+d*J+f*vt,r[9]=c*V+u*W+d*K+f*yt,r[13]=c*L+u*k+d*ot+f*At,r[2]=v*_+M*S+m*Z+p*et,r[6]=v*O+M*x+m*J+p*vt,r[10]=v*V+M*W+m*K+p*yt,r[14]=v*L+M*k+m*ot+p*At,r[3]=A*_+T*S+y*Z+P*et,r[7]=A*O+T*x+y*J+P*vt,r[11]=A*V+T*W+y*K+P*yt,r[15]=A*L+T*k+y*ot+P*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],v=t[3],M=t[7],m=t[11],p=t[15];return v*(+r*l*u-s*h*u-r*a*d+i*h*d+s*a*f-i*l*f)+M*(+e*l*f-e*h*d+r*o*d-s*o*f+s*h*c-r*l*c)+m*(+e*h*u-e*a*f-r*o*u+i*o*f+r*a*c-i*h*c)+p*(-s*a*c-e*l*u+e*a*d+s*o*u-i*o*d+i*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],v=t[12],M=t[13],m=t[14],p=t[15],A=u*m*h-M*d*h+M*l*f-a*m*f-u*l*p+a*d*p,T=v*d*h-c*m*h-v*l*f+o*m*f+c*l*p-o*d*p,y=c*M*h-v*u*h+v*a*f-o*M*f-c*a*p+o*u*p,P=v*u*l-c*M*l-v*a*d+o*M*d+c*a*m-o*u*m,_=e*A+i*T+s*y+r*P;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/_;return t[0]=A*O,t[1]=(M*d*r-u*m*r-M*s*f+i*m*f+u*s*p-i*d*p)*O,t[2]=(a*m*r-M*l*r+M*s*h-i*m*h-a*s*p+i*l*p)*O,t[3]=(u*l*r-a*d*r-u*s*h+i*d*h+a*s*f-i*l*f)*O,t[4]=T*O,t[5]=(c*m*r-v*d*r+v*s*f-e*m*f-c*s*p+e*d*p)*O,t[6]=(v*l*r-o*m*r-v*s*h+e*m*h+o*s*p-e*l*p)*O,t[7]=(o*d*r-c*l*r+c*s*h-e*d*h-o*s*f+e*l*f)*O,t[8]=y*O,t[9]=(v*u*r-c*M*r-v*i*f+e*M*f+c*i*p-e*u*p)*O,t[10]=(o*M*r-v*a*r+v*i*h-e*M*h-o*i*p+e*a*p)*O,t[11]=(c*a*r-o*u*r-c*i*h+e*u*h+o*i*f-e*a*f)*O,t[12]=P*O,t[13]=(c*M*s-v*u*s+v*i*d-e*M*d-c*i*m+e*u*m)*O,t[14]=(v*a*s-o*M*s-v*i*l+e*M*l+o*i*m-e*a*m)*O,t[15]=(o*u*s-c*a*s+c*i*l-e*u*l-o*i*d+e*a*d)*O,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,v=r*u,M=o*c,m=o*u,p=a*u,A=l*h,T=l*c,y=l*u,P=i.x,_=i.y,O=i.z;return s[0]=(1-(M+p))*P,s[1]=(f+y)*P,s[2]=(v-T)*P,s[3]=0,s[4]=(f-y)*_,s[5]=(1-(d+p))*_,s[6]=(m+A)*_,s[7]=0,s[8]=(v+T)*O,s[9]=(m-A)*O,s[10]=(1-(d+M))*O,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=$s.set(s[0],s[1],s[2]).length();const o=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);const h=1/r,c=1/o,u=1/a;return Kn.elements[0]*=h,Kn.elements[1]*=h,Kn.elements[2]*=h,Kn.elements[4]*=c,Kn.elements[5]*=c,Kn.elements[6]*=c,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ti){const l=this.elements,h=2*r/(e-t),c=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let f,v;if(a===Ti)f=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ua)f=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ti){const l=this.elements,h=1/(e-t),c=1/(i-s),u=1/(o-r),d=(e+t)*h,f=(i+s)*c;let v,M;if(a===Ti)v=(o+r)*u,M=-2*u;else if(a===Ua)v=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=M,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const $s=new U,Kn=new de,bp=new U(0,0,0),Ep=new U(1,1,1),Bi=new U,ko=new U,Pn=new U,Kh=new de,Jh=new Wn;class Ze{constructor(t=0,e=0,i=0,s=Ze.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ze.DEFAULT_ORDER="XYZ";class jd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tp=0;const $h=new U,Qs=new Wn,xi=new de,Wo=new U,Hr=new U,Ap=new U,Cp=new Wn,Qh=new U(1,0,0),tu=new U(0,1,0),eu=new U(0,0,1),nu={type:"added"},Rp={type:"removed"},tr={type:"childadded",child:null},vl={type:"childremoved",child:null};class Je extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Je.DEFAULT_UP.clone();const t=new U,e=new Ze,i=new Wn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new re}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Qh,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qh,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wo.copy(t):Wo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Hr,Wo,this.up):xi.lookAt(Wo,Hr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(xi),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nu),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rp),vl.child=t,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nu),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){const l=[];for(const h in a){const c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Je.DEFAULT_UP=new U(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new U,Mi=new U,_l=new U,yi=new U,er=new U,nr=new U,iu=new U,xl=new U,Ml=new U,yl=new U,wl=new Pe,Sl=new Pe,bl=new Pe;class Vn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Jn.subVectors(t,e),s.cross(Jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Jn.subVectors(s,e),Mi.subVectors(i,e),_l.subVectors(t,e);const o=Jn.dot(Jn),a=Jn.dot(Mi),l=Jn.dot(_l),h=Mi.dot(Mi),c=Mi.dot(_l),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(h*l-a*c)*d,v=(o*c-a*l)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return wl.setScalar(0),Sl.setScalar(0),bl.setScalar(0),wl.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,i),bl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wl,r.x),o.addScaledVector(Sl,r.y),o.addScaledVector(bl,r.z),o}static isFrontFacing(t,e,i,s){return Jn.subVectors(i,e),Mi.subVectors(t,e),Jn.cross(Mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Jn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Vn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;er.subVectors(s,i),nr.subVectors(r,i),xl.subVectors(t,i);const l=er.dot(xl),h=nr.dot(xl);if(l<=0&&h<=0)return e.copy(i);Ml.subVectors(t,s);const c=er.dot(Ml),u=nr.dot(Ml);if(c>=0&&u<=c)return e.copy(s);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(er,o);yl.subVectors(t,r);const f=er.dot(yl),v=nr.dot(yl);if(v>=0&&f<=v)return e.copy(r);const M=f*h-l*v;if(M<=0&&h>=0&&v<=0)return a=h/(h-v),e.copy(i).addScaledVector(nr,a);const m=c*v-f*u;if(m<=0&&u-c>=0&&f-v>=0)return iu.subVectors(r,s),a=(u-c)/(u-c+(f-v)),e.copy(s).addScaledVector(iu,a);const p=1/(m+M+d);return o=M*p,a=d*p,e.copy(i).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function El(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ct{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=rh(t,1),e=Qe(e,0,1),i=Qe(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=El(o,r,t+1/3),this.g=El(o,r,t),this.b=El(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const i=Kd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return xe.fromWorkingColorSpace(dn.copy(this),t),Math.round(Qe(dn.r*255,0,255))*65536+Math.round(Qe(dn.g*255,0,255))*256+Math.round(Qe(dn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(dn.copy(this),e);const i=dn.r,s=dn.g,r=dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,h;const c=(a+o)/2;if(a===o)l=0,h=0;else{const u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Xe){xe.fromWorkingColorSpace(dn.copy(this),t);const e=dn.r,i=dn.g,s=dn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Xo);const i=so(zi.h,Xo.h,e),s=so(zi.s,Xo.s,e),r=so(zi.l,Xo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Ct;Ct.NAMES=Kd;let Pp=0;class ns extends Ur{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ui(),this.name="",this.blending=Cs,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=nc,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ec&&(i.blendSrc=this.blendSrc),this.blendDst!==nc&&(i.blendDst=this.blendDst),this.blendEquation!==gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ft extends ns{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ye=new U,qo=new gt;class Oe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bc,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bc&&(t.usage=this.usage),t}}class Jd extends Oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class $d extends Oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class fe extends Oe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Lp=0;const Bn=new de,Tl=new Je,ir=new U,Ln=new zs,Vr=new zs,on=new U;class Be extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qd(t)?$d:Jd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Ln.min,Vr.min),Ln.expandByPoint(on),on.addVectors(Ln.max,Vr.max),Ln.expandByPoint(on)):(Ln.expandByPoint(Vr.min),Ln.expandByPoint(Vr.max))}Ln.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)on.fromBufferAttribute(a,h),l&&(ir.fromBufferAttribute(t,h),on.add(ir)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let V=0;V<i.count;V++)a[V]=new U,l[V]=new U;const h=new U,c=new U,u=new U,d=new gt,f=new gt,v=new gt,M=new U,m=new U;function p(V,L,S){h.fromBufferAttribute(i,V),c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,V),f.fromBufferAttribute(r,L),v.fromBufferAttribute(r,S),c.sub(h),u.sub(h),f.sub(d),v.sub(d);const x=1/(f.x*v.y-v.x*f.y);isFinite(x)&&(M.copy(c).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(x),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-v.x).multiplyScalar(x),a[V].add(M),a[L].add(M),a[S].add(M),l[V].add(m),l[L].add(m),l[S].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let V=0,L=A.length;V<L;++V){const S=A[V],x=S.start,W=S.count;for(let k=x,Z=x+W;k<Z;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const T=new U,y=new U,P=new U,_=new U;function O(V){P.fromBufferAttribute(s,V),_.copy(P);const L=a[V];T.copy(L),T.sub(P.multiplyScalar(P.dot(L))).normalize(),y.crossVectors(_,L);const x=y.dot(l[V])<0?-1:1;o.setXYZW(V,T.x,T.y,T.z,x)}for(let V=0,L=A.length;V<L;++V){const S=A[V],x=S.start,W=S.count;for(let k=x,Z=x+W;k<Z;k+=3)O(t.getX(k+0)),O(t.getX(k+1)),O(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,h=new U,c=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),M=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,M),h.fromBufferAttribute(i,m),a.add(c),l.add(c),h.add(c),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,l){const h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c);let f=0,v=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?f=l[M]*a.data.stride+a.offset:f=l[M]*c;for(let p=0;p<c;p++)d[v++]=h[f++]}return new Oe(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],h=t(l,i);e.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const h=i[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let h=0,c=o.length;h<c;h++){const u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const su=new de,ls=new oh,Yo=new Hs,ru=new U,Zo=new U,jo=new U,Ko=new U,Al=new U,Jo=new U,ou=new U,$o=new U;class ft extends Je{constructor(t=new Be,e=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Jo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=a[l],u=r[l];c!==0&&(Al.fromBufferAttribute(u,t),o?Jo.addScaledVector(Al,c):Jo.addScaledVector(Al.sub(e),c))}e.add(Jo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Yo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Yo,ru)===null||ls.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),ls.copy(t.ray).applyMatrix4(su),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,M=d.length;v<M;v++){const m=d[v],p=o[m.materialIndex],A=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=A,P=T;y<P;y+=3){const _=a.getX(y),O=a.getX(y+1),V=a.getX(y+2);s=Qo(this,p,t,i,h,c,u,_,O,V),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let m=v,p=M;m<p;m+=3){const A=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);s=Qo(this,o,t,i,h,c,u,A,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,M=d.length;v<M;v++){const m=d[v],p=o[m.materialIndex],A=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=A,P=T;y<P;y+=3){const _=y,O=y+1,V=y+2;s=Qo(this,p,t,i,h,c,u,_,O,V),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=v,p=M;m<p;m+=3){const A=m,T=m+1,y=m+2;s=Qo(this,o,t,i,h,c,u,A,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ip(n,t,e,i,s,r,o,a){let l;if(t.side===Mn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ji,a),l===null)return null;$o.copy(a),$o.applyMatrix4(n.matrixWorld);const h=e.ray.origin.distanceTo($o);return h<e.near||h>e.far?null:{distance:h,point:$o.clone(),object:n}}function Qo(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,Zo),n.getVertexPosition(l,jo),n.getVertexPosition(h,Ko);const c=Ip(n,t,e,i,Zo,jo,Ko,ou);if(c){const u=new U;Vn.getBarycoord(ou,Zo,jo,Ko,u),s&&(c.uv=Vn.getInterpolatedAttribute(s,a,l,h,u,new gt)),r&&(c.uv1=Vn.getInterpolatedAttribute(r,a,l,h,u,new gt)),o&&(c.normal=Vn.getInterpolatedAttribute(o,a,l,h,u,new U),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:h,normal:new U,materialIndex:0};Vn.getNormal(Zo,jo,Ko,d.normal),c.face=d,c.barycoord=u}return c}class zt extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],h=[],c=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(u,2));function v(M,m,p,A,T,y,P,_,O,V,L){const S=y/O,x=P/V,W=y/2,k=P/2,Z=_/2,J=O+1,K=V+1;let ot=0,et=0;const vt=new U;for(let yt=0;yt<K;yt++){const At=yt*x-k;for(let Xt=0;Xt<J;Xt++){const ee=Xt*S-W;vt[M]=ee*A,vt[m]=At*T,vt[p]=Z,h.push(vt.x,vt.y,vt.z),vt[M]=0,vt[m]=0,vt[p]=_>0?1:-1,c.push(vt.x,vt.y,vt.z),u.push(Xt/O),u.push(1-yt/V),ot+=1}}for(let yt=0;yt<V;yt++)for(let At=0;At<O;At++){const Xt=d+At+J*yt,ee=d+At+J*(yt+1),ct=d+(At+1)+J*(yt+1),xt=d+(At+1)+J*yt;l.push(Xt,ee,xt),l.push(ee,ct,xt),et+=6}a.addGroup(f,et,L),f+=et,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function gn(n){const t={};for(let e=0;e<n.length;e++){const i=Pr(n[e]);for(const s in i)t[s]=i[s]}return t}function Dp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const Up={clone:Pr,merge:gn};var Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends ns{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class tf extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new U,au=new gt,lu=new gt;class Dn extends tf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,au,lu),e.subVectors(lu,au)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(io*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const sr=-90,rr=1;class Op extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Dn(sr,rr,t,e);s.layers=this.layers,this.add(s);const r=new Dn(sr,rr,t,e);r.layers=this.layers,this.add(r);const o=new Dn(sr,rr,t,e);o.layers=this.layers,this.add(o);const a=new Dn(sr,rr,t,e);a.layers=this.layers,this.add(a);const l=new Dn(sr,rr,t,e);l.layers=this.layers,this.add(l);const h=new Dn(sr,rr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const h of e)this.remove(h);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=M,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class ef extends cn{constructor(t,e,i,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Tr,super(t,e,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bp extends Us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ef(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:li}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zt(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Zi});r.uniforms.tEquirect.value=e;const o=new ft(s,r),a=e.minFilter;return e.minFilter===Ms&&(e.minFilter=li),new Op(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Cl=new U,zp=new U,Hp=new re;class fs{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Cl.subVectors(i,e).cross(zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Cl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Hp.getNormalMatrix(t),s=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cs=new Hs,ta=new U;class ah{constructor(t=new fs,e=new fs,i=new fs,s=new fs,r=new fs,o=new fs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],v=s[9],M=s[10],m=s[11],p=s[12],A=s[13],T=s[14],y=s[15];if(i[0].setComponents(l-r,d-h,m-f,y-p).normalize(),i[1].setComponents(l+r,d+h,m+f,y+p).normalize(),i[2].setComponents(l+o,d+c,m+v,y+A).normalize(),i[3].setComponents(l-o,d-c,m-v,y-A).normalize(),i[4].setComponents(l-a,d-u,m-M,y-T).normalize(),e===Ti)i[5].setComponents(l+a,d+u,m+M,y+T).normalize();else if(e===Ua)i[5].setComponents(a,u,M,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function nf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Vp(n){const t=new WeakMap;function e(a,l){const h=a.array,c=a.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,h){const c=l.array,u=l.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,c);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],M=u[f];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const M=u[f];n.bufferSubData(h,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}class Ie extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,u=t/a,d=e/l,f=[],v=[],M=[],m=[];for(let p=0;p<c;p++){const A=p*d-o;for(let T=0;T<h;T++){const y=T*u-r;v.push(y,-A,0),M.push(0,0,1),m.push(T/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){const T=A+h*p,y=A+h*(p+1),P=A+1+h*(p+1),_=A+1+h*p;f.push(T,y,_),f.push(y,P,_)}this.setIndex(f),this.setAttribute("position",new fe(v,3)),this.setAttribute("normal",new fe(M,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.width,t.height,t.widthSegments,t.heightSegments)}}var Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kp=`#ifdef USE_BATCHING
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
#endif`,$p=`vec3 transformed = vec3( position );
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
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
	
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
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
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
material.diffuseColor = diffuseColor.rgb;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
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
#endif`,Hm=`struct PhysicalMaterial {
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
}`,Vm=`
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`#ifdef USE_MORPHTARGETS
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
#endif`,s1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h1=`#ifdef USE_NORMALMAP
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
#endif`,u1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T1=`float getShadowMask() {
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
}`,A1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,R1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P1=`#ifdef USE_SKINNING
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
#endif`,L1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const V1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G1=`uniform sampler2D t2D;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`#include <common>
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
}`,Z1=`#if DEPTH_PACKING == 3200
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
}`,j1=`#define DISTANCE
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
}`,K1=`#define DISTANCE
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`uniform float scale;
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
}`,og=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,vg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,ae={alphahash_fragment:Gp,alphahash_pars_fragment:kp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:jp,batching_pars_vertex:Kp,batching_vertex:Jp,begin_vertex:$p,beginnormal_vertex:Qp,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:om,color_fragment:am,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:hm,common:um,cube_uv_reflection_fragment:dm,defaultnormal_vertex:fm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:vm,colorspace_fragment:_m,colorspace_pars_fragment:xm,envmap_fragment:Mm,envmap_common_pars_fragment:ym,envmap_pars_fragment:wm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Um,envmap_vertex:bm,fog_vertex:Em,fog_pars_vertex:Tm,fog_fragment:Am,fog_pars_fragment:Cm,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Im,lights_pars_begin:Dm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Fm,lights_phong_fragment:Om,lights_phong_pars_fragment:Bm,lights_physical_fragment:zm,lights_physical_pars_fragment:Hm,lights_fragment_begin:Vm,lights_fragment_maps:Gm,lights_fragment_end:km,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:jm,map_particle_fragment:Km,map_particle_pars_fragment:Jm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Qm,morphinstance_vertex:t1,morphcolor_vertex:e1,morphnormal_vertex:n1,morphtarget_pars_vertex:i1,morphtarget_vertex:s1,normal_fragment_begin:r1,normal_fragment_maps:o1,normal_pars_fragment:a1,normal_pars_vertex:l1,normal_vertex:c1,normalmap_pars_fragment:h1,clearcoat_normal_fragment_begin:u1,clearcoat_normal_fragment_maps:d1,clearcoat_pars_fragment:f1,iridescence_pars_fragment:p1,opaque_fragment:m1,packing:g1,premultiplied_alpha_fragment:v1,project_vertex:_1,dithering_fragment:x1,dithering_pars_fragment:M1,roughnessmap_fragment:y1,roughnessmap_pars_fragment:w1,shadowmap_pars_fragment:S1,shadowmap_pars_vertex:b1,shadowmap_vertex:E1,shadowmask_pars_fragment:T1,skinbase_vertex:A1,skinning_pars_vertex:C1,skinning_vertex:R1,skinnormal_vertex:P1,specularmap_fragment:L1,specularmap_pars_fragment:I1,tonemapping_fragment:D1,tonemapping_pars_fragment:U1,transmission_fragment:N1,transmission_pars_fragment:F1,uv_pars_fragment:O1,uv_pars_vertex:B1,uv_vertex:z1,worldpos_vertex:H1,background_vert:V1,background_frag:G1,backgroundCube_vert:k1,backgroundCube_frag:W1,cube_vert:X1,cube_frag:q1,depth_vert:Y1,depth_frag:Z1,distanceRGBA_vert:j1,distanceRGBA_frag:K1,equirect_vert:J1,equirect_frag:$1,linedashed_vert:Q1,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:og,meshnormal_vert:ag,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:dg,meshtoon_vert:fg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:vg,shadow_frag:_g,sprite_vert:xg,sprite_frag:Mg},It={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},oi={basic:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ct(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:gn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:gn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Ct(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:gn([It.points,It.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:gn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:gn([It.common,It.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:gn([It.sprite,It.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:gn([It.common,It.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:gn([It.lights,It.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};oi.physical={uniforms:gn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const ea={r:0,b:0,g:0},hs=new Ze,yg=new de;function wg(n,t,e,i,s,r,o){const a=new Ct(0);let l=r===!0?0:1,h,c,u=null,d=0,f=null;function v(A){let T=A.isScene===!0?A.background:null;return T&&T.isTexture&&(T=(A.backgroundBlurriness>0?e:t).get(T)),T}function M(A){let T=!1;const y=v(A);y===null?p(a,l):y&&y.isColor&&(p(y,1),T=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(A,T){const y=v(T);y&&(y.isCubeTexture||y.mapping===Ya)?(c===void 0&&(c=new ft(new zt(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Pr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,_,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),hs.copy(T.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(hs)),c.material.toneMapped=xe.getTransfer(y.colorSpace)!==Re,(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new ft(new Ie(2,2),new fi({name:"BackgroundMaterial",uniforms:Pr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=xe.getTransfer(y.colorSpace)!==Re,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null))}function p(A,T){A.getRGB(ea,Qd(n)),i.buffers.color.setClear(ea.r,ea.g,ea.b,T,o)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),l=T,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(a,l)},render:M,addToRenderList:m}}function Sg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(S,x,W,k,Z){let J=!1;const K=u(k,W,x);r!==K&&(r=K,h(r.object)),J=f(S,k,W,Z),J&&v(S,k,W,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(S,x,W,k),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function h(S){return n.bindVertexArray(S)}function c(S){return n.deleteVertexArray(S)}function u(S,x,W){const k=W.wireframe===!0;let Z=i[S.id];Z===void 0&&(Z={},i[S.id]=Z);let J=Z[x.id];J===void 0&&(J={},Z[x.id]=J);let K=J[k];return K===void 0&&(K=d(l()),J[k]=K),K}function d(S){const x=[],W=[],k=[];for(let Z=0;Z<e;Z++)x[Z]=0,W[Z]=0,k[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:W,attributeDivisors:k,object:S,attributes:{},index:null}}function f(S,x,W,k){const Z=r.attributes,J=x.attributes;let K=0;const ot=W.getAttributes();for(const et in ot)if(ot[et].location>=0){const yt=Z[et];let At=J[et];if(At===void 0&&(et==="instanceMatrix"&&S.instanceMatrix&&(At=S.instanceMatrix),et==="instanceColor"&&S.instanceColor&&(At=S.instanceColor)),yt===void 0||yt.attribute!==At||At&&yt.data!==At.data)return!0;K++}return r.attributesNum!==K||r.index!==k}function v(S,x,W,k){const Z={},J=x.attributes;let K=0;const ot=W.getAttributes();for(const et in ot)if(ot[et].location>=0){let yt=J[et];yt===void 0&&(et==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),et==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor));const At={};At.attribute=yt,yt&&yt.data&&(At.data=yt.data),Z[et]=At,K++}r.attributes=Z,r.attributesNum=K,r.index=k}function M(){const S=r.newAttributes;for(let x=0,W=S.length;x<W;x++)S[x]=0}function m(S){p(S,0)}function p(S,x){const W=r.newAttributes,k=r.enabledAttributes,Z=r.attributeDivisors;W[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),Z[S]!==x&&(n.vertexAttribDivisor(S,x),Z[S]=x)}function A(){const S=r.newAttributes,x=r.enabledAttributes;for(let W=0,k=x.length;W<k;W++)x[W]!==S[W]&&(n.disableVertexAttribArray(W),x[W]=0)}function T(S,x,W,k,Z,J,K){K===!0?n.vertexAttribIPointer(S,x,W,Z,J):n.vertexAttribPointer(S,x,W,k,Z,J)}function y(S,x,W,k){M();const Z=k.attributes,J=W.getAttributes(),K=x.defaultAttributeValues;for(const ot in J){const et=J[ot];if(et.location>=0){let vt=Z[ot];if(vt===void 0&&(ot==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),ot==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),vt!==void 0){const yt=vt.normalized,At=vt.itemSize,Xt=t.get(vt);if(Xt===void 0)continue;const ee=Xt.buffer,ct=Xt.type,xt=Xt.bytesPerElement,Ot=ct===n.INT||ct===n.UNSIGNED_INT||vt.gpuType===$c;if(vt.isInterleavedBufferAttribute){const St=vt.data,kt=St.stride,G=vt.offset;if(St.isInstancedInterleavedBuffer){for(let z=0;z<et.locationSize;z++)p(et.location+z,St.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let z=0;z<et.locationSize;z++)m(et.location+z);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let z=0;z<et.locationSize;z++)T(et.location+z,At/et.locationSize,ct,yt,kt*xt,(G+At/et.locationSize*z)*xt,Ot)}else{if(vt.isInstancedBufferAttribute){for(let St=0;St<et.locationSize;St++)p(et.location+St,vt.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let St=0;St<et.locationSize;St++)m(et.location+St);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let St=0;St<et.locationSize;St++)T(et.location+St,At/et.locationSize,ct,yt,At*xt,At/et.locationSize*St*xt,Ot)}}else if(K!==void 0){const yt=K[ot];if(yt!==void 0)switch(yt.length){case 2:n.vertexAttrib2fv(et.location,yt);break;case 3:n.vertexAttrib3fv(et.location,yt);break;case 4:n.vertexAttrib4fv(et.location,yt);break;default:n.vertexAttrib1fv(et.location,yt)}}}}A()}function P(){V();for(const S in i){const x=i[S];for(const W in x){const k=x[W];for(const Z in k)c(k[Z].object),delete k[Z];delete x[W]}delete i[S]}}function _(S){if(i[S.id]===void 0)return;const x=i[S.id];for(const W in x){const k=x[W];for(const Z in k)c(k[Z].object),delete k[Z];delete x[W]}delete i[S.id]}function O(S){for(const x in i){const W=i[x];if(W[S.id]===void 0)continue;const k=W[S.id];for(const Z in k)c(k[Z].object),delete k[Z];delete W[S.id]}}function V(){L(),o=!0,r!==s&&(r=s,h(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:V,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:_,releaseStatesOfProgram:O,initAttributes:M,enableAttribute:m,disableUnusedAttributes:A}}function bg(n,t,e){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),e.update(c,i,1)}function o(h,c,u){u!==0&&(n.drawArraysInstanced(i,h,c,u),e.update(c,i,u))}function a(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let f=0;for(let v=0;v<u;v++)f+=c[v];e.update(f,i,1)}function l(h,c,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<h.length;v++)o(h[v],c[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,c,0,d,0,u);let v=0;for(let M=0;M<u;M++)v+=c[M]*d[M];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Eg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const O=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(O){return!(O!==ei&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){const V=O===Co&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==Li&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==ci&&!V)}function l(O){if(O==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:P,maxSamples:_}}function Tg(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new fs,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||v===null||v.length===0||r&&!m)r?c(null):h();else{const A=r?0:i,T=A*4;let y=p.clippingState||null;l.value=y,y=c(v,d,T,f);for(let P=0;P!==T;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,v){const M=u!==null?u.length:0;let m=null;if(M!==0){if(m=l.value,v!==!0||m===null){const p=f+M*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,y=f;T!==M;++T,y+=4)o.copy(u[T]).applyMatrix4(A,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function Ag(n){let t=new WeakMap;function e(o,a){return a===Da?o.mapping=Tr:a===hc&&(o.mapping=Ar),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Da||a===hc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const h=new Bp(l.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class sf extends tf{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const vr=4,cu=[.125,.215,.35,.446,.526,.582],vs=20,Rl=new sf,hu=new Ct;let Pl=null,Ll=0,Il=0,Dl=!1;const ps=(1+Math.sqrt(5))/2,or=1/ps,uu=[new U(-ps,or,0),new U(ps,or,0),new U(-or,0,ps),new U(or,0,ps),new U(0,ps,-or),new U(0,ps,or),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class du{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Pl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pl,Ll,Il),this._renderer.xr.enabled=Dl,t.scissorTest=!1,na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tr||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:Co,format:ei,colorSpace:Dr,depthBuffer:!1},s=fu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fu(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cg(r)),this._blurMaterial=Rg(r,t,e)}return s}_compileMaterial(t){const e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,Rl)}_sceneToCubeUV(t,e,i,s){const a=new Dn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(hu),c.toneMapping=ji,c.autoClear=!1;const f=new Ft({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),v=new ft(new zt,f);let M=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,M=!0):(f.color.copy(hu),M=!0);for(let p=0;p<6;p++){const A=p%3;A===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):A===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));const T=this._cubeSize;na(s,A*T,p>2?T:0,T,T),c.setRenderTarget(s),M&&c.render(v,a),c.render(t,a)}v.geometry.dispose(),v.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Tr||t.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;na(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Rl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=uu[(s-r-1)%uu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new ft(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vs-1),M=r/v,m=isFinite(r)?1+Math.floor(c*M):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);const p=[];let A=0;for(let O=0;O<vs;++O){const V=O/M,L=Math.exp(-V*V/2);p.push(L),O===0?A+=L:O<m&&(A+=2*L)}for(let O=0;O<p.length;O++)p[O]=p[O]/A;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:T}=this;d.dTheta.value=v,d.mipInt.value=T-i;const y=this._sizeLods[s],P=3*y*(s>T-vr?s-T+vr:0),_=4*(this._cubeSize-y);na(e,P,_,3*y,2*y),l.setRenderTarget(e),l.render(u,Rl)}}function Cg(n){const t=[],e=[],i=[];let s=n;const r=n-vr+1+cu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-vr?l=cu[o-n+vr-1]:o===0&&(l=0),i.push(l);const h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,v=6,M=3,m=2,p=1,A=new Float32Array(M*v*f),T=new Float32Array(m*v*f),y=new Float32Array(p*v*f);for(let _=0;_<f;_++){const O=_%3*2/3-1,V=_>2?0:-1,L=[O,V,0,O+2/3,V,0,O+2/3,V+1,0,O,V,0,O+2/3,V+1,0,O,V+1,0];A.set(L,M*v*_),T.set(d,m*v*_);const S=[_,_,_,_,_,_];y.set(S,p*v*_)}const P=new Be;P.setAttribute("position",new Oe(A,M)),P.setAttribute("uv",new Oe(T,m)),P.setAttribute("faceIndex",new Oe(y,p)),t.push(P),s>vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function fu(n,t,e){const i=new Us(n,t,e);return i.texture.mapping=Ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function na(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Rg(n,t,e){const i=new Float32Array(vs),s=new U(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function pu(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function mu(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function lh(){return`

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
	`}function Pg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,h=l===Da||l===hc,c=l===Tr||l===Ar;if(h||c){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new du(n)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new du(n)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){const l=a.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Lg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&$r("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ig(n,t,e,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const M=d.morphAttributes[v];for(let m=0,p=M.length;m<p;m++)t.remove(M[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const v in d)t.update(d[v],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const v in f){const M=f[v];for(let m=0,p=M.length;m<p;m++)t.update(M[m],n.ARRAY_BUFFER)}}function h(u){const d=[],f=u.index,v=u.attributes.position;let M=0;if(f!==null){const A=f.array;M=f.version;for(let T=0,y=A.length;T<y;T+=3){const P=A[T+0],_=A[T+1],O=A[T+2];d.push(P,_,_,O,O,P)}}else if(v!==void 0){const A=v.array;M=v.version;for(let T=0,y=A.length/3-1;T<y;T+=3){const P=T+0,_=T+1,O=T+2;d.push(P,_,_,O,O,P)}}else return;const m=new(qd(d)?$d:Jd)(d,1);m.version=M;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function c(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function Dg(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function h(d,f,v){v!==0&&(n.drawElementsInstanced(i,f,r,d*o,v),e.update(f,i,v))}function c(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,i,1)}function u(d,f,v,M){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/o,f[p],M[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,M,0,v);let p=0;for(let A=0;A<v;A++)p+=f[A]*M[A];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Ug(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ng(n,t,e){const i=new WeakMap,s=new Pe;function r(o,a,l){const h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let S=function(){V.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),M===!0&&(y=2),m===!0&&(y=3);let P=a.attributes.position.count*y,_=1;P>t.maxTextureSize&&(_=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const O=new Float32Array(P*_*4*u),V=new Zd(O,P,_,u);V.type=ci,V.needsUpdate=!0;const L=y*4;for(let x=0;x<u;x++){const W=p[x],k=A[x],Z=T[x],J=P*_*4*x;for(let K=0;K<W.count;K++){const ot=K*L;v===!0&&(s.fromBufferAttribute(W,K),O[J+ot+0]=s.x,O[J+ot+1]=s.y,O[J+ot+2]=s.z,O[J+ot+3]=0),M===!0&&(s.fromBufferAttribute(k,K),O[J+ot+4]=s.x,O[J+ot+5]=s.y,O[J+ot+6]=s.z,O[J+ot+7]=0),m===!0&&(s.fromBufferAttribute(Z,K),O[J+ot+8]=s.x,O[J+ot+9]=s.y,O[J+ot+10]=s.z,O[J+ot+11]=Z.itemSize===4?s.w:1)}}d={count:u,texture:V,size:new gt(P,_)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let v=0;for(let m=0;m<h.length;m++)v+=h[m];const M=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Fg(n,t,e,i){let s=new WeakMap;function r(l){const h=i.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function a(l){const h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}class rf extends cn{constructor(t,e,i,s,r,o,a,l,h,c=wr){if(c!==wr&&c!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===wr&&(i=Ds),i===void 0&&c===Rr&&(i=Cr),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const of=new cn,gu=new rf(1,1),af=new Zd,lf=new wp,cf=new ef,vu=[],_u=[],xu=new Float32Array(16),Mu=new Float32Array(9),yu=new Float32Array(4);function Nr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ja(n,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Og(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function Hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function Vg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;yu.set(i),n.uniformMatrix2fv(this.addr,!1,yu),en(e,i)}}function Gg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Mu.set(i),n.uniformMatrix3fv(this.addr,!1,Mu),en(e,i)}}function kg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;xu.set(i),n.uniformMatrix4fv(this.addr,!1,xu),en(e,i)}}function Wg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function Yg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function Zg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function Kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function Jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function $g(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gu.compareFunction=Xd,r=gu):r=of,e.setTexture2D(t||r,s)}function Qg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||lf,s)}function t2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||cf,s)}function e2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||af,s)}function n2(n){switch(n){case 5126:return Og;case 35664:return Bg;case 35665:return zg;case 35666:return Hg;case 35674:return Vg;case 35675:return Gg;case 35676:return kg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return jg;case 36295:return Kg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return e2}}function i2(n,t){n.uniform1fv(this.addr,t)}function s2(n,t){const e=Nr(t,this.size,2);n.uniform2fv(this.addr,e)}function r2(n,t){const e=Nr(t,this.size,3);n.uniform3fv(this.addr,e)}function o2(n,t){const e=Nr(t,this.size,4);n.uniform4fv(this.addr,e)}function a2(n,t){const e=Nr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function l2(n,t){const e=Nr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function c2(n,t){const e=Nr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function h2(n,t){n.uniform1iv(this.addr,t)}function u2(n,t){n.uniform2iv(this.addr,t)}function d2(n,t){n.uniform3iv(this.addr,t)}function f2(n,t){n.uniform4iv(this.addr,t)}function p2(n,t){n.uniform1uiv(this.addr,t)}function m2(n,t){n.uniform2uiv(this.addr,t)}function g2(n,t){n.uniform3uiv(this.addr,t)}function v2(n,t){n.uniform4uiv(this.addr,t)}function _2(n,t,e){const i=this.cache,s=t.length,r=ja(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||of,r[o])}function x2(n,t,e){const i=this.cache,s=t.length,r=ja(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||lf,r[o])}function M2(n,t,e){const i=this.cache,s=t.length,r=ja(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cf,r[o])}function y2(n,t,e){const i=this.cache,s=t.length,r=ja(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||af,r[o])}function w2(n){switch(n){case 5126:return i2;case 35664:return s2;case 35665:return r2;case 35666:return o2;case 35674:return a2;case 35675:return l2;case 35676:return c2;case 5124:case 35670:return h2;case 35667:case 35671:return u2;case 35668:case 35672:return d2;case 35669:case 35673:return f2;case 5125:return p2;case 36294:return m2;case 36295:return g2;case 36296:return v2;case 35678:case 36198:case 36298:case 36306:case 35682:return _2;case 35679:case 36299:case 36307:return x2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return y2}}class S2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=n2(e.type)}}class b2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w2(e.type)}}class E2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Ul=/(\w+)(\])?(\[|\.)?/g;function wu(n,t){n.seq.push(t),n.map[t.id]=t}function T2(n,t,e){const i=n.name,s=i.length;for(Ul.lastIndex=0;;){const r=Ul.exec(i),o=Ul.lastIndex;let a=r[1];const l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){wu(e,h===void 0?new S2(a,n,t):new b2(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new E2(a),wu(e,u)),e=u}}}class Pa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);T2(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Su(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const A2=37297;let C2=0;function R2(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const bu=new re;function P2(n){xe._getMatrix(bu,xe.workingColorSpace,n);const t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case Za:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Eu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+R2(n.getShaderSource(t),o)}else return s}function L2(n,t){const e=P2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I2(n,t){let e;switch(t){case N0:e="Linear";break;case F0:e="Reinhard";break;case O0:e="Cineon";break;case Dd:e="ACESFilmic";break;case z0:e="AgX";break;case H0:e="Neutral";break;case B0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ia=new U;function D2(){xe.getLuminanceCoefficients(ia);const n=ia.x.toFixed(4),t=ia.y.toFixed(4),e=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function N2(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function F2(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Qr(n){return n!==""}function Tu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Au(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const O2=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(n){return n.replace(O2,z2)}const B2=new Map;function z2(n,t){let e=ae[t];if(e===void 0){const i=B2.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return zc(e)}const H2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(n){return n.replace(H2,V2)}function V2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ru(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function G2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ld?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===p0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function k2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Tr:case Ar:t="ENVMAP_TYPE_CUBE";break;case Ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W2(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ar:t="ENVMAP_MODE_REFRACTION";break}return t}function X2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Id:t="ENVMAP_BLENDING_MULTIPLY";break;case D0:t="ENVMAP_BLENDING_MIX";break;case U0:t="ENVMAP_BLENDING_ADD";break}return t}function q2(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Y2(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=G2(e),h=k2(e),c=W2(e),u=X2(e),d=q2(e),f=U2(e),v=N2(r),M=s.createProgram();let m,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Qr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Qr).join(`
`),p.length>0&&(p+=`
`)):(m=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),p=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?ae.tonemapping_pars_fragment:"",e.toneMapping!==ji?I2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,L2("linearToOutputTexel",e.outputColorSpace),D2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),o=zc(o),o=Tu(o,e),o=Au(o,e),a=zc(a),a=Tu(a,e),a=Au(a,e),o=Cu(o),a=Cu(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=A+m+o,y=A+p+a,P=Su(s,s.VERTEX_SHADER,T),_=Su(s,s.FRAGMENT_SHADER,y);s.attachShader(M,P),s.attachShader(M,_),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function O(x){if(n.debug.checkShaderErrors){const W=s.getProgramInfoLog(M).trim(),k=s.getShaderInfoLog(P).trim(),Z=s.getShaderInfoLog(_).trim();let J=!0,K=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,P,_);else{const ot=Eu(s,P,"vertex"),et=Eu(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+W+`
`+ot+`
`+et)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(k===""||Z==="")&&(K=!1);K&&(x.diagnostics={runnable:J,programLog:W,vertexShader:{log:k,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(P),s.deleteShader(_),V=new Pa(s,M),L=F2(s,M)}let V;this.getUniforms=function(){return V===void 0&&O(this),V};let L;this.getAttributes=function(){return L===void 0&&O(this),L};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(M,A2)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C2++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=P,this.fragmentShader=_,this}let Z2=0;class j2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new K2(t),e.set(t,i)),i}}class K2{constructor(t){this.id=Z2++,this.code=t,this.usedTimes=0}}function J2(n,t,e,i,s,r,o){const a=new jd,l=new j2,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(L){return h.add(L),L===0?"uv":`uv${L}`}function m(L,S,x,W,k){const Z=W.fog,J=k.geometry,K=L.isMeshStandardMaterial?W.environment:null,ot=(L.isMeshStandardMaterial?e:t).get(L.envMap||K),et=ot&&ot.mapping===Ya?ot.image.height:null,vt=v[L.type];L.precision!==null&&(f=s.getMaxPrecision(L.precision),f!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",f,"instead."));const yt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,At=yt!==void 0?yt.length:0;let Xt=0;J.morphAttributes.position!==void 0&&(Xt=1),J.morphAttributes.normal!==void 0&&(Xt=2),J.morphAttributes.color!==void 0&&(Xt=3);let ee,ct,xt,Ot;if(vt){const ye=oi[vt];ee=ye.vertexShader,ct=ye.fragmentShader}else ee=L.vertexShader,ct=L.fragmentShader,l.update(L),xt=l.getVertexShaderID(L),Ot=l.getFragmentShaderID(L);const St=n.getRenderTarget(),kt=n.state.buffers.depth.getReversed(),G=k.isInstancedMesh===!0,z=k.isBatchedMesh===!0,H=!!L.map,R=!!L.matcap,w=!!ot,g=!!L.aoMap,C=!!L.lightMap,b=!!L.bumpMap,F=!!L.normalMap,B=!!L.displacementMap,$=!!L.emissiveMap,at=!!L.metalnessMap,D=!!L.roughnessMap,E=L.anisotropy>0,q=L.clearcoat>0,it=L.dispersion>0,ht=L.iridescence>0,st=L.sheen>0,Dt=L.transmission>0,Mt=E&&!!L.anisotropyMap,Ut=q&&!!L.clearcoatMap,ie=q&&!!L.clearcoatNormalMap,_t=q&&!!L.clearcoatRoughnessMap,Bt=ht&&!!L.iridescenceMap,Gt=ht&&!!L.iridescenceThicknessMap,Vt=st&&!!L.sheenColorMap,Ht=st&&!!L.sheenRoughnessMap,Jt=!!L.specularMap,$t=!!L.specularColorMap,ve=!!L.specularIntensityMap,X=Dt&&!!L.transmissionMap,Pt=Dt&&!!L.thicknessMap,lt=!!L.gradientMap,ut=!!L.alphaMap,Rt=L.alphaTest>0,Lt=!!L.alphaHash,Kt=!!L.extensions;let Ee=ji;L.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(Ee=n.toneMapping);const De={shaderID:vt,shaderType:L.type,shaderName:L.name,vertexShader:ee,fragmentShader:ct,defines:L.defines,customVertexShaderID:xt,customFragmentShaderID:Ot,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:f,batching:z,batchingColor:z&&k._colorsTexture!==null,instancing:G,instancingColor:G&&k.instanceColor!==null,instancingMorph:G&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:St===null?n.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Dr,alphaToCoverage:!!L.alphaToCoverage,map:H,matcap:R,envMap:w,envMapMode:w&&ot.mapping,envMapCubeUVHeight:et,aoMap:g,lightMap:C,bumpMap:b,normalMap:F,displacementMap:d&&B,emissiveMap:$,normalMapObjectSpace:F&&L.normalMapType===W0,normalMapTangentSpace:F&&L.normalMapType===Wd,metalnessMap:at,roughnessMap:D,anisotropy:E,anisotropyMap:Mt,clearcoat:q,clearcoatMap:Ut,clearcoatNormalMap:ie,clearcoatRoughnessMap:_t,dispersion:it,iridescence:ht,iridescenceMap:Bt,iridescenceThicknessMap:Gt,sheen:st,sheenColorMap:Vt,sheenRoughnessMap:Ht,specularMap:Jt,specularColorMap:$t,specularIntensityMap:ve,transmission:Dt,transmissionMap:X,thicknessMap:Pt,gradientMap:lt,opaque:L.transparent===!1&&L.blending===Cs&&L.alphaToCoverage===!1,alphaMap:ut,alphaTest:Rt,alphaHash:Lt,combine:L.combine,mapUv:H&&M(L.map.channel),aoMapUv:g&&M(L.aoMap.channel),lightMapUv:C&&M(L.lightMap.channel),bumpMapUv:b&&M(L.bumpMap.channel),normalMapUv:F&&M(L.normalMap.channel),displacementMapUv:B&&M(L.displacementMap.channel),emissiveMapUv:$&&M(L.emissiveMap.channel),metalnessMapUv:at&&M(L.metalnessMap.channel),roughnessMapUv:D&&M(L.roughnessMap.channel),anisotropyMapUv:Mt&&M(L.anisotropyMap.channel),clearcoatMapUv:Ut&&M(L.clearcoatMap.channel),clearcoatNormalMapUv:ie&&M(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&M(L.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&M(L.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&M(L.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&M(L.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&M(L.sheenRoughnessMap.channel),specularMapUv:Jt&&M(L.specularMap.channel),specularColorMapUv:$t&&M(L.specularColorMap.channel),specularIntensityMapUv:ve&&M(L.specularIntensityMap.channel),transmissionMapUv:X&&M(L.transmissionMap.channel),thicknessMapUv:Pt&&M(L.thicknessMap.channel),alphaMapUv:ut&&M(L.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(F||E),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!J.attributes.uv&&(H||ut),fog:!!Z,useFog:L.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:kt,skinning:k.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Xt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:L.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ee,decodeVideoTexture:H&&L.map.isVideoTexture===!0&&xe.getTransfer(L.map.colorSpace)===Re,decodeVideoTextureEmissive:$&&L.emissiveMap.isVideoTexture===!0&&xe.getTransfer(L.emissiveMap.colorSpace)===Re,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===pe,flipSided:L.side===Mn,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:Kt&&L.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&L.extensions.multiDraw===!0||z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return De.vertexUv1s=h.has(1),De.vertexUv2s=h.has(2),De.vertexUv3s=h.has(3),h.clear(),De}function p(L){const S=[];if(L.shaderID?S.push(L.shaderID):(S.push(L.customVertexShaderID),S.push(L.customFragmentShaderID)),L.defines!==void 0)for(const x in L.defines)S.push(x),S.push(L.defines[x]);return L.isRawShaderMaterial===!1&&(A(S,L),T(S,L),S.push(n.outputColorSpace)),S.push(L.customProgramCacheKey),S.join()}function A(L,S){L.push(S.precision),L.push(S.outputColorSpace),L.push(S.envMapMode),L.push(S.envMapCubeUVHeight),L.push(S.mapUv),L.push(S.alphaMapUv),L.push(S.lightMapUv),L.push(S.aoMapUv),L.push(S.bumpMapUv),L.push(S.normalMapUv),L.push(S.displacementMapUv),L.push(S.emissiveMapUv),L.push(S.metalnessMapUv),L.push(S.roughnessMapUv),L.push(S.anisotropyMapUv),L.push(S.clearcoatMapUv),L.push(S.clearcoatNormalMapUv),L.push(S.clearcoatRoughnessMapUv),L.push(S.iridescenceMapUv),L.push(S.iridescenceThicknessMapUv),L.push(S.sheenColorMapUv),L.push(S.sheenRoughnessMapUv),L.push(S.specularMapUv),L.push(S.specularColorMapUv),L.push(S.specularIntensityMapUv),L.push(S.transmissionMapUv),L.push(S.thicknessMapUv),L.push(S.combine),L.push(S.fogExp2),L.push(S.sizeAttenuation),L.push(S.morphTargetsCount),L.push(S.morphAttributeCount),L.push(S.numDirLights),L.push(S.numPointLights),L.push(S.numSpotLights),L.push(S.numSpotLightMaps),L.push(S.numHemiLights),L.push(S.numRectAreaLights),L.push(S.numDirLightShadows),L.push(S.numPointLightShadows),L.push(S.numSpotLightShadows),L.push(S.numSpotLightShadowsWithMaps),L.push(S.numLightProbes),L.push(S.shadowMapType),L.push(S.toneMapping),L.push(S.numClippingPlanes),L.push(S.numClipIntersection),L.push(S.depthPacking)}function T(L,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),L.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),L.push(a.mask)}function y(L){const S=v[L.type];let x;if(S){const W=oi[S];x=Up.clone(W.uniforms)}else x=L.uniforms;return x}function P(L,S){let x;for(let W=0,k=c.length;W<k;W++){const Z=c[W];if(Z.cacheKey===S){x=Z,++x.usedTimes;break}}return x===void 0&&(x=new Y2(n,S,L,r),c.push(x)),x}function _(L){if(--L.usedTimes===0){const S=c.indexOf(L);c[S]=c[c.length-1],c.pop(),L.destroy()}}function O(L){l.remove(L)}function V(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:_,releaseShaderCache:O,programs:c,dispose:V}}function $2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Q2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Pu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,v,M,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:M,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=M,p.group=m),t++,p}function a(u,d,f,v,M,m){const p=o(u,d,f,v,M,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,v,M,m){const p=o(u,d,f,v,M,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,d){e.length>1&&e.sort(u||Q2),i.length>1&&i.sort(d||Pu),s.length>1&&s.sort(d||Pu)}function c(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function tv(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Lu,n.set(i,[o])):s>=r.length?(o=new Lu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ev(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ct};break;case"SpotLight":e={position:new U,direction:new U,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function nv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let iv=0;function sv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function rv(n){const t=new ev,e=nv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new U);const s=new U,r=new de,o=new de;function a(h){let c=0,u=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,v=0,M=0,m=0,p=0,A=0,T=0,y=0,P=0,_=0,O=0;h.sort(sv);for(let L=0,S=h.length;L<S;L++){const x=h[L],W=x.color,k=x.intensity,Z=x.distance,J=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)c+=W.r*k,u+=W.g*k,d+=W.b*k;else if(x.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(x.sh.coefficients[K],k);O++}else if(x.isDirectionalLight){const K=t.get(x);if(K.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const ot=x.shadow,et=e.get(x);et.shadowIntensity=ot.intensity,et.shadowBias=ot.bias,et.shadowNormalBias=ot.normalBias,et.shadowRadius=ot.radius,et.shadowMapSize=ot.mapSize,i.directionalShadow[f]=et,i.directionalShadowMap[f]=J,i.directionalShadowMatrix[f]=x.shadow.matrix,A++}i.directional[f]=K,f++}else if(x.isSpotLight){const K=t.get(x);K.position.setFromMatrixPosition(x.matrixWorld),K.color.copy(W).multiplyScalar(k),K.distance=Z,K.coneCos=Math.cos(x.angle),K.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),K.decay=x.decay,i.spot[M]=K;const ot=x.shadow;if(x.map&&(i.spotLightMap[P]=x.map,P++,ot.updateMatrices(x),x.castShadow&&_++),i.spotLightMatrix[M]=ot.matrix,x.castShadow){const et=e.get(x);et.shadowIntensity=ot.intensity,et.shadowBias=ot.bias,et.shadowNormalBias=ot.normalBias,et.shadowRadius=ot.radius,et.shadowMapSize=ot.mapSize,i.spotShadow[M]=et,i.spotShadowMap[M]=J,y++}M++}else if(x.isRectAreaLight){const K=t.get(x);K.color.copy(W).multiplyScalar(k),K.halfWidth.set(x.width*.5,0,0),K.halfHeight.set(0,x.height*.5,0),i.rectArea[m]=K,m++}else if(x.isPointLight){const K=t.get(x);if(K.color.copy(x.color).multiplyScalar(x.intensity),K.distance=x.distance,K.decay=x.decay,x.castShadow){const ot=x.shadow,et=e.get(x);et.shadowIntensity=ot.intensity,et.shadowBias=ot.bias,et.shadowNormalBias=ot.normalBias,et.shadowRadius=ot.radius,et.shadowMapSize=ot.mapSize,et.shadowCameraNear=ot.camera.near,et.shadowCameraFar=ot.camera.far,i.pointShadow[v]=et,i.pointShadowMap[v]=J,i.pointShadowMatrix[v]=x.shadow.matrix,T++}i.point[v]=K,v++}else if(x.isHemisphereLight){const K=t.get(x);K.skyColor.copy(x.color).multiplyScalar(k),K.groundColor.copy(x.groundColor).multiplyScalar(k),i.hemi[p]=K,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;const V=i.hash;(V.directionalLength!==f||V.pointLength!==v||V.spotLength!==M||V.rectAreaLength!==m||V.hemiLength!==p||V.numDirectionalShadows!==A||V.numPointShadows!==T||V.numSpotShadows!==y||V.numSpotMaps!==P||V.numLightProbes!==O)&&(i.directional.length=f,i.spot.length=M,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=y+P-_,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=O,V.directionalLength=f,V.pointLength=v,V.spotLength=M,V.rectAreaLength=m,V.hemiLength=p,V.numDirectionalShadows=A,V.numPointShadows=T,V.numSpotShadows=y,V.numSpotMaps=P,V.numLightProbes=O,i.version=iv++)}function l(h,c){let u=0,d=0,f=0,v=0,M=0;const m=c.matrixWorldInverse;for(let p=0,A=h.length;p<A;p++){const T=h[p];if(T.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(T.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(T.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){const y=i.hemi[M];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(m),M++}}}return{setup:a,setupView:l,state:i}}function Iu(n){const t=new rv(n),e=[],i=[];function s(c){h.camera=c,e.length=0,i.length=0}function r(c){e.push(c)}function o(c){i.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ov(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Iu(n),t.set(s,[a])):r>=o.length?(a=new Iu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class av extends ns{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class lv extends ns{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`;function uv(n,t,e){let i=new ah;const s=new gt,r=new gt,o=new Pe,a=new av({depthPacking:k0}),l=new lv,h={},c=e.maxTextureSize,u={[Ji]:Mn,[Mn]:Ji,[pe]:pe},d=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new Be;v.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ft(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ld;let p=this.type;this.render=function(_,O,V){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;const L=n.getRenderTarget(),S=n.getActiveCubeFace(),x=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Zi),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const k=p!==bi&&this.type===bi,Z=p===bi&&this.type!==bi;for(let J=0,K=_.length;J<K;J++){const ot=_[J],et=ot.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);const vt=et.getFrameExtents();if(s.multiply(vt),r.copy(et.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/vt.x),s.x=r.x*vt.x,et.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/vt.y),s.y=r.y*vt.y,et.mapSize.y=r.y)),et.map===null||k===!0||Z===!0){const At=this.type!==bi?{minFilter:Tn,magFilter:Tn}:{};et.map!==null&&et.map.dispose(),et.map=new Us(s.x,s.y,At),et.map.texture.name=ot.name+".shadowMap",et.camera.updateProjectionMatrix()}n.setRenderTarget(et.map),n.clear();const yt=et.getViewportCount();for(let At=0;At<yt;At++){const Xt=et.getViewport(At);o.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),W.viewport(o),et.updateMatrices(ot,At),i=et.getFrustum(),y(O,V,et.camera,ot,this.type)}et.isPointLightShadow!==!0&&this.type===bi&&A(et,V),et.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,S,x)};function A(_,O){const V=t.update(M);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Us(s.x,s.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(O,null,V,d,M,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(O,null,V,f,M,null)}function T(_,O,V,L){let S=null;const x=V.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(x!==void 0)S=x;else if(S=V.isPointLight===!0?l:a,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const W=S.uuid,k=O.uuid;let Z=h[W];Z===void 0&&(Z={},h[W]=Z);let J=Z[k];J===void 0&&(J=S.clone(),Z[k]=J,O.addEventListener("dispose",P)),S=J}if(S.visible=O.visible,S.wireframe=O.wireframe,L===bi?S.side=O.shadowSide!==null?O.shadowSide:O.side:S.side=O.shadowSide!==null?O.shadowSide:u[O.side],S.alphaMap=O.alphaMap,S.alphaTest=O.alphaTest,S.map=O.map,S.clipShadows=O.clipShadows,S.clippingPlanes=O.clippingPlanes,S.clipIntersection=O.clipIntersection,S.displacementMap=O.displacementMap,S.displacementScale=O.displacementScale,S.displacementBias=O.displacementBias,S.wireframeLinewidth=O.wireframeLinewidth,S.linewidth=O.linewidth,V.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const W=n.properties.get(S);W.light=V}return S}function y(_,O,V,L,S){if(_.visible===!1)return;if(_.layers.test(O.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===bi)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,_.matrixWorld);const k=t.update(_),Z=_.material;if(Array.isArray(Z)){const J=k.groups;for(let K=0,ot=J.length;K<ot;K++){const et=J[K],vt=Z[et.materialIndex];if(vt&&vt.visible){const yt=T(_,vt,L,S);_.onBeforeShadow(n,_,O,V,k,yt,et),n.renderBufferDirect(V,null,k,yt,_,et),_.onAfterShadow(n,_,O,V,k,yt,et)}}}else if(Z.visible){const J=T(_,Z,L,S);_.onBeforeShadow(n,_,O,V,k,J,null),n.renderBufferDirect(V,null,k,J,_,null),_.onAfterShadow(n,_,O,V,k,J,null)}}const W=_.children;for(let k=0,Z=W.length;k<Z;k++)y(W[k],O,V,L,S)}function P(_){_.target.removeEventListener("dispose",P);for(const V in h){const L=h[V],S=_.target.uuid;S in L&&(L[S].dispose(),delete L[S])}}}const dv={[ic]:sc,[rc]:lc,[oc]:cc,[Er]:ac,[sc]:ic,[lc]:rc,[cc]:oc,[ac]:Er};function fv(n,t){function e(){let X=!1;const Pt=new Pe;let lt=null;const ut=new Pe(0,0,0,0);return{setMask:function(Rt){lt!==Rt&&!X&&(n.colorMask(Rt,Rt,Rt,Rt),lt=Rt)},setLocked:function(Rt){X=Rt},setClear:function(Rt,Lt,Kt,Ee,De){De===!0&&(Rt*=Ee,Lt*=Ee,Kt*=Ee),Pt.set(Rt,Lt,Kt,Ee),ut.equals(Pt)===!1&&(n.clearColor(Rt,Lt,Kt,Ee),ut.copy(Pt))},reset:function(){X=!1,lt=null,ut.set(-1,0,0,0)}}}function i(){let X=!1,Pt=!1,lt=null,ut=null,Rt=null;return{setReversed:function(Lt){if(Pt!==Lt){const Kt=t.get("EXT_clip_control");Pt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);const Ee=Rt;Rt=null,this.setClear(Ee)}Pt=Lt},getReversed:function(){return Pt},setTest:function(Lt){Lt?St(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(Lt){lt!==Lt&&!X&&(n.depthMask(Lt),lt=Lt)},setFunc:function(Lt){if(Pt&&(Lt=dv[Lt]),ut!==Lt){switch(Lt){case ic:n.depthFunc(n.NEVER);break;case sc:n.depthFunc(n.ALWAYS);break;case rc:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case oc:n.depthFunc(n.EQUAL);break;case ac:n.depthFunc(n.GEQUAL);break;case lc:n.depthFunc(n.GREATER);break;case cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=Lt}},setLocked:function(Lt){X=Lt},setClear:function(Lt){Rt!==Lt&&(Pt&&(Lt=1-Lt),n.clearDepth(Lt),Rt=Lt)},reset:function(){X=!1,lt=null,ut=null,Rt=null,Pt=!1}}}function s(){let X=!1,Pt=null,lt=null,ut=null,Rt=null,Lt=null,Kt=null,Ee=null,De=null;return{setTest:function(ye){X||(ye?St(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(ye){Pt!==ye&&!X&&(n.stencilMask(ye),Pt=ye)},setFunc:function(ye,Cn,On){(lt!==ye||ut!==Cn||Rt!==On)&&(n.stencilFunc(ye,Cn,On),lt=ye,ut=Cn,Rt=On)},setOp:function(ye,Cn,On){(Lt!==ye||Kt!==Cn||Ee!==On)&&(n.stencilOp(ye,Cn,On),Lt=ye,Kt=Cn,Ee=On)},setLocked:function(ye){X=ye},setClear:function(ye){De!==ye&&(n.clearStencil(ye),De=ye)},reset:function(){X=!1,Pt=null,lt=null,ut=null,Rt=null,Lt=null,Kt=null,Ee=null,De=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,h=new WeakMap;let c={},u={},d=new WeakMap,f=[],v=null,M=!1,m=null,p=null,A=null,T=null,y=null,P=null,_=null,O=new Ct(0,0,0),V=0,L=!1,S=null,x=null,W=null,k=null,Z=null;const J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,ot=0;const et=n.getParameter(n.VERSION);et.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(et)[1]),K=ot>=1):et.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),K=ot>=2);let vt=null,yt={};const At=n.getParameter(n.SCISSOR_BOX),Xt=n.getParameter(n.VIEWPORT),ee=new Pe().fromArray(At),ct=new Pe().fromArray(Xt);function xt(X,Pt,lt,ut){const Rt=new Uint8Array(4),Lt=n.createTexture();n.bindTexture(X,Lt),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<lt;Kt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Pt,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(Pt+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Lt}const Ot={};Ot[n.TEXTURE_2D]=xt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ot[n.TEXTURE_CUBE_MAP]=xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[n.TEXTURE_2D_ARRAY]=xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ot[n.TEXTURE_3D]=xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(n.DEPTH_TEST),o.setFunc(Er),b(!1),F(Oh),St(n.CULL_FACE),g(Zi);function St(X){c[X]!==!0&&(n.enable(X),c[X]=!0)}function kt(X){c[X]!==!1&&(n.disable(X),c[X]=!1)}function G(X,Pt){return u[X]!==Pt?(n.bindFramebuffer(X,Pt),u[X]=Pt,X===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Pt),X===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Pt),!0):!1}function z(X,Pt){let lt=f,ut=!1;if(X){lt=d.get(Pt),lt===void 0&&(lt=[],d.set(Pt,lt));const Rt=X.textures;if(lt.length!==Rt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Lt=0,Kt=Rt.length;Lt<Kt;Lt++)lt[Lt]=n.COLOR_ATTACHMENT0+Lt;lt.length=Rt.length,ut=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,ut=!0);ut&&n.drawBuffers(lt)}function H(X){return v!==X?(n.useProgram(X),v=X,!0):!1}const R={[gs]:n.FUNC_ADD,[g0]:n.FUNC_SUBTRACT,[v0]:n.FUNC_REVERSE_SUBTRACT};R[_0]=n.MIN,R[x0]=n.MAX;const w={[M0]:n.ZERO,[y0]:n.ONE,[w0]:n.SRC_COLOR,[ec]:n.SRC_ALPHA,[C0]:n.SRC_ALPHA_SATURATE,[T0]:n.DST_COLOR,[b0]:n.DST_ALPHA,[S0]:n.ONE_MINUS_SRC_COLOR,[nc]:n.ONE_MINUS_SRC_ALPHA,[A0]:n.ONE_MINUS_DST_COLOR,[E0]:n.ONE_MINUS_DST_ALPHA,[R0]:n.CONSTANT_COLOR,[P0]:n.ONE_MINUS_CONSTANT_COLOR,[L0]:n.CONSTANT_ALPHA,[I0]:n.ONE_MINUS_CONSTANT_ALPHA};function g(X,Pt,lt,ut,Rt,Lt,Kt,Ee,De,ye){if(X===Zi){M===!0&&(kt(n.BLEND),M=!1);return}if(M===!1&&(St(n.BLEND),M=!0),X!==m0){if(X!==m||ye!==L){if((p!==gs||y!==gs)&&(n.blendEquation(n.FUNC_ADD),p=gs,y=gs),ye)switch(X){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ue:n.blendFunc(n.ONE,n.ONE);break;case Bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ue:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}A=null,T=null,P=null,_=null,O.set(0,0,0),V=0,m=X,L=ye}return}Rt=Rt||Pt,Lt=Lt||lt,Kt=Kt||ut,(Pt!==p||Rt!==y)&&(n.blendEquationSeparate(R[Pt],R[Rt]),p=Pt,y=Rt),(lt!==A||ut!==T||Lt!==P||Kt!==_)&&(n.blendFuncSeparate(w[lt],w[ut],w[Lt],w[Kt]),A=lt,T=ut,P=Lt,_=Kt),(Ee.equals(O)===!1||De!==V)&&(n.blendColor(Ee.r,Ee.g,Ee.b,De),O.copy(Ee),V=De),m=X,L=!1}function C(X,Pt){X.side===pe?kt(n.CULL_FACE):St(n.CULL_FACE);let lt=X.side===Mn;Pt&&(lt=!lt),b(lt),X.blending===Cs&&X.transparent===!1?g(Zi):g(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const ut=X.stencilWrite;a.setTest(ut),ut&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),$(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function b(X){S!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),S=X)}function F(X){X!==d0?(St(n.CULL_FACE),X!==x&&(X===Oh?n.cullFace(n.BACK):X===f0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),x=X}function B(X){X!==W&&(K&&n.lineWidth(X),W=X)}function $(X,Pt,lt){X?(St(n.POLYGON_OFFSET_FILL),(k!==Pt||Z!==lt)&&(n.polygonOffset(Pt,lt),k=Pt,Z=lt)):kt(n.POLYGON_OFFSET_FILL)}function at(X){X?St(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function D(X){X===void 0&&(X=n.TEXTURE0+J-1),vt!==X&&(n.activeTexture(X),vt=X)}function E(X,Pt,lt){lt===void 0&&(vt===null?lt=n.TEXTURE0+J-1:lt=vt);let ut=yt[lt];ut===void 0&&(ut={type:void 0,texture:void 0},yt[lt]=ut),(ut.type!==X||ut.texture!==Pt)&&(vt!==lt&&(n.activeTexture(lt),vt=lt),n.bindTexture(X,Pt||Ot[X]),ut.type=X,ut.texture=Pt)}function q(){const X=yt[vt];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{n.compressedTexImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function st(){try{n.texSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Dt(){try{n.texSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(){try{n.texStorage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _t(){try{n.texStorage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Bt(){try{n.texImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Gt(){try{n.texImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Vt(X){ee.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),ee.copy(X))}function Ht(X){ct.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),ct.copy(X))}function Jt(X,Pt){let lt=h.get(Pt);lt===void 0&&(lt=new WeakMap,h.set(Pt,lt));let ut=lt.get(X);ut===void 0&&(ut=n.getUniformBlockIndex(Pt,X.name),lt.set(X,ut))}function $t(X,Pt){const ut=h.get(Pt).get(X);l.get(Pt)!==ut&&(n.uniformBlockBinding(Pt,ut,X.__bindingPointIndex),l.set(Pt,ut))}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},vt=null,yt={},u={},d=new WeakMap,f=[],v=null,M=!1,m=null,p=null,A=null,T=null,y=null,P=null,_=null,O=new Ct(0,0,0),V=0,L=!1,S=null,x=null,W=null,k=null,Z=null,ee.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:kt,bindFramebuffer:G,drawBuffers:z,useProgram:H,setBlending:g,setMaterial:C,setFlipSided:b,setCullFace:F,setLineWidth:B,setPolygonOffset:$,setScissorTest:at,activeTexture:D,bindTexture:E,unbindTexture:q,compressedTexImage2D:it,compressedTexImage3D:ht,texImage2D:Bt,texImage3D:Gt,updateUBOMapping:Jt,uniformBlockBinding:$t,texStorage2D:ie,texStorage3D:_t,texSubImage2D:st,texSubImage3D:Dt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Ut,scissor:Vt,viewport:Ht,reset:ve}}function Du(n,t,e,i){const s=pv(i);switch(e){case Bd:return n*t;case Hd:return n*t;case Vd:return n*t*2;case eh:return n*t/s.components*s.byteLength;case nh:return n*t/s.components*s.byteLength;case Gd:return n*t*2/s.components*s.byteLength;case ih:return n*t*2/s.components*s.byteLength;case zd:return n*t*3/s.components*s.byteLength;case ei:return n*t*4/s.components*s.byteLength;case sh:return n*t*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fc:case mc:return Math.max(n,16)*Math.max(t,8)/4;case dc:case pc:return Math.max(n,8)*Math.max(t,8)/2;case gc:case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Dc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kd:case Nc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pv(n){switch(n){case Li:case Nd:return{byteLength:1,components:1};case go:case Fd:case Co:return{byteLength:2,components:1};case Qc:case th:return{byteLength:2,components:4};case Ds:case $c:case ci:return{byteLength:4,components:1};case Od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function mv(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new gt,c=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,E){return f?new OffscreenCanvas(D,E):_o("canvas")}function M(D,E,q){let it=1;const ht=at(D);if((ht.width>q||ht.height>q)&&(it=q/Math.max(ht.width,ht.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const st=Math.floor(it*ht.width),Dt=Math.floor(it*ht.height);u===void 0&&(u=v(st,Dt));const Mt=E?v(st,Dt):u;return Mt.width=st,Mt.height=Dt,Mt.getContext("2d").drawImage(D,0,0,st,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+st+"x"+Dt+")."),Mt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(D,E,q,it,ht=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let st=E;if(E===n.RED&&(q===n.FLOAT&&(st=n.R32F),q===n.HALF_FLOAT&&(st=n.R16F),q===n.UNSIGNED_BYTE&&(st=n.R8)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.R8UI),q===n.UNSIGNED_SHORT&&(st=n.R16UI),q===n.UNSIGNED_INT&&(st=n.R32UI),q===n.BYTE&&(st=n.R8I),q===n.SHORT&&(st=n.R16I),q===n.INT&&(st=n.R32I)),E===n.RG&&(q===n.FLOAT&&(st=n.RG32F),q===n.HALF_FLOAT&&(st=n.RG16F),q===n.UNSIGNED_BYTE&&(st=n.RG8)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RG8UI),q===n.UNSIGNED_SHORT&&(st=n.RG16UI),q===n.UNSIGNED_INT&&(st=n.RG32UI),q===n.BYTE&&(st=n.RG8I),q===n.SHORT&&(st=n.RG16I),q===n.INT&&(st=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RGB8UI),q===n.UNSIGNED_SHORT&&(st=n.RGB16UI),q===n.UNSIGNED_INT&&(st=n.RGB32UI),q===n.BYTE&&(st=n.RGB8I),q===n.SHORT&&(st=n.RGB16I),q===n.INT&&(st=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),q===n.UNSIGNED_INT&&(st=n.RGBA32UI),q===n.BYTE&&(st=n.RGBA8I),q===n.SHORT&&(st=n.RGBA16I),q===n.INT&&(st=n.RGBA32I)),E===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),E===n.RGBA){const Dt=ht?Za:xe.getTransfer(it);q===n.FLOAT&&(st=n.RGBA32F),q===n.HALF_FLOAT&&(st=n.RGBA16F),q===n.UNSIGNED_BYTE&&(st=Dt===Re?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function y(D,E){let q;return D?E===null||E===Ds||E===Cr?q=n.DEPTH24_STENCIL8:E===ci?q=n.DEPTH32F_STENCIL8:E===go&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ds||E===Cr?q=n.DEPTH_COMPONENT24:E===ci?q=n.DEPTH_COMPONENT32F:E===go&&(q=n.DEPTH_COMPONENT16),q}function P(D,E){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Tn&&D.minFilter!==li?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function _(D){const E=D.target;E.removeEventListener("dispose",_),V(E),E.isVideoTexture&&c.delete(E)}function O(D){const E=D.target;E.removeEventListener("dispose",O),S(E)}function V(D){const E=i.get(D);if(E.__webglInit===void 0)return;const q=D.source,it=d.get(q);if(it){const ht=it[E.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&L(D),Object.keys(it).length===0&&d.delete(q)}i.remove(D)}function L(D){const E=i.get(D);n.deleteTexture(E.__webglTexture);const q=D.source,it=d.get(q);delete it[E.__cacheKey],o.memory.textures--}function S(D){const E=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let ht=0;ht<E.__webglFramebuffer[it].length;ht++)n.deleteFramebuffer(E.__webglFramebuffer[it][ht]);else n.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)n.deleteFramebuffer(E.__webglFramebuffer[it]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=D.textures;for(let it=0,ht=q.length;it<ht;it++){const st=i.get(q[it]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(q[it])}i.remove(D)}let x=0;function W(){x=0}function k(){const D=x;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),x+=1,D}function Z(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function J(D,E){const q=i.get(D);if(D.isVideoTexture&&B(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){const it=D.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(q,D,E);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function K(D,E){const q=i.get(D);if(D.version>0&&q.__version!==D.version){ct(q,D,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function ot(D,E){const q=i.get(D);if(D.version>0&&q.__version!==D.version){ct(q,D,E);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function et(D,E){const q=i.get(D);if(D.version>0&&q.__version!==D.version){xt(q,D,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}const vt={[_n]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[uc]:n.MIRRORED_REPEAT},yt={[Tn]:n.NEAREST,[V0]:n.NEAREST_MIPMAP_NEAREST,[Oo]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[ll]:n.LINEAR_MIPMAP_NEAREST,[Ms]:n.LINEAR_MIPMAP_LINEAR},At={[X0]:n.NEVER,[J0]:n.ALWAYS,[q0]:n.LESS,[Xd]:n.LEQUAL,[Y0]:n.EQUAL,[K0]:n.GEQUAL,[Z0]:n.GREATER,[j0]:n.NOTEQUAL};function Xt(D,E){if(E.type===ci&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===li||E.magFilter===ll||E.magFilter===Oo||E.magFilter===Ms||E.minFilter===li||E.minFilter===ll||E.minFilter===Oo||E.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,vt[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,vt[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,vt[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,yt[E.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,yt[E.minFilter]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,At[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Tn||E.minFilter!==Oo&&E.minFilter!==Ms||E.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ee(D,E){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",_));const it=E.source;let ht=d.get(it);ht===void 0&&(ht={},d.set(it,ht));const st=Z(E);if(st!==D.__cacheKey){ht[st]===void 0&&(ht[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ht[st].usedTimes++;const Dt=ht[D.__cacheKey];Dt!==void 0&&(ht[D.__cacheKey].usedTimes--,Dt.usedTimes===0&&L(E)),D.__cacheKey=st,D.__webglTexture=ht[st].texture}return q}function ct(D,E,q){let it=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=n.TEXTURE_3D);const ht=ee(D,E),st=E.source;e.bindTexture(it,D.__webglTexture,n.TEXTURE0+q);const Dt=i.get(st);if(st.version!==Dt.__version||ht===!0){e.activeTexture(n.TEXTURE0+q);const Mt=xe.getPrimaries(xe.workingColorSpace),Ut=E.colorSpace===qi?null:xe.getPrimaries(E.colorSpace),ie=E.colorSpace===qi||Mt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let _t=M(E.image,!1,s.maxTextureSize);_t=$(E,_t);const Bt=r.convert(E.format,E.colorSpace),Gt=r.convert(E.type);let Vt=T(E.internalFormat,Bt,Gt,E.colorSpace,E.isVideoTexture);Xt(it,E);let Ht;const Jt=E.mipmaps,$t=E.isVideoTexture!==!0,ve=Dt.__version===void 0||ht===!0,X=st.dataReady,Pt=P(E,_t);if(E.isDepthTexture)Vt=y(E.format===Rr,E.type),ve&&($t?e.texStorage2D(n.TEXTURE_2D,1,Vt,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,Vt,_t.width,_t.height,0,Bt,Gt,null));else if(E.isDataTexture)if(Jt.length>0){$t&&ve&&e.texStorage2D(n.TEXTURE_2D,Pt,Vt,Jt[0].width,Jt[0].height);for(let lt=0,ut=Jt.length;lt<ut;lt++)Ht=Jt[lt],$t?X&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Ht.width,Ht.height,Bt,Gt,Ht.data):e.texImage2D(n.TEXTURE_2D,lt,Vt,Ht.width,Ht.height,0,Bt,Gt,Ht.data);E.generateMipmaps=!1}else $t?(ve&&e.texStorage2D(n.TEXTURE_2D,Pt,Vt,_t.width,_t.height),X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t.width,_t.height,Bt,Gt,_t.data)):e.texImage2D(n.TEXTURE_2D,0,Vt,_t.width,_t.height,0,Bt,Gt,_t.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$t&&ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Vt,Jt[0].width,Jt[0].height,_t.depth);for(let lt=0,ut=Jt.length;lt<ut;lt++)if(Ht=Jt[lt],E.format!==ei)if(Bt!==null)if($t){if(X)if(E.layerUpdates.size>0){const Rt=Du(Ht.width,Ht.height,E.format,E.type);for(const Lt of E.layerUpdates){const Kt=Ht.data.subarray(Lt*Rt/Ht.data.BYTES_PER_ELEMENT,(Lt+1)*Rt/Ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,Lt,Ht.width,Ht.height,1,Bt,Kt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Ht.width,Ht.height,_t.depth,Bt,Ht.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,Vt,Ht.width,Ht.height,_t.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?X&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Ht.width,Ht.height,_t.depth,Bt,Gt,Ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,Vt,Ht.width,Ht.height,_t.depth,0,Bt,Gt,Ht.data)}else{$t&&ve&&e.texStorage2D(n.TEXTURE_2D,Pt,Vt,Jt[0].width,Jt[0].height);for(let lt=0,ut=Jt.length;lt<ut;lt++)Ht=Jt[lt],E.format!==ei?Bt!==null?$t?X&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,Ht.width,Ht.height,Bt,Ht.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,Vt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?X&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Ht.width,Ht.height,Bt,Gt,Ht.data):e.texImage2D(n.TEXTURE_2D,lt,Vt,Ht.width,Ht.height,0,Bt,Gt,Ht.data)}else if(E.isDataArrayTexture)if($t){if(ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Vt,_t.width,_t.height,_t.depth),X)if(E.layerUpdates.size>0){const lt=Du(_t.width,_t.height,E.format,E.type);for(const ut of E.layerUpdates){const Rt=_t.data.subarray(ut*lt/_t.data.BYTES_PER_ELEMENT,(ut+1)*lt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,_t.width,_t.height,1,Bt,Gt,Rt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Bt,Gt,_t.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,_t.width,_t.height,_t.depth,0,Bt,Gt,_t.data);else if(E.isData3DTexture)$t?(ve&&e.texStorage3D(n.TEXTURE_3D,Pt,Vt,_t.width,_t.height,_t.depth),X&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Bt,Gt,_t.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,_t.width,_t.height,_t.depth,0,Bt,Gt,_t.data);else if(E.isFramebufferTexture){if(ve)if($t)e.texStorage2D(n.TEXTURE_2D,Pt,Vt,_t.width,_t.height);else{let lt=_t.width,ut=_t.height;for(let Rt=0;Rt<Pt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,Vt,lt,ut,0,Bt,Gt,null),lt>>=1,ut>>=1}}else if(Jt.length>0){if($t&&ve){const lt=at(Jt[0]);e.texStorage2D(n.TEXTURE_2D,Pt,Vt,lt.width,lt.height)}for(let lt=0,ut=Jt.length;lt<ut;lt++)Ht=Jt[lt],$t?X&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Bt,Gt,Ht):e.texImage2D(n.TEXTURE_2D,lt,Vt,Bt,Gt,Ht);E.generateMipmaps=!1}else if($t){if(ve){const lt=at(_t);e.texStorage2D(n.TEXTURE_2D,Pt,Vt,lt.width,lt.height)}X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Bt,Gt,_t)}else e.texImage2D(n.TEXTURE_2D,0,Vt,Bt,Gt,_t);m(E)&&p(it),Dt.__version=st.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function xt(D,E,q){if(E.image.length!==6)return;const it=ee(D,E),ht=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);const st=i.get(ht);if(ht.version!==st.__version||it===!0){e.activeTexture(n.TEXTURE0+q);const Dt=xe.getPrimaries(xe.workingColorSpace),Mt=E.colorSpace===qi?null:xe.getPrimaries(E.colorSpace),Ut=E.colorSpace===qi||Dt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const ie=E.isCompressedTexture||E.image[0].isCompressedTexture,_t=E.image[0]&&E.image[0].isDataTexture,Bt=[];for(let ut=0;ut<6;ut++)!ie&&!_t?Bt[ut]=M(E.image[ut],!0,s.maxCubemapSize):Bt[ut]=_t?E.image[ut].image:E.image[ut],Bt[ut]=$(E,Bt[ut]);const Gt=Bt[0],Vt=r.convert(E.format,E.colorSpace),Ht=r.convert(E.type),Jt=T(E.internalFormat,Vt,Ht,E.colorSpace),$t=E.isVideoTexture!==!0,ve=st.__version===void 0||it===!0,X=ht.dataReady;let Pt=P(E,Gt);Xt(n.TEXTURE_CUBE_MAP,E);let lt;if(ie){$t&&ve&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Jt,Gt.width,Gt.height);for(let ut=0;ut<6;ut++){lt=Bt[ut].mipmaps;for(let Rt=0;Rt<lt.length;Rt++){const Lt=lt[Rt];E.format!==ei?Vt!==null?$t?X&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,0,0,Lt.width,Lt.height,Vt,Lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,Jt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,0,0,Lt.width,Lt.height,Vt,Ht,Lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,Jt,Lt.width,Lt.height,0,Vt,Ht,Lt.data)}}}else{if(lt=E.mipmaps,$t&&ve){lt.length>0&&Pt++;const ut=at(Bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Jt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(_t){$t?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Bt[ut].width,Bt[ut].height,Vt,Ht,Bt[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Jt,Bt[ut].width,Bt[ut].height,0,Vt,Ht,Bt[ut].data);for(let Rt=0;Rt<lt.length;Rt++){const Kt=lt[Rt].image[ut].image;$t?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,0,0,Kt.width,Kt.height,Vt,Ht,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,Jt,Kt.width,Kt.height,0,Vt,Ht,Kt.data)}}else{$t?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Vt,Ht,Bt[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Jt,Vt,Ht,Bt[ut]);for(let Rt=0;Rt<lt.length;Rt++){const Lt=lt[Rt];$t?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,0,0,Vt,Ht,Lt.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,Jt,Vt,Ht,Lt.image[ut])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),st.__version=ht.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Ot(D,E,q,it,ht,st){const Dt=r.convert(q.format,q.colorSpace),Mt=r.convert(q.type),Ut=T(q.internalFormat,Dt,Mt,q.colorSpace),ie=i.get(E),_t=i.get(q);if(_t.__renderTarget=E,!ie.__hasExternalTextures){const Bt=Math.max(1,E.width>>st),Gt=Math.max(1,E.height>>st);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,st,Ut,Bt,Gt,E.depth,0,Dt,Mt,null):e.texImage2D(ht,st,Ut,Bt,Gt,0,Dt,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),F(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,ht,_t.__webglTexture,0,b(E)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,ht,_t.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function St(D,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){const it=E.depthTexture,ht=it&&it.isDepthTexture?it.type:null,st=y(E.stencilBuffer,ht),Dt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=b(E);F(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,st,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,st,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,st,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,D)}else{const it=E.textures;for(let ht=0;ht<it.length;ht++){const st=it[ht],Dt=r.convert(st.format,st.colorSpace),Mt=r.convert(st.type),Ut=T(st.internalFormat,Dt,Mt,st.colorSpace),ie=b(E);q&&F(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Ut,E.width,E.height):F(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,Ut,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=i.get(E.depthTexture);it.__renderTarget=E,(!it.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),J(E.depthTexture,0);const ht=it.__webglTexture,st=b(E);if(E.depthTexture.format===wr)F(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(E.depthTexture.format===Rr)F(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function G(D){const E=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const it=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){const ht=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",ht)};it.addEventListener("dispose",ht),E.__depthDisposeCallback=ht}E.__boundDepthTexture=it}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");kt(E.__webglFramebuffer,D)}else if(q){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=n.createRenderbuffer(),St(E.__webglDepthbuffer[it],D,!1);else{const ht=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,st)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),St(E.__webglDepthbuffer,D,!1);else{const it=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function z(D,E,q){const it=i.get(D);E!==void 0&&Ot(it.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&G(D)}function H(D){const E=D.texture,q=i.get(D),it=i.get(E);D.addEventListener("dispose",O);const ht=D.textures,st=D.isWebGLCubeRenderTarget===!0,Dt=ht.length>1;if(Dt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=E.version,o.memory.textures++),st){q.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[Mt]=[];for(let Ut=0;Ut<E.mipmaps.length;Ut++)q.__webglFramebuffer[Mt][Ut]=n.createFramebuffer()}else q.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)q.__webglFramebuffer[Mt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let Mt=0,Ut=ht.length;Mt<Ut;Mt++){const ie=i.get(ht[Mt]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&F(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ht.length;Mt++){const Ut=ht[Mt];q.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Mt]);const ie=r.convert(Ut.format,Ut.colorSpace),_t=r.convert(Ut.type),Bt=T(Ut.internalFormat,ie,_t,Ut.colorSpace,D.isXRRenderTarget===!0),Gt=b(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,Bt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,q.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),St(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),Xt(n.TEXTURE_CUBE_MAP,E);for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ut=0;Ut<E.mipmaps.length;Ut++)Ot(q.__webglFramebuffer[Mt][Ut],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ut);else Ot(q.__webglFramebuffer[Mt],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let Mt=0,Ut=ht.length;Mt<Ut;Mt++){const ie=ht[Mt],_t=i.get(ie);e.bindTexture(n.TEXTURE_2D,_t.__webglTexture),Xt(n.TEXTURE_2D,ie),Ot(q.__webglFramebuffer,D,ie,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,0),m(ie)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Mt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,it.__webglTexture),Xt(Mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Ut=0;Ut<E.mipmaps.length;Ut++)Ot(q.__webglFramebuffer[Ut],D,E,n.COLOR_ATTACHMENT0,Mt,Ut);else Ot(q.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,Mt,0);m(E)&&p(Mt),e.unbindTexture()}D.depthBuffer&&G(D)}function R(D){const E=D.textures;for(let q=0,it=E.length;q<it;q++){const ht=E[q];if(m(ht)){const st=A(D),Dt=i.get(ht).__webglTexture;e.bindTexture(st,Dt),p(st),e.unbindTexture()}}}const w=[],g=[];function C(D){if(D.samples>0){if(F(D)===!1){const E=D.textures,q=D.width,it=D.height;let ht=n.COLOR_BUFFER_BIT;const st=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(D),Mt=E.length>1;if(Mt)for(let Ut=0;Ut<E.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ut=0;Ut<E.length;Ut++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ut]);const ie=i.get(E[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,q,it,0,0,q,it,ht,n.NEAREST),l===!0&&(w.length=0,g.length=0,w.push(n.COLOR_ATTACHMENT0+Ut),D.depthBuffer&&D.resolveDepthBuffer===!1&&(w.push(st),g.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,g)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,w))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let Ut=0;Ut<E.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ut]);const ie=i.get(E[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,ie,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function b(D){return Math.min(s.maxSamples,D.samples)}function F(D){const E=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function B(D){const E=o.render.frame;c.get(D)!==E&&(c.set(D,E),D.update())}function $(D,E){const q=D.colorSpace,it=D.format,ht=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Dr&&q!==qi&&(xe.getTransfer(q)===Re?(it!==ei||ht!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function at(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=W,this.setTexture2D=J,this.setTexture2DArray=K,this.setTexture3D=ot,this.setTextureCube=et,this.rebindTextures=z,this.setupRenderTarget=H,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=C,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=F}function gv(n,t){function e(i,s=qi){let r;const o=xe.getTransfer(s);if(i===Li)return n.UNSIGNED_BYTE;if(i===Qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===th)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Od)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nd)return n.BYTE;if(i===Fd)return n.SHORT;if(i===go)return n.UNSIGNED_SHORT;if(i===$c)return n.INT;if(i===Ds)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Co)return n.HALF_FLOAT;if(i===Bd)return n.ALPHA;if(i===zd)return n.RGB;if(i===ei)return n.RGBA;if(i===Hd)return n.LUMINANCE;if(i===Vd)return n.LUMINANCE_ALPHA;if(i===wr)return n.DEPTH_COMPONENT;if(i===Rr)return n.DEPTH_STENCIL;if(i===eh)return n.RED;if(i===nh)return n.RED_INTEGER;if(i===Gd)return n.RG;if(i===ih)return n.RG_INTEGER;if(i===sh)return n.RGBA_INTEGER;if(i===Ea||i===Ta||i===Aa||i===Ca)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dc||i===fc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gc||i===vc||i===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gc||i===vc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_c)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xc||i===Mc||i===yc||i===wc||i===Sc||i===bc||i===Ec||i===Tc||i===Ac||i===Cc||i===Rc||i===Pc||i===Lc||i===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ec)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ac)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ic)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ra||i===Dc||i===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ra)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kd||i===Nc||i===Fc||i===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class vv extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ae extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _v={type:"move"};class Nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(const M of t.hand.values()){const m=e.getJointPose(M,i),p=this._getHandJoint(h,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,v=.005;h.inputState.pinching&&d>f+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_v)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`;class yv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new fi({vertexShader:xv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ft(new Ie(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wv extends Ur{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,v=null;const M=new yv,m=e.getContextAttributes();let p=null,A=null;const T=[],y=[],P=new gt;let _=null;const O=new Dn;O.viewport=new Pe;const V=new Dn;V.viewport=new Pe;const L=[O,V],S=new vv;let x=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let xt=T[ct];return xt===void 0&&(xt=new Nl,T[ct]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(ct){let xt=T[ct];return xt===void 0&&(xt=new Nl,T[ct]=xt),xt.getGripSpace()},this.getHand=function(ct){let xt=T[ct];return xt===void 0&&(xt=new Nl,T[ct]=xt),xt.getHandSpace()};function k(ct){const xt=y.indexOf(ct.inputSource);if(xt===-1)return;const Ot=T[xt];Ot!==void 0&&(Ot.update(ct.inputSource,ct.frame,h||o),Ot.dispatchEvent({type:ct.type,data:ct.inputSource}))}function Z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",J);for(let ct=0;ct<T.length;ct++){const xt=y[ct];xt!==null&&(y[ct]=null,T[ct].disconnect(xt))}x=null,W=null,M.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,A=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(ct){h=ct},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new Us(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let xt=null,Ot=null,St=null;m.depth&&(St=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?Rr:wr,Ot=m.stencil?Cr:Ds);const kt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new Us(d.textureWidth,d.textureHeight,{format:ei,type:Li,depthTexture:new rf(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function J(ct){for(let xt=0;xt<ct.removed.length;xt++){const Ot=ct.removed[xt],St=y.indexOf(Ot);St>=0&&(y[St]=null,T[St].disconnect(Ot))}for(let xt=0;xt<ct.added.length;xt++){const Ot=ct.added[xt];let St=y.indexOf(Ot);if(St===-1){for(let G=0;G<T.length;G++)if(G>=y.length){y.push(Ot),St=G;break}else if(y[G]===null){y[G]=Ot,St=G;break}if(St===-1)break}const kt=T[St];kt&&kt.connect(Ot)}}const K=new U,ot=new U;function et(ct,xt,Ot){K.setFromMatrixPosition(xt.matrixWorld),ot.setFromMatrixPosition(Ot.matrixWorld);const St=K.distanceTo(ot),kt=xt.projectionMatrix.elements,G=Ot.projectionMatrix.elements,z=kt[14]/(kt[10]-1),H=kt[14]/(kt[10]+1),R=(kt[9]+1)/kt[5],w=(kt[9]-1)/kt[5],g=(kt[8]-1)/kt[0],C=(G[8]+1)/G[0],b=z*g,F=z*C,B=St/(-g+C),$=B*-g;if(xt.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX($),ct.translateZ(B),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),kt[10]===-1)ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const at=z+B,D=H+B,E=b-$,q=F+(St-$),it=R*H/D*at,ht=w*H/D*at;ct.projectionMatrix.makePerspective(E,q,it,ht,at,D),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function vt(ct,xt){xt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(xt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let xt=ct.near,Ot=ct.far;M.texture!==null&&(M.depthNear>0&&(xt=M.depthNear),M.depthFar>0&&(Ot=M.depthFar)),S.near=V.near=O.near=xt,S.far=V.far=O.far=Ot,(x!==S.near||W!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),x=S.near,W=S.far),O.layers.mask=ct.layers.mask|2,V.layers.mask=ct.layers.mask|4,S.layers.mask=O.layers.mask|V.layers.mask;const St=ct.parent,kt=S.cameras;vt(S,St);for(let G=0;G<kt.length;G++)vt(kt[G],St);kt.length===2?et(S,O,V):S.projectionMatrix.copy(O.projectionMatrix),yt(ct,S,St)};function yt(ct,xt,Ot){Ot===null?ct.matrix.copy(xt.matrixWorld):(ct.matrix.copy(Ot.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(xt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=vo*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ct){l=ct,d!==null&&(d.fixedFoveation=ct),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ct)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(S)};let At=null;function Xt(ct,xt){if(c=xt.getViewerPose(h||o),v=xt,c!==null){const Ot=c.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let St=!1;Ot.length!==S.cameras.length&&(S.cameras.length=0,St=!0);for(let G=0;G<Ot.length;G++){const z=Ot[G];let H=null;if(f!==null)H=f.getViewport(z);else{const w=u.getViewSubImage(d,z);H=w.viewport,G===0&&(t.setRenderTargetTextures(A,w.colorTexture,d.ignoreDepthValues?void 0:w.depthStencilTexture),t.setRenderTarget(A))}let R=L[G];R===void 0&&(R=new Dn,R.layers.enable(G),R.viewport=new Pe,L[G]=R),R.matrix.fromArray(z.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(z.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(H.x,H.y,H.width,H.height),G===0&&(S.matrix.copy(R.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),St===!0&&S.cameras.push(R)}const kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")){const G=u.getDepthInformation(Ot[0]);G&&G.isValid&&G.texture&&M.init(t,G,s.renderState)}}for(let Ot=0;Ot<T.length;Ot++){const St=y[Ot],kt=T[Ot];St!==null&&kt!==void 0&&kt.update(St,xt,h||o)}At&&At(ct,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),v=null}const ee=new nf;ee.setAnimationLoop(Xt),this.setAnimationLoop=function(ct){At=ct},this.dispose=function(){}}}const us=new Ze,Sv=new de;function bv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Qd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,T,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,A,T):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const A=t.get(p),T=A.envMap,y=A.envMapRotation;T&&(m.envMap.value=T,us.copy(y),us.x*=-1,us.y*=-1,us.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),m.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(us)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const A=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ev(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,T){const y=T.program;i.uniformBlockBinding(A,y)}function h(A,T){let y=s[A.id];y===void 0&&(v(A),y=c(A),s[A.id]=y,A.addEventListener("dispose",m));const P=T.program;i.updateUBOMapping(A,P);const _=t.render.frame;r[A.id]!==_&&(d(A),r[A.id]=_)}function c(A){const T=u();A.__bindingPointIndex=T;const y=n.createBuffer(),P=A.__size,_=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,P,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,y),y}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const T=s[A.id],y=A.uniforms,P=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let _=0,O=y.length;_<O;_++){const V=Array.isArray(y[_])?y[_]:[y[_]];for(let L=0,S=V.length;L<S;L++){const x=V[L];if(f(x,_,L,P)===!0){const W=x.__offset,k=Array.isArray(x.value)?x.value:[x.value];let Z=0;for(let J=0;J<k.length;J++){const K=k[J],ot=M(K);typeof K=="number"||typeof K=="boolean"?(x.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,W+Z,x.__data)):K.isMatrix3?(x.__data[0]=K.elements[0],x.__data[1]=K.elements[1],x.__data[2]=K.elements[2],x.__data[3]=0,x.__data[4]=K.elements[3],x.__data[5]=K.elements[4],x.__data[6]=K.elements[5],x.__data[7]=0,x.__data[8]=K.elements[6],x.__data[9]=K.elements[7],x.__data[10]=K.elements[8],x.__data[11]=0):(K.toArray(x.__data,Z),Z+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,x.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(A,T,y,P){const _=A.value,O=T+"_"+y;if(P[O]===void 0)return typeof _=="number"||typeof _=="boolean"?P[O]=_:P[O]=_.clone(),!0;{const V=P[O];if(typeof _=="number"||typeof _=="boolean"){if(V!==_)return P[O]=_,!0}else if(V.equals(_)===!1)return V.copy(_),!0}return!1}function v(A){const T=A.uniforms;let y=0;const P=16;for(let O=0,V=T.length;O<V;O++){const L=Array.isArray(T[O])?T[O]:[T[O]];for(let S=0,x=L.length;S<x;S++){const W=L[S],k=Array.isArray(W.value)?W.value:[W.value];for(let Z=0,J=k.length;Z<J;Z++){const K=k[Z],ot=M(K),et=y%P,vt=et%ot.boundary,yt=et+vt;y+=vt,yt!==0&&P-yt<ot.storage&&(y+=P-yt),W.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=y,y+=ot.storage}}}const _=y%P;return _>0&&(y+=P-_),A.__size=y,A.__cache={},this}function M(A){const T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=48,T.storage=48):A.isMatrix4?(T.boundary=64,T.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),T}function m(A){const T=A.target;T.removeEventListener("dispose",m);const y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(const A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}class Tv{constructor(t={}){const{canvas:e=pp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const v=new Uint32Array(4),M=new Int32Array(4);let m=null,p=null;const A=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=ji,this.toneMappingExposure=1;const y=this;let P=!1,_=0,O=0,V=null,L=-1,S=null;const x=new Pe,W=new Pe;let k=null;const Z=new Ct(0);let J=0,K=e.width,ot=e.height,et=1,vt=null,yt=null;const At=new Pe(0,0,K,ot),Xt=new Pe(0,0,K,ot);let ee=!1;const ct=new ah;let xt=!1,Ot=!1;const St=new de,kt=new de,G=new U,z=new Pe,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let R=!1;function w(){return V===null?et:1}let g=i;function C(I,Y){return e.getContext(I,Y)}try{const I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jc}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),g===null){const Y="webgl2";if(g=C(Y,I),g===null)throw C(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let b,F,B,$,at,D,E,q,it,ht,st,Dt,Mt,Ut,ie,_t,Bt,Gt,Vt,Ht,Jt,$t,ve,X;function Pt(){b=new Lg(g),b.init(),$t=new gv(g,b),F=new Eg(g,b,t,$t),B=new fv(g,b),F.reverseDepthBuffer&&d&&B.buffers.depth.setReversed(!0),$=new Ug(g),at=new $2,D=new mv(g,b,B,at,F,$t,$),E=new Ag(y),q=new Pg(y),it=new Vp(g),ve=new Sg(g,it),ht=new Ig(g,it,$,ve),st=new Fg(g,ht,it,$),Vt=new Ng(g,F,D),_t=new Tg(at),Dt=new J2(y,E,q,b,F,ve,_t),Mt=new bv(y,at),Ut=new tv,ie=new ov(b),Gt=new wg(y,E,q,B,st,f,l),Bt=new uv(y,st,F),X=new Ev(g,$,F,B),Ht=new bg(g,b,$),Jt=new Dg(g,b,$),$.programs=Dt.programs,y.capabilities=F,y.extensions=b,y.properties=at,y.renderLists=Ut,y.shadowMap=Bt,y.state=B,y.info=$}Pt();const lt=new wv(y,g);this.xr=lt,this.getContext=function(){return g},this.getContextAttributes=function(){return g.getContextAttributes()},this.forceContextLoss=function(){const I=b.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=b.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(I){I!==void 0&&(et=I,this.setSize(K,ot,!1))},this.getSize=function(I){return I.set(K,ot)},this.setSize=function(I,Y,tt=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=I,ot=Y,e.width=Math.floor(I*et),e.height=Math.floor(Y*et),tt===!0&&(e.style.width=I+"px",e.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(K*et,ot*et).floor()},this.setDrawingBufferSize=function(I,Y,tt){K=I,ot=Y,et=tt,e.width=Math.floor(I*tt),e.height=Math.floor(Y*tt),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(x)},this.getViewport=function(I){return I.copy(At)},this.setViewport=function(I,Y,tt,nt){I.isVector4?At.set(I.x,I.y,I.z,I.w):At.set(I,Y,tt,nt),B.viewport(x.copy(At).multiplyScalar(et).round())},this.getScissor=function(I){return I.copy(Xt)},this.setScissor=function(I,Y,tt,nt){I.isVector4?Xt.set(I.x,I.y,I.z,I.w):Xt.set(I,Y,tt,nt),B.scissor(W.copy(Xt).multiplyScalar(et).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(I){B.setScissorTest(ee=I)},this.setOpaqueSort=function(I){vt=I},this.setTransparentSort=function(I){yt=I},this.getClearColor=function(I){return I.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(I=!0,Y=!0,tt=!0){let nt=0;if(I){let j=!1;if(V!==null){const bt=V.texture.format;j=bt===sh||bt===ih||bt===nh}if(j){const bt=V.texture.type,N=bt===Li||bt===Ds||bt===go||bt===Cr||bt===Qc||bt===th,Q=Gt.getClearColor(),rt=Gt.getClearAlpha(),pt=Q.r,Tt=Q.g,Et=Q.b;N?(v[0]=pt,v[1]=Tt,v[2]=Et,v[3]=rt,g.clearBufferuiv(g.COLOR,0,v)):(M[0]=pt,M[1]=Tt,M[2]=Et,M[3]=rt,g.clearBufferiv(g.COLOR,0,M))}else nt|=g.COLOR_BUFFER_BIT}Y&&(nt|=g.DEPTH_BUFFER_BIT),tt&&(nt|=g.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),g.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Ut.dispose(),ie.dispose(),at.dispose(),E.dispose(),q.dispose(),st.dispose(),ve.dispose(),X.dispose(),Dt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Uo),lt.removeEventListener("sessionend",Or),nn.stop()};function ut(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const I=$.autoReset,Y=Bt.enabled,tt=Bt.autoUpdate,nt=Bt.needsUpdate,j=Bt.type;Pt(),$.autoReset=I,Bt.enabled=Y,Bt.autoUpdate=tt,Bt.needsUpdate=nt,Bt.type=j}function Lt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Kt(I){const Y=I.target;Y.removeEventListener("dispose",Kt),Ee(Y)}function Ee(I){De(I),at.remove(I)}function De(I){const Y=at.get(I).programs;Y!==void 0&&(Y.forEach(function(tt){Dt.releaseProgram(tt)}),I.isShaderMaterial&&Dt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,tt,nt,j,bt){Y===null&&(Y=H);const N=j.isMesh&&j.matrixWorld.determinant()<0,Q=qs(I,Y,tt,nt,j);B.setMaterial(nt,N);let rt=tt.index,pt=1;if(nt.wireframe===!0){if(rt=ht.getWireframeAttribute(tt),rt===void 0)return;pt=2}const Tt=tt.drawRange,Et=tt.attributes.position;let Wt=Tt.start*pt,le=(Tt.start+Tt.count)*pt;bt!==null&&(Wt=Math.max(Wt,bt.start*pt),le=Math.min(le,(bt.start+bt.count)*pt)),rt!==null?(Wt=Math.max(Wt,0),le=Math.min(le,rt.count)):Et!=null&&(Wt=Math.max(Wt,0),le=Math.min(le,Et.count));const qt=le-Wt;if(qt<0||qt===1/0)return;ve.setup(j,nt,Q,tt,rt);let Ue,se=Ht;if(rt!==null&&(Ue=it.get(rt),se=Jt,se.setIndex(Ue)),j.isMesh)nt.wireframe===!0?(B.setLineWidth(nt.wireframeLinewidth*w()),se.setMode(g.LINES)):se.setMode(g.TRIANGLES);else if(j.isLine){let Nt=nt.linewidth;Nt===void 0&&(Nt=1),B.setLineWidth(Nt*w()),j.isLineSegments?se.setMode(g.LINES):j.isLineLoop?se.setMode(g.LINE_LOOP):se.setMode(g.LINE_STRIP)}else j.isPoints?se.setMode(g.POINTS):j.isSprite&&se.setMode(g.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)se.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(b.get("WEBGL_multi_draw"))se.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Nt=j._multiDrawStarts,pn=j._multiDrawCounts,ce=j._multiDrawCount,hn=rt?it.get(rt).bytesPerElement:1,Rn=at.get(nt).currentProgram.getUniforms();for(let rn=0;rn<ce;rn++)Rn.setValue(g,"_gl_DrawID",rn),se.render(Nt[rn]/hn,pn[rn])}else if(j.isInstancedMesh)se.renderInstances(Wt,qt,j.count);else if(tt.isInstancedBufferGeometry){const Nt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,pn=Math.min(tt.instanceCount,Nt);se.renderInstances(Wt,qt,pn)}else se.render(Wt,qt)};function ye(I,Y,tt){I.transparent===!0&&I.side===pe&&I.forceSinglePass===!1?(I.side=Mn,I.needsUpdate=!0,qn(I,Y,tt),I.side=Ji,I.needsUpdate=!0,qn(I,Y,tt),I.side=pe):qn(I,Y,tt)}this.compile=function(I,Y,tt=null){tt===null&&(tt=I),p=ie.get(tt),p.init(Y),T.push(p),tt.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),I!==tt&&I.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const nt=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const bt=j.material;if(bt)if(Array.isArray(bt))for(let N=0;N<bt.length;N++){const Q=bt[N];ye(Q,tt,j),nt.add(Q)}else ye(bt,tt,j),nt.add(bt)}),T.pop(),p=null,nt},this.compileAsync=function(I,Y,tt=null){const nt=this.compile(I,Y,tt);return new Promise(j=>{function bt(){if(nt.forEach(function(N){at.get(N).currentProgram.isReady()&&nt.delete(N)}),nt.size===0){j(I);return}setTimeout(bt,10)}b.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Cn=null;function On(I){Cn&&Cn(I)}function Uo(){nn.stop()}function Or(){nn.start()}const nn=new nf;nn.setAnimationLoop(On),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(I){Cn=I,lt.setAnimationLoop(I),I===null?nn.stop():nn.start()},lt.addEventListener("sessionstart",Uo),lt.addEventListener("sessionend",Or),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(Y),Y=lt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Y,V),p=ie.get(I,T.length),p.init(Y),T.push(p),kt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ct.setFromProjectionMatrix(kt),Ot=this.localClippingEnabled,xt=_t.init(this.clippingPlanes,Ot),m=Ut.get(I,A.length),m.init(),A.push(m),lt.enabled===!0&&lt.isPresenting===!0){const bt=y.xr.getDepthSensingMesh();bt!==null&&ks(bt,Y,-1/0,y.sortObjects)}ks(I,Y,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(vt,yt),R=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,R&&Gt.addToRenderList(m,I),this.info.render.frame++,xt===!0&&_t.beginShadows();const tt=p.state.shadowsArray;Bt.render(tt,I,Y),xt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=m.opaque,j=m.transmissive;if(p.setupLights(),Y.isArrayCamera){const bt=Y.cameras;if(j.length>0)for(let N=0,Q=bt.length;N<Q;N++){const rt=bt[N];Ws(nt,j,I,rt)}R&&Gt.render(I);for(let N=0,Q=bt.length;N<Q;N++){const rt=bt[N];rs(m,I,rt,rt.viewport)}}else j.length>0&&Ws(nt,j,I,Y),R&&Gt.render(I),rs(m,I,Y);V!==null&&(D.updateMultisampleRenderTarget(V),D.updateRenderTargetMipmap(V)),I.isScene===!0&&I.onAfterRender(y,I,Y),ve.resetDefaultState(),L=-1,S=null,T.pop(),T.length>0?(p=T[T.length-1],xt===!0&&_t.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function ks(I,Y,tt,nt){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)tt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ct.intersectsSprite(I)){nt&&z.setFromMatrixPosition(I.matrixWorld).applyMatrix4(kt);const N=st.update(I),Q=I.material;Q.visible&&m.push(I,N,Q,tt,z.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ct.intersectsObject(I))){const N=st.update(I),Q=I.material;if(nt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),z.copy(I.boundingSphere.center)):(N.boundingSphere===null&&N.computeBoundingSphere(),z.copy(N.boundingSphere.center)),z.applyMatrix4(I.matrixWorld).applyMatrix4(kt)),Array.isArray(Q)){const rt=N.groups;for(let pt=0,Tt=rt.length;pt<Tt;pt++){const Et=rt[pt],Wt=Q[Et.materialIndex];Wt&&Wt.visible&&m.push(I,N,Wt,tt,z.z,Et)}}else Q.visible&&m.push(I,N,Q,tt,z.z,null)}}const bt=I.children;for(let N=0,Q=bt.length;N<Q;N++)ks(bt[N],Y,tt,nt)}function rs(I,Y,tt,nt){const j=I.opaque,bt=I.transmissive,N=I.transparent;p.setupLightsView(tt),xt===!0&&_t.setGlobalState(y.clippingPlanes,tt),nt&&B.viewport(x.copy(nt)),j.length>0&&Xs(j,Y,tt),bt.length>0&&Xs(bt,Y,tt),N.length>0&&Xs(N,Y,tt),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Ws(I,Y,tt,nt){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new Us(1,1,{generateMipmaps:!0,type:b.has("EXT_color_buffer_half_float")||b.has("EXT_color_buffer_float")?Co:Li,minFilter:Ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const bt=p.state.transmissionRenderTarget[nt.id],N=nt.viewport||x;bt.setSize(N.z,N.w);const Q=y.getRenderTarget();y.setRenderTarget(bt),y.getClearColor(Z),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),R&&Gt.render(tt);const rt=y.toneMapping;y.toneMapping=ji;const pt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),xt===!0&&_t.setGlobalState(y.clippingPlanes,nt),Xs(I,tt,nt),D.updateMultisampleRenderTarget(bt),D.updateRenderTargetMipmap(bt),b.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Et=0,Wt=Y.length;Et<Wt;Et++){const le=Y[Et],qt=le.object,Ue=le.geometry,se=le.material,Nt=le.group;if(se.side===pe&&qt.layers.test(nt.layers)){const pn=se.side;se.side=Mn,se.needsUpdate=!0,ii(qt,tt,nt,Ue,se,Nt),se.side=pn,se.needsUpdate=!0,Tt=!0}}Tt===!0&&(D.updateMultisampleRenderTarget(bt),D.updateRenderTargetMipmap(bt))}y.setRenderTarget(Q),y.setClearColor(Z,J),pt!==void 0&&(nt.viewport=pt),y.toneMapping=rt}function Xs(I,Y,tt){const nt=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,bt=I.length;j<bt;j++){const N=I[j],Q=N.object,rt=N.geometry,pt=nt===null?N.material:nt,Tt=N.group;Q.layers.test(tt.layers)&&ii(Q,Y,tt,rt,pt,Tt)}}function ii(I,Y,tt,nt,j,bt){I.onBeforeRender(y,Y,tt,nt,j,bt),I.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(y,Y,tt,nt,I,bt),j.transparent===!0&&j.side===pe&&j.forceSinglePass===!1?(j.side=Mn,j.needsUpdate=!0,y.renderBufferDirect(tt,Y,nt,j,I,bt),j.side=Ji,j.needsUpdate=!0,y.renderBufferDirect(tt,Y,nt,j,I,bt),j.side=pe):y.renderBufferDirect(tt,Y,nt,j,I,bt),I.onAfterRender(y,Y,tt,nt,j,bt)}function qn(I,Y,tt){Y.isScene!==!0&&(Y=H);const nt=at.get(I),j=p.state.lights,bt=p.state.shadowsArray,N=j.state.version,Q=Dt.getParameters(I,j.state,bt,Y,tt),rt=Dt.getProgramCacheKey(Q);let pt=nt.programs;nt.environment=I.isMeshStandardMaterial?Y.environment:null,nt.fog=Y.fog,nt.envMap=(I.isMeshStandardMaterial?q:E).get(I.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,pt===void 0&&(I.addEventListener("dispose",Kt),pt=new Map,nt.programs=pt);let Tt=pt.get(rt);if(Tt!==void 0){if(nt.currentProgram===Tt&&nt.lightsStateVersion===N)return No(I,Q),Tt}else Q.uniforms=Dt.getUniforms(I),I.onBeforeCompile(Q,y),Tt=Dt.acquireProgram(Q,rt),pt.set(rt,Tt),nt.uniforms=Q.uniforms;const Et=nt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Et.clippingPlanes=_t.uniform),No(I,Q),nt.needsLights=sn(I),nt.lightsStateVersion=N,nt.needsLights&&(Et.ambientLightColor.value=j.state.ambient,Et.lightProbe.value=j.state.probe,Et.directionalLights.value=j.state.directional,Et.directionalLightShadows.value=j.state.directionalShadow,Et.spotLights.value=j.state.spot,Et.spotLightShadows.value=j.state.spotShadow,Et.rectAreaLights.value=j.state.rectArea,Et.ltc_1.value=j.state.rectAreaLTC1,Et.ltc_2.value=j.state.rectAreaLTC2,Et.pointLights.value=j.state.point,Et.pointLightShadows.value=j.state.pointShadow,Et.hemisphereLights.value=j.state.hemi,Et.directionalShadowMap.value=j.state.directionalShadowMap,Et.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Et.spotShadowMap.value=j.state.spotShadowMap,Et.spotLightMatrix.value=j.state.spotLightMatrix,Et.spotLightMap.value=j.state.spotLightMap,Et.pointShadowMap.value=j.state.pointShadowMap,Et.pointShadowMatrix.value=j.state.pointShadowMatrix),nt.currentProgram=Tt,nt.uniformsList=null,Tt}function Yn(I){if(I.uniformsList===null){const Y=I.currentProgram.getUniforms();I.uniformsList=Pa.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function No(I,Y){const tt=at.get(I);tt.outputColorSpace=Y.outputColorSpace,tt.batching=Y.batching,tt.batchingColor=Y.batchingColor,tt.instancing=Y.instancing,tt.instancingColor=Y.instancingColor,tt.instancingMorph=Y.instancingMorph,tt.skinning=Y.skinning,tt.morphTargets=Y.morphTargets,tt.morphNormals=Y.morphNormals,tt.morphColors=Y.morphColors,tt.morphTargetsCount=Y.morphTargetsCount,tt.numClippingPlanes=Y.numClippingPlanes,tt.numIntersection=Y.numClipIntersection,tt.vertexAlphas=Y.vertexAlphas,tt.vertexTangents=Y.vertexTangents,tt.toneMapping=Y.toneMapping}function qs(I,Y,tt,nt,j){Y.isScene!==!0&&(Y=H),D.resetTextureUnits();const bt=Y.fog,N=nt.isMeshStandardMaterial?Y.environment:null,Q=V===null?y.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Dr,rt=(nt.isMeshStandardMaterial?q:E).get(nt.envMap||N),pt=nt.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Tt=!!tt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Et=!!tt.morphAttributes.position,Wt=!!tt.morphAttributes.normal,le=!!tt.morphAttributes.color;let qt=ji;nt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(qt=y.toneMapping);const Ue=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,se=Ue!==void 0?Ue.length:0,Nt=at.get(nt),pn=p.state.lights;if(xt===!0&&(Ot===!0||I!==S)){const $e=I===S&&nt.id===L;_t.setState(nt,I,$e)}let ce=!1;nt.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==pn.state.version||Nt.outputColorSpace!==Q||j.isBatchedMesh&&Nt.batching===!1||!j.isBatchedMesh&&Nt.batching===!0||j.isBatchedMesh&&Nt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Nt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Nt.instancing===!1||!j.isInstancedMesh&&Nt.instancing===!0||j.isSkinnedMesh&&Nt.skinning===!1||!j.isSkinnedMesh&&Nt.skinning===!0||j.isInstancedMesh&&Nt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Nt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Nt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Nt.instancingMorph===!1&&j.morphTexture!==null||Nt.envMap!==rt||nt.fog===!0&&Nt.fog!==bt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==_t.numPlanes||Nt.numIntersection!==_t.numIntersection)||Nt.vertexAlphas!==pt||Nt.vertexTangents!==Tt||Nt.morphTargets!==Et||Nt.morphNormals!==Wt||Nt.morphColors!==le||Nt.toneMapping!==qt||Nt.morphTargetsCount!==se)&&(ce=!0):(ce=!0,Nt.__version=nt.version);let hn=Nt.currentProgram;ce===!0&&(hn=qn(nt,Y,j));let Rn=!1,rn=!1,yn=!1;const we=hn.getUniforms(),ln=Nt.uniforms;if(B.useProgram(hn.program)&&(Rn=!0,rn=!0,yn=!0),nt.id!==L&&(L=nt.id,rn=!0),Rn||S!==I){B.buffers.depth.getReversed()?(St.copy(I.projectionMatrix),gp(St),vp(St),we.setValue(g,"projectionMatrix",St)):we.setValue(g,"projectionMatrix",I.projectionMatrix),we.setValue(g,"viewMatrix",I.matrixWorldInverse);const Zn=we.map.cameraPosition;Zn!==void 0&&Zn.setValue(g,G.setFromMatrixPosition(I.matrixWorld)),F.logarithmicDepthBuffer&&we.setValue(g,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&we.setValue(g,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,rn=!0,yn=!0)}if(j.isSkinnedMesh){we.setOptional(g,j,"bindMatrix"),we.setOptional(g,j,"bindMatrixInverse");const $e=j.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),we.setValue(g,"boneTexture",$e.boneTexture,D))}j.isBatchedMesh&&(we.setOptional(g,j,"batchingTexture"),we.setValue(g,"batchingTexture",j._matricesTexture,D),we.setOptional(g,j,"batchingIdTexture"),we.setValue(g,"batchingIdTexture",j._indirectTexture,D),we.setOptional(g,j,"batchingColorTexture"),j._colorsTexture!==null&&we.setValue(g,"batchingColorTexture",j._colorsTexture,D));const wn=tt.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Vt.update(j,tt,hn),(rn||Nt.receiveShadow!==j.receiveShadow)&&(Nt.receiveShadow=j.receiveShadow,we.setValue(g,"receiveShadow",j.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(ln.envMap.value=rt,ln.flipEnvMap.value=rt.isCubeTexture&&rt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Y.environment!==null&&(ln.envMapIntensity.value=Y.environmentIntensity),rn&&(we.setValue(g,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&Fo(ln,yn),bt&&nt.fog===!0&&Mt.refreshFogUniforms(ln,bt),Mt.refreshMaterialUniforms(ln,nt,et,ot,p.state.transmissionRenderTarget[I.id]),Pa.upload(g,Yn(Nt),ln,D)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Pa.upload(g,Yn(Nt),ln,D),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&we.setValue(g,"center",j.center),we.setValue(g,"modelViewMatrix",j.modelViewMatrix),we.setValue(g,"normalMatrix",j.normalMatrix),we.setValue(g,"modelMatrix",j.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const $e=nt.uniformsGroups;for(let Zn=0,Ui=$e.length;Zn<Ui;Zn++){const Fh=$e[Zn];X.update(Fh,hn),X.bind(Fh,hn)}}return hn}function Fo(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function sn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(I,Y,tt){at.get(I.texture).__webglTexture=Y,at.get(I.depthTexture).__webglTexture=tt;const nt=at.get(I);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=tt===void 0,nt.__autoAllocateDepthBuffer||b.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Y){const tt=at.get(I);tt.__webglFramebuffer=Y,tt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,tt=0){V=I,_=Y,O=tt;let nt=!0,j=null,bt=!1,N=!1;if(I){const rt=at.get(I);if(rt.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(g.FRAMEBUFFER,null),nt=!1;else if(rt.__webglFramebuffer===void 0)D.setupRenderTarget(I);else if(rt.__hasExternalTextures)D.rebindTextures(I,at.get(I.texture).__webglTexture,at.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Et=I.depthTexture;if(rt.__boundDepthTexture!==Et){if(Et!==null&&at.has(Et)&&(I.width!==Et.image.width||I.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(I)}}const pt=I.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(N=!0);const Tt=at.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Tt[Y])?j=Tt[Y][tt]:j=Tt[Y],bt=!0):I.samples>0&&D.useMultisampledRTT(I)===!1?j=at.get(I).__webglMultisampledFramebuffer:Array.isArray(Tt)?j=Tt[tt]:j=Tt,x.copy(I.viewport),W.copy(I.scissor),k=I.scissorTest}else x.copy(At).multiplyScalar(et).floor(),W.copy(Xt).multiplyScalar(et).floor(),k=ee;if(B.bindFramebuffer(g.FRAMEBUFFER,j)&&nt&&B.drawBuffers(I,j),B.viewport(x),B.scissor(W),B.setScissorTest(k),bt){const rt=at.get(I.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_CUBE_MAP_POSITIVE_X+Y,rt.__webglTexture,tt)}else if(N){const rt=at.get(I.texture),pt=Y||0;g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,rt.__webglTexture,tt||0,pt)}L=-1},this.readRenderTargetPixels=function(I,Y,tt,nt,j,bt,N){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Q=at.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&N!==void 0&&(Q=Q[N]),Q){B.bindFramebuffer(g.FRAMEBUFFER,Q);try{const rt=I.texture,pt=rt.format,Tt=rt.type;if(!F.textureFormatReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-nt&&tt>=0&&tt<=I.height-j&&g.readPixels(Y,tt,nt,j,$t.convert(pt),$t.convert(Tt),bt)}finally{const rt=V!==null?at.get(V).__webglFramebuffer:null;B.bindFramebuffer(g.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(I,Y,tt,nt,j,bt,N){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Q=at.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&N!==void 0&&(Q=Q[N]),Q){const rt=I.texture,pt=rt.format,Tt=rt.type;if(!F.textureFormatReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=I.width-nt&&tt>=0&&tt<=I.height-j){B.bindFramebuffer(g.FRAMEBUFFER,Q);const Et=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,Et),g.bufferData(g.PIXEL_PACK_BUFFER,bt.byteLength,g.STREAM_READ),g.readPixels(Y,tt,nt,j,$t.convert(pt),$t.convert(Tt),0);const Wt=V!==null?at.get(V).__webglFramebuffer:null;B.bindFramebuffer(g.FRAMEBUFFER,Wt);const le=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);return g.flush(),await mp(g,le,4),g.bindBuffer(g.PIXEL_PACK_BUFFER,Et),g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,bt),g.deleteBuffer(Et),g.deleteSync(le),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Y=null,tt=0){I.isTexture!==!0&&($r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1]);const nt=Math.pow(2,-tt),j=Math.floor(I.image.width*nt),bt=Math.floor(I.image.height*nt),N=Y!==null?Y.x:0,Q=Y!==null?Y.y:0;D.setTexture2D(I,0),g.copyTexSubImage2D(g.TEXTURE_2D,tt,0,0,N,Q,j,bt),B.unbindTexture()},this.copyTextureToTexture=function(I,Y,tt=null,nt=null,j=0){I.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,I=arguments[1],Y=arguments[2],j=arguments[3]||0,tt=null);let bt,N,Q,rt,pt,Tt,Et,Wt,le;const qt=I.isCompressedTexture?I.mipmaps[j]:I.image;tt!==null?(bt=tt.max.x-tt.min.x,N=tt.max.y-tt.min.y,Q=tt.isBox3?tt.max.z-tt.min.z:1,rt=tt.min.x,pt=tt.min.y,Tt=tt.isBox3?tt.min.z:0):(bt=qt.width,N=qt.height,Q=qt.depth||1,rt=0,pt=0,Tt=0),nt!==null?(Et=nt.x,Wt=nt.y,le=nt.z):(Et=0,Wt=0,le=0);const Ue=$t.convert(Y.format),se=$t.convert(Y.type);let Nt;Y.isData3DTexture?(D.setTexture3D(Y,0),Nt=g.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(D.setTexture2DArray(Y,0),Nt=g.TEXTURE_2D_ARRAY):(D.setTexture2D(Y,0),Nt=g.TEXTURE_2D),g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,Y.flipY),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),g.pixelStorei(g.UNPACK_ALIGNMENT,Y.unpackAlignment);const pn=g.getParameter(g.UNPACK_ROW_LENGTH),ce=g.getParameter(g.UNPACK_IMAGE_HEIGHT),hn=g.getParameter(g.UNPACK_SKIP_PIXELS),Rn=g.getParameter(g.UNPACK_SKIP_ROWS),rn=g.getParameter(g.UNPACK_SKIP_IMAGES);g.pixelStorei(g.UNPACK_ROW_LENGTH,qt.width),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,qt.height),g.pixelStorei(g.UNPACK_SKIP_PIXELS,rt),g.pixelStorei(g.UNPACK_SKIP_ROWS,pt),g.pixelStorei(g.UNPACK_SKIP_IMAGES,Tt);const yn=I.isDataArrayTexture||I.isData3DTexture,we=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){const ln=at.get(I),wn=at.get(Y),$e=at.get(ln.__renderTarget),Zn=at.get(wn.__renderTarget);B.bindFramebuffer(g.READ_FRAMEBUFFER,$e.__webglFramebuffer),B.bindFramebuffer(g.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Ui=0;Ui<Q;Ui++)yn&&g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,at.get(I).__webglTexture,j,Tt+Ui),I.isDepthTexture?(we&&g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,at.get(Y).__webglTexture,j,le+Ui),g.blitFramebuffer(rt,pt,bt,N,Et,Wt,bt,N,g.DEPTH_BUFFER_BIT,g.NEAREST)):we?g.copyTexSubImage3D(Nt,j,Et,Wt,le+Ui,rt,pt,bt,N):g.copyTexSubImage2D(Nt,j,Et,Wt,le+Ui,rt,pt,bt,N);B.bindFramebuffer(g.READ_FRAMEBUFFER,null),B.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else we?I.isDataTexture||I.isData3DTexture?g.texSubImage3D(Nt,j,Et,Wt,le,bt,N,Q,Ue,se,qt.data):Y.isCompressedArrayTexture?g.compressedTexSubImage3D(Nt,j,Et,Wt,le,bt,N,Q,Ue,qt.data):g.texSubImage3D(Nt,j,Et,Wt,le,bt,N,Q,Ue,se,qt):I.isDataTexture?g.texSubImage2D(g.TEXTURE_2D,j,Et,Wt,bt,N,Ue,se,qt.data):I.isCompressedTexture?g.compressedTexSubImage2D(g.TEXTURE_2D,j,Et,Wt,qt.width,qt.height,Ue,qt.data):g.texSubImage2D(g.TEXTURE_2D,j,Et,Wt,bt,N,Ue,se,qt);g.pixelStorei(g.UNPACK_ROW_LENGTH,pn),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,ce),g.pixelStorei(g.UNPACK_SKIP_PIXELS,hn),g.pixelStorei(g.UNPACK_SKIP_ROWS,Rn),g.pixelStorei(g.UNPACK_SKIP_IMAGES,rn),j===0&&Y.generateMipmaps&&g.generateMipmap(Nt),B.unbindTexture()},this.copyTextureToTexture3D=function(I,Y,tt=null,nt=null,j=0){return I.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,nt=arguments[1]||null,I=arguments[2],Y=arguments[3],j=arguments[4]||0),$r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Y,tt,nt,j)},this.initRenderTarget=function(I){at.get(I).__webglFramebuffer===void 0&&D.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?D.setTextureCube(I,0):I.isData3DTexture?D.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?D.setTexture2DArray(I,0):D.setTexture2D(I,0),B.unbindTexture()},this.resetState=function(){_=0,O=0,V=null,B.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}class ch{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new ch(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Av extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bc,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mn=new U;class Na{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ti(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Na(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class hf extends ns{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ar;const Gr=new U,lr=new U,cr=new U,hr=new gt,kr=new gt,uf=new de,sa=new U,Wr=new U,ra=new U,Uu=new gt,Fl=new gt,Nu=new gt;class Rv extends Je{constructor(t=new hf){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cv(e,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new Na(i,3,0,!1)),ar.setAttribute("uv",new Na(i,2,3,!1))}this.geometry=ar,this.material=t,this.center=new gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),uf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-cr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;oa(sa.set(-.5,-.5,0),cr,o,lr,s,r),oa(Wr.set(.5,-.5,0),cr,o,lr,s,r),oa(ra.set(.5,.5,0),cr,o,lr,s,r),Uu.set(0,0),Fl.set(1,0),Nu.set(1,1);let a=t.ray.intersectTriangle(sa,Wr,ra,!1,Gr);if(a===null&&(oa(Wr.set(-.5,.5,0),cr,o,lr,s,r),Fl.set(0,1),a=t.ray.intersectTriangle(sa,ra,Wr,!1,Gr),a===null))return;const l=t.ray.origin.distanceTo(Gr);l<t.near||l>t.far||e.push({distance:l,point:Gr.clone(),uv:Vn.getInterpolation(Gr,sa,Wr,ra,Uu,Fl,Nu,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function oa(n,t,e,i,s,r){hr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(kr.x=r*hr.x-s*hr.y,kr.y=s*hr.x+r*hr.y):kr.copy(hr),n.copy(t),n.x+=kr.x,n.y+=kr.y,n.applyMatrix4(uf)}class Pv extends cn{constructor(t=null,e=1,i=1,s,r,o,a,l,h=Tn,c=Tn,u,d){super(null,o,a,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fu extends Oe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ur=new de,Ou=new de,aa=[],Bu=new zs,Lv=new de,Xr=new ft,qr=new Hs;class In extends ft{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Lv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ur),Bu.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(Bu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ur),qr.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(i),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),Ou.multiplyMatrices(i,ur),Xr.matrixWorld=Ou,Xr.raycast(t,aa);for(let o=0,a=aa.length;o<a;o++){const l=aa[o];l.instanceId=r,l.object=this,e.push(l)}aa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pv(new Float32Array(s*this.count),s,this.count,eh,ci));const r=this.morphTexture.source.data.data;let o=0;for(let h=0;h<i.length;h++)o+=i[h];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class df extends ns{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fa=new U,Oa=new U,zu=new de,Yr=new oh,la=new Hs,Ol=new U,Hu=new U;class Iv extends Je{constructor(t=new Be,e=new df){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Fa.fromBufferAttribute(e,s-1),Oa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Fa.distanceTo(Oa);t.setAttribute("lineDistance",new fe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(s),la.radius+=r,t.ray.intersectsSphere(la)===!1)return;zu.copy(s).invert(),Yr.copy(t.ray).applyMatrix4(zu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),v=Math.min(c.count,o.start+o.count);for(let M=f,m=v-1;M<m;M+=h){const p=c.getX(M),A=c.getX(M+1),T=ca(this,t,Yr,l,p,A);T&&e.push(T)}if(this.isLineLoop){const M=c.getX(v-1),m=c.getX(f),p=ca(this,t,Yr,l,M,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let M=f,m=v-1;M<m;M+=h){const p=ca(this,t,Yr,l,M,M+1);p&&e.push(p)}if(this.isLineLoop){const M=ca(this,t,Yr,l,v-1,f);M&&e.push(M)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ca(n,t,e,i,s,r){const o=n.geometry.attributes.position;if(Fa.fromBufferAttribute(o,s),Oa.fromBufferAttribute(o,r),e.distanceSqToSegment(Fa,Oa,Ol,Hu)>i)return;Ol.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ol);if(!(l<t.near||l>t.far))return{distance:l,point:Hu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Vu=new U,Gu=new U;class Dv extends Iv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Vu.fromBufferAttribute(e,s),Gu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Vu.distanceTo(Gu);t.setAttribute("lineDistance",new fe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ff extends ns{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ku=new de,Hc=new oh,ha=new Hs,ua=new U;class pf extends Je{constructor(t=new Be,e=new ff){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,t.ray.intersectsSphere(ha)===!1)return;ku.copy(s).invert(),Hc.copy(t.ray).applyMatrix4(ku);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=i.index,u=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let v=d,M=f;v<M;v++){const m=h.getX(v);ua.fromBufferAttribute(u,m),Wu(ua,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let v=d,M=f;v<M;v++)ua.fromBufferAttribute(u,v),Wu(ua,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Wu(n,t,e,i,s,r,o){const a=Hc.distanceSqToPoint(n);if(a<e){const l=new U;Hc.closestPointToPoint(n,l),l.applyMatrix4(i);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class $i extends cn{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const c=i[s],d=i[s+1]-c,f=(o-c)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new U,s=[],r=[],o=[],a=new U,l=new de;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new U)}r[0]=new U,o[0]=new U;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,v))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hh extends mi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Uv extends hh{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function uh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const da=new U,Bl=new uh,zl=new uh,Hl=new uh;class dh extends mi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(da.subVectors(s[0],s[1]).add(s[0]),h=da);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(da.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=da),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(h.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);M<1e-4&&(M=1),v<1e-4&&(v=M),m<1e-4&&(m=M),Bl.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,v,M,m),zl.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,v,M,m),Hl.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,v,M,m)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),zl.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Hl.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(Bl.calc(l),zl.calc(l),Hl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xu(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Nv(n,t){const e=1-n;return e*e*t}function Fv(n,t){return 2*(1-n)*n*t}function Ov(n,t){return n*n*t}function ro(n,t,e,i){return Nv(n,t)+Fv(n,e)+Ov(n,i)}function Bv(n,t){const e=1-n;return e*e*e*t}function zv(n,t){const e=1-n;return 3*e*e*n*t}function Hv(n,t){return 3*(1-n)*n*n*t}function Vv(n,t){return n*n*n*t}function oo(n,t,e,i,s){return Bv(n,t)+zv(n,e)+Hv(n,i)+Vv(n,s)}class mf extends mi{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gv extends mi{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y),oo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gf extends mi{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kv extends mi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vf extends mi{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _f extends mi{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y),ro(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xf extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Xu(a,l.x,h.x,c.x,u.x),Xu(a,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var Ba=Object.freeze({__proto__:null,ArcCurve:Uv,CatmullRomCurve3:dh,CubicBezierCurve:mf,CubicBezierCurve3:Gv,EllipseCurve:hh,LineCurve:gf,LineCurve3:kv,QuadraticBezierCurve:vf,QuadraticBezierCurve3:_f,SplineCurve:xf});class Wv extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){const c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Ba[s.type]().fromJSON(s))}return this}}class qu extends Wv{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new gf(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new vf(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new mf(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new xf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const h=new hh(t,e,i,s,r,o,a,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ys extends Be{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Qe(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],h=[],c=1/e,u=new U,d=new gt,f=new U,v=new U,M=new U;let m=0,p=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,f.x=p*1,f.y=-m,f.z=p*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(M.x,M.y,M.z);break;default:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(v)}for(let A=0;A<=e;A++){const T=i+A*c*s,y=Math.sin(T),P=Math.cos(T);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*y,u.y=t[_].y,u.z=t[_].x*P,o.push(u.x,u.y,u.z),d.x=A/e,d.y=_/(t.length-1),a.push(d.x,d.y);const O=l[3*_+0]*y,V=l[3*_+1],L=l[3*_+0]*P;h.push(O,V,L)}}for(let A=0;A<e;A++)for(let T=0;T<t.length-1;T++){const y=T+A*t.length,P=y,_=y+t.length,O=y+t.length+1,V=y+1;r.push(P,_,V),r.push(O,V,_)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ys(t.points,t.segments,t.phiStart,t.phiLength)}}class Ai extends Be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],h=new U,c=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ge extends Be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const c=[],u=[],d=[],f=[];let v=0;const M=[],m=i/2;let p=0;A(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(c),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function A(){const y=new U,P=new U;let _=0;const O=(e-t)/i;for(let V=0;V<=r;V++){const L=[],S=V/r,x=S*(e-t)+t;for(let W=0;W<=s;W++){const k=W/s,Z=k*l+a,J=Math.sin(Z),K=Math.cos(Z);P.x=x*J,P.y=-S*i+m,P.z=x*K,u.push(P.x,P.y,P.z),y.set(J,O,K).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-S),L.push(v++)}M.push(L)}for(let V=0;V<s;V++)for(let L=0;L<r;L++){const S=M[L][V],x=M[L+1][V],W=M[L+1][V+1],k=M[L][V+1];(t>0||L!==0)&&(c.push(S,x,k),_+=3),(e>0||L!==r-1)&&(c.push(x,W,k),_+=3)}h.addGroup(p,_,0),p+=_}function T(y){const P=v,_=new gt,O=new U;let V=0;const L=y===!0?t:e,S=y===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),v++;const x=v;for(let W=0;W<=s;W++){const Z=W/s*l+a,J=Math.cos(Z),K=Math.sin(Z);O.x=L*K,O.y=m*S,O.z=L*J,u.push(O.x,O.y,O.z),d.push(0,S,0),_.x=J*.5+.5,_.y=K*.5*S+.5,f.push(_.x,_.y),v++}for(let W=0;W<s;W++){const k=P+W,Z=x+W;y===!0?c.push(Z,Z+1,k):c.push(Z+1,Z,k),V+=3}h.addGroup(p,V,y===!0?1:2),p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fn extends ge{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new fn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ro extends Be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),h(i),c(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){const T=new U,y=new U,P=new U;for(let _=0;_<e.length;_+=3)f(e[_+0],T),f(e[_+1],y),f(e[_+2],P),l(T,y,P,A)}function l(A,T,y,P){const _=P+1,O=[];for(let V=0;V<=_;V++){O[V]=[];const L=A.clone().lerp(y,V/_),S=T.clone().lerp(y,V/_),x=_-V;for(let W=0;W<=x;W++)W===0&&V===_?O[V][W]=L:O[V][W]=L.clone().lerp(S,W/x)}for(let V=0;V<_;V++)for(let L=0;L<2*(_-V)-1;L++){const S=Math.floor(L/2);L%2===0?(d(O[V][S+1]),d(O[V+1][S]),d(O[V][S])):(d(O[V][S+1]),d(O[V+1][S+1]),d(O[V+1][S]))}}function h(A){const T=new U;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(A),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function c(){const A=new U;for(let T=0;T<r.length;T+=3){A.x=r[T+0],A.y=r[T+1],A.z=r[T+2];const y=m(A)/2/Math.PI+.5,P=p(A)/Math.PI+.5;o.push(y,1-P)}v(),u()}function u(){for(let A=0;A<o.length;A+=6){const T=o[A+0],y=o[A+2],P=o[A+4],_=Math.max(T,y,P),O=Math.min(T,y,P);_>.9&&O<.1&&(T<.2&&(o[A+0]+=1),y<.2&&(o[A+2]+=1),P<.2&&(o[A+4]+=1))}}function d(A){r.push(A.x,A.y,A.z)}function f(A,T){const y=A*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function v(){const A=new U,T=new U,y=new U,P=new U,_=new gt,O=new gt,V=new gt;for(let L=0,S=0;L<r.length;L+=9,S+=6){A.set(r[L+0],r[L+1],r[L+2]),T.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),_.set(o[S+0],o[S+1]),O.set(o[S+2],o[S+3]),V.set(o[S+4],o[S+5]),P.copy(A).add(T).add(y).divideScalar(3);const x=m(P);M(_,S+0,A,x),M(O,S+2,T,x),M(V,S+4,y,x)}}function M(A,T,y,P){P<0&&A.x===1&&(o[T]=A.x-1),y.x===0&&y.z===0&&(o[T]=P/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.vertices,t.indices,t.radius,t.details)}}class fh extends Ro{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fh(t.radius,t.detail)}}class Mf extends qu{constructor(t){super(t),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new qu().fromJSON(s))}return this}}const Xv={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=yf(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,u,d,f;if(i&&(r=Kv(n,t,r,e)),n.length>80*e){a=h=n[0],l=c=n[1];for(let v=e;v<s;v+=e)u=n[v],d=n[v+1],u<a&&(a=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);f=Math.max(h-a,c-l),f=f!==0?32767/f:0}return xo(r,o,e,a,l,f,0),o}};function yf(n,t,e,i,s){let r,o;if(s===a_(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Yu(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Yu(r,n[r],n[r+1],o);return o&&Ka(o,o.next)&&(yo(o),o=o.next),o}function Ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ka(e,e.next)||He(e.prev,e,e.next)===0)){if(yo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function xo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&e_(n,i,s,r);let a=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,r?Yv(n,i,s,r):qv(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(h.i/e|0),yo(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=Zv(Ns(n),t,e),xo(n,t,e,i,s,r,2)):o===2&&jv(n,t,e,i,s,r):xo(Ns(n),t,e,i,s,r,1);break}}}function qv(n){const t=n.prev,e=n,i=n.next;if(He(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,h=i.y,c=s<r?s<o?s:o:r<o?r:o,u=a<l?a<h?a:h:l<h?l:h,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>h?a:h:l>h?l:h;let v=i.next;for(;v!==t;){if(v.x>=c&&v.x<=d&&v.y>=u&&v.y<=f&&_r(s,a,r,l,o,h,v.x,v.y)&&He(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Yv(n,t,e,i){const s=n.prev,r=n,o=n.next;if(He(s,r,o)>=0)return!1;const a=s.x,l=r.x,h=o.x,c=s.y,u=r.y,d=o.y,f=a<l?a<h?a:h:l<h?l:h,v=c<u?c<d?c:d:u<d?u:d,M=a>l?a>h?a:h:l>h?l:h,m=c>u?c>d?c:d:u>d?u:d,p=Vc(f,v,t,e,i),A=Vc(M,m,t,e,i);let T=n.prevZ,y=n.nextZ;for(;T&&T.z>=p&&y&&y.z<=A;){if(T.x>=f&&T.x<=M&&T.y>=v&&T.y<=m&&T!==s&&T!==o&&_r(a,c,l,u,h,d,T.x,T.y)&&He(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=f&&y.x<=M&&y.y>=v&&y.y<=m&&y!==s&&y!==o&&_r(a,c,l,u,h,d,y.x,y.y)&&He(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=M&&T.y>=v&&T.y<=m&&T!==s&&T!==o&&_r(a,c,l,u,h,d,T.x,T.y)&&He(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=A;){if(y.x>=f&&y.x<=M&&y.y>=v&&y.y<=m&&y!==s&&y!==o&&_r(a,c,l,u,h,d,y.x,y.y)&&He(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Zv(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Ka(s,r)&&wf(s,i,i.next,r)&&Mo(s,r)&&Mo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),yo(i),yo(i.next),i=n=r),i=i.next}while(i!==n);return Ns(i)}function jv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&s_(o,a)){let l=Sf(o,a);o=Ns(o,o.next),l=Ns(l,l.next),xo(o,t,e,i,s,r,0),xo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Kv(n,t,e,i){const s=[];let r,o,a,l,h;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,h=yf(n,a,l,i,!1),h===h.next&&(h.steiner=!0),s.push(i_(h));for(s.sort(Jv),r=0;r<s.length;r++)e=$v(s[r],e);return e}function Jv(n,t){return n.x-t.x}function $v(n,t){const e=Qv(n,t);if(!e)return t;const i=Sf(e,n);return Ns(i,i.next),Ns(e,e.next)}function Qv(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,h=s.y;let c=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&_r(o<h?r:i,o,l,h,o<h?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Mo(e,n)&&(u<c||u===c&&(e.x>s.x||e.x===s.x&&t_(s,e)))&&(s=e,c=u)),e=e.next;while(e!==a);return s}function t_(n,t){return He(n.prev,n,t.prev)<0&&He(t.next,n,n.next)<0}function e_(n,t,e,i){let s=n;do s.z===0&&(s.z=Vc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,n_(s)}function n_(n){let t,e,i,s,r,o,a,l,h=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<h&&(a++,i=i.nextZ,!!i);t++);for(l=h;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,h*=2}while(o>1);return n}function Vc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function i_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function _r(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function s_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!r_(n,t)&&(Mo(n,t)&&Mo(t,n)&&o_(n,t)&&(He(n.prev,n,t.prev)||He(n,t.prev,t))||Ka(n,t)&&He(n.prev,n,n.next)>0&&He(t.prev,t,t.next)>0)}function He(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ka(n,t){return n.x===t.x&&n.y===t.y}function wf(n,t,e,i){const s=pa(He(n,t,e)),r=pa(He(n,t,i)),o=pa(He(e,i,n)),a=pa(He(e,i,t));return!!(s!==r&&o!==a||s===0&&fa(n,e,t)||r===0&&fa(n,i,t)||o===0&&fa(e,n,i)||a===0&&fa(e,t,i))}function fa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function pa(n){return n>0?1:n<0?-1:0}function r_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Mo(n,t){return He(n.prev,n,n.next)<0?He(n,t,n.next)>=0&&He(n,n.prev,t)>=0:He(n,t,n.prev)<0||He(n,n.next,t)<0}function o_(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Sf(n,t){const e=new Gc(n.i,n.x,n.y),i=new Gc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Yu(n,t,e,i){const s=new Gc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function yo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function a_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class ao{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return ao.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Zu(t),ju(i,t);let o=t.length;e.forEach(Zu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ju(i,e[l]);const a=Xv.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Zu(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ju(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ph extends Be{constructor(t=new Mf([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const h=t[a];o(h)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:l_;let T,y=!1,P,_,O,V;p&&(T=p.getSpacedPoints(c),y=!0,d=!1,P=p.computeFrenetFrames(c,!1),_=new U,O=new U,V=new U),d||(m=0,f=0,v=0,M=0);const L=a.extractPoints(h);let S=L.shape;const x=L.holes;if(!ao.isClockWise(S)){S=S.reverse();for(let R=0,w=x.length;R<w;R++){const g=x[R];ao.isClockWise(g)&&(x[R]=g.reverse())}}const k=ao.triangulateShape(S,x),Z=S;for(let R=0,w=x.length;R<w;R++){const g=x[R];S=S.concat(g)}function J(R,w,g){return w||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(w,g)}const K=S.length,ot=k.length;function et(R,w,g){let C,b,F;const B=R.x-w.x,$=R.y-w.y,at=g.x-R.x,D=g.y-R.y,E=B*B+$*$,q=B*D-$*at;if(Math.abs(q)>Number.EPSILON){const it=Math.sqrt(E),ht=Math.sqrt(at*at+D*D),st=w.x-$/it,Dt=w.y+B/it,Mt=g.x-D/ht,Ut=g.y+at/ht,ie=((Mt-st)*D-(Ut-Dt)*at)/(B*D-$*at);C=st+B*ie-R.x,b=Dt+$*ie-R.y;const _t=C*C+b*b;if(_t<=2)return new gt(C,b);F=Math.sqrt(_t/2)}else{let it=!1;B>Number.EPSILON?at>Number.EPSILON&&(it=!0):B<-Number.EPSILON?at<-Number.EPSILON&&(it=!0):Math.sign($)===Math.sign(D)&&(it=!0),it?(C=-$,b=B,F=Math.sqrt(E)):(C=B,b=$,F=Math.sqrt(E/2))}return new gt(C/F,b/F)}const vt=[];for(let R=0,w=Z.length,g=w-1,C=R+1;R<w;R++,g++,C++)g===w&&(g=0),C===w&&(C=0),vt[R]=et(Z[R],Z[g],Z[C]);const yt=[];let At,Xt=vt.concat();for(let R=0,w=x.length;R<w;R++){const g=x[R];At=[];for(let C=0,b=g.length,F=b-1,B=C+1;C<b;C++,F++,B++)F===b&&(F=0),B===b&&(B=0),At[C]=et(g[C],g[F],g[B]);yt.push(At),Xt=Xt.concat(At)}for(let R=0;R<m;R++){const w=R/m,g=f*Math.cos(w*Math.PI/2),C=v*Math.sin(w*Math.PI/2)+M;for(let b=0,F=Z.length;b<F;b++){const B=J(Z[b],vt[b],C);St(B.x,B.y,-g)}for(let b=0,F=x.length;b<F;b++){const B=x[b];At=yt[b];for(let $=0,at=B.length;$<at;$++){const D=J(B[$],At[$],C);St(D.x,D.y,-g)}}}const ee=v+M;for(let R=0;R<K;R++){const w=d?J(S[R],Xt[R],ee):S[R];y?(O.copy(P.normals[0]).multiplyScalar(w.x),_.copy(P.binormals[0]).multiplyScalar(w.y),V.copy(T[0]).add(O).add(_),St(V.x,V.y,V.z)):St(w.x,w.y,0)}for(let R=1;R<=c;R++)for(let w=0;w<K;w++){const g=d?J(S[w],Xt[w],ee):S[w];y?(O.copy(P.normals[R]).multiplyScalar(g.x),_.copy(P.binormals[R]).multiplyScalar(g.y),V.copy(T[R]).add(O).add(_),St(V.x,V.y,V.z)):St(g.x,g.y,u/c*R)}for(let R=m-1;R>=0;R--){const w=R/m,g=f*Math.cos(w*Math.PI/2),C=v*Math.sin(w*Math.PI/2)+M;for(let b=0,F=Z.length;b<F;b++){const B=J(Z[b],vt[b],C);St(B.x,B.y,u+g)}for(let b=0,F=x.length;b<F;b++){const B=x[b];At=yt[b];for(let $=0,at=B.length;$<at;$++){const D=J(B[$],At[$],C);y?St(D.x,D.y+T[c-1].y,T[c-1].x+g):St(D.x,D.y,u+g)}}}ct(),xt();function ct(){const R=s.length/3;if(d){let w=0,g=K*w;for(let C=0;C<ot;C++){const b=k[C];kt(b[2]+g,b[1]+g,b[0]+g)}w=c+m*2,g=K*w;for(let C=0;C<ot;C++){const b=k[C];kt(b[0]+g,b[1]+g,b[2]+g)}}else{for(let w=0;w<ot;w++){const g=k[w];kt(g[2],g[1],g[0])}for(let w=0;w<ot;w++){const g=k[w];kt(g[0]+K*c,g[1]+K*c,g[2]+K*c)}}i.addGroup(R,s.length/3-R,0)}function xt(){const R=s.length/3;let w=0;Ot(Z,w),w+=Z.length;for(let g=0,C=x.length;g<C;g++){const b=x[g];Ot(b,w),w+=b.length}i.addGroup(R,s.length/3-R,1)}function Ot(R,w){let g=R.length;for(;--g>=0;){const C=g;let b=g-1;b<0&&(b=R.length-1);for(let F=0,B=c+m*2;F<B;F++){const $=K*F,at=K*(F+1),D=w+C+$,E=w+b+$,q=w+b+at,it=w+C+at;G(D,E,q,it)}}}function St(R,w,g){l.push(R),l.push(w),l.push(g)}function kt(R,w,g){z(R),z(w),z(g);const C=s.length/3,b=A.generateTopUV(i,s,C-3,C-2,C-1);H(b[0]),H(b[1]),H(b[2])}function G(R,w,g,C){z(R),z(w),z(C),z(w),z(g),z(C);const b=s.length/3,F=A.generateSideWallUV(i,s,b-6,b-3,b-2,b-1);H(F[0]),H(F[1]),H(F[3]),H(F[1]),H(F[2]),H(F[3])}function z(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function H(R){r.push(R.x),r.push(R.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return c_(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ba[s.type]().fromJSON(s)),new ph(i,t.options)}}const l_={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],h=t[s*3],c=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(h,c)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],v=t[s*3+2],M=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new gt(o,1-l),new gt(h,1-u),new gt(d,1-v),new gt(M,1-p)]:[new gt(a,1-l),new gt(c,1-u),new gt(f,1-v),new gt(m,1-p)]}};function c_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Lr extends Ro{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lr(t.radius,t.detail)}}class Ja extends Ro{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ja(t.radius,t.detail)}}class mh extends Be{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],h=[],c=[];let u=t;const d=(e-t)/s,f=new U,v=new gt;for(let M=0;M<=s;M++){for(let m=0;m<=i;m++){const p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),h.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,c.push(v.x,v.y)}u+=d}for(let M=0;M<s;M++){const m=M*(i+1);for(let p=0;p<i;p++){const A=p+m,T=A,y=A+i+1,P=A+i+2,_=A+1;a.push(T,y,_),a.push(y,P,_)}}this.setIndex(a),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class me extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let h=0;const c=[],u=new U,d=new U,f=[],v=[],M=[],m=[];for(let p=0;p<=i;p++){const A=[],T=p/i;let y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){const _=P/e;u.x=-t*Math.cos(s+_*r)*Math.sin(o+T*a),u.y=t*Math.cos(o+T*a),u.z=t*Math.sin(s+_*r)*Math.sin(o+T*a),v.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),m.push(_+y,1-T),A.push(h++)}c.push(A)}for(let p=0;p<i;p++)for(let A=0;A<e;A++){const T=c[p][A+1],y=c[p][A],P=c[p+1][A],_=c[p+1][A+1];(p!==0||o>0)&&f.push(T,y,_),(p!==i-1||l<Math.PI)&&f.push(y,P,_)}this.setIndex(f),this.setAttribute("position",new fe(v,3)),this.setAttribute("normal",new fe(M,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _e extends Be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],h=[],c=new U,u=new U,d=new U;for(let f=0;f<=i;f++)for(let v=0;v<=s;v++){const M=v/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(M),u.y=(t+e*Math.cos(m))*Math.sin(M),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),c.x=t*Math.cos(M),c.y=t*Math.sin(M),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(v/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=s;v++){const M=(s+1)*f+v-1,m=(s+1)*(f-1)+v-1,p=(s+1)*(f-1)+v,A=(s+1)*f+v;o.push(M,m,A),o.push(m,p,A)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class gh extends Be{constructor(t=new _f(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,h=new gt;let c=new U;const u=[],d=[],f=[],v=[];M(),this.setIndex(v),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function M(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),A(),p()}function m(T){c=t.getPointAt(T/e,c);const y=o.normals[T],P=o.binormals[T];for(let _=0;_<=s;_++){const O=_/s*Math.PI*2,V=Math.sin(O),L=-Math.cos(O);l.x=L*y.x+V*P.x,l.y=L*y.y+V*P.y,l.z=L*y.z+V*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let T=1;T<=e;T++)for(let y=1;y<=s;y++){const P=(s+1)*(T-1)+(y-1),_=(s+1)*T+(y-1),O=(s+1)*T+y,V=(s+1)*(T-1)+y;v.push(P,_,V),v.push(_,O,V)}}function A(){for(let T=0;T<=e;T++)for(let y=0;y<=s;y++)h.x=T/e,h.y=y/s,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new gh(new Ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Se extends ns{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wd,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class h_ extends Se{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}const Ku={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class u_{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){const u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){const f=h[u],v=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return v}return null}}}const d_=new u_;class vh{constructor(t){this.manager=t!==void 0?t:d_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}vh.DEFAULT_MATERIAL_NAME="__DEFAULT";class f_ extends vh{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ku.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=_o("img");function l(){c(),Ku.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(u){c(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class p_ extends vh{constructor(t){super(t)}load(t,e,i,s){const r=new cn,o=new f_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class $a extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class m_ extends $a{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vl=new de,Ju=new U,$u=new U;class bf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ah,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ju),$u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($u),e.updateMatrixWorld(),Vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Qu=new de,Zr=new U,Gl=new U;class g_ extends bf{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Zr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Zr),Gl.copy(i.position),Gl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Gl),i.updateMatrixWorld(),s.makeTranslation(-Zr.x,-Zr.y,-Zr.z),Qu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qu)}}class v_ extends $a{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new g_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class __ extends bf{constructor(){super(new sf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ef extends $a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new __}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class x_ extends $a{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jc);const kn=[{id:"chillblazer",name:"ChillBlazer",quote:"Infinite power... and chill!",role:"Balanced",speed:4,accel:4,handling:4,body:1703740,accent:1118481,glow:3800852,skin:14724222,hair:5911574,style:"mask",portrait:"portrait-chillblazer.png",kartArt:"kart-chillblazer.webp"},{id:"indica",name:"Indica Immortal",quote:"Unbreakable body. Unstoppable chill.",role:"Heavy",speed:5,accel:3,handling:3,heavy:!0,body:1924637,accent:8030826,glow:10944256,skin:13671024,hair:2824716,style:"beard",portrait:"portrait-indica-immortal.png",kartArt:"kart-indica-immortal.webp"},{id:"sativa",name:"Sativa Sentinel",quote:"Too fast, too creative to catch!",role:"Speedster",speed:5,accel:5,handling:3,body:14221082,accent:1719552,glow:16121664,skin:15251598,hair:13077034,style:"windswept",portrait:"portrait-sativa-sentinel.png",kartArt:"kart-sativa-sentinel.webp"},{id:"kush",name:"Kush Knight",quote:"Justice from the shadows.",role:"Drift/Handling",speed:3,accel:4,handling:5,body:997914,accent:328965,glow:2293640,skin:13012578,hair:1052688,style:"cape",portrait:"portrait-kush-knight.png",kartArt:"kart-kush-knight.webp"},{id:"ghost",name:"Ganja Ghost",quote:"Phasing through reality itself.",role:"Agile",speed:4,accel:5,handling:4,body:744026,accent:8257480,glow:6160336,skin:12576984,hair:666154,style:"hood",portrait:"portrait-ganja-ghost.png",kartArt:"kart-ganja-ghost.webp"},{id:"haze",name:"Haze Huntress",quote:"Hybrid power meets stealthy chill.",role:"Hybrid",speed:4,accel:4,handling:5,body:1924351,accent:2284885,glow:3394815,skin:15119504,hair:7024402,style:"wavy",portrait:"portrait-haze-huntress.png",kartArt:"kart-haze-huntress.webp"}],wo=[{id:"dabs",name:"Dabs",icon:"weapon-dabs.png",desc:"Drop sticky golden dab puddles behind you. Rivals get stuck in the goo!"},{id:"joint",name:"Rolled Joint",icon:"weapon-rolled-joint.png",desc:"Leave a billowing smoke trail for 4s. Anyone crossing it slows in the haze."},{id:"bomb",name:"Blunt Bomb",icon:"weapon-blunt-bomb.png",desc:"Lob a cherry-tipped blunt bomb that explodes in a fiery green shockwave."},{id:"bazooka",name:"Bong Bazooka",icon:"weapon-bong-bazooka.png",desc:"Fire a fast neon bong rocket straight ahead. Blasts the first kart hit."},{id:"torpedo",name:"Pipe Torpedo",icon:"weapon-pipe-torpedo.png",desc:"Homing glass-pipe torpedo that hunts down the race leader."},{id:"paper",name:"Blaze Papers",icon:"weapon-rolling-paper.png",desc:"Blind everyone ahead! Papers slap across their screens for 3.5s."},{id:"indica",name:"Indica Pulse Wave",icon:"weapon-indica-pulse.png",desc:"Purple shockwave around your kart. Rivals caught get BLAZED for 4s: delayed, inverted steering."},{id:"roach",name:"Roach Missile",icon:"weapon-roach-missile.png",desc:"Fast homing all-white twisted joint. Spins out the nearest rival ahead and scorches their bumper."},{id:"sativa",name:"Sativa Surge",icon:"weapon-sativa-surge.png",desc:"3.2s high-energy speed surge with huge green exhaust flames and a screaming engine."},{id:"420",name:"420 Ultimate",icon:"weapon-420.png",desc:"Last place only! Become a giant rolling blunt for 5.5s: invincible, auto-pilot at top speed, knocking rivals aside."}],_h=n=>wo.find(t=>t.id===n),is=n=>"./assets/"+n,ws=["1st","2nd","3rd","4th","5th","6th"],Ss=3;function za(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Be;let h=0;for(let c=0;c<n.length;++c){const u=n[c];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let v=0;v<f.count;++v)u.push(f.getX(v)+c);c+=n[d].attributes.position.count}l.setIndex(u)}for(const c in r){const u=td(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(const c in o){const u=o[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){const f=[];for(let M=0;M<o[c].length;++M)f.push(o[c][M][d]);const v=td(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(v)}}return l}function td(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){const c=n[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}const o=new t(r),a=new Oe(o,e,i);let l=0;for(let h=0;h<n.length;++h){const c=n[h];if(c.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=c.count;d<f;d++)for(let v=0;v<e;v++){const M=c.getComponent(d,v);a.setComponent(d+u,v,M)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}const ma=new de,ga=new Wn,ed=new Ze,kl=new U,nd=new U,va=new Ct,M_=new U(0,1,0);class id{constructor(){this.parts=new Map}push(t,e,i,s,r){const o=e.index?e.toNonIndexed():e.clone();for(const c of Object.keys(o.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&o.deleteAttribute(c);if(o.clearGroups(),r){const c=o.getAttribute("uv");for(let u=0;u<c.count;u++)c.setXY(u,c.getX(u)*r[0]+r[2],c.getY(u)*r[1]+r[3])}o.applyMatrix4(i);const a=o.getAttribute("position").count,l=new Float32Array(a*3);va.set(s);for(let c=0;c<a;c++)l[c*3]=va.r,l[c*3+1]=va.g,l[c*3+2]=va.b;o.setAttribute("color",new Oe(l,3));let h=this.parts.get(t);h||(h=[],this.parts.set(t,h)),h.push(o)}put(t,e,i,s,r,o,a,l=0,h=0,c=0,u){ed.set(h,l,c,"YXZ"),ga.setFromEuler(ed);const d=typeof o=="number"?kl.set(o,o,o):kl.set(o[0],o[1],o[2]);ma.compose(nd.set(i,s,r),ga,d),this.push(t,e,ma,a,u)}beam(t,e,i,s,r,o){const a=new U().subVectors(s,i),l=a.length();l<.001||(ga.setFromUnitVectors(M_,a.divideScalar(l)),ma.compose(nd.addVectors(i,s).multiplyScalar(.5),ga,kl.set(r,l,r)),this.push(t,e,ma,o))}flush(t,e){for(const[i,s]of this.parts){if(!s.length)continue;const r=za(s,!1);s.forEach(o=>o.dispose()),r&&t.add(new ft(r,e(i)))}this.parts.clear()}}function Tf(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Af(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]}function y_(){const[n,t]=Af(128,256);t.fillStyle="#07070d",t.fillRect(0,0,128,256);const e=Tf(99),i=["#fff6d8","#ffe9a8","#9ff4ff","#ff9ce8","#ffffff"];for(let s=6;s<256;s+=12)for(let r=6;r<128;r+=14){const o=e()<.58;t.fillStyle=o?i[Math.floor(e()*i.length)]:"#1a1a2c",t.fillRect(r,s,8,7)}t.fillStyle="rgba(255,255,255,0.08)";for(let s=0;s<128;s+=28)t.fillRect(s,0,2,256);return n}const w_=["CHILLBLAZER","COSMIC KUSH KART","STAY LIFTED","420 GRAND PRIX","PHIL'S WORLD","BLAZE THE TRAIL"];function S_(){const[n,t]=Af(512,384);t.fillStyle="#000",t.fillRect(0,0,512,384);const e=["#39ff14","#ff2bd6","#00f0ff","#ffd23d","#c04bff","#ff7a3d"];return t.textAlign="center",t.textBaseline="middle",t.font="900 40px Trebuchet MS, sans-serif",w_.forEach((i,s)=>{const r=s*64;t.strokeStyle=e[s],t.lineWidth=4,t.strokeRect(6,r+6,500,52),t.shadowColor=e[s],t.shadowBlur=14,t.fillStyle=e[s],t.fillText(i,256,r+34),t.shadowBlur=0}),n}const Wl=n=>[1,1/6,0,1-(n%6+1)/6];function b_(n,t,e,i){const s=n.theme,r=n.halfW,o=n.def.id,a=n.pos.length,l=n.ds,h=Tf(4242+o.charCodeAt(0)*131+o.length*7),c=(G,z)=>G+h()*(z-G);let u=0,d=0,f=0,v=-1e9;for(const G of n.pos)u+=G.x,d+=G.z,f+=G.y,v=Math.max(v,G.y);u/=a,d/=a;const M=f/a;let m=0;for(const G of n.pos)m=Math.max(m,Math.hypot(G.x-u,G.z-d));const p=s.ground.kind==="none",A=e,T=[],y=G=>(T.push(G),G),P=G=>y(G.translate(0,.5,0)),_={box:P(new zt(1,1,1)),boxC:y(new zt(1,1,1)),cyl:P(new ge(1,1,1,10)),cylT:P(new ge(.7,1,1,10)),cylC:y(new ge(1,1,1,6)),cyl6:P(new ge(1,1,1,6)),cone:P(new fn(1,1,10)),cone4:P(new fn(1,1,4)),cone6:P(new fn(1,1,6)),sph:y(new Lr(1,1)),ball:y(new me(1,32,20)),ico:y(new Lr(1,0)),octa:y(new Ja(1,0)),dode:y(new fh(1,0)),ring:y(new _e(1,.05,6,64)),tor:y(new _e(1,.16,8,40)),half:y(new _e(1,.12,8,24,Math.PI)),halfFat:y(new _e(1,.24,8,20,Math.PI)),disc:y(new Ai(1,40)),plane:y(new Ie(1,1)),dome:y(new me(1,14,7,0,Math.PI*2,0,Math.PI/2))};let O=null,V=null;const L=new Map,S=G=>{let z=L.get(G);if(z)return z;const H={vertexColors:!0};switch(G){case"solid":z=new Se({...H,roughness:.82,metalness:.05,flatShading:!0});break;case"shiny":z=new Se({...H,roughness:.25,metalness:.55,flatShading:!0});break;case"glow":z=new Ft({...H});break;case"add":z=new Ft({...H,transparent:!0,opacity:.6,blending:ue,depthWrite:!1,side:pe});break;case"sky":z=new Ft({...H,fog:!1});break;case"skyAdd":z=new Ft({...H,fog:!1,transparent:!0,opacity:.5,blending:ue,depthWrite:!1,side:pe});break;case"win":{O||(O=new $i(y_()),O.colorSpace=Xe,O.wrapS=O.wrapT=_n,O.anisotropy=4,n.textures.push(O)),z=new Ft({...H,map:O});break}case"bill":{V||(V=new $i(S_()),V.colorSpace=Xe,n.textures.push(V)),z=new Ft({map:V,transparent:!0,blending:ue,depthWrite:!1,side:pe});break}}return L.set(G,z),z},x=new id,W=(G,z,H)=>{const R=new id;G(R);const w=new Ae;return H&&w.position.set(H[0],H[1],H[2]),R.flush(w,S),t.add(w),n.anims.push(g=>z(w,g)),w},k=(G,z,H=-1,R=0)=>{let w=1e9;for(let g=0;g<a;g+=2){if(H>=0){const F=Math.abs(g-H);if(Math.min(F,a-F)<R)continue}const C=n.pos[g],b=(C.x-G)*(C.x-G)+(C.z-z)*(C.z-z);b<w&&(w=b)}return Math.sqrt(w)},Z=(G,z,H,R,w,g,C,b)=>{if(C===void 0){let F=1e18;C=0;for(let B=0;B<a;B++){const $=n.pos[B],at=($.x-G)**2+($.z-H)**2+(($.y-z)*.5)**2;at<F&&(F=at,C=B)}}{const F=n.pos[C];b=(G-F.x)*n.right[C].x+(H-F.z)*n.right[C].z}Math.abs(b)-R>r+12||n.colliders.push({x:G,y:z,z:H,radius:R,halfHeight:w,s:C*l,d:b,label:g})},J=(G,z,H,R)=>{for(let w=0;w<G;w++){const g=w/G*Math.PI*2+c(-.25,.25)*(Math.PI*2/G),C=m+c(z,H);R(u+Math.cos(g)*C,d+Math.sin(g)*C,g,w)}},K=(G,z,H,R,w)=>{let g=0;for(let C=0;C<G*6&&g<G;C++){const b=Math.floor(h()*a),F=h()<.5?-1:1,B=r+z+R+h()*(H-z),$=n.pos[b].x+n.right[b].x*F*B,at=n.pos[b].z+n.right[b].z*F*B;k($,at)<r+4+R||w($,p?n.pos[b].y:A,at,b,g++)}},ot=(G,z,H=r+2)=>{let R=0;for(let w=34;w<n.length-30;w+=G*c(.8,1.25)){const g=Math.floor(w/l)%a,C=R%2?1:-1;if(i.some(at=>Math.abs(at-w)<9)||Math.abs(n.curv[g])*(r+4)>.55)continue;const b=n.pos[g],F=n.right[g],B=b.x+F.x*C*H,$=b.z+F.z*C*H;k(B,$,g,70)<r+9||z(B,b.y,$,g,C,Math.atan2(n.tan[g].x,n.tan[g].z),R++)}},et=(G,z,H,R,w=.6,g=1,C)=>{const b=n.pos[G],F=n.right[G],B=r+2.1,$=Math.atan2(-F.z,F.x),at=new _e(B,w,8,36,Math.PI);x.put(z,at,b.x,b.y,b.z,1,H,$),at.dispose();for(const D of[-1,1]){const E=b.x+F.x*D*B,q=b.z+F.z*D*B;x.put("solid",_.cylT,E,b.y,q,[g,3.2,g],R),x.put("glow",_.tor,E,b.y+3.2,q,g*1.05,H,0,Math.PI/2),Z(E,b.y+1.6,q,g,1.6,"arch leg",G,D*B)}C==null||C(x,b.x,b.y,b.z,$,B)},vt=G=>{const z=[];for(let R=0;R<a;R+=10){let w=0;for(let g=-20;g<=20;g++)w+=Math.abs(n.curv[(R+g+a)%a]);z.push([w,R])}z.sort((R,w)=>R[0]-w[0]);const H=[];for(const[,R]of z){if(H.length>=G)break;Math.min(R,a-R)*l<60||H.every(g=>{const C=Math.abs(g-R);return Math.min(C,a-C)*l>160})&&H.push(R)}return H},yt=G=>{const z=[];for(let H=0;H<G;H++){let R=Math.floor((H+.3+h()*.4)/G*a)%a;for(let w=0;w<30&&(Math.abs(n.curv[R])*(r+4)>.5||i.some(g=>Math.abs(g-R*l)<15)||Math.min(R,a-R)*l<40);w++)R=(R+7)%a;z.push(R)}return z},At=(G,z,H,R,w,g,C=7,b=2761272)=>{x.put("solid",_.cyl,G,z,H,[.75,.7,.75],1709092),x.put("shiny",_.cyl,G,z,H,[.24,C,.24],b),x.put("glow",_.sph,G,z+C,H,.62,g),x.put("add",_.sph,G,z+C,H,1.5,g),x.put("glow",_.tor,G,z+.75,H,.8,g,0,Math.PI/2),Z(G,z+C/2,H,.8,C/2,"lamp post",R,w*(r+2))},Xt=(G,z,H,R,w,g,C,b=4)=>{for(let F=0;F<b;F++){const B=g*c(1.6,3.2);G.put(z,_.octa,H+c(-.6,.6)*g,R+B*.45,w+c(-.6,.6)*g,[g*c(.35,.6),B,g*c(.35,.6)],C,c(0,3),c(-.35,.35),c(-.35,.35))}},ee=(G,z)=>{for(const H of[-1,1])for(let R=26;R<96;R+=7){const w=Math.floor(R/l)%a,g=n.pos[w],C=n.right[w],b=Math.atan2(n.tan[w].x,n.tan[w].z),F=r+2.6;if(k(g.x+C.x*H*(F+10),g.z+C.z*H*(F+10),w,60)<r+16)continue;const B=p?g.y:Math.min(g.y,A+.1);for(let D=0;D<4;D++){const E=F+1.5+D*2.6,q=g.y-B+1+D*1.6,it=g.x+C.x*H*E,ht=g.z+C.z*H*E;x.put("solid",_.box,it,B,ht,[2.6,q,7.2],2759232,b);for(let st=-3;st<=3;st++)x.put("glow",_.box,it+Math.sin(b)*st*.95,B+q,ht+Math.cos(b)*st*.95,[.7,.9,.6],G[(D*7+st+99+Math.floor(R))%G.length],b)}const $=g.x+C.x*H*(F+13),at=g.z+C.z*H*(F+13);x.put("shiny",_.cyl,$,B,at,[.3,g.y-B+13,.3],4473958),x.put("glow",_.box,g.x+C.x*H*(F+6),g.y+12.5,g.z+C.z*H*(F+6),[14,.5,7.4],z,b),Z(g.x+C.x*H*(F+1.5),g.y+1,g.z+C.z*H*(F+1.5),1.3,1.2,"grandstand",w,H*(F+1.5))}},ct=(G,z=14)=>K(G,6,40,9,(H,R,w,g,C)=>{const b=Math.atan2(n.tan[g].x,n.tan[g].z)+Math.PI/2+(h()<.5?0:Math.PI),F=(p?R:Math.max(R,n.pos[g].y-4))+z;x.put("shiny",_.cyl,H,R,w,[.45,F-R,.45],3158090),x.put("solid",_.boxC,H,F+4,w,[17,8.6,.5],657940,b);const B=Math.sin(b)*.3,$=Math.cos(b)*.3;x.put("bill",_.plane,H+B,F+4,w+$,[16,8,1],16777215,b,0,0,Wl(C)),x.put("bill",_.plane,H-B,F+4,w-$,[16,8,1],16777215,b+Math.PI,0,0,Wl(C+3))}),xt=(G,z,H,R,w,g)=>{x.put("sky",_.ball,G,z,H,R,w),g&&x.put("skyAdd",_.sph,G,z,H,R*1.5,g)},Ot=(G,z,H,R,w,g)=>{const C=u+Math.cos(G)*z,b=d+Math.sin(G)*z;x.put("sky",_.ball,C,H,b,R,w),x.put("skyAdd",_.sph,C,H,b,R*1.6,w);const F=-Math.sin(G),B=Math.cos(G);x.put("sky",_.ball,C-Math.cos(G)*R*.5+F*R*.45,H+R*.15,b-Math.sin(G)*R*.5+B*R*.45,R*.96,g)},St=(G,z,H,R,w,g,C,b)=>J(G,z,H,(F,B)=>{const $=c(60,150),at=c(C,b),D=c(0,6),E=w[Math.floor(h()*w.length)];x.put("solid",_.cone6,F,R,B,[$,at,$*c(.7,1.2)],E,D),g!==null&&x.put("solid",_.cone6,F,R+at*.62,B,[$*.39,at*.385,$*.39*c(.7,1.2)],g,D);const q=$*.6,it=at*c(.5,.8);x.put("solid",_.cone6,F+c(-1,1)*$,R,B+c(-1,1)*$,[q,it,q],w[Math.floor(h()*w.length)],c(0,6))}),kt=(G,z,H,R,w,g)=>{G.put("solid",_.cone6,z,H-w*1.4,R,[w,w*1.4,w],g,c(0,6),Math.PI),G.put("solid",_.cyl6,z,H-w*.15,R,[w,w*.3,w],g,c(0,6))};switch(o){case"cosmic":{const z=u+Math.cos(-1.9)*(m+750),H=d+Math.sin(-1.9)*(m+750),R=M+280;xt(z,R,H,170,8011007,9055231);for(let w=-2;w<=2;w++)x.put("sky",_.cylC,z,R+w*38,H,[Math.sqrt(1-(w*38/172)**2)*172,9,Math.sqrt(1-(w*38/172)**2)*172],[11563263,5905066,16740560,5905066,11563263][w+2]);for(const[w,g]of[[1.55,16722902],[1.8,61695],[2.1,3800852]])x.put("skyAdd",_.tor,z,R,H,[170*w,170*w,170*w*.05],g,.3,1.25,.25);Ot(-.6,m+650,M+330,70,16774848,s.sky.top),W(w=>{for(let g=0;g<150;g++){const C=h()*Math.PI*2,b=m+c(50,170),F=c(1.5,8);w.put("solid",_.dode,Math.cos(C)*b,M+c(25,75),Math.sin(C)*b,[F,F*c(.6,1),F*c(.6,1.2)],[5917306,3813456,6969994][g%3],c(0,6),c(0,6)),g%6===0&&w.put("glow",_.sph,Math.cos(C)*b,M+c(25,75),Math.sin(C)*b,F*.3,3800852)}},(w,g)=>{w.rotation.y=g*.012},[u,0,d]),ee([16722902,61695,3800852,16770560,16777215],16722902),ct(9),K(10,10,60,4,(w,g,C)=>{Xt(x,"glow",w,g,C,c(2,4),[16722902,61695,3800852][Math.floor(h()*3)],5)}),ot(44,(w,g,C,b,F,B,$)=>At(w,g,C,b,F,$%2?16722902:61695));break}case"haze":{J(70,60,300,(R,w,g,C)=>{const b=c(14,30),F=c(70,240);x.put("win",_.box,R,A,w,[b,F,b*c(.7,1.3)],[13668607,16751858,10482943][C%3],c(0,3),0,0,[b/14,F/40,0,0]),x.put("glow",_.cone4,R,A+F,w,[b*.3,c(10,30),b*.3],[16722902,61695,9055231][C%3],.78)});for(const R of vt(3)){const w=n.pos[R],g=n.right[R],C=n.tan[R],b=Math.atan2(C.x,C.z),F=r+2.6;for(const at of[-1,1]){const D=w.x+g.x*at*F,E=w.z+g.z*at*F;x.put("shiny",_.cylT,D,Math.min(A,w.y),E,[1.4,w.y-Math.min(A,w.y)+46,1.4],3811930),x.put("glow",_.box,D,w.y+30,E,[3.2,.8,3.2],16722902,b),x.put("glow",_.box,D,w.y+44,E,[3.2,.8,3.2],61695,b),x.put("glow",_.box,D-g.x*at*1.45,w.y+2,E-g.z*at*1.45,[.25,42,.25],16751858,b),Z(D,w.y+23,E,1.4,23,"bridge pylon",R,at*F);for(const q of[-1,1])for(let it=1;it<=5;it++){const ht=(R+q*Math.round(it*9/l)+a)%a,st=n.pos[ht],Dt=n.right[ht];x.beam("glow",_.cylC,new U(D,w.y+44,E),new U(st.x+Dt.x*at*(r+2.3),st.y+1.8,st.z+Dt.z*at*(r+2.3)),.12,it%2?61695:16722902)}}const B=new U(w.x-g.x*F,w.y+44,w.z-g.z*F),$=new U(w.x+g.x*F,w.y+44,w.z+g.z*F);x.beam("shiny",_.cylC,B,$,.9,3811930),x.beam("glow",_.cylC,B.setY(w.y+30),$.setY(w.y+30),.6,16722902)}const G=-(r+30);let z=null,H=0;for(let R=0;R<=a;R+=14){const w=R%a,g=n.pos[w],C=n.right[w],b=new U(g.x+C.x*G,g.y+20,g.z+C.z*G);if(k(b.x,b.z)<r+18){z=null;continue}z&&z.distanceTo(b)<40&&(x.beam("shiny",_.cylC,z,b,1.1,2761792),x.beam("glow",_.cylC,z.clone().setY(z.y+1.2),b.clone().setY(b.y+1.2),.3,61695),H++%3===0&&x.put("shiny",_.cyl,b.x,A,b.z,[.9,b.y-A,.9],2761792)),z=b}W(R=>{R.put("add",_.tor,0,0,0,[140,140,6],16722902,0,Math.PI/2),R.put("add",_.tor,0,14,0,[110,110,5],61695,0,Math.PI/2),R.put("add",_.tor,0,26,0,[80,80,4],9055231,0,Math.PI/2)},(R,w)=>{R.rotation.y=w*.15,R.position.y=M+70+Math.sin(w*.6)*6},[u,M+70,d]),ee([16722902,61695,9055231,16777215],61695),ct(8,16),ot(40,(R,w,g,C,b,F,B)=>{const $=B%2?16722902:61695;x.put("solid",_.box,R,w,g,[1.2,.6,1.2],1708080,F),x.put("glow",_.box,R,w+.6,g,[.5,6,.5],$,F),x.put("add",_.box,R,w+.6,g,[1.1,6.2,1.1],$,F),Z(R,w+3.3,g,.75,3.3,"neon pylon",C,b*(r+2))});break}case"jungle":{J(10,80,220,(G,z)=>{const H=c(90,150),R=c(80,140),w=c(40,70),g=Math.atan2(u-G,d-z);x.put("solid",_.box,G,A,z,[H,R,w],2046506,g),x.put("solid",_.dode,G,A+R,z,[H*.55,18,w*.6],1002016,g);const C=G+Math.sin(g)*(w/2+.6),b=z+Math.cos(g)*(w/2+.6);x.put("add",_.plane,C,A+R*.5,b,[H*.12,R,1],6356976,g),x.put("glow",_.plane,C+Math.sin(g)*.3,A+R*.5,b+Math.cos(g)*.3,[H*.04,R,1],13697018,g),x.put("add",_.sph,C+Math.sin(g)*6,A+4,b+Math.cos(g)*6,[H*.14,10,10],4243632)}),K(42,6,70,12,(G,z,H)=>{const R=c(28,48),w=c(1.4,2.6);x.put("solid",_.cylT,G,z,H,[w,R,w],3811866,c(0,3));for(let g=0;g<3;g++)x.put("solid",_.sph,G+c(-5,5),z+R-g*6+c(-2,2),H+c(-5,5),[c(8,13),c(4,7),c(8,13)],[1006116,1407536,674332][g],c(0,3));for(let g=0;g<4;g++)x.put("glow",_.cyl,G+c(-7,7),z+R-18,H+c(-7,7),[.12,c(8,14),.12],3801008);x.put("add",_.cone4,G,z+R-3,H,[12,6,12],1703820,c(0,3),Math.PI)}),K(6,12,60,16,(G,z,H)=>{const R=c(0,3);for(let w=0;w<5;w++)x.put("solid",_.box,G,z+w*3.5,H,[22-w*4,3.5,22-w*4],w%2?5596762:4872782,R);x.put("glow",_.box,G,z+17.5,H,[3,2.6,3],1703820,R),x.put("add",_.sph,G,z+19,H,4,1703820);for(let w=0;w<6;w++){const g=R+w/6*Math.PI*2,C=G+Math.cos(g)*15,b=H+Math.sin(g)*15,F=w%3===1?c(2,5):c(9,13);x.put("solid",_.cyl,C,z,b,[1.1,F,1.1],5925466),x.put("solid",_.box,C,z+F,b,[2.6,.8,2.6],3828282)}}),K(18,6,50,9,(G,z,H,R,w)=>{const g=[16722902,61695,16765466,11544319,1703820];let C=0;for(let b=0;b<3;b++){const F=c(4,8);C+=F;const B=7-b*1.8;x.put("solid",_.cyl,G+b*.6,z,H,[.9-b*.2,C,.9-b*.2],16773328),x.put("glow",_.dome,G+b*.6,z+C,H,[B,B*.55,B],g[(w+b)%g.length])}}),ot(36,(G,z,H,R,w,g,C)=>{const b=c(3,4.6);x.put("solid",_.cyl6,G,z,H,[.95,b,.95],6978154,g),x.put("glow",_.dome,G,z+b,H,[1.15,.6,1.15],2817914),C%3===0&&x.put("glow",_.dome,G+Math.sin(g)*1.6,z+1.2,H+Math.cos(g)*1.6,[.9,.6,.9],16722902),Z(G,z+b/2,H,1,b/2,"mossy pillar",R,w*(r+2))});break}case"rainbow":{W(G=>{for(let z=0;z<30;z++){const H=z/30*Math.PI*2+c(-.1,.1),R=m+c(30,170);Xt(G,z%4?"shiny":"glow",Math.cos(H)*R,M+c(-60,50),Math.sin(H)*R,c(3,7),z%4?16756768:16770688,6)}},(G,z)=>{G.rotation.y=z*.02},[u,0,d]),W(G=>{for(const[z,H,R,w]of[[560,16722902,1.1,.3],[700,2841855,1.35,-.4],[860,16756768,.9,.7]])G.put("skyAdd",_.tor,0,0,0,[z,z,z*.04],H,0,R,w)},(G,z)=>{G.rotation.y=z*.01},[u,M+40,d]);for(const[G,z,H,R]of[[.8,1100,300,90],[2.6,1050,160,70],[4.4,1150,380,110],[5.6,1e3,220,60]]){const w=u+Math.cos(G)*z,g=d+Math.sin(G)*z,C=c(-.6,.6)+Math.PI/2;x.put("skyAdd",_.disc,w,M+H,g,R,9071359,0,C),x.put("skyAdd",_.disc,w,M+H,g,R*.45,16769264,0,C),x.put("sky",_.sph,w,M+H,g,R*.1,16777215);for(let b=1;b<=3;b++)x.put("skyAdd",_.ring,w,M+H,g,[R*b*.33,R*b*.33,R*.4],16751858,b,C)}xt(u+Math.cos(3.6)*900,M+210,d+Math.sin(3.6)*900,55,12634367,6978303),xt(u+Math.cos(1.5)*950,M+120,d+Math.sin(1.5)*950,30,16765088,16751168),yt(8).forEach((G,z)=>et(G,"glow",[16764992,16751858,10152191,11569919][z%4],2759248,.28,1,(H,R,w,g,C,b)=>{for(let F=1;F<14;F++){const B=F/14*Math.PI;H.put("glow",_.sph,R+Math.cos(C)*Math.cos(B)*b,w+Math.sin(B)*b-.9,g-Math.sin(C)*Math.cos(B)*b,.3,16777215),H.put("add",_.sph,R+Math.cos(C)*Math.cos(B)*b,w+Math.sin(B)*b-.9,g-Math.sin(C)*Math.cos(B)*b,.9,16770688)}})),ot(40,(G,z,H,R,w,g)=>{Xt(x,"shiny",G,z,H,1.1,16756768,3),x.put("add",_.sph,G,z+2,H,2,16746496),Z(G,z+2,H,.85,2,"dab crystal",R,w*(r+2))},r+2.1);break}case"beach":{const G=new U(...s.sky.sunDir).normalize(),z=u+G.x*1150,H=d+G.z*1150,R=A+95;x.put("sky",_.ball,z,R,H,140,16752704),x.put("skyAdd",_.sph,z,R,H,230,16734781),x.put("skyAdd",_.sph,z,R,H,340,16727418);const w=Math.atan2(G.x,G.z);for(let C=0;C<14;C++){const b=m+30+C*70;x.put("add",_.plane,u+G.x*b,A+.4,d+G.z*b,[36+C*9,46,1],C%2?16747069:16765501,w,-Math.PI/2)}J(7,160,420,(C,b)=>{const F=c(60,120),B=c(45,90);x.put("solid",_.cone6,C,A-2,b,[F,B,F*.8],1718826,c(0,6)),x.put("glow",_.sph,C,A+B*.95,b,F*.06,16734752),x.put("add",_.sph,C,A+B+8,b,F*.15,16742973)});const g=(C,b,F,B,$,at,D,E)=>{let q=b,it=B,ht=F;const st=5;for(let Dt=0;Dt<st;Dt++){const Mt=(Dt+1)/st,Ut=b+Math.sin(D)*at*Mt*Mt,ie=B+Math.cos(D)*at*Mt*Mt,_t=F+$*Mt;C.beam("solid",_.cylC,new U(q,ht,it),new U(Ut,_t,ie),.55-Dt*.06,Dt%2?9071178:8018490),q=Ut,it=ie,ht=_t}for(let Dt=0;Dt<7;Dt++)C.put("glow",_.cone4,q,ht,it,[.9,6.5,.25],E,Dt/7*Math.PI*2,Math.PI/2-.45);C.put("solid",_.sph,q,ht-.6,it,.7,5913114)};K(50,6,70,8,(C,b,F,B,$)=>g(x,C,b,F,c(10,18),c(1,4),c(0,6),s.palmCols[$%s.palmCols.length])),K(8,8,40,7,(C,b,F)=>{x.put("solid",_.cyl,C,b,F,[4,4,4],6965802),x.put("solid",_.cone,C,b+4,F,[6.5,4.5,6.5],13148240),x.put("glow",_.box,C,b+.5,F+4,[1.6,2.6,.2],16756800);for(const B of[-1,1])x.put("solid",_.cyl,C+B*6,b,F,[.2,4,.2],5913114),x.put("glow",_.cone,C+B*6,b+4,F,[.5,1.4,.5],16742944),x.put("add",_.sph,C+B*6,b+4.6,F,1.4,16742944)}),K(16,6,50,4,(C,b,F,B,$)=>{const at=[16732064,4251856,16765501,16742973][$%4];x.put("shiny",_.cyl,C,b,F,[.12,4,.12],16777215),x.put("glow",_.cone,C,b+3.6,F,[3.2,1.3,3.2],at,c(0,3),c(-.2,.2)),x.put("glow",_.box,C+1.5,b+.02,F,[1.4,.05,3],at)}),K(1,20,50,8,(C,b,F)=>{for(let B=0;B<8;B++)x.put("shiny",_.cylT,C,b+B*4,F,[3.2-B*.18,4,3.2-B*.18],B%2?16777215:16727370);x.put("glow",_.cyl,C,b+32,F,[2,3,2],16770688),x.put("solid",_.cone,C,b+35,F,[2.4,2.4,2.4],16727370),W(B=>{B.put("add",_.cone,0,0,0,[6,60,6],16773280,0,0,Math.PI/2)},(B,$)=>{B.rotation.y=$*.9},[C,b+33.5,F])}),ot(38,(C,b,F,B,$,at,D)=>{D%3===2?(x.put("solid",_.cyl,C,b,F,[.35,4.5,.35],5913114),x.put("glow",_.cone,C,b+4.5,F,[.6,1.6,.6],16742944),x.put("add",_.sph,C,b+5.2,F,1.6,16742944),Z(C,b+2.3,F,.6,2.3,"tiki torch",B,$*(r+2))):(g(x,C,b,F,c(11,15),c(2,3.5),at+($>0?Math.PI/2:-Math.PI/2),s.palmCols[D%s.palmCols.length]),Z(C,b+3,F,.75,3,"palm trunk",B,$*(r+2)))},r+2.2);break}case"skyline":{const G=[],z=[10482943,16774872,16751848,13684991],H=(R,w,g,C,b)=>{const F=g*c(.7,1.3),B=c(0,3);x.put("win",_.box,R,A,w,[g,C,F],z[b%4],B,0,0,[Math.max(1,Math.round(g/7)),Math.max(1,Math.round(C/14)),0,0]),x.put("glow",_.box,R,A+C,w,[g+.6,.8,F+.6],[61695,16772608,16722902,9055231][b%4],B),b%3===0&&(x.put("shiny",_.cyl,R,A+C,w,[.35,c(10,24),.35],8947882),x.put("glow",_.sph,R,A+C+24,w,.9,16719904)),b%4===1&&(x.put("solid",_.boxC,R,A+C+6,w,[Math.min(g,18),7.4,.4],328968,B),x.put("bill",_.plane,R+Math.sin(B)*.3,A+C+6,w+Math.cos(B)*.3,[Math.min(g,18)-1,6.6,1],16777215,B,0,0,Wl(b))),G.push([R,w,C,g])};K(80,6,90,21,(R,w,g,C,b)=>{const F=c(12,24),B=Math.min(c(40,190),n.pos[C].y-A+c(10,120));H(R,g,F,B,b)}),J(110,40,320,(R,w,g,C)=>H(R,w,c(16,34),c(60,260),C));for(let R=0;R<G.length;R++)for(let w=R+1;w<G.length;w++){const g=G[R],C=G[w],b=Math.hypot(g[0]-C[0],g[1]-C[1]);if(b>26&&b<55&&h()<.25){const F=Math.min(g[2],C[2])*.72+A,B=new U(g[0],F,g[1]),$=new U(C[0],F,C[1]);x.beam("shiny",_.cylC,B,$,1.6,3816026),x.beam("glow",_.cylC,B.setY(F+1.7),$.setY(F+1.7),.25,61695)}}W(R=>{for(let w=0;w<60;w++){const g=w/60*Math.PI*2,C=m+30+w%3*18;R.put("glow",_.boxC,Math.cos(g)*C,M+25+w%3*9,Math.sin(g)*C,[1.6,.8,3.4],w%2?16722902:16772608,-g)}},(R,w)=>{R.rotation.y=w*.05},[u,0,d]),ot(36,(R,w,g,C,b,F,B)=>{const $=B%2?16772608:61695;x.put("solid",_.cyl,R,w,g,[.6,.6,.6],1381663),x.put("shiny",_.cyl,R,w,g,[.22,8,.22],5592439);const at=n.right[C].x*-b*2.2,D=n.right[C].z*-b*2.2;x.beam("shiny",_.cylC,new U(R,w+8,g),new U(R+at,w+8.2,g+D),.18,5592439),x.put("glow",_.boxC,R+at,w+7.9,g+D,[1.1,.25,1.1],$,F),x.put("add",_.cone,R+at,w,g+D,[2.4,7.8,2.4],$),Z(R,w+4,g,.65,4,"street lamp",C,b*(r+2))});break}case"ice":{St(30,60,300,A-4,[3820170,5917344,2767482,4872880],15660799,120,300),K(30,10,70,18,(G,z,H)=>{x.put("solid",_.dode,G,z+c(10,20),H,[c(10,20),c(28,55),c(10,20)],[2767466,3820160,2371674][Math.floor(h()*3)],c(0,6),c(-.2,.2))}),K(34,5,55,6,(G,z,H,R,w)=>{Xt(x,"add",G,z,H,c(2,4.5),w%2?8382719:10514687,6),Xt(x,"shiny",G,z,H,c(1,2),14219007,2)});for(const G of yt(6))et(G,"shiny",12577535,6982336,.9,1.05,(z,H,R,w,g,C)=>{for(let b=1;b<12;b++){const F=b/12*Math.PI;z.put("add",_.cone,H+Math.cos(g)*Math.cos(F)*C,R+Math.sin(F)*C-.6,w-Math.sin(g)*Math.cos(F)*C,[.45,c(1.5,3.2),.45],10152191,0,Math.PI)}});W(G=>{for(const[z,H]of[[.3,3800986],[2.4,10514687],[4.3,4251903]]){const g=m+260,C=[],b=[],F=new Ct(H);for(let E=0;E<=28;E++){const q=z+E/28*1.6,it=Math.cos(q)*g,ht=Math.sin(q)*g,st=Math.sin(E*.7)*40;C.push(it,st,ht,it,st+140,ht),b.push(F.r,F.g,F.b,0,0,0)}const B=new Be;B.setAttribute("position",new fe(C,3)),B.setAttribute("color",new fe(b,3)),B.setAttribute("uv",new fe(new Array(29*4).fill(0),2));const $=[];for(let E=0;E<28;E++){const q=E*2;$.push(q,q+1,q+2,q+1,q+3,q+2)}B.setIndex($),B.computeVertexNormals();const at=B.toNonIndexed();B.dispose();const D=G.parts.get("skyAdd")??[];D.push(at),G.parts.set("skyAdd",D)}},(G,z)=>{G.rotation.y=Math.sin(z*.05)*.3,G.scale.y=1+Math.sin(z*.7)*.15},[u,M+150,d]),ot(36,(G,z,H,R,w)=>{Xt(x,"shiny",G,z,H,1.2,10152191,3),x.put("add",_.octa,G,z+2.4,H,[1.2,2.8,1.2],8382719),Z(G,z+2.4,H,.9,2.4,"ice spire",R,w*(r+2))});break}case"volcano":{J(4,160,330,(z,H,R,w)=>{const g=c(170,230),C=c(190,260);x.put("solid",_.cone,z,A-5,H,[g,C,g],2757648,c(0,3)),x.put("solid",_.cyl,z,A+C*.86,H,[g*.15,C*.06,g*.15],1706504),x.put("glow",_.sph,z,A+C*.9,H,g*.12,16734720),x.put("add",_.sph,z,A+C*.95,H,g*.3,16726538);const b=Math.atan2(g,C);for(let F=0;F<7;F++){const B=F/7*Math.PI*2+c(-.3,.3),$=C*c(.4,.7),at=g*.15+Math.sin(b)*$*.5;x.put("glow",_.boxC,z+Math.cos(B)*at,A+C*.86-Math.cos(b)*$*.5,H+Math.sin(B)*at,[c(2,5),$,1.5],F%2?16734720:16756736,-B+Math.PI/2,0,b)}W(F=>{for(let B=0;B<10;B++)F.put(B%3?"add":"glow",_.sph,c(-10,10),B*14,c(-10,10),c(6,14)*(B%3?1:.4),B%3?5909024:16752640)},(F,B)=>{F.position.y=A+C*.9+(B*18+w*40)%60,F.rotation.y=B*.3},[z,A+C,H])}),K(26,8,60,12,(z,H,R)=>{for(let w=0;w<6;w++){const g=c(2.5,5.5);x.put("solid",_.cyl6,z+c(-8,8),H,R+c(-8,8),[g,c(10,38),g],w%2?1380378:2234400)}});const G=[];K(20,5,50,5,(z,H,R)=>{x.put("solid",_.cone6,z,H,R,[4.5,3.2,4.5],1707532),x.put("glow",_.sph,z,H+3.2,R,1.6,16738816),x.put("add",_.sph,z,H+3.6,R,3.4,16726528),G.push([z,H,R])}),W(z=>{for(const[H,R,w]of G)for(let g=0;g<3;g++)z.put("add",_.sph,H-u,R+6+g*5,w-d,2+g*1.2,4860458)},(z,H)=>{z.position.y=H*3%6},[u,0,d]);for(const z of yt(5))et(z,"solid",1970708,2759192,1.3,1.15,(H,R,w,g,C,b)=>{const F=new _e(b-1.2,.3,6,30,Math.PI);H.put("glow",F,R,w,g,1,16734720,C),F.dispose()});ot(34,(z,H,R,w,g,C)=>{const b=c(3,5.2);x.put("solid",_.cyl6,z,H,R,[.95,b,.95],1577500,C),x.put("glow",_.boxC,z,H+b*.5,R,[.2,b*.8,1.94],16734720,C+.5),x.put("glow",_.cyl6,z,H+b,R,[.7,.15,.7],16747008,C),Z(z,H+b/2,R,1,b/2,"basalt column",w,g*(r+2))});break}case"castle":{St(22,120,380,n.minY-160,[2763320,2236974,3421258],14213375,200,360),Ot(1,m+700,M+260,80,15660287,s.sky.top);const G=(w,g,C,b)=>{kt(x,w,g,C,20*b,3813440),x.put("solid",_.box,w,g,C,[18*b,34*b,18*b],3814976);for(let F=0;F<12;F++){const B=F/12*Math.PI*2;x.put("solid",_.box,w+Math.cos(B)*9*b,g+34*b,C+Math.sin(B)*9*b,[2.4*b,2.6*b,2.4*b],4867666,B)}for(const[F,B]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const $=w+F*11*b,at=C+B*11*b;x.put("solid",_.cyl,$,g,at,[3.6*b,44*b,3.6*b],3420220),x.put("solid",_.cone,$,g+44*b,at,[4.6*b,12*b,4.6*b],1976890),x.put("glow",_.box,$,g+30*b,at,[7.4*b,2*b,1*b],1687664)}for(let F=0;F<6;F++)x.put("glow",_.box,w+c(-7,7)*b,g+c(8,30)*b,C+9.1*b,[1.6*b,2.8*b,.4],3800970);x.put("glow",_.plane,w,g+22*b,C-9.3*b,[5*b,14*b,1],1687664,Math.PI),x.put("add",_.sph,w,g+37*b,C,6*b,3800970)};J(9,50,260,(w,g)=>G(w,M+c(-25,25),g,c(1,1.8)));const z=[];K(16,8,50,6,(w,g,C)=>{kt(x,w,g-6,C,7,3813440),x.put("solid",_.cyl,w,g-6,C,[3,26,3],3814976);for(let b=0;b<6;b++){const F=b/6*Math.PI*2;x.put("solid",_.box,w+Math.cos(F)*2.8,g+20,C+Math.sin(F)*2.8,[1.3,1.6,1.3],4867666,F)}x.put("glow",_.plane,w+3.05,g+10,C,[2.4,8,1],1687664,Math.PI/2),x.put("glow",_.plane,w-3.05,g+10,C,[2.4,8,1],1687664,-Math.PI/2),z.push([w,g+20.5,C])});const H=r+34;let R=null;for(let w=0;w<=a;w+=12){const g=w%a,C=n.pos[g],b=n.right[g],F=new U(C.x+b.x*H,C.y-6,C.z+b.z*H);if(k(F.x,F.z)<r+24){R=null;continue}if(R&&R.distanceTo(F)<30){x.beam("solid",_.cylC,R,F,2.2,4867152),x.put("solid",_.box,F.x,F.y-30,F.z,[4,30,4],4078150);const B=R.clone().add(F).multiplyScalar(.5),$=R.distanceTo(F);x.put("solid",_.half,B.x,F.y-($*.5-2),B.z,[$*.5-2,$*.5-2,14],4867152,Math.atan2(-(F.z-R.z),F.x-R.x))}R=F}ot(32,(w,g,C,b,F,B)=>{x.put("solid",_.box,w,g,C,[1.8,3.6,1.8],4538446,B),x.put("solid",_.box,w,g+3.6,C,[2.3,.6,2.3],5919846,B),x.put("solid",_.cylT,w,g+4.2,C,[.6,.6,.6],2763306),z.push([w,g+4.8,C]),Z(w,g+2.2,C,1.15,2.4,"rampart pillar",b,F*(r+2))}),W(w=>{for(const[g,C,b]of z)w.put("glow",_.cone,g-u,C,b-d,[.7,1.8,.7],3800970),w.put("add",_.sph,g-u,C+.9,b-d,1.6,1687664)},(w,g)=>{w.scale.y=1+Math.sin(g*13)*.004,w.children.forEach(C=>{const b=C.material;b.blending===ue&&(b.opacity=.45+Math.sin(g*11)*.12+Math.sin(g*17)*.08)})},[u,0,d]);break}case"graveyard":{const G=u+Math.cos(-1.2)*(m+700),z=d+Math.sin(-1.2)*(m+700);xt(G,M+180,z,150,16754768,16742944),St(16,180,400,A-4,[662040,1057310],null,60,140);const H=(w,g,C,b)=>{let F=new U(w,g,C);const B=c(0,6);for(let $=0;$<3;$++){const at=F.clone().add(new U(Math.cos(B+$)*1.5,b/3,Math.sin(B+$)*1.5));x.beam("solid",_.cylC,F,at,.9-$*.22,2761760),F=at}for(let $=0;$<6;$++){const at=new U(w,g+b*c(.45,.95),C),D=at.clone().add(new U(c(-7,7),c(1,5),c(-7,7)));x.beam("solid",_.cylC,at,D,.28,2761760);const E=D.clone().add(new U(c(-3,3),c(.5,3),c(-3,3)));x.beam("solid",_.cylC,D,E,.12,2761760)}};K(44,5,60,7,(w,g,C)=>H(w,g,C,c(12,22)));const R=(w,g,C,b,F,B,$=1)=>{w.put("solid",_.box,g,C,b,[1.5*$,1.8*$,.4*$],5924452,F,0,c(-.18,.18)),w.put("solid",_.cylC,g,C+1.8*$,b,[.75*$,.4*$,.75*$],5924452,F,Math.PI/2),B&&w.put("glow",_.box,g+Math.sin(F)*.21*$,C+.7*$,b+Math.cos(F)*.21*$,[.8*$,.25*$,.02],6160336,F)};K(90,3,45,2,(w,g,C,b)=>R(x,w,g,C,Math.atan2(n.tan[b].x,n.tan[b].z)+Math.PI/2+c(-.3,.3),h()<.35,c(1,1.6))),K(8,8,45,8,(w,g,C)=>{const b=c(0,6);x.put("solid",_.box,w,g,C,[10,9,12],4870736,b),x.put("solid",_.cone4,w,g+9,C,[8.5,5,8.5],3818048,b+Math.PI/4),x.put("glow",_.box,w+Math.sin(b)*6.05,g,C+Math.cos(b)*6.05,[3,5,.1],6160336,b);for(const F of[-1,1])x.put("solid",_.cyl,w+Math.sin(b)*6.6+Math.cos(b)*F*3.8,g,C+Math.cos(b)*6.6-Math.sin(b)*F*3.8,[.6,9,.6],6976112);x.put("add",_.sph,w,g+3,C,7,2787952)}),K(4,10,40,8,(w,g,C,b)=>{const F=Math.atan2(n.tan[b].x,n.tan[b].z);for(const B of[-1,1])x.put("solid",_.box,w+Math.cos(F)*B*5,g,C-Math.sin(F)*B*5,[1.8,7,1.8],4870736,F);for(let B=-4;B<=4;B++)x.put("shiny",_.box,w+Math.cos(F)*B*.95,g,C-Math.sin(F)*B*.95,[.18,6-Math.abs(B)*.15,.18],1710626,F),x.put("shiny",_.cone4,w+Math.cos(F)*B*.95,g+6-Math.abs(B)*.15,C-Math.sin(F)*B*.95,[.3,.6,.3],1710626,F);x.put("shiny",_.half,w,g+5.6,C,[4.3,2.4,2],1710626,F),x.put("glow",_.sph,w,g+8,C,.6,10944256)});for(let w=0;w<3;w++)W(g=>{K(10,2,30,1,(C,b,F,B)=>{const $=Math.max(b,n.pos[B].y)+c(5,14);g.put("glow",_.sph,C,$,F,.7,[6160336,10944256,12648430][w]),g.put("add",_.sph,C,$,F,2.4,2817968),g.put("add",_.cone,C,$-3.4,F,[1.2,3,1.2],1739376,0,Math.PI)})},(g,C)=>{g.position.y=Math.sin(C*1.3+w*2.1)*1.6},[0,0,0]);ot(30,(w,g,C,b,F,B,$)=>{$%2?(R(x,w,g,C,B,$%4===1,1.25),Z(w,g+1.3,C,.95,1.4,"tombstone",b,F*(r+2))):(x.put("solid",_.box,w,g,C,[1.1,4,1.1],3818048,B),x.put("glow",_.sph,w,g+4.5,C,.55,6160336),x.put("add",_.sph,w,g+4.5,C,1.4,6160336),Z(w,g+2,C,.8,2.2,"gate post",b,F*(r+2)))});break}case"desert":{const G=[11554858,13135930,10108966,14191178],z=(w,g,C,b)=>{const F=c(0,3);let B=A-2;for(let $=0;$<4;$++){const at=b/4,D=C*(1-$*.05);x.put("solid",_.cyl6,w,B,g,[D,at,D*c(.6,.9)],G[$],F),B+=at}};J(26,70,330,(w,g)=>{h()<.7?z(w,g,c(40,100),c(40,90)):z(w,g,c(12,22),c(70,120))}),K(10,20,80,26,(w,g,C)=>z(w,C,c(14,26),c(18,40)));for(const[w,g,C]of[[.6,520,1],[.9,640,1.3],[.4,700,.8]]){const b=u+Math.cos(w)*(m+g),F=d+Math.sin(w)*(m+g);x.put("solid",_.cone4,b,A-1,F,[130*C,140*C,130*C],14198888,.785),x.put("glow",_.sph,b,A+140*C,F,5*C,16769120),x.put("add",_.sph,b,A+140*C,F,18*C,16757818)}K(6,14,60,18,(w,g,C)=>{const b=c(12,18),F=c(0,3),B=new _e(b,3.4,7,18,Math.PI);x.put("solid",B,w,g+2,C,1,12081712,F),B.dispose();for(const $ of[-1,1])x.put("solid",_.box,w+Math.cos(F)*$*b,g,C-Math.sin(F)*$*b,[8,4,7],10504744,F)}),K(30,6,70,22,(w,g,C)=>x.put("solid",_.dome,w,g-.5,C,[c(18,34),c(4,9),c(10,20)],[14196832,14725232,13144144][Math.floor(h()*3)],c(0,3)));const H=s.cactusCols??[3800852],R=(w,g,C,b,F,B)=>{x.put("glow",_.cyl,w,g,C,[.62,b,.62],B,F),x.put("glow",_.dome,w,g+b,C,.62,B);for(const $ of[-1,1]){const at=b*c(.35,.6),D=Math.cos(F)*$,E=-Math.sin(F)*$;x.beam("glow",_.cylC,new U(w,g+at,C),new U(w+D*1.8,g+at,C+E*1.8),.4,B),x.put("glow",_.cyl,w+D*1.8,g+at,C+E*1.8,[.4,b*.35,.4],B)}};K(50,4,60,3,(w,g,C,b,F)=>{const B=H[F%H.length];R(w,g,C,c(4,8),c(0,3),B),F%3===0&&R(w+3,g,C+2,c(3,5),c(0,3),H[(F+1)%H.length])}),ot(36,(w,g,C,b,F,B,$)=>{const at=c(4,6.5);R(w,g,C,at,B,H[$%H.length]),Z(w,g+at/2,C,.8,at/2,"saguaro",b,F*(r+2))});break}case"nexus":{W(z=>{for(const[H,R,w]of[[720,61695,1.2],[880,16722902,1.5],[1050,3800852,1.05]]){z.put("skyAdd",_.tor,0,0,0,[H,H,H*.06],R,0,w);for(let g=0;g<40;g++){const C=g/40*Math.PI*2,b=new U(Math.cos(C)*H,Math.sin(C)*H,0).applyEuler(new Ze(w,0,0));z.put("sky",_.boxC,b.x,b.y,b.z,[H*.03,H*.03,H*.012],2105408,0,w,C)}}},(z,H)=>{z.rotation.y=H*.04},[u,M,d]),J(14,300,700,(z,H,R,w)=>x.put("skyAdd",_.cone,z,M-200,H,[c(30,60),c(300,520),c(30,60)],w%2?16722902:61695));const G=(z,H,R,w,g)=>{const C=c(0,3);x.put("shiny",_.box,z,H,R,[8,w,8],789532,C);for(const[b,F]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const B=(Math.cos(C)*b+Math.sin(C)*F)*4.05,$=(-Math.sin(C)*b+Math.cos(C)*F)*4.05;x.put("glow",_.box,z+B,H,R+$,[.35,w,.35],[61695,16722902,3800852][g%3],C)}};J(20,40,260,(z,H,R,w)=>G(z,M-c(20,80),H,c(70,160),w)),K(14,10,60,6,(z,H,R,w,g)=>G(z,H-c(10,30),R,c(40,80),g)),K(6,14,50,20,(z,H,R,w,g)=>{const C=Math.atan2(n.tan[w].x,n.tan[w].z),b=[61695,16722902,3800852][g%3],F=H+12;W(B=>{B.put("glow",_.tor,0,0,0,16,b),B.put("add",_.disc,0,0,0,15,b);for(let $=0;$<8;$++){const at=$/8*Math.PI*2;B.put("shiny",_.boxC,Math.cos(at)*17,Math.sin(at)*17,0,[2.4,2.4,3],2105408,0,0,at)}},(B,$)=>{B.rotation.z=$*(.6+g*.1)},[z,F,R]).rotation.y=C}),ot(36,(z,H,R,w,g,C,b)=>{const F=[61695,16722902,3800852][b%3];x.put("shiny",_.cyl,z,H,R,[.6,6,.6],1381674);for(let B=0;B<3;B++)x.put("glow",_.tor,z,H+1.6+B*1.6,R,.85,F,0,Math.PI/2);x.put("glow",_.sph,z,H+6.6,R,.75,F),x.put("add",_.sph,z,H+6.6,R,2,F),Z(z,H+3.2,R,.85,3.3,"energy pylon",w,g*(r+2))});break}}x.flush(t,S);for(const G of T)G.dispose();return{cx:u,cz:d,R:m}}const Ce=1400;class xh{constructor(t){this.pos=[],this.tan=[],this.right=[],this.up=[],this.theta=[],this.curv=[],this.group=new Ae,this.itemBoxes=[],this.boostPads=[],this.animTex=[],this.floaters=[],this.arches=[],this.colliders=[],this.anims=[],this.textures=[],this.minY=0,this.pillarMat=null,this.scene=null,this._o={pos:new U,tan:new U,right:new U,up:new U,k:0,theta:0},this.def=t,this.theme=t.theme,this.halfW=t.halfW;const e=t.cp.map(([o,a,l])=>new U(o*t.scale,l*t.yScale+t.yOffset,a*t.scale));this.curve=new dh(e,!0,"centripetal");const i=this.curve.getSpacedPoints(Ce);this.length=this.curve.getLength(),this.ds=this.length/Ce;const s=new U(0,1,0);for(let o=0;o<Ce;o++)this.pos.push(i[o].clone());for(let o=0;o<Ce;o++){const a=this.pos[(o+1)%Ce].clone().sub(this.pos[(o-1+Ce)%Ce]).normalize();this.tan.push(a);const l=new U().crossVectors(a,s).normalize();this.right.push(l),this.up.push(new U().crossVectors(l,a).normalize())}let r=0;for(let o=0;o<Ce;o++){let a=Math.atan2(this.tan[o].x,-this.tan[o].z);if(o>0){for(;a-r>Math.PI;)a-=Math.PI*2;for(;a-r<-Math.PI;)a+=Math.PI*2}this.theta.push(a),r=a}for(let o=0;o<Ce;o++){let a=this.theta[(o+2)%Ce]-this.theta[(o-2+Ce)%Ce];for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;this.curv.push(a/(4*this.ds))}this.minY=Math.min(...this.pos.map(o=>o.y))}wrap(t){return(t%this.length+this.length)%this.length}delta(t,e){let i=this.wrap(e)-this.wrap(t);return i>this.length/2&&(i-=this.length),i<-this.length/2&&(i+=this.length),i}sample(t,e={pos:new U,tan:new U,right:new U,up:new U,k:0,theta:0}){const i=this.wrap(t)/this.ds,s=Math.floor(i)%Ce,r=(s+1)%Ce,o=i-Math.floor(i);return e.pos.lerpVectors(this.pos[s],this.pos[r],o),e.tan.lerpVectors(this.tan[s],this.tan[r],o).normalize(),e.right.lerpVectors(this.right[s],this.right[r],o).normalize(),e.up.lerpVectors(this.up[s],this.up[r],o).normalize(),e.k=this.curv[s]*(1-o)+this.curv[r]*o,e.theta=this.theta[s],e}point(t,e,i=0,s=new U){const r=this.sample(t,this._o);return s.copy(r.pos).addScaledVector(r.right,e).addScaledVector(r.up,i)}curvatureAt(t){return this.curv[Math.floor(this.wrap(t)/this.ds)%Ce]}ribbon(t,e,i){const s=i.i0??0,r=i.i1??Ce,o=i.lift??0,a=i.vScale??20,l=r-s+1,h=new Float32Array(l*6),c=new Float32Array(l*4),u=i.color?new Float32Array(l*6):null,d=[],f=new U;for(let M=0;M<l;M++){const m=(s+M)%Ce,p=this.pos[m],A=this.right[m],T=this.up[m];for(let y=0;y<2;y++){i.vertical!==void 0?f.copy(p).addScaledVector(A,t).addScaledVector(T,o+(y?i.vertical:0)):f.copy(p).addScaledVector(A,y?e:t).addScaledVector(T,o);const P=M*2+y;if(h.set([f.x,f.y,f.z],P*3),c.set([y,M*this.ds/a],P*2),u&&i.color){const _=i.color(m,y);u.set([_.r,_.g,_.b],P*3)}}if(M<l-1){const y=M*2,P=y+1,_=y+2,O=y+3;d.push(y,P,_,P,O,_)}}const v=new Be;return v.setAttribute("position",new Oe(h,3)),v.setAttribute("uv",new Oe(c,2)),u&&v.setAttribute("color",new Oe(u,3)),v.setIndex(d),v.computeVertexNormals(),v}tex(t,e=!0){const i=new $i(t);return e&&(i.colorSpace=Xe),this.textures.push(i),i}build(t,e){this.scene=t;const i=this.theme,s=this.halfW,r=this.group;t.add(r);const o=i.sky;this.skyMat=Cf(o),this.sky=new ft(new me(1400,48,24),this.skyMat),this.sky.renderOrder=-10,t.add(this.sky),this.roadTex=this.tex(T_(i)),this.roadTex.wrapS=this.roadTex.wrapT=_n,this.roadTex.anisotropy=e,i.road.rainbow&&(this.roadTex.userData.speed=.25,this.animTex.push(this.roadTex)),r.add(new ft(this.ribbon(-s,s,{lift:.02,vScale:24}),new Se({map:this.roadTex,roughness:.55,metalness:.2,emissive:i.road.rainbow?16777215:2228275,emissiveMap:i.road.rainbow?this.roadTex:null,emissiveIntensity:i.road.rainbow?.55:.4}))),r.add(new ft(this.ribbon(-s-2.2,s+2.2,{lift:-.6}),new Ft({color:i.road.rainbow?2756688:1703984,side:pe})));const a=i.curbs.map(f=>new Ct(f)),l=f=>a[Math.floor(f/6)%a.length];this.curbMat=new Ft({vertexColors:!0}),r.add(new ft(this.ribbon(s,s+2.2,{lift:.12,color:l}),this.curbMat)),r.add(new ft(this.ribbon(-s-2.2,-s,{lift:.12,color:l}),this.curbMat));const h=this.tex(A_(i),!1);h.wrapS=h.wrapT=_n,this.animTex.push(h);const c=new Ft({map:h,transparent:!0,opacity:.75,side:pe,blending:ue,depthWrite:!1});for(const f of[-1,1]){const v=this.ribbon(f*(s+2.3),0,{vertical:1.6,lift:.1,vScale:12}),M=v.getAttribute("uv");for(let m=0;m<M.count;m++){const p=M.getX(m),A=M.getY(m);M.setXY(m,A,p)}r.add(new ft(v,c)),r.add(new ft(this.ribbon(f*(s+2.3),0,{vertical:.18,lift:1.62}),new Ft({color:f>0?i.rails[1]:i.rails[0]})))}const u=this.tex(R_());u.magFilter=Tn,r.add(new ft(this.ribbon(-s,s,{i0:Ce-3,i1:Ce+2,lift:.06,vScale:6*this.ds}),new Ft({map:u,polygonOffset:!0,polygonOffsetFactor:-2})));const d=this.minY-8;if(i.supports){const f=new ge(.9,1.3,1,8);f.translate(0,.5,0),this.pillarMat=new Ft({color:8006399,transparent:!0,opacity:.55,blending:ue,depthWrite:!1});const v=Math.floor(Ce/28)*2,M=new In(f,this.pillarMat,v),m=new de;let p=0;for(let A=0;A<Ce&&p<v;A+=28)for(const T of[-1,1]){const y=this.pos[A].clone().addScaledVector(this.right[A],T*(s+1)),P=y.y-d-.6;m.compose(new U(y.x,d,y.z),new Wn,new U(1,Math.max(.1,P),1)),M.setMatrixAt(p++,m)}M.count=p,r.add(M)}if(i.ground.kind!=="none"){const f=this.tex(L_(i));f.wrapS=f.wrapT=_n,f.repeat.set(26,26),f.anisotropy=e,f.userData.speed=i.groundSpeed??(i.ground.kind==="grid"?.6:.15),this.animTex.push(f);const v=new ft(new Ie(2600,2600),new Se({map:f,roughness:.9,emissive:16777215,emissiveMap:f,emissiveIntensity:i.ground.kind==="jungle"||i.ground.kind==="blobs"?.5:.35}));v.rotation.x=-Math.PI/2,v.position.set(this.pos.reduce((M,m)=>M+m.x,0)/Ce,d,this.pos.reduce((M,m)=>M+m.z,0)/Ce),r.add(v)}this.buildGantry(r),this.buildPads(r),this.buildItemBoxes(r),i.arches&&this.buildArches(r),this.buildScenery(r,d),b_(this,r,d,this.theme.arches&&this.theme.archStyle!=="ring"?this.arches.map((f,v)=>(v+.5)/this.arches.length*this.length):[])}dispose(){var s,r;const t=new Set,e=new Set,i=o=>o.traverse(a=>{const l=a;l.geometry&&e.add(l.geometry),l.material&&(Array.isArray(l.material)?l.material:[l.material]).forEach(h=>t.add(h))});i(this.group),i(this.sky);for(const o of t){for(const a of["map","emissiveMap"]){const l=o[a];l&&l.dispose()}o.dispose()}for(const o of e)o.dispose();for(const o of this.textures)o.dispose();for(const o of this.group.children)o.isInstancedMesh&&o.dispose();(s=this.scene)==null||s.remove(this.group),(r=this.scene)==null||r.remove(this.sky),this.scene=null}buildGantry(t){const e=this.sample(0),i=new Ae,s=this.halfW,r=this.theme,o=new Se({color:2228275,emissive:r.rails[1],emissiveIntensity:.9,metalness:.6,roughness:.3}),a=new Ft({color:r.curbs[0]});for(const d of[-1,1]){const f=new ft(new zt(1.6,13,1.6),o);f.position.set(d*(s+2.3),6.5,0),i.add(f);const v=new ft(new _e(1.4,.18,6,16),a);v.rotation.x=Math.PI/2,v.position.set(d*(s+2.3),.3,0),i.add(v);const M=e.pos.clone().addScaledVector(e.right,d*(s+2.3));this.colliders.push({x:M.x,y:M.y+6.5,z:M.z,radius:1.05,halfHeight:6.5,s:0,d:d*(s+2.3),label:"start gantry post"})}const l=new Ft({map:this.tex(I_(this.def.name,this.def.accent))}),h=new ft(new zt((s+4.4)*2,4,1.2),[o,o,o,o,l,l]);h.position.y=12,i.add(h);const c=new ft(new zt((s+4.4)*2,.3,.3),new Ft({color:r.rails[0]}));c.position.y=14.2,i.add(c);const u=new ft(c.geometry,a);u.position.y=9.8,i.add(u),i.position.copy(e.pos),i.lookAt(e.pos.clone().add(new U(e.tan.x,0,e.tan.z))),t.add(i)}buildPads(t){const e=this.tex(P_());e.wrapS=e.wrapT=_n,this.animTex.push(e);const i=new Ft({map:e,transparent:!0,blending:ue,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});for(const[s,r]of this.def.pads){const o=s*this.length,a=9,l=2.8,h=Math.floor(o/this.ds);t.add(new ft(this.ribbon(r-l,r+l,{i0:h,i1:h+Math.ceil(a/this.ds),lift:.08,vScale:a}),i)),this.boostPads.push({s:o,d:r,len:a,halfW:l})}}buildItemBoxes(t){const e=this.tex(D_()),i=new Se({map:e,emissive:16777215,emissiveMap:e,emissiveIntensity:.8,transparent:!0,opacity:.88,metalness:.3,roughness:.2}),s=new zt(2.2,2.2,2.2),r=new Lr(.8,0),o=new Ft({color:16766720,transparent:!0,opacity:.35,blending:ue,depthWrite:!1}),a=this.halfW>=13?[-9,-3,3,9]:[-7.5,-2.5,2.5,7.5];for(const l of this.def.items){const h=l*this.length;for(const c of a){const u=new ft(s,i);u.add(new ft(r,o)),this.point(h,c,2,u.position),t.add(u),this.itemBoxes.push({mesh:u,s:h,d:c,respawn:0})}}}buildArches(t){const e=this.theme.archCols??[16722902,61695,9055231,16751858],i=this.theme.archStyle==="ring",s=this.halfW+2.1,r=i?new _e(this.halfW+6,.5,8,56):new _e(s,.35,8,40,Math.PI),o=new ge(.75,1.05,2.6,10);o.translate(0,1.3,0);const a=new Se({color:2364984,emissive:e[0],emissiveIntensity:.35,metalness:.6,roughness:.35}),l=18;for(let h=0;h<l;h++){const c=(h+.5)/l*this.length,u=this.sample(c),d=new ft(r,new Ft({color:e[h%e.length],transparent:!0,opacity:.9,blending:ue,depthWrite:!1}));if(d.position.copy(u.pos),i&&d.position.addScaledVector(u.up,4),d.lookAt(d.position.clone().add(i?u.tan:new U(u.tan.x,0,u.tan.z))),t.add(d),this.arches.push(d),!i)for(const f of[-1,1]){const v=u.pos.clone().addScaledVector(u.right,f*s),M=new ft(o,a);M.position.copy(v),t.add(M),this.colliders.push({x:v.x,y:v.y+1.3,z:v.z,radius:1.05,halfHeight:1.6,s:c,d:f*s,label:"arch leg"})}}}clearance(t,e){let i=1e18;for(let s=0;s<Ce;s+=2){const r=this.pos[s],o=(r.x-t)*(r.x-t)+(r.z-e)*(r.z-e);o<i&&(i=o)}return Math.sqrt(i)}nearTrack(t,e,i){for(let s=0;s<Ce;s+=3){const r=this.pos[s],o=r.x-t,a=r.z-e;if(o*o+a*a<i*i)return!0}return!1}buildScenery(t,e){var L;const i=this.theme,s=i.scenery,r=this.halfW,o=E_(1337+this.def.id.length*97),a=["palms","shrooms","pillars","leaves","ferns","crystals","dabs","towers","orbs","cacti"].map(S=>[S,s[S]??0]).filter(S=>S[1]>0),l=a.reduce((S,x)=>S+x[1],0),h={palms:[],shrooms:[],pillars:[],leaves:[],ferns:[],crystals:[],dabs:[],towers:[],orbs:[],cacti:[]},c=new Map,u=i.ground.kind==="none",d=(s.towers??0)>0&&i.towerGround;for(let S=0;S<Ce;S+=s.density)for(const x of[-1,1]){const W=r+(s.dabs>0?16:7)+o()*45+(d?o()*30:0),k=this.pos[S].clone().addScaledVector(this.right[S],x*W);if(this.nearTrack(k.x,k.z,r+5))continue;let Z=o()*l,J=a[0][0];for(const[et,vt]of a)if(Z-=vt,Z<=0){J=et;break}const K=this.clearance(k.x,k.z)-r-3,ot=J==="shrooms"?2.6*i.shroomScale:J==="palms"?6.5:J==="crystals"?6:J==="towers"?(((L=i.towerSize)==null?void 0:L[0])??10)*.8:J==="cacti"?2.5:J==="pillars"?2:J==="orbs"?1.5:J==="leaves"||J==="dabs"?4:0;K<ot||(c.set(k,K),J==="leaves"?k.y=this.pos[S].y+6+o()*10:J==="dabs"?k.y=this.pos[S].y+(o()-.5)*30:J==="orbs"?k.y=this.pos[S].y+2+o()*8:J==="towers"&&(i.towerGround||!u)?k.y=e:k.y=u?this.pos[S].y-4:e,h[J].push(k))}const f=new de,v=new Wn,M=new U,m=new Ct,p=h.palms,A=h.shrooms,T=h.pillars;if(p.length){const S=new ge(.35,.7,1,6,4);S.translate(0,.5,0);const x=new In(S,new Se({color:5909114,emissive:2752576,roughness:.8}),p.length),W=[];for(let Z=0;Z<7;Z++){const J=new fn(.9,6,4,1);J.scale(1,1,.25),J.translate(0,3,0),J.rotateX(Math.PI/2-.5),J.rotateY(Z/7*Math.PI*2),W.push(J)}const k=new In(za(W),new Ft({color:16777215}),p.length);W.forEach(Z=>Z.dispose()),p.forEach((Z,J)=>{const K=10+o()*10;v.setFromEuler(new Ze((o()-.5)*.2,0,(o()-.5)*.2)),f.compose(Z,v,M.set(1,K,1)),x.setMatrixAt(J,f);const ot=new U(0,K,0).applyQuaternion(v).add(Z);v.setFromEuler(new Ze(0,o()*6,0)),f.compose(ot,v,M.set(1,1,1)),k.setMatrixAt(J,f),k.setColorAt(J,m.set(i.palmCols[J%i.palmCols.length]))}),t.add(x,k)}if(A.length){const S=new ge(.5,.8,1,8);S.translate(0,.5,0);const x=new me(1,14,8,0,Math.PI*2,0,Math.PI/2),W=new In(S,new Se({color:16773328,emissive:4469538}),A.length),k=new In(x,new Ft({color:16777215}),A.length);A.forEach((Z,J)=>{const K=Math.min((1+o()*2.6)*i.shroomScale,(c.get(Z)??99)/2.6),ot=3*K;f.compose(Z,v.identity(),M.set(K*.8,ot,K*.8)),W.setMatrixAt(J,f),f.compose(Z.clone().setY(Z.y+ot*.95),v.identity(),M.set(K*2.6,K*1.8,K*2.6)),k.setMatrixAt(J,f),k.setColorAt(J,m.set(i.capCols[J%i.capCols.length]))}),t.add(W,k)}if(T.length){const S=new ge(.8,.8,1,10,1,!0);S.translate(0,.5,0);const x=new In(S,new Ft({color:16777215,transparent:!0,opacity:.45,blending:ue,depthWrite:!1,side:pe}),T.length);T.forEach((W,k)=>{f.compose(W,v.identity(),M.set(1+o(),60+o()*80,1+o())),x.setMatrixAt(k,f),x.setColorAt(k,m.set(i.pillarCols[k%i.pillarCols.length]))}),t.add(x)}if(h.crystals.length){const S=new Ja(1,0),x=i.crystalCol??1703820,W=i.crystalEmissive??new Ct(x).multiplyScalar(.45).getHex(),k=new In(S,new Se({color:x,emissive:W,emissiveIntensity:.9,metalness:.3,roughness:.1,transparent:!0,opacity:.85}),h.crystals.length*3);let Z=0;h.crystals.forEach(J=>{for(let K=0;K<3;K++){const ot=8+o()*16;v.setFromEuler(new Ze((o()-.5)*.5,o()*3,(o()-.5)*.5)),f.compose(J.clone().add(new U((o()-.5)*6,ot*.4,(o()-.5)*6)),v,M.set(1.6+o()*1.5,ot,1.6+o()*1.5)),k.setMatrixAt(Z++,f)}}),t.add(k)}if(h.dabs.length){const S=new Lr(1,0),x=new In(S,new Se({color:16756768,emissive:16746496,emissiveIntensity:.9,metalness:.5,roughness:.05,transparent:!0,opacity:.9}),h.dabs.length);h.dabs.forEach((W,k)=>{const Z=1.2+o()*2.6;v.setFromEuler(new Ze(o()*3,o()*3,o()*3)),f.compose(W,v,M.set(Z,Z*(1+o()),Z)),x.setMatrixAt(k,f)}),x.userData.spin=!0,t.add(x),this.floaters.push(x)}if(h.towers.length){const S=new zt(1,1,1);S.translate(0,.5,0);const x=this.tex(C_(i.towerTex??"plain"));x.wrapS=x.wrapT=_n;const W=new In(S,new Ft({map:x,color:16777215}),h.towers.length),[k,Z,J,K]=i.towerSize??[10,20,30,80],ot=i.towerCols??[8947848];if(h.towers.forEach((et,vt)=>{const yt=Math.min(k+o()*(Z-k),(c.get(et)??99)/.8),At=J+o()*(K-J);v.setFromEuler(new Ze(0,o()*3,0)),f.compose(et,v,M.set(yt,At,yt*(.7+o()*.6))),W.setMatrixAt(vt,f),W.setColorAt(vt,m.set(ot[vt%ot.length]))}),t.add(W),i.towerTex==="stone"){const et=new me(1,8,6),vt=new In(et,new Ft({color:16777215}),h.towers.length),yt=i.orbCols??[16751136],At=new U;h.towers.forEach((Xt,ee)=>{W.getMatrixAt(ee,f),f.decompose(At,v,M),f.compose(At.clone().setY(At.y+M.y+.8),v.identity(),new U(.9,1.3,.9)),vt.setMatrixAt(ee,f),vt.setColorAt(ee,m.set(yt[ee%yt.length]))}),t.add(vt)}}if(h.orbs.length){const S=new me(1,12,8),x=i.orbCols??[16777215],W=new In(S,new Ft({color:16777215,transparent:!0,opacity:.85,blending:ue,depthWrite:!1}),h.orbs.length);h.orbs.forEach((k,Z)=>{const J=.6+o()*1.4;f.compose(k,v.identity(),M.set(J,J,J)),W.setMatrixAt(Z,f),W.setColorAt(Z,m.set(x[Z%x.length]))}),W.userData.bob=!0,W.userData.base=0,t.add(W),this.floaters.push(W)}if(h.cacti.length){const S=[],x=new ge(.8,.9,8,8);x.translate(0,4,0),S.push(x);const W=new ge(.55,.55,3.5,8);W.translate(2,5.5,0),S.push(W);const k=new ge(.55,.55,2.2,8);k.rotateZ(Math.PI/2),k.translate(1.1,4,0),S.push(k);const Z=new ge(.5,.5,3,8);Z.translate(-1.8,4.5,0),S.push(Z);const J=new ge(.5,.5,1.8,8);J.rotateZ(Math.PI/2),J.translate(-.9,3.2,0),S.push(J);const K=za(S);S.forEach(vt=>vt.dispose());const ot=new In(K,new Ft({color:16777215}),h.cacti.length),et=i.cactusCols??[3800852];h.cacti.forEach((vt,yt)=>{const At=.8+o()*1.2;v.setFromEuler(new Ze(0,o()*6,0)),f.compose(vt,v,M.set(At,At,At)),ot.setMatrixAt(yt,f),ot.setColorAt(yt,m.set(et[yt%et.length]))}),t.add(ot)}const y=this.tex(Rf()),P=new Ft({map:y,transparent:!0,side:pe,alphaTest:.1,depthWrite:!1,blending:ue});i.ground.kind==="jungle"&&P.color.set(10158016);const _=new Ie(7,7);for(const S of h.leaves){const x=new ft(_,P);x.position.copy(S),x.userData.base=S.y,x.userData.ph=o()*6,t.add(x),this.floaters.push(x)}if(h.ferns.length){const S=new Ie(14,14);S.translate(0,6.5,0);const x=new Ft({map:y,transparent:!0,side:pe,alphaTest:.15,depthWrite:!1,blending:ue,color:2062912});for(const W of h.ferns)for(let k=0;k<2;k++){const Z=new ft(S,x);Z.position.copy(W),Z.rotation.y=o()*Math.PI+k*1.57,Z.scale.setScalar(Math.min(.8+o()*1.2,(c.get(W)??99)/7)),t.add(Z)}}const O=this.pos.reduce((S,x)=>S+x.x,0)/Ce,V=this.pos.reduce((S,x)=>S+x.z,0)/Ce;for(let S=0;S<10;S++){const x=S/10*Math.PI*2,W=new ft(new Ie(60,60),P);W.position.set(Math.cos(x)*700+O,this.minY+80+o()*120,Math.sin(x)*700+V),W.lookAt(O,this.minY+60,V),W.userData.base=W.position.y,W.userData.ph=S,W.userData.big=!0,t.add(W),this.floaters.push(W)}}update(t,e){this.skyMat.uniforms.uTime.value=t;for(const i of this.anims)i(t);for(const i of this.animTex)i.offset.y-=e*(i.userData.speed??1.2);for(const i of this.floaters){if(i.userData.spin){i.rotation.y=t*.05;continue}if(i.userData.bob){i.position.y=Math.sin(t*1.2)*1.2;continue}if(i.userData.big){i.position.y=i.userData.base+Math.sin(t*.3+i.userData.ph)*10;continue}i.rotation.y=t*1.2+i.userData.ph,i.position.y=i.userData.base+Math.sin(t*1.5+i.userData.ph)*1.5}for(const i of this.itemBoxes)i.respawn>0?(i.respawn-=e,i.mesh.visible=!1,i.respawn<=0&&(i.mesh.visible=!0,i.mesh.scale.setScalar(.01))):(i.mesh.visible=!0,i.mesh.scale.lerp(new U(1,1,1),Math.min(1,e*6))),i.mesh.rotation.y+=e*1.6,i.mesh.rotation.x=Math.sin(t*1.3+i.d)*.4;if(this.pillarMat&&this.pillarMat.color.setHSL(t*.08%1,1,.5),this.theme.curbPulse==="gold"){const i=.65+Math.sin(t*4)*.35;this.curbMat.color.setRGB(i,i,i*.8)}else this.theme.curbPulse==="rainbow"&&this.curbMat.color.setHSL(t*.25%1,.6,.75);this.arches.forEach((i,s)=>{i.material.opacity=.55+.45*Math.sin(t*5-s*.6)})}}function Cf(n){const t=e=>new Ct(e);return new fi({side:Mn,depthWrite:!1,fog:!1,vertexShader:U_,fragmentShader:N_,uniforms:{uTime:{value:0},uBot:{value:t(n.bot)},uHor:{value:t(n.hor)},uTop:{value:t(n.top)},uN1:{value:t(n.n1)},uN2:{value:t(n.n2)},uN3:{value:t(n.n3)},uSun1:{value:t(n.sun1)},uSun2:{value:t(n.sun2)},uSunOn:{value:n.sunOn},uNebBelow:{value:n.nebBelow},uStars:{value:n.stars},uSunDir:{value:new U(...n.sunDir).normalize()}}})}function E_(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ii(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]}function T_(n){const[t,e]=Ii(256,512),i=n.road;if(e.fillStyle=i.base,e.fillRect(0,0,256,512),i.rainbow){const s=["#ff0040","#ff8800","#ffee00","#33ff33","#00ccff","#3355ff","#a033ff"],r=236/s.length;s.forEach((o,a)=>{e.fillStyle=o,e.globalAlpha=.85,e.fillRect(10+a*r,0,r,512)}),e.globalAlpha=1,e.fillStyle="rgba(255,255,255,0.35)";for(let o=0;o<512;o+=64)e.fillRect(0,o,256,6);return e.fillStyle="#fff",e.fillRect(0,0,8,512),e.fillRect(248,0,8,512),t}for(let s=0;s<2600;s++){const r=20+Math.random()*40;e.fillStyle="rgba("+r+","+r+","+r*1.2+",0.6)",e.fillRect(Math.random()*256,Math.random()*512,2,2)}e.strokeStyle=i.grid,e.lineWidth=2;for(let s=0;s<=512;s+=64)e.beginPath(),e.moveTo(0,s),e.lineTo(256,s),e.stroke();for(let s=0;s<=256;s+=64)e.beginPath(),e.moveTo(s,0),e.lineTo(s,512),e.stroke();return e.fillStyle=i.stripe,e.shadowColor=i.stripe,e.shadowBlur=12,e.fillRect(122,40,12,200),e.fillRect(122,296,12,200),e.fillStyle=i.edge,e.shadowColor=i.edge,e.fillRect(8,0,6,512),e.fillRect(242,0,6,512),t}function A_(n){const[t,e]=Ii(128,64),i=e.createLinearGradient(0,0,0,64);i.addColorStop(0,n.railGrad[0]),i.addColorStop(.5,n.railGrad[1]),i.addColorStop(1,n.railGrad[2]),e.fillStyle=i,e.fillRect(0,0,128,64),e.fillStyle="rgba(255,255,255,0.6)";for(let s=0;s<128;s+=32)e.fillRect(s,0,4,64);return t}function C_(n){const[t,e]=Ii(64,128);if(n==="windows"){e.fillStyle="#101018",e.fillRect(0,0,64,128);for(let i=4;i<128;i+=8)for(let s=4;s<64;s+=10)e.fillStyle=Math.random()<.55?"#ffffff":"#24243a",e.fillRect(s,i,6,4)}else if(n==="stone"){e.fillStyle="#909090",e.fillRect(0,0,64,128),e.strokeStyle="#505050",e.lineWidth=2;for(let i=0;i<128;i+=12){e.beginPath(),e.moveTo(0,i),e.lineTo(64,i),e.stroke();for(let s=i/12%2?0:16;s<64;s+=32)e.beginPath(),e.moveTo(s,i),e.lineTo(s,i+12),e.stroke()}e.fillStyle="#ffcc55",e.fillRect(26,20,12,18),e.fillRect(26,70,12,18)}else{const i=e.createLinearGradient(0,0,0,128);i.addColorStop(0,"#ffffff"),i.addColorStop(1,"#bbbbbb"),e.fillStyle=i,e.fillRect(0,0,64,128),e.fillStyle="rgba(0,0,0,0.12)";for(let s=10;s<128;s+=18)e.fillRect(0,s,64,3)}return t}function R_(){const[n,t]=Ii(256,64);for(let e=0;e<4;e++)for(let i=0;i<16;i++)t.fillStyle=(i+e)%2?"#ffffff":"#111111",t.fillRect(i*16,e*16,16,16);return n}function P_(){const[n,t]=Ii(128,128);return t.fillStyle="rgba(0,240,255,0.25)",t.fillRect(0,0,128,128),t.lineWidth=16,t.lineCap="round",t.shadowBlur=16,t.strokeStyle="#ffe600",t.shadowColor="#ff8800",t.beginPath(),t.moveTo(20,100),t.lineTo(64,40),t.lineTo(108,100),t.stroke(),n}function L_(n){const[t,e]=Ii(256,256),i=n.ground.colors;if(n.ground.kind==="grid")return e.fillStyle=i[0],e.fillRect(0,0,256,256),e.shadowBlur=10,e.lineWidth=4,e.strokeStyle=i[1],e.shadowColor=i[1],e.strokeRect(2,2,252,252),e.lineWidth=2,e.strokeStyle=i[2],e.shadowColor=i[2],e.beginPath(),e.moveTo(128,0),e.lineTo(128,256),e.moveTo(0,128),e.lineTo(256,128),e.stroke(),t;for(let o=0;o<4;o++)for(let a=0;a<4;a++)e.fillStyle=i[(a+o*2)%i.length],e.fillRect(a*64,o*64,64,64);e.globalCompositeOperation="lighter";const s=n.ground.kind==="jungle"||n.ground.kind==="blobs",r=n.ground.hues??[140,50];for(let o=0;o<(s?26:10);o++){const a=Math.random()*256,l=Math.random()*256,h=s?6+Math.random()*22:20+Math.random()*60,c=e.createRadialGradient(a,l,0,a,l,h),u=s?r[Math.floor(Math.random()*r.length)]+Math.random()*20:Math.floor(Math.random()*360);c.addColorStop(0,"hsla("+u+",100%,55%,"+(s?.5:.35)+")"),c.addColorStop(1,"hsla("+u+",100%,50%,0)"),e.fillStyle=c,e.fillRect(0,0,256,256)}return e.globalCompositeOperation="source-over",s||(e.strokeStyle="rgba(255,43,214,0.55)",e.lineWidth=2,e.strokeRect(1,1,254,254)),t}function I_(n,t){const[e,i]=Ii(1024,160);i.fillStyle="#12001f",i.fillRect(0,0,1024,160);for(let s=0;s<1024;s+=32)i.fillStyle=s/32%2?"#fff":"#111",i.fillRect(s,0,32,12),i.fillStyle=s/32%2?"#111":"#fff",i.fillRect(s,148,32,12);return i.textAlign="center",i.textBaseline="middle",i.shadowBlur=20,i.font="900 70px Trebuchet MS, sans-serif",i.shadowColor=t,i.fillStyle="#ffffff",i.fillText("START ✦ FINISH",512,62),i.font="700 30px Trebuchet MS, sans-serif",i.fillStyle=t,i.fillText(n.toUpperCase(),512,118),e}function Rf(){const[n,t]=Ii(256,256);t.translate(128,150),t.shadowColor="#39ff14",t.shadowBlur=18,t.fillStyle="#39ff14";const e=(i,s,r)=>{t.save(),t.rotate(i),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(r,-s*.5,0,-s),t.quadraticCurveTo(-r,-s*.5,0,0),t.fill(),t.restore()};return e(0,120,22),e(.5,100,18),e(-.5,100,18),e(1,75,14),e(-1,75,14),e(1.45,50,10),e(-1.45,50,10),t.fillStyle="#1a8a00",t.fillRect(-3,0,6,40),n}function D_(){const[n,t]=Ii(128,128),e=t.createLinearGradient(0,0,128,128);return e.addColorStop(0,"#39ff14"),e.addColorStop(.5,"#00a060"),e.addColorStop(1,"#ffd700"),t.fillStyle=e,t.fillRect(0,0,128,128),t.strokeStyle="#ffd700",t.lineWidth=10,t.strokeRect(5,5,118,118),t.font="900 84px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#fff",t.shadowColor="#ff2bd6",t.shadowBlur=12,t.fillText("?",64,70),n}const U_="varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",N_=["uniform float uTime; uniform vec3 uBot; uniform vec3 uHor; uniform vec3 uTop; uniform vec3 uN1; uniform vec3 uN2; uniform vec3 uN3; uniform vec3 uSun1; uniform vec3 uSun2;","uniform float uSunOn; uniform float uNebBelow; uniform float uStars; uniform vec3 uSunDir; varying vec3 vDir;","float hash(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }","float noise(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);"," return mix(mix(mix(hash(i+vec3(0,0,0)),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),","  mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }","float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }","void main(){ vec3 d = normalize(vDir); float y = d.y;"," vec3 col = mix(uHor, uTop, smoothstep(0.0,0.6,y)); col = mix(col, uBot, smoothstep(0.0,-0.3,y));"," float t = uTime*0.03; float n = fbm(d*3.0 + vec3(t, t*0.7, -t)); float n2 = fbm(d*5.0 - vec3(t*1.3, 0.0, t));"," vec3 neb = mix(uN1, uN2, n2); neb = mix(neb, uN3, smoothstep(0.55,0.8,n));"," float nm = mix(smoothstep(-0.05,0.25,y), 1.0, uNebBelow); col += neb * smoothstep(0.42,0.85,n) * 0.75 * nm;"," float sm = mix(smoothstep(0.05,0.3,y), 1.0, uNebBelow); float st = hash(floor(d*400.0)); col += vec3(1.0) * step(uStars, st) * (0.6+0.4*sin(uTime*3.0+st*50.0)) * sm;"," if (uSunOn > 0.5) { vec3 sd = uSunDir; float r = acos(clamp(dot(d, sd),-1.0,1.0));","  float disc = smoothstep(0.24,0.235,r); float bands = step(0.5, fract((d.y - sd.y)*60.0 + 0.5)); float cut = (d.y < sd.y) ? bands : 1.0;","  vec3 sunc = mix(uSun1, uSun2, smoothstep(-0.1,0.25,(d.y-sd.y)/0.24*0.5+0.5)); col = mix(col, sunc, disc*cut); col += uSun1 * exp(-r*5.0) * 0.5; }"," float hz = exp(-abs(y)*14.0); col += uHor*hz*0.5*(1.0-uNebBelow);"," gl_FragColor = vec4(col,1.0); }"].join(`
`),Qi=[{id:"cosmic",name:"Cosmic Kush Circuit",tag:"CLASSIC",vibe:"Balanced neon cosmos: hills, sweepers, a hairpin & a chicane",accent:"#39ff14",laps:3,halfW:12,scale:1.35,yScale:1.1,yOffset:0,cp:[[0,0,0],[0,-150,3],[30,-260,14],[110,-320,8],[200,-300,2],[250,-230,6],[240,-150,16],[205,-100,9],[240,-55,5],[205,-10,2],[220,50,0],[280,110,6],[330,150,10],[335,205,12],[285,225,10],[235,185,6],[180,160,2],[120,205,-3],[40,235,4],[-40,205,10],[-75,150,6],[-45,100,2],[0,60,0]],pads:[[.05,0],[.235,-5],[.33,5],[.5,0],[.62,-6],[.74,4],[.9,-4]],items:[.115,.37,.585,.81],theme:{sky:{bot:2031667,hor:9178483,top:524319,n1:59135,n2:16718553,n3:6749978,sun1:16721561,sun2:16773683,sunOn:1,nebBelow:0,stars:.997,sunDir:[.3,.12,-1]},fog:2754616,fogDensity:.0026,hemi:[16742399,2228394],exposure:1.15,road:{base:"#1a1426",grid:"rgba(160,60,255,0.18)",stripe:"#ff2bd6",edge:"#00f0ff"},curbs:[3800852,16722902,61695],curbPulse:"none",rails:[61695,16722902],railGrad:["rgba(255,43,214,0.9)","rgba(0,240,255,0.25)","rgba(57,255,20,0.8)"],ground:{kind:"checker",colors:["#3a0a5a","#0a3a4a","#1a4a0a","#4a0a3a"]},scenery:{palms:38,shrooms:34,pillars:14,leaves:14,ferns:0,crystals:0,dabs:0,density:9},shroomScale:1,palmCols:[3800852,61695,16722902,11992832],capCols:[16722902,16738816,61695,11544319,3800852,16770560],pillarCols:[61695,16722902,11992832,3800852],supports:!0}},{id:"haze",name:"Purple Haze Speedway",tag:"FAST",vibe:"Neon skyway: blazing straights, laser arches, high-speed sweepers",accent:"#c04bff",laps:3,halfW:14,scale:1.25,yScale:1.2,yOffset:4,cp:[[0,0,0],[0,-200,4],[0,-400,12],[50,-520,20],[180,-580,24],[310,-530,16],[370,-410,8],[380,-280,14],[350,-150,22],[365,-20,10],[340,120,4],[250,220,2],[120,250,8],[20,200,6],[-15,100,2]],pads:[[.03,0],[.12,-6],[.12,6],[.3,0],[.42,-5],[.52,5],[.62,0],[.75,-6],[.86,6],[.95,0]],items:[.09,.36,.57,.8],theme:{sky:{bot:1310763,hor:16722902,top:655411,n1:9055231,n2:61695,n3:16732128,sun1:16718476,sun2:16757504,sunOn:1,nebBelow:0,stars:.996,sunDir:[0,.08,-1]},fog:3803742,fogDensity:.0019,hemi:[13660415,12458],exposure:1.2,road:{base:"#140c22",grid:"rgba(255,43,214,0.22)",stripe:"#00f0ff",edge:"#ff2bd6"},curbs:[16722902,9055231,61695],curbPulse:"none",rails:[16722902,61695],railGrad:["rgba(0,240,255,0.95)","rgba(138,43,255,0.3)","rgba(255,43,214,0.85)"],ground:{kind:"grid",colors:["#12002a","#ff2bd6","#00f0ff"]},scenery:{palms:60,shrooms:6,pillars:22,leaves:12,ferns:0,crystals:0,dabs:0,density:8},shroomScale:1,palmCols:[16722902,61695,9055231,16751858],capCols:[16722902,9055231,61695],pillarCols:[16722902,61695,9055231,16777215],arches:!0,supports:!0}},{id:"jungle",name:"Emerald Jungle Drift",tag:"TECHNICAL",vibe:"Bioluminescent rainforest: S-curves, double hairpin, drift heaven",accent:"#19e68c",laps:3,halfW:12,scale:1.35,yScale:1.1,yOffset:0,cp:[[0,0,0],[0,-100,3],[-35,-165,7],[5,-225,11],[-30,-290,6],[10,-350,2],[70,-375,4],[115,-345,8],[105,-285,12],[90,-220,9],[120,-160,5],[175,-150,3],[215,-190,6],[210,-250,10],[250,-290,8],[300,-270,5],[305,-200,3],[280,-120,6],[300,-40,9],[260,30,5],[180,60,2],[100,40,6],[40,65,3],[0,60,0]],pads:[[.04,0],[.2,4],[.38,-4],[.55,0],[.72,5],[.88,-4]],items:[.11,.33,.6,.83],theme:{sky:{bot:6669,hor:2067002,top:5128,n1:1703820,n2:16765466,n3:65488,sun1:8453952,sun2:16773792,sunOn:0,nebBelow:0,stars:.998,sunDir:[.4,.3,-1]},fog:735772,fogDensity:.0052,hemi:[9109424,1716992],exposure:1.25,road:{base:"#10180f",grid:"rgba(40,255,140,0.14)",stripe:"#ffd21a",edge:"#19ff8c"},curbs:[16765466,1703820,16765466,690746],curbPulse:"gold",rails:[1703820,16765466],railGrad:["rgba(255,210,26,0.9)","rgba(25,255,140,0.25)","rgba(0,255,208,0.8)"],ground:{kind:"jungle",colors:["#06240f","#0b3a14","#123d0a","#0a2a1f"]},scenery:{palms:10,shrooms:34,pillars:0,leaves:10,ferns:34,crystals:18,dabs:0,density:6},shroomScale:2,palmCols:[1703820,11992832],capCols:[16722902,61695,16765466,11544319,1703820,16738816],pillarCols:[1703820,16765466],supports:!0}},{id:"rainbow",name:"Rainbow Dab Highway",tag:"EXPERT",vibe:"Floating cosmic rainbow road: roller-coaster drops, tight chicanes, no rails below",accent:"#ffb020",laps:3,halfW:11.5,scale:1.35,yScale:1,yOffset:60,cp:[[0,0,0],[0,-120,10],[10,-200,35],[40,-260,45],[90,-280,25],[150,-260,0],[170,-200,-5],[150,-160,2],[172,-120,6],[150,-80,2],[168,-35,-2],[230,0,10],[290,-30,30],[330,-90,40],[380,-60,20],[390,20,-5],[350,90,-12],[280,120,0],[200,100,15],[130,140,25],[60,130,10],[10,80,2]],pads:[[.04,0],[.16,-4],[.3,4],[.47,0],[.6,-4],[.72,4],[.86,0]],items:[.1,.36,.56,.79],theme:{sky:{bot:327695,hor:1706554,top:5,n1:2841855,n2:16722902,n3:16756768,sun1:16721561,sun2:16773683,sunOn:0,nebBelow:1,stars:.993,sunDir:[.3,.2,-1]},fog:656416,fogDensity:.0012,hemi:[16777215,4202751],exposure:1.2,road:{base:"#0d0a1a",grid:"rgba(255,255,255,0.08)",stripe:"#ffffff",edge:"#ffffff",rainbow:!0},curbs:[16711744,16746496,16772608,3407667,52479,9055231],curbPulse:"rainbow",rails:[16722902,61695],railGrad:["rgba(255,255,255,0.9)","rgba(120,80,255,0.3)","rgba(255,176,32,0.8)"],ground:{kind:"none",colors:[]},scenery:{palms:0,shrooms:0,pillars:0,leaves:30,ferns:0,crystals:0,dabs:70,density:7},shroomScale:1,palmCols:[16777215],capCols:[16777215],pillarCols:[16756768],supports:!1}},{id:"beach",name:"Sunset Bong Beach",tag:"COASTAL CHILL",vibe:"Neon sunset beachfront: breezy curves over a glowing turquoise ocean",accent:"#ff8a3d",laps:3,halfW:13,scale:1.35,yScale:1,yOffset:2,cp:[[0,0,0],[0,-130,2],[20,-230,4],[80,-290,3],[170,-300,1],[250,-260,2],[290,-180,5],[270,-100,3],[300,-20,1],[330,70,2],[300,160,4],[220,200,2],[140,170,0],[70,200,3],[0,170,2],[-30,100,1],[0,50,0]],pads:[[.04,0],[.18,-5],[.32,5],[.5,0],[.66,-5],[.82,5]],items:[.11,.36,.58,.8],theme:{sky:{bot:2755120,hor:16742973,top:3805280,n1:16751194,n2:16732064,n3:4251856,sun1:16727418,sun2:16765501,sunOn:1,nebBelow:0,stars:.999,sunDir:[-.2,.06,-1]},fog:6957648,fogDensity:.0022,hemi:[16756864,1089696],exposure:1.2,road:{base:"#2a1a2a",grid:"rgba(255,160,90,0.16)",stripe:"#ffd23d",edge:"#40e0d0"},curbs:[16742973,4251856,16732064],curbPulse:"none",rails:[4251856,16742973],railGrad:["rgba(255,210,61,0.9)","rgba(255,79,160,0.3)","rgba(64,224,208,0.85)"],ground:{kind:"blobs",colors:["#04505a","#066a70","#03424e","#08787a"],hues:[175,185,195]},groundSpeed:.5,scenery:{palms:60,shrooms:0,pillars:24,leaves:8,ferns:0,crystals:0,dabs:0,orbs:10,density:8},shroomScale:1,palmCols:[4251856,16742973,16732064,16765501],capCols:[16777215],pillarCols:[16765501,16732064,4251856],orbCols:[16765501,16742973],supports:!0}},{id:"skyline",name:"Sativa Skyline Run",tag:"CITY SPEED",vibe:"Cyberpunk rooftop highway above a neon city: long straights, extra boosts",accent:"#ffee00",laps:3,halfW:14,scale:1.2,yScale:1.2,yOffset:30,cp:[[0,0,0],[0,-250,4],[10,-450,10],[70,-560,14],[190,-590,12],[300,-540,8],[340,-430,4],[340,-250,10],[380,-120,16],[460,-60,12],[540,-90,6],[600,-20,4],[590,100,8],[500,170,12],[350,180,6],[200,200,2],[80,170,4],[10,100,2]],pads:[[.03,0],[.1,-6],[.1,6],[.24,0],[.36,-6],[.46,6],[.56,0],[.68,-6],[.78,6],[.9,0]],items:[.07,.31,.6,.84],theme:{sky:{bot:327704,hor:47359,top:131088,n1:61695,n2:16772608,n3:16722902,sun1:16722902,sun2:16772608,sunOn:0,nebBelow:0,stars:.996,sunDir:[0,.1,-1]},fog:659504,fogDensity:.0016,hemi:[8446207,3153920],exposure:1.2,road:{base:"#0e0e18",grid:"rgba(0,240,255,0.18)",stripe:"#ffee00",edge:"#00f0ff"},curbs:[16772608,61695],curbPulse:"none",rails:[61695,16772608],railGrad:["rgba(255,238,0,0.9)","rgba(0,240,255,0.3)","rgba(255,43,214,0.7)"],ground:{kind:"grid",colors:["#05061a","#00f0ff","#ffee00"]},scenery:{palms:0,shrooms:0,pillars:6,leaves:4,ferns:0,crystals:0,dabs:0,towers:60,density:6},shroomScale:1,palmCols:[16777215],capCols:[16777215],pillarCols:[61695,16772608],towerCols:[61695,16772608,16722902,9055231],towerSize:[12,26,50,150],towerTex:"windows",towerGround:!0,supports:!0}},{id:"ice",name:"Indica Ice Caverns",tag:"FROST DRIFT",vibe:"Glacial crystal cavern: smooth downhill drift sweeps in icy blue mist",accent:"#7fe8ff",laps:3,halfW:12.5,scale:1.35,yScale:1,yOffset:0,cp:[[0,0,30],[0,-120,24],[-40,-220,18],[-10,-310,12],[70,-350,8],[150,-320,5],[180,-240,3],[140,-170,0],[150,-90,2],[220,-60,6],[290,-100,10],[340,-40,14],[320,60,20],[240,110,26],[150,90,30],[80,140,34],[20,110,32],[0,60,31]],pads:[[.04,0],[.2,4],[.37,-4],[.55,0],[.7,5],[.86,-4]],items:[.12,.33,.6,.8],theme:{sky:{bot:133144,hor:2775706,top:330272,n1:8382719,n2:10514687,n3:16777215,sun1:10547455,sun2:16777215,sunOn:0,nebBelow:0,stars:.998,sunDir:[0,.3,-1]},fog:1718890,fogDensity:.0042,hemi:[12644607,4202656],exposure:1.2,road:{base:"#1a2236",grid:"rgba(160,230,255,0.18)",stripe:"#a070ff",edge:"#7fe8ff"},curbs:[16777215,8382719,10514687],curbPulse:"none",rails:[8382719,10514687],railGrad:["rgba(255,255,255,0.9)","rgba(127,232,255,0.3)","rgba(160,112,255,0.8)"],ground:{kind:"blobs",colors:["#0a1a3a","#12264a","#0e1e44","#182a52"],hues:[190,200,260]},scenery:{palms:0,shrooms:0,pillars:0,leaves:4,ferns:0,crystals:50,dabs:0,orbs:8,density:6},shroomScale:1,palmCols:[16777215],capCols:[16777215],pillarCols:[8382719],crystalCol:10152191,orbCols:[16777215,8382719],arches:!0,archCols:[10152191,10514687,16777215],supports:!0}},{id:"volcano",name:"Blunt Volcano Ridge",tag:"VOLCANIC HEAT",vibe:"Lava canyon: steep volcanic climbs & drops over glowing magma",accent:"#ff4a1a",laps:3,halfW:12,scale:1.35,yScale:1,yOffset:10,cp:[[0,0,10],[0,-110,20],[20,-200,38],[80,-250,46],[150,-230,34],[170,-160,16],[130,-100,6],[160,-40,10],[230,-30,28],[290,-80,42],[350,-50,38],[370,30,20],[320,100,8],[230,120,18],[150,150,28],[70,140,22],[20,90,12]],pads:[[.04,0],[.15,-4],[.3,4],[.45,0],[.6,-4],[.75,4],[.9,0]],items:[.1,.36,.56,.8],theme:{sky:{bot:1703936,hor:16726538,top:1179656,n1:16734720,n2:16722826,n3:16764928,sun1:16722688,sun2:16752640,sunOn:1,nebBelow:0,stars:.998,sunDir:[.4,.18,-1]},fog:4852232,fogDensity:.0028,hemi:[16748640,4194320],exposure:1.15,road:{base:"#1a0e0e",grid:"rgba(255,90,0,0.18)",stripe:"#ffd000",edge:"#ff3a0a"},curbs:[16726538,16764928,16722826],curbPulse:"gold",rails:[16734720,16722826],railGrad:["rgba(255,208,0,0.9)","rgba(255,58,10,0.35)","rgba(255,43,138,0.8)"],ground:{kind:"blobs",colors:["#3a0500","#5a0a00","#2a0200","#4a0800"],hues:[10,25,40]},groundSpeed:.25,scenery:{palms:0,shrooms:0,pillars:8,leaves:0,ferns:0,crystals:44,dabs:0,orbs:22,density:6},shroomScale:1,palmCols:[16777215],capCols:[16777215],pillarCols:[16734720,16764928],crystalCol:1706516,crystalEmissive:5900800,orbCols:[16734720,16764928,16722688],supports:!0}},{id:"castle",name:"Kush Castle Ramparts",tag:"FORTRESS",vibe:"Floating gothic battlements: tight 90° corners & hairpins by torchlight",accent:"#e8c040",laps:3,halfW:12,scale:1.35,yScale:1,yOffset:40,cp:[[0,0,0],[0,-140,0],[10,-175,1],[40,-190,2],[120,-190,4],[150,-175,4],[160,-145,4],[160,-90,3],[170,-60,2],[200,-50,2],[230,-60,2],[240,-90,3],[240,-160,6],[255,-190,7],[285,-200,7],[315,-190,6],[330,-160,5],[330,40,2],[315,75,2],[285,90,2],[200,90,1],[40,90,0],[10,80,0],[0,50,0]],pads:[[.04,0],[.2,-4],[.36,4],[.55,0],[.7,-4],[.86,4]],items:[.1,.32,.6,.8],theme:{sky:{bot:656404,hor:3807834,top:328204,n1:6957738,n2:1679456,n3:15253568,sun1:15261951,sun2:16777215,sunOn:0,nebBelow:1,stars:.995,sunDir:[0,.3,-1]},fog:1706538,fogDensity:.0024,hemi:[12624127,1060896],exposure:1.2,road:{base:"#1c1a20",grid:"rgba(232,192,64,0.14)",stripe:"#e8c040",edge:"#19c070"},curbs:[875050,15253568],curbPulse:"none",rails:[1687664,15253568],railGrad:["rgba(232,192,64,0.9)","rgba(25,192,112,0.25)","rgba(25,192,112,0.8)"],ground:{kind:"none",colors:[]},scenery:{palms:0,shrooms:0,pillars:0,leaves:8,ferns:0,crystals:0,dabs:0,towers:40,orbs:20,density:6},shroomScale:1,palmCols:[16777215],capCols:[16777215],pillarCols:[15253568],towerCols:[3820090,2767406,4868672],towerSize:[5,9,16,34],towerTex:"stone",orbCols:[16751136,15253568],arches:!0,archCols:[15253568,1687664],supports:!0}},{id:"graveyard",name:"Ganja Ghost Graveyard",tag:"SPECTRAL",vibe:"Haunted phantom valley: twisting S-chicanes through teal ghost-fog",accent:"#5dffd0",laps:3,halfW:12,scale:1.35,yScale:1,yOffset:0,cp:[[0,0,0],[0,-80,2],[-30,-130,4],[0,-180,5],[-30,-230,4],[0,-280,3],[50,-310,4],[110,-300,6],[140,-250,7],[110,-200,6],[140,-150,5],[110,-100,4],[150,-50,3],[220,-60,5],[270,-20,7],[250,40,5],[280,100,3],[240,150,4],[170,140,6],[100,160,4],[40,130,2],[10,70,1]],pads:[[.04,0],[.22,4],[.4,-4],[.56,0],[.72,4],[.88,-4]],items:[.12,.34,.6,.82],theme:{sky:{bot:2570,hor:674368,top:1285,n1:6160336,n2:10944256,n3:9055231,sun1:13697008,sun2:16777215,sunOn:1,nebBelow:0,stars:.998,sunDir:[.3,.35,-1]},fog:670260,fogDensity:.0055,hemi:[8454112,1056784],exposure:1.25,road:{base:"#0e1614",grid:"rgba(93,255,208,0.14)",stripe:"#a6ff00",edge:"#5dffd0"},curbs:[6160336,666148,10944256,666148],curbPulse:"gold",rails:[6160336,10944256],railGrad:["rgba(166,255,0,0.8)","rgba(93,255,208,0.25)","rgba(93,255,208,0.8)"],ground:{kind:"blobs",colors:["#041210","#061a16","#08201a","#041410"],hues:[160,170,90]},scenery:{palms:0,shrooms:10,pillars:0,leaves:6,ferns:0,crystals:0,dabs:0,towers:20,orbs:40,density:6},shroomScale:1.2,palmCols:[16777215],capCols:[6160336,10944256,9055231],pillarCols:[6160336],towerCols:[2767416,1976872],towerSize:[3,6,4,9],towerTex:"stone",orbCols:[6160336,10944256,12648430],supports:!0}},{id:"desert",name:"Terpene Desert Mirage",tag:"DUNES",vibe:"Psychedelic desert canyon: rolling sand-dune roller-coaster hills",accent:"#ffb43a",laps:3,halfW:13,scale:1.35,yScale:1,yOffset:4,cp:[[0,0,0],[0,-100,10],[10,-200,0],[40,-290,14],[110,-340,2],[200,-350,16],[280,-310,4],[320,-230,18],[310,-140,6],[340,-50,16],[320,40,4],[260,110,14],[180,140,2],[100,170,12],[30,130,4],[0,60,0]],pads:[[.04,0],[.18,-5],[.33,5],[.5,0],[.65,-5],[.82,5]],items:[.1,.35,.6,.83],theme:{sky:{bot:3805216,hor:16752704,top:4198496,n1:16732112,n2:16757818,n3:4259808,sun1:16732032,sun2:16773216,sunOn:1,nebBelow:0,stars:.999,sunDir:[.5,.12,-1]},fog:9062976,fogDensity:.0018,hemi:[16765072,8400992],exposure:1.1,road:{base:"#2a1c18",grid:"rgba(255,180,58,0.18)",stripe:"#ff4fd0",edge:"#ffb43a"},curbs:[16757818,16732112,4259808],curbPulse:"none",rails:[16732112,16757818],railGrad:["rgba(255,79,208,0.85)","rgba(255,180,58,0.3)","rgba(64,255,224,0.8)"],ground:{kind:"blobs",colors:["#a0602a","#b0702e","#905424","#c08034"],hues:[30,40,320]},scenery:{palms:0,shrooms:0,pillars:6,leaves:4,ferns:0,crystals:0,dabs:0,towers:14,cacti:50,density:7},shroomScale:1,palmCols:[16777215],capCols:[16777215],pillarCols:[16732112,4259808],towerCols:[12607546,10504752,13664320],towerSize:[16,34,12,34],towerTex:"plain",cactusCols:[3800852,4259808,16732112],supports:!0}},{id:"nexus",name:"Galactic Grinder Nexus",tag:"MASTER FINALE",vibe:"Cyber-vortex in deep space: energy rings, huge elevation swings, fast chicanes",accent:"#ff2bd6",laps:3,halfW:11.5,scale:1.35,yScale:1,yOffset:70,cp:[[0,0,0],[0,-120,15],[20,-210,40],[70,-260,55],[140,-250,40],[170,-190,20],[150,-140,10],[172,-100,8],[150,-60,10],[178,-20,15],[250,-20,35],[310,-60,50],[370,-20,40],[380,60,15],[330,120,0],[250,130,-10],[180,100,0],[120,150,15],[50,140,10],[10,80,2]],pads:[[.04,0],[.16,-4],[.3,4],[.47,0],[.6,-4],[.72,4],[.86,0]],items:[.1,.35,.57,.8],theme:{sky:{bot:131082,hor:1179696,top:4,n1:61695,n2:16722902,n3:3800852,sun1:16721561,sun2:16773683,sunOn:0,nebBelow:1,stars:.992,sunDir:[.3,.2,-1]},fog:524314,fogDensity:.0011,hemi:[16777215,4202751],exposure:1.2,road:{base:"#0a0a1a",grid:"rgba(0,240,255,0.3)",stripe:"#39ff14",edge:"#ff2bd6"},curbs:[61695,16722902,3800852],curbPulse:"rainbow",rails:[61695,16722902],railGrad:["rgba(0,240,255,0.95)","rgba(255,43,214,0.3)","rgba(57,255,20,0.85)"],ground:{kind:"none",colors:[]},scenery:{palms:0,shrooms:0,pillars:0,leaves:16,ferns:0,crystals:0,dabs:30,orbs:30,density:7},shroomScale:1,palmCols:[16777215],capCols:[16777215],pillarCols:[16777215],orbCols:[61695,16722902,3800852],arches:!0,archStyle:"ring",archCols:[61695,16722902,3800852],supports:!1}}],Un=[{id:"50",label:"50cc",nick:"CHILL",speed:.8,accel:.8,turn:.95,aiSkill:[.84,.9],aiItemDelay:[3,7],rubber:[-.1,.06],corner:1},{id:"100",label:"100cc",nick:"BLAZED",speed:1,accel:1,turn:1,aiSkill:[.92,.98],aiItemDelay:[1,5],rubber:[-.08,.12],corner:1.1},{id:"150",label:"150cc",nick:"COSMIC",speed:1.22,accel:1.25,turn:1.14,aiSkill:[.97,1.02],aiItemDelay:[.5,2.5],rubber:[-.05,.15],corner:1.18}],ts=[{id:"leaf",name:"Cosmic Leaf Cup",accent:"#39ff14",tracks:[0,1,2,3]},{id:"neon",name:"Neon Haze Cup",accent:"#ff8a3d",tracks:[4,5,6,7]},{id:"astral",name:"Astral Toker Cup",accent:"#c04bff",tracks:[8,9,10,11]}],sd=[10,7,5,3,2,1],rd=new Map;function Po(n,t,e,i,s){const r=rd.get(n);if(r)return r;const o=document.createElement("canvas");o.width=t,o.height=e,i(o.getContext("2d"),t,e);const a=new $i(o);return a.colorSpace=Xe,a.anisotropy=4,s==null||s(a),rd.set(n,a),a}function od(n,t,e,i){const s=[[0,1],[-.5,.86],[.5,.86],[-1.02,.64],[1.02,.64],[-1.6,.36],[1.6,.36]];n.save(),n.translate(t,e);for(const[r,o]of s){n.save(),n.rotate(r);const a=o*i,l=.13*i*(.55+.45*o),h=14;n.beginPath(),n.moveTo(0,0);for(let c=1;c<=h;c++){const u=c/h;n.lineTo(l*Math.sin(Math.PI*u)*(c%2?1:.7),-a*u)}for(let c=h-1;c>=1;c--){const u=c/h;n.lineTo(-l*Math.sin(Math.PI*u)*(c%2?1:.7),-a*u)}n.closePath(),n.fill(),n.restore()}n.fillRect(-i*.03,-i*.05,i*.06,i*.4),n.restore()}const ad=()=>Po("leaf",256,256,n=>{n.fillStyle="#ffffff",n.shadowColor="rgba(255,255,255,0.9)",n.shadowBlur=16,od(n,128,150,104),n.shadowBlur=0,od(n,128,150,104)}),F_=()=>Po("carbon",64,64,n=>{n.fillStyle="#121216",n.fillRect(0,0,64,64);for(let t=0;t<8;t++)for(let e=0;e<8;e++){const i=(e+t)%2===0,s=n.createLinearGradient(e*8,t*8,e*8+(i?8:0),t*8+(i?0:8));s.addColorStop(0,"#1a1a20"),s.addColorStop(.5,i?"#3a3a44":"#2c2c34"),s.addColorStop(1,"#16161b"),n.fillStyle=s,n.fillRect(e*8+.5,t*8+.5,7,7)}},n=>{n.wrapS=n.wrapT=_n,n.repeat.set(4,4)}),O_=()=>Po("tread",128,64,n=>{n.fillStyle="#1c1c1e",n.fillRect(0,0,128,64),n.strokeStyle="#060607",n.lineWidth=4,n.lineJoin="miter";for(let t=0;t<8;t++){const e=t*16;n.beginPath(),n.moveTo(e,14),n.lineTo(e+9,32),n.lineTo(e,50),n.stroke()}n.fillStyle="#0a0a0b",n.fillRect(0,30,128,4),n.fillStyle="#2a2a2e",n.fillRect(0,0,128,6),n.fillRect(0,58,128,6)},n=>{n.wrapS=n.wrapT=_n,n.repeat.set(3,1)}),B_=()=>Po("glowpad",128,128,n=>{const t=n.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)}),z_=()=>Po("env",256,128,(n,t,e)=>{const i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#1a0a3a"),i.addColorStop(.38,"#5a2a8a"),i.addColorStop(.48,"#ff7ad9"),i.addColorStop(.52,"#4dffb0"),i.addColorStop(.6,"#1a1030"),i.addColorStop(1,"#050208"),n.fillStyle=i,n.fillRect(0,0,t,e),n.fillStyle="rgba(255,255,255,0.95)";for(let s=0;s<6;s++)n.fillRect(s*43+6,14+s%2*8,22,6);n.fillStyle="rgba(160,255,200,0.8)",n.fillRect(0,60,t,2),n.fillStyle="rgba(0,240,255,0.7)";for(let s=0;s<4;s++)n.fillRect(s*64+20,40,30,3)},n=>{n.mapping=Da}),Yt=(n=0,t=0,e=0)=>new U(n,t,e),kc=Yt(0,1,0),dt=(n=0,t=0,e=0,i=0,s=0,r=0,o=1,a=1,l=1)=>new de().compose(Yt(n,t,e),new Wn().setFromEuler(new Ze(i,s,r)),Yt(o,a,l)),Sn=(n,t)=>{const e=t.clone().sub(n),i=e.length();return new de().compose(n.clone().add(t).multiplyScalar(.5),new Wn().setFromUnitVectors(kc,e.normalize()),Yt(1,i,1))},Xl=Fe.clamp,H_=n=>n*n*(3-2*n);class ds{constructor(){this.lists=new Map}add(t,e,i){let s=t;s.index&&(s=t.toNonIndexed(),t.dispose()),i&&s.applyMatrix4(i);for(const o of Object.keys(s.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&s.deleteAttribute(o);s.clearGroups();let r=this.lists.get(e);r||this.lists.set(e,r=[]),r.push(s)}build(t){const e=[];for(const[i,s]of this.lists){const r=za(s,!1);if(s.forEach(a=>a.dispose()),!r)continue;const o=new ft(r,i);t.add(o),e.push(o)}return this.lists.clear(),e}}function Ge(n,t,e=.05,i=2){const s=new Mf(n.map(([a,l])=>new gt(a,l))),r=Math.max(.01,t-e*2),o=new ph(s,{depth:r,bevelEnabled:e>0,bevelThickness:e,bevelSize:e*.8,bevelSegments:i,curveSegments:6});return o.translate(0,0,-r/2),o.rotateY(-Math.PI/2),o}function ld(n,t){const e=n.getAttribute("position");for(let i=0;i<e.count;i++){const s=t(e.getX(i),e.getY(i),e.getZ(i));e.setXYZ(i,s[0],s[1],s[2])}return n.computeVertexNormals(),n}const si=(n,t)=>[[n*.5,0],[n*.4,t*.6],[n*.18,t],[-n*.2,t*.75],[-n*.5,t*.12],[-n*.5,-t*.04],[-n*.1,-t*.28],[n*.36,-t*.3]],ke=(n,t,e=8)=>new ge(n,t,1,e,1),cd={chillblazer:{paint:1688634,paint2:921104,trim:13160664,glowA:3800852,glowB:10354522,rim:2763312,w:1.25,taper:.3,noseZ:2.95,tipY:.4,hood:1,podW:.42,bumper:"wing",wing:"dual",exhaust:"twin",lights:"round",fR:.45,rR:.54,fW:.38,rW:.5,tF:1.22,tR:1.3,fZ:1.3,rZ:-1.2,leaf:.95},indica:{paint:1727018,paint2:724747,trim:13936698,glowA:10944256,glowB:13959002,rim:12095530,w:1.5,taper:.82,noseZ:2.7,tipY:.55,hood:1.12,podW:.55,bumper:"armor",wing:"wide",exhaust:"diag",lights:"strip",fR:.5,rR:.64,fW:.45,rW:.66,tF:1.32,tR:1.48,fZ:1.36,rZ:-1.32,leaf:.95,fenders:!0},sativa:{paint:10477594,paint2:1585920,trim:15265888,glowA:16121664,glowB:13172506,rim:3158068,w:1.05,taper:.14,noseZ:3.2,tipY:.36,hood:.92,podW:.34,bumper:"blade",wing:"tall",exhaust:"center",lights:"strip",fR:.43,rR:.52,fW:.36,rW:.48,tF:1.18,tR:1.26,fZ:1.36,rZ:-1.2,leaf:.8,stripes:!0},kush:{paint:932380,paint2:329734,trim:13215296,glowA:2293640,glowB:8257456,rim:13215296,w:1.45,taper:.55,noseZ:2.9,tipY:.46,hood:1.05,podW:.5,bumper:"splitter",wing:"swan",exhaust:"quad",lights:"slant",fR:.47,rR:.56,fW:.42,rW:.54,tF:1.3,tR:1.38,fZ:1.34,rZ:-1.22,leaf:1.1,fenders:!0},ghost:{paint:729625,paint2:264198,trim:7339984,glowA:6160336,glowB:3800970,rim:1054228,w:1.2,taper:.42,noseZ:2.95,tipY:.36,hood:.86,podW:.42,bumper:"splitter",wing:"low",exhaust:"twin",lights:"slant",fR:.44,rR:.52,fW:.38,rW:.5,tF:1.22,tR:1.3,fZ:1.3,rZ:-1.2,leaf:.9,ghost:!0},haze:{paint:992358,paint2:461596,trim:10466559,glowA:3800852,glowB:3394815,rim:1712192,w:1.22,taper:.28,noseZ:3,tipY:.4,hood:.98,podW:.4,bumper:"split",wing:"split",exhaust:"boosters",lights:"strip",fR:.44,rR:.53,fW:.38,rW:.5,tF:1.22,tR:1.3,fZ:1.32,rZ:-1.2,leaf:.9,stripes:!0}},hd={chillblazer:{suit:1615930,suit2:789518,armor:2085178,trim:10354522,mask:2285642,eye:13041562,glove:789518,hair:5911574,hairStyle:"swept",pauldron:1},indica:{suit:1919522,suit2:657930,armor:2841131,trim:13936698,mask:2080570,eye:13959002,glove:657930,hair:2824716,hairStyle:"short",beard:"full",pauldron:1.45},sativa:{suit:9426463,suit2:1520384,armor:12120106,trim:16121664,mask:16121664,eye:16777215,glove:1520384,hair:9067042,hairStyle:"spiky",visor:!0,pauldron:.85},kush:{suit:997914,suit2:328965,armor:1460774,trim:13215296,mask:2080570,eye:10354632,glove:328965,hair:1184274,hairStyle:"short",pauldron:1.25,cape:735772,capeGlow:211474,badges:!0},ghost:{suit:862750,suit2:329735,armor:997930,trim:6160336,mask:395271,eye:8257504,glove:328965,hair:3810324,hairStyle:"long",beard:"goatee",pauldron:1.05,cape:463887,capeGlow:674355,aura:!0},haze:{suit:1056847,suit2:660016,armor:1716336,trim:3800852,mask:2817866,eye:13041562,glove:660016,hair:7024402,hairStyle:"wavy",pauldron:.85,pin:!0}},V_=n=>cd[n.id]??{...cd.chillblazer,paint:n.body,paint2:n.accent,glowA:n.glow},G_=n=>hd[n.id]??{...hd.chillblazer,suit:n.body,hair:n.hair};function k_(n){const t=V_(n),e=G_(n),i=new Ae,s=new Ae;i.add(s);const r=z_(),o=(N,Q={})=>new h_({color:N,metalness:.45,roughness:.3,clearcoat:1,clearcoatRoughness:.08,envMap:r,envMapIntensity:1.1,...Q}),a=(N,Q={})=>new Se({color:N,envMap:r,envMapIntensity:.7,...Q}),l=(N,Q={})=>new Ft({color:N,toneMapped:!1,...Q}),h=o(t.paint,{emissive:t.paint,emissiveIntensity:.07}),c=o(t.paint2,{metalness:.55,roughness:.32}),u=o(t.paint,{emissive:t.paint,emissiveIntensity:.07,side:pe}),d=a(16777215,{map:F_(),roughness:.38,metalness:.45}),f=a(15921914,{metalness:1,roughness:.15,envMapIntensity:1.4}),v=a(t.trim,{metalness:1,roughness:.24,envMapIntensity:1.3}),M=a(1842210,{metalness:.6,roughness:.4}),m=l(t.glowA),p=l(t.glowB),A=l(16055295),T=l(16722506),y=l(t.glowA,{map:ad(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:pe}),P=new ds,_=t.noseZ,O=t.w,V=t.hood,L=.06,S=N=>N>.9?1-(1-t.taper)*H_(Math.min(1,(N-.9)/(_-.9))):N<-1.3?1-.14*Math.min(1,(-1.3-N)/.6):1,x=N=>O/2*S(N),W=[[_-.05,t.tipY+.07],[1.5,.7*V+.06],[.8,.86*V]],k=N=>{for(let Q=0;Q<W.length-1;Q++){const[rt,pt]=W[Q],[Tt,Et]=W[Q+1];if(N<=rt&&N>=Tt)return pt+(Et-pt)*(N-rt)/(Tt-rt)+L*.8}return W[W.length-1][1]+L*.8},Z=Ge([[-1.85,.3],[_-.45,.3],[_,t.tipY-.05],...W,[.55,.8*V],[.42,.62],[-.95,.62],[-1,.98],[-1.55,1],[-1.85,.82]],O,L,3);ld(Z,(N,Q,rt)=>[N*S(rt),Q,rt]),P.add(Z,h);for(const N of[1,-1])P.add(new zt(.08,.2,1.45),h,dt(N*(O/2-.04),.72,-.25)),P.add(new zt(.1,.035,1.45),v,dt(N*(O/2-.04),.835,-.25));P.add(new zt(O+2*t.podW-.1,.06,_+1.55),d,dt(0,.25,(_-.3-1.85)/2));const J=O/2+t.podW/2-.04,K=J+t.podW/2;for(const N of[1,-1]){const Q=Ge([[-.6,.3],[.62,.3],[.76,.42],[.6,.66],[-.42,.74],[-.66,.6]],t.podW,.05,2);P.add(Q,c,dt(N*J)),P.add(new zt(t.podW*.7,.12,.05),M,dt(N*J,.56,.66,-.6)),P.add(new zt(t.podW*.6,.03,.04),p,dt(N*J,.47,.73)),P.add(new zt(.02,.045,1.15),m,dt(N*(K+.006),.37,.05)),P.add(new Ie(.4,.4),y,dt(N*(K+.012),.54,0,0,N*Math.PI/2)),P.add(new zt(.015,.03,1.6),m,dt(N*(O/2+.006),.84,-1.05)),t.stripes&&P.add(new zt(.015,.03,1.6),p,dt(N*(O/2+.006),.76,-1.05))}const ot=Math.min(1.95,(_+1.5)/2+.08),et=Math.atan2(W[1][1]-W[0][1],W[0][0]-W[1][0]),vt=Math.min(t.leaf,x(ot)*2*.95,(ot-1.5)*2.1);if(P.add(new Ie(vt,vt),y,dt(0,k(ot)+.012,ot,et-Math.PI/2,0,Math.PI)),t.stripes){const Q=_-.45,rt=1.45-Q===0?1:Math.hypot(Q-1.45,k(Q)-k(1.45));for(const pt of[1,-1])P.add(new zt(.06,.012,rt),p,dt(pt*x((1.45+Q)/2)*.62,k((1.45+Q)/2)+.008,(1.45+Q)/2,et))}else P.add(new zt(.05,.012,.9),m,dt(0,k(1.15)+.006,1.15,Math.atan2(W[2][1]-W[1][1],.7)));if(t.trim===13215296||t.trim===13936698)for(const N of[1,-1]){const rt=_-.35,pt=Yt(N*x(1.1)*.92,k(1.1)-.02,1.1),Tt=Yt(N*x(rt)*.88,k(rt)-.02,rt);P.add(ke(.035,.035,6),v,Sn(pt,Tt))}if(t.lights==="round"){const N=_-.8;for(const Q of[1,-1])P.add(new me(.085,10,6,0,Math.PI*2,0,Math.PI/2),A,dt(Q*x(N)*.55,k(N)-.01,N,et)),P.add(new _e(.092,.016,5,16),m,dt(Q*x(N)*.55,k(N)-.005,N,-Math.PI/2+et))}else if(t.lights==="slant"){const N=_-.6;for(const Q of[1,-1])P.add(new zt(.34,.035,.05),A,dt(Q*x(N)*.55,k(N)+.01,N,et,Q*.55)),P.add(new zt(.3,.02,.03),m,dt(Q*x(N+.12)*.5,k(N+.12)+.004,N+.12,et,Q*.55))}else{const N=_-.42;P.add(new zt(x(N)*1.7,.035,.05),A,dt(0,k(N)+.006,N,et)),P.add(new zt(x(N-.1)*1.5,.02,.03),m,dt(0,k(N-.1)+.004,N-.1,et))}const yt=_-.2;if(t.bumper==="wing"){P.add(Ge(si(.5,.08),2.6,.02,1),c,dt(0,.3,yt,-.08)),P.add(new zt(2.55,.025,.03),m,dt(0,.34,yt+.25));for(const N of[1,-1])P.add(Ge([[.3,.18],[.3,.42],[-.25,.48],[-.3,.18]],.05,.015,1),h,dt(N*1.3,0,yt))}else if(t.bumper==="armor"){P.add(Ge([[_-.55,.18],[_+.05,.18],[_+.14,.36],[_+.05,.58],[_-.55,.6]],2.3,.08,2),c);for(let N=0;N<3;N++)P.add(new zt(1.5,.035,.03),m,dt(0,.29+N*.1,_+.17));for(const N of[1,-1])P.add(new zt(.35,.36,.12),v,dt(N*1,.39,_+.11)),P.add(new zt(.24,.05,.03),A,dt(N*1,.47,_+.18))}else if(t.bumper==="blade"){P.add(Ge(si(.55,.06),2.8,.015,1),c,dt(0,.24,yt+.05,-.05)),P.add(Ge(si(.36,.05),2.6,.015,1),h,dt(0,.36,yt-.2,-.3)),P.add(new zt(2.75,.02,.03),m,dt(0,.27,yt+.33));for(const N of[1,-1])P.add(Ge([[.35,.16],[.3,.52],[-.45,.56],[-.45,.16]],.05,.015,1),c,dt(N*1.4,0,yt))}else if(t.bumper==="splitter"){P.add(Ge([[_-.75,.2],[_+.1,.2],[_+.16,.25],[_-.75,.3]],2.3,.03,1),d),P.add(new zt(2.25,.02,.03),m,dt(0,.23,_+.18));for(const N of[1,-1])P.add(Ge([[.2,.25],[0,.5],[-.5,.45],[-.45,.25]],.05,.015,1),h,dt(N*1.12,0,_-.2,0,N*.2))}else for(const N of[1,-1])P.add(Ge(si(.5,.07),1.1,.02,1),h,dt(N*.72,.3,yt-.1,-.1,N*.32)),P.add(new zt(1.05,.02,.03),p,dt(N*.68,.34,yt+.06,0,N*.32)),P.add(Ge([[.25,.18],[.2,.46],[-.3,.46],[-.3,.18]],.05,.015,1),c,dt(N*1.25,0,yt-.32));const At=(N,Q,rt,pt,Tt)=>P.add(Ge([[.3,Q],[.38,rt],[-.42,rt+.06],[-.45,Q]],.06,.015,1),Tt,dt(N,0,pt));if(t.wing==="dual"){P.add(Ge(si(.55,.09),2.2,.02,1),h,dt(0,1.42,-1.75,-.12)),P.add(Ge(si(.38,.07),2.2,.02,1),c,dt(0,1.66,-1.92,-.3)),P.add(new zt(2.2,.03,.03),m,dt(0,1.74,-2.1));for(const N of[1,-1])At(N*1.12,1,1.75,-1.82,c),P.add(new zt(.06,.45,.2),M,dt(N*.4,1.18,-1.7))}else if(t.wing==="wide"){P.add(Ge(si(.75,.14),2.7,.03,2),h,dt(0,1.32,-1.8,-.1)),P.add(new zt(2.6,.035,.035),m,dt(0,1.4,-2.18));for(const N of[1,-1])At(N*1.36,.95,1.55,-1.8,v),P.add(new zt(.12,.35,.3),M,dt(N*.55,1.13,-1.75))}else if(t.wing==="tall"){P.add(Ge(si(.55,.08),2.2,.02,1),h,dt(0,1.95,-1.9,-.18)),P.add(new zt(2.15,.03,.03),m,dt(0,2,-2.18));for(const N of[1,-1])At(N*1.1,1.65,2.1,-1.9,c),P.add(ke(.035,.05,6),M,Sn(Yt(N*.3,.95,-1.5),Yt(N*.35,1.95,-1.9)))}else if(t.wing==="swan"){P.add(Ge(si(.6,.09),2.3,.02,1),h,dt(0,1.92,-1.95,-.15)),P.add(new zt(2.25,.03,.03),m,dt(0,1.98,-2.24));for(const N of[1,-1])At(N*1.15,1.62,2.1,-1.95,v),P.add(new gh(new dh([Yt(N*.35,.98,-1.4),Yt(N*.36,1.6,-1.55),Yt(N*.38,2.15,-1.85),Yt(N*.38,2.02,-2.02)]),12,.045,6,!1),v)}else if(t.wing==="low")P.add(Ge([[-1.4,.95],[-1.95,.98],[-2.08,1.22],[-1.92,1.25]],1.9,.04,2),h),P.add(new zt(1.85,.03,.03),m,dt(0,1.26,-2.06));else for(const N of[1,-1])P.add(Ge(si(.5,.08),.95,.02,1),h,dt(N*.66,1.55,-1.85,-.15,0,-N*.14)),P.add(new zt(.9,.025,.025),p,dt(N*.66,1.6,-2.1,0,0,-N*.14)),At(N*1.13,1.3,1.78,-1.85,c),At(N*.19,1.25,1.66,-1.85,c),P.add(new zt(.06,.4,.2),M,dt(N*.32,1.18,-1.75));P.add(new zt(.8,.26,.45),M,dt(0,1.1,-1.35)),P.add(ke(.12,.14,12),f,dt(0,1.28,-1.35,0,0,0,1,.14,1)),P.add(new Ai(.1,12),m,dt(0,1.352,-1.35,-Math.PI/2));for(const N of[1,-1])P.add(ke(.07,.07,8),f,dt(N*.42,1.06,-1.35,Math.PI/2,0,0,1,.42,1));P.add(new zt(O*.8,.04,.04),m,dt(0,.34,-1.9));for(const N of[-.42,-.15,.15,.42])P.add(new zt(.03,.22,.32),M,dt(N*O,.37,-1.8));for(const N of[1,-1])P.add(new zt(.28,.08,.03),T,dt(N*O*.3,.7,-1.885)),P.add(new zt(.28,.02,.03),p,dt(N*O*.3,.62,-1.885));if(t.ghost){const N=l(t.glowA,{transparent:!0,opacity:.38,blending:ue,depthWrite:!1,side:pe});for(const Q of[1,-1])P.add(Ge([[-.5,.55],[-.6,.86],[-1.9,1.08],[-2.45,.98],[-1.6,.72]],.03,0),N,dt(Q*(O/2+.12)))}for(const N of[1,-1]){const Q=Yt(N*(t.tF-t.fW/2-.06),t.fR,t.fZ),rt=t.fZ,pt=Q.clone().setY(t.fR-.12),Tt=Q.clone().setY(t.fR+.1);for(const Wt of[.25,-.25])P.add(ke(.03,.03,6),f,Sn(Yt(N*x(rt+Wt)*.85,.36,rt+Wt),pt)),P.add(ke(.028,.028,6),f,Sn(Yt(N*x(rt+Wt)*.85,.58,rt+Wt),Tt));P.add(ke(.055,.055,8),v,Sn(Yt(N*x(rt)*.5,k(rt)-.04,rt-.1),Tt.clone().lerp(Yt(N*x(rt)*.5,k(rt),rt-.1),.35)));const Et=Yt(N*(t.tR-t.rW/2-.05),t.rR,t.rZ);P.add(ke(.035,.035,6),f,Sn(Yt(N*O*.42,.42,t.rZ+.35),Et)),P.add(ke(.055,.055,8),v,Sn(Yt(N*O*.4,.95,t.rZ+.15),Et.clone().setY(t.rR+.1)))}P.add(ke(.05,.05,8),f,Sn(Yt(-t.tR+t.rW/2,t.rR,t.rZ),Yt(t.tR-t.rW/2,t.rR,t.rZ))),P.add(new zt(.82,.12,.72),d,dt(0,.7,-.42)),P.add(new zt(.88,1,.13),d,dt(0,1.15,-.92,-.18));for(const N of[1,-1])P.add(new zt(.1,.6,.6),c,dt(N*.45,1,-.72,-.18)),P.add(new zt(.02,.5,.02),m,dt(N*.5,1.05,-.45,-.18));P.add(new zt(.46,.3,.12),c,dt(0,1.72,-1,-.18));const Xt=Yt(0,1.18,.38);P.add(ke(.04,.05,8),f,Sn(Yt(0,.72,.9),Xt)),P.add(new zt(.34,.12,.06),M,dt(0,k(.75)-.02,.62,-.6)),P.add(new Ie(.26,.07),p,dt(0,k(.75)-.01,.585,-.6+Math.PI));const ee=a(e.suit,{roughness:.42,metalness:.15,envMapIntensity:.6}),ct=a(e.suit2,{roughness:.5,metalness:.2,envMapIntensity:.5});for(const N of[1,-1]){const Q=Yt(N*.18,.82,-.36),rt=Yt(N*.25,1,.45),pt=Yt(N*.2,.7,1.15);P.add(ke(.11,.13,8),ct,Sn(Q,rt)),P.add(ke(.085,.1,8),ct,Sn(rt,pt)),P.add(new me(.11,8,6),ee,dt(rt.x,rt.y,rt.z))}const xt=[],Ot=l(61695,{transparent:!0,opacity:.85,blending:ue,depthWrite:!1,side:pe}),St=l(16774864,{transparent:!0,opacity:.95,blending:ue,depthWrite:!1,side:pe}),kt=l(61695,{transparent:!0,opacity:.2,blending:ue,depthWrite:!1,side:pe}),G=(N,Q)=>{const rt=new fn(N,Q,10,1,!0);return rt.translate(0,Q/2,0),rt},z=l(t.glowB),H=(N,Q,rt,pt,Tt=!1)=>{const Et=Q.clone().normalize(),Wt=N.clone().addScaledVector(Et,rt);P.add(ke(pt,pt*(Tt?.85:1.15),12),Tt?c:f,Sn(N,Wt));const le=new Wn().setFromUnitVectors(kc,Et);P.add(new _e(pt*.92,Tt?.04:.025,6,14).rotateX(Math.PI/2),Tt?p:f,new de().compose(Wt,le,Yt(1,1,1))),P.add(new Ai(pt*.78,12).rotateX(-Math.PI/2),z,new de().compose(Wt.clone().addScaledVector(Et,-.01),le,Yt(1,1,1)));const qt=new ft(G(pt*1.3,1.1),Ot);qt.position.copy(Wt),qt.quaternion.copy(le),qt.visible=!1;const Ue=new ft(G(pt*.6,.62),St);qt.add(Ue);const se=new ft(G(pt*1.75,1.3),kt);qt.add(se),s.add(qt),xt.push(qt)};switch(t.exhaust){case"twin":for(const N of[1,-1])H(Yt(N*.38,.86,-1.7),Yt(N*.18,.4,-1),.6,.11);break;case"diag":for(const N of[1,-1])H(Yt(N*.5,.92,-1.55),Yt(N*.55,.6,-1),.8,.15);break;case"center":for(const N of[1,-1])H(Yt(N*.15,1.02,-1.78),Yt(0,.22,-1),.45,.09);break;case"quad":for(const N of[-.55,-.22,.22,.55])H(Yt(N,.74,-1.75),Yt(N*.1,.18,-1),.4,.08);break;case"boosters":for(const N of[1,-1])H(Yt(N*.68,1.08,-1.15),Yt(N*.12,.06,-1),.95,.17,!0);break}const R=[],w=[],g=a(16777215,{map:O_(),roughness:.92,metalness:0,envMapIntensity:.25,side:pe}),C=a(t.rim,{metalness:.95,roughness:.22,envMapIntensity:1.3,side:pe}),b=l(t.glowA),F=a(t.glowB,{metalness:.5,roughness:.35,emissive:t.glowB,emissiveIntensity:.35}),B=(N,Q)=>{const rt=N*.64,pt=Q/2,Tt=new ys([[rt,-pt],[N-.08,-pt],[N-.02,-pt+.035],[N,-pt+.1],[N,pt-.1],[N-.02,pt-.035],[N-.08,pt],[rt,pt]].map(([qt,Ue])=>new gt(qt,Ue)),20);Tt.rotateZ(-Math.PI/2);const Et=new ds;Et.add(new ys([[rt+.005,-pt+.04],[rt+.005,pt-.04],[rt-.035,pt-.06],[rt-.07,pt-.12]].map(([qt,Ue])=>new gt(qt,Ue)),20).rotateZ(-Math.PI/2),C);for(let qt=0;qt<5;qt++)Et.add(new zt(.045,rt*.92,.075).translate(0,rt*.46,0),C,dt(pt-.12,0,0,qt*Math.PI*2/5));Et.add(ke(.075,.09,10).rotateZ(-Math.PI/2),C,dt(pt-.11,0,0,0,0,0,.08,1,1)),Et.add(ke(rt*.72,rt*.72,16).rotateZ(-Math.PI/2),C,dt(pt-.24,0,0,0,0,0,.025,1,1));const Wt=Et.build(new Ae)[0].geometry,le=new _e(rt-.012,.02,5,28).rotateY(Math.PI/2);return{tyre:Tt,rim:Wt,ring:le,ri:rt,hw:pt}},$=B(t.fR,t.fW),at=B(t.rR,t.rW);for(const[N,Q]of[[1,1],[-1,1],[1,0],[-1,0]]){const rt=Q?$:at,pt=Q?t.fR:t.rR,Tt=new Ae;Tt.position.set(N*(Q?t.tF:t.tR),pt,Q?t.fZ:t.rZ),s.add(Tt);const Et=new Ae;Tt.add(Et),Et.add(new ft(rt.tyre,g));const Wt=new ft(rt.rim,C);Wt.rotation.y=N>0?0:Math.PI,Et.add(Wt);const le=new ft(rt.ring,b);le.position.x=N*(rt.hw-.03),Et.add(le);const qt=new ft(new zt(.07,.15,.2),F);if(qt.position.set(N*(rt.hw-.2),rt.ri*.5,-rt.ri*.32),qt.rotation.x=.6,Tt.add(qt),Q&&t.fenders){const Ue=new ge(pt+.1,pt+.1,t.fW+.14,14,1,!0,Math.PI*1.1,Math.PI*.95);Ue.rotateZ(-Math.PI/2);const se=new ft(Ue,u);Tt.add(se);const Nt=new ft(new _e(pt+.1,.02,4,16,Math.PI*.95),m);Nt.rotation.set(Math.PI*.1,Math.PI/2,0),Nt.position.x=N*(t.fW/2+.07),Tt.add(Nt)}R.push(Et),Q&&w.push(Tt)}const D=new ft(new Ie(t.tR*2+.7,5.4),new Ft({color:t.glowA,map:B_(),transparent:!0,opacity:.55,blending:ue,side:pe,depthWrite:!1}));D.rotation.x=-Math.PI/2,D.position.set(0,.07,.2),i.add(D);const E=new Ae;E.position.copy(Xt),E.rotation.x=-.9,s.add(E);const q=new Ae;E.add(q);{const N=new ds;N.add(new _e(.25,.042,8,22),d);for(const Q of[Math.PI/2,Math.PI*7/6,-Math.PI/6])N.add(new zt(.24,.05,.03).translate(.12,0,0),M,dt(0,0,0,0,0,Q));N.add(new ge(.08,.08,.05,12).rotateX(Math.PI/2),m),N.add(new zt(.06,.03,.05),p,dt(0,.245,0)),N.build(q)}P.build(s);const it=a(n.id==="ghost"?12576984:n.skin,{roughness:.62,metalness:0,envMapIntensity:.3,emissive:n.id==="ghost"?670250:0}),ht=a(e.armor,{metalness:.7,roughness:.28,envMapIntensity:1.2}),st=a(e.trim,{metalness:1,roughness:.25,envMapIntensity:1.2,emissive:e.trim,emissiveIntensity:e.trim===13215296||e.trim===13936698?0:.6}),Dt=a(e.glove,{roughness:.5,metalness:.1}),Mt=a(e.hair,{roughness:.55,metalness:.05,envMapIntensity:.5}),Ut=l(e.eye),ie=l(e.trim),_t=l(8257354,{map:ad(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Bt=Yt(0,.85,-.45),Gt=new Ae;Gt.position.copy(Bt),Gt.rotation.x=.1,s.add(Gt);const Vt=new ds,Ht=new ys([[0,0],[.29,.02],[.31,.2],[.3,.36],[.4,.58],[.46,.76],[.4,.9],[.18,.98],[0,.99]].map(([N,Q])=>new gt(N,Q)),14);Vt.add(Ht,ee,dt(0,0,0,0,0,0,1,1,.62));for(const N of[1,-1])Vt.add(new me(.17,10,8),ee,dt(N*.15,.68,.17,0,0,0,1,.72,.5));Vt.add(new _e(.31,.04,6,18).rotateX(Math.PI/2),st,dt(0,.1,0,0,0,0,1,1,.64)),Vt.add(new Ai(.16,18),ct,dt(0,.6,.285,-.18)),Vt.add(new _e(.16,.016,5,20),ie,dt(0,.6,.288,-.18)),Vt.add(new Ie(.28,.28),_t,dt(0,.6,.296,-.18)),Vt.add(ke(.12,.13,10),it,dt(0,1.04,.02,0,0,0,1,.22,1));const Jt=e.pauldron;for(const N of[1,-1])Vt.add(new me(.21,12,8,0,Math.PI*2,0,Math.PI*.55),ht,dt(N*.43,.84,0,0,0,-N*.45,1.15*Jt,.75*Jt,1.05*Jt)),Vt.add(new _e(.2*Jt,.018,4,18).rotateX(Math.PI/2),st,dt(N*(.43+.07*Jt),.84-.06*Jt,0,0,0,-N*.45,1.1,1,1)),(e.badges||Jt>1.3)&&Vt.add(new Ie(.2*Jt,.2*Jt),_t,dt(N*(.43+.2*Jt),.86,0,0,N*Math.PI/2,-N*.9));if(e.pin)for(const N of[1,-1])Vt.add(ke(.012,.012,4),ie,Sn(Yt(N*.36,.86,.15),Yt(N*.1,.16,.2))),Vt.add(ke(.012,.012,4),l(3394815),Sn(Yt(N*.42,.78,.1),Yt(N*.2,.14,.19)));let $t=null;e.cape!==void 0&&($t=a(e.cape,{side:pe,emissive:e.capeGlow??0,emissiveIntensity:e.aura?.45:.9,roughness:.55,metalness:.1,transparent:!!e.aura,opacity:e.aura?.96:1}),Vt.add(new ge(.4,.5,.32,12,1,!0,Math.PI*.55,Math.PI*.9),$t,dt(0,.82,0)),Vt.add(new _e(.06,.02,4,10),st,dt(.3,.93,.18)),Vt.add(new _e(.06,.02,4,10),st,dt(-.3,.93,.18))),Vt.build(Gt);const ve=new Ae;ve.position.set(0,1.22,.04),Gt.add(ve);const X=new ds;X.add(new ys([[0,-.34],[.12,-.33],[.24,-.25],[.31,-.1],[.33,.05],[.31,.2],[.22,.32],[0,.37]].map(([N,Q])=>new gt(N,Q)),16),it),X.add(new me(.14,10,8),it,dt(0,-.22,.14,0,0,0,1.25,.75,1)),X.add(new fn(.045,.12,6),it,dt(0,-.05,.33,Math.PI/2));for(const N of[1,-1])X.add(new me(.06,6,6),it,dt(N*.325,0,0,0,0,0,.5,1,.8));const Pt=e.beard==="full"?.37:.302;if(X.add(new Ai(.075,12,Math.PI,Math.PI),l(16777215),dt(0,-.13,Pt,-.15)),X.add(new _e(.078,.014,4,10,Math.PI),a(3805200,{roughness:.8}),dt(0,-.13,Pt+.002,-.15,0,Math.PI)),e.visor)X.add(new ge(.35,.35,.14,18,1,!0,-1.35,2.7),l(e.mask,{side:pe}),dt(0,.07,0));else{const N=a(e.mask,{side:pe,roughness:.35,metalness:.3,emissive:e.mask,emissiveIntensity:e.mask===395271?0:.35});X.add(new ge(.342,.338,.15,18,1,!0,-1.25,2.5),N,dt(0,.065,0));for(const Q of[1,-1])X.add(new fn(.05,.14,4),N,dt(Q*.31,.1,.12,0,0,-Q*1.2));for(const Q of[1,-1])X.add(new me(.06,10,6),Ut,dt(Q*.115,.07,.33,0,Q*.3,0,1.35,.75,.4))}if(X.add(new me(.355,16,8,0,Math.PI*2,0,Math.PI*.42),Mt,dt(0,.05,-.03,-.28,0,0,1.03,1,1.06)),e.hairStyle!=="spiky")for(const N of[1,-1])X.add(new me(.12,8,6),Mt,dt(N*.27,.1,-.08,0,0,0,.6,1.3,1.4));e.beard==="full"?(X.add(new me(.3,12,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),Mt,dt(0,-.12,.06,0,0,0,1.08,1,1.05)),X.add(new _e(.09,.03,5,10,Math.PI),Mt,dt(0,-.09,Pt-.01,0,0,0,1.2,.6,1))):e.beard==="goatee"&&(X.add(new fn(.07,.2,6),Mt,dt(0,-.36,.22,Math.PI-.35)),X.add(new _e(.085,.022,5,10,Math.PI),Mt,dt(0,-.09,.3,0,0,0,1.15,.55,1)));const lt=new Ae,ut=new Ae;lt.position.set(0,.18,-.12),ut.position.copy(lt.position),ve.add(lt,ut);const Rt=new ds,Lt=new ds,Kt=(N,Q,rt,pt)=>{const Tt=new ge(rt,Q,N,6,6);return Tt.translate(0,-N/2,0),pt&&ld(Tt,(Et,Wt,le)=>{const qt=-Wt/N;return[Et+Math.sin(qt*9)*pt*qt,Wt,le+Math.cos(qt*7)*pt*.5*qt]}),Tt};let Ee=0,De=.1;switch(e.hairStyle){case"swept":for(let N=0;N<8;N++){const Q=-.25+N*.0714;(N%2?Rt:Lt).add(Kt(.6+N%3*.08,.1,.02,.02),Mt,dt(Q,.05+Math.abs(Q)*-.25,.02,0,0,-Q*.7))}Rt.add(Kt(.5,.11,.03,0),Mt,dt(0,.16,.22,.55));for(const N of[1,-1])Lt.add(Kt(.45,.08,.02,.02),Mt,dt(N*.3,-.08,.1,-.85,0,N*.15));Ee=1.25,De=.35;break;case"long":case"wavy":{const N=e.hairStyle==="wavy",Q=N?1.05:.92;for(let rt=0;rt<9;rt++){const pt=-.27+rt*.0675;(rt%2?Rt:Lt).add(Kt(Q+rt%3*.1,.1,.03,N?.06:.025),Mt,dt(pt,.02-Math.abs(pt)*.3,0,0,0,-pt*.5))}for(const rt of[1,-1])Rt.add(Kt(Q*.8,.08,.025,N?.05:.02),Mt,dt(rt*.31,-.1,.12,-.6,0,rt*.12));Ee=.62,De=.75;break}case"spiky":for(let N=0;N<9;N++){const Q=-.24+N*.06;(N%2?Rt:Lt).add(new fn(.1,.5,6).translate(0,-.25,0),Mt,dt(Q,.12-Math.abs(Q)*.3,.05-Math.abs(Q)*.1,0,0,-Q*.9))}Rt.add(new fn(.11,.45,6).translate(0,-.22,0),Mt,dt(0,.18,.25,.4)),Ee=2,De=.15;break;case"short":for(let N=0;N<5;N++){const Q=-.2+N*.1;Rt.add(new fn(.1,.28,6).translate(0,-.14,0),Mt,dt(Q,0,-.02,0,0,-Q*.6))}Ee=1.45,De=.05;break}Rt.build(lt),Lt.build(ut),lt.rotation.x=ut.rotation.x=Ee,X.build(ve);const ye=ke(.085,.105,8),Cn=ke(.075,.09,8),On=N=>{const Q=new ft(ye,ee),rt=new ft(Cn,ct),pt=new ft(new me(.095,8,6),ht),Tt=new Ae,Et=new ft(new me(.1,10,8),Dt);Et.scale.set(1,.85,1.25),Tt.add(Et);const Wt=new ft(new _e(.085,.025,5,12),st);return Wt.position.z=-.1,Tt.add(Wt),s.add(Q,rt,pt,Tt),{sg:N,up:Q,lo:rt,elbow:pt,hand:Tt}},Uo=[On(1),On(-1)],Or=(N,Q,rt)=>{const pt=Xs.copy(rt).sub(Q),Tt=pt.length();N.position.copy(Q).add(rt).multiplyScalar(.5),N.quaternion.setFromUnitVectors(kc,pt.multiplyScalar(1/Tt)),N.scale.set(1,Tt,1)};let nn=null;const ks=6,rs=10,Ws=1.65;if($t){const N=new Ie(1.25,Ws,ks,rs);N.translate(0,-Ws/2,0),nn=new ft(N,$t),nn.position.set(0,1.72,-1.1),s.add(nn),nn.userData.base=N.getAttribute("position").array.slice(),nn.frustumCulled=!1}const Xs=Yt(),ii=Yt(),qn=Yt(),Yn=Yt(),No=[Yt(.43,.8,.02),Yt(-.43,.8,.02)];let qs=-1,Fo=0,sn=0,I=0,Y=0,tt=0;const nt=Ot.color,j=(N,Q)=>{const rt=R[0].rotation.x,pt=Math.abs(rt-Fo);Fo=rt;const Tt=!!i.parent&&i.parent.type!=="Scene",Et=Tt?Q>0?Xl(pt/Q/70,0,1):0:Xl(pt/.066/42,0,1);sn+=(Et-sn)*Math.min(1,Q*4);const Wt=Xl(-w[0].rotation.y/.45,-1,1);I+=(Wt-I)*Math.min(1,Q*10);const le=xt[0].visible&&nt.getHex()===16742912;Y+=((le?1:0)-Y)*Math.min(1,Q*6),tt+=((Tt&&sn<.08?1:0)-tt)*Math.min(1,Q*3),kt.color.copy(nt),Gt.rotation.z=I*.24*(.45+.55*Math.min(1,sn*1.5))+tt*Math.sin(N*5)*.08,Gt.rotation.x=.1-Y*.14-tt*.06,Gt.position.y=Bt.y+Y*Math.abs(Math.sin(N*18))*.05+tt*Math.abs(Math.sin(N*6))*.1,ve.rotation.y=-I*.32+tt*Math.sin(N*2.2)*.35,ve.rotation.z=I*.1,ve.rotation.x=-Y*.08-tt*.12,q.rotation.z=I*.95;const qt=Math.sin(N*(9+sn*16))*(.03+.09*sn),Ue=Math.sin(N*(9+sn*16)+1.7)*(.03+.09*sn);lt.rotation.x=Ee+sn*De+Y*De*.4+qt,ut.rotation.x=Ee+sn*De+Y*De*.4+Ue,lt.rotation.z=Math.sin(N*3.1)*.04*sn,ut.rotation.z=-lt.rotation.z,Gt.updateMatrix(),E.updateMatrix(),q.updateMatrix();for(let se=0;se<2;se++){const Nt=Uo[se],pn=Nt.sg;if(ii.copy(No[se]).applyMatrix4(Gt.matrix),qn.set(pn*.235,.07,.02).applyMatrix4(q.matrix).applyMatrix4(E.matrix),pn<0&&tt>.01){const hn=Math.abs(Math.sin(N*6));Yn.set(ii.x-.12,ii.y+.55+hn*.22,ii.z+.12),qn.lerp(Yn,tt)}const ce=ii.distanceTo(qn);Yn.copy(ii).add(qn).multiplyScalar(.5),Yn.x+=pn*Math.max(.05,.42-ce*.3),Yn.y-=Math.max(0,.95-ce)*.35+.05,Or(Nt.up,ii,Yn),Or(Nt.lo,Yn,qn),Nt.elbow.position.copy(Yn),Nt.hand.position.copy(qn),Nt.hand.quaternion.copy(Nt.lo.quaternion),Nt.hand.rotateX(-Math.PI/2)}if(nn){const se=nn.geometry.getAttribute("position"),Nt=nn.userData.base,pn=.18+sn*1.15+Y*.2,ce=Ws/rs,hn=ks+1;let Rn=0,rn=0;for(let yn=0;yn<=rs;yn++){const we=yn/rs;if(yn>0){const ln=pn*(.6+.4*we)+Math.sin(N*(6+sn*9)-yn*.9)*(.04+.14*sn)*we;let wn=Rn-ce*Math.cos(ln),$e=rn-ce*Math.sin(ln);const Zn=nn.position.z+$e>-1.95?-.66:-1.35;wn<Zn&&(wn=Math.max(Zn,Rn-ce*.15),$e=rn-Math.sqrt(Math.max(0,ce*ce-(Rn-wn)*(Rn-wn)))),Rn=wn,rn=$e}for(let ln=0;ln<hn;ln++){const wn=yn*hn+ln,$e=Nt[wn*3];se.setXYZ(wn,$e*(.62+.45*we)+Math.sin(N*8+yn*.8)*.05*we*sn,Rn,rn+Math.sin(N*13+yn*1.1+$e*3)*.06*we*(.25+sn))}}se.needsUpdate=!0,nn.geometry.computeVertexNormals()}};j(0,0);const bt=s.children.find(N=>N.material===h);return bt.onBeforeRender=()=>{const N=performance.now()/1e3;qs<0&&(qs=N-.016);const Q=N-qs;Q<.004||(qs=N,j(N,Math.min(Q,.05)))},i.traverse(N=>{N.castShadow=!1}),{root:i,body:s,wheels:R,frontWheels:w,flames:xt,glow:D,cape:void 0}}function Pf(n,t,e){const i=k_(n);return{hero:n,isPlayer:e,model:i,idx:t,s:0,d:0,yaw:0,speed:0,vy:0,hop:0,maxSpeed:40+n.speed*3.2,accel:13+n.accel*3.2,turn:1.25+n.handling*.22,steer:0,drifting:!1,driftDir:0,driftTime:0,boost:0,spin:0,spinAngle:0,sticky:0,hazed:0,blind:0,swerve:0,invuln:0,item:null,rolling:0,useTimer:0,jointTimer:0,jointEmit:0,ult:0,ultMesh:null,blazed:0,blazeAura:null,steerHist:[],surge:0,scorch:0,scorchMesh:null,finished:!1,finishTime:0,laneTarget:0,laneTimer:0,place:1,lastLap:0,pos:new U,fwd:new U(0,0,1),wheelRot:0,bumpCd:0}}class Lf{constructor(t,e){this.n=0,this.cursor=0,this.max=t,this.geo=new Be,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.grow=new Float32Array(t),this.drag=new Float32Array(t),this.grav=new Float32Array(t),this.geo.setAttribute("position",new Oe(this.pos,3).setUsage(gr)),this.geo.setAttribute("color",new Oe(this.col,3).setUsage(gr)),this.geo.setAttribute("size",new Oe(this.size,1).setUsage(gr)),this.geo.setAttribute("alpha",new Oe(this.alpha,1).setUsage(gr));const i=new fi({transparent:!0,depthWrite:!1,blending:e?ue:Cs,uniforms:{uScale:{value:400},uAlpha:{value:e?1:.45}},vertexShader:"attribute float size; attribute float alpha; attribute vec3 color; varying vec3 vC; varying float vA; uniform float uScale; void main(){ vC=color; vA=alpha; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = size * uScale / max(1.0, -mv.z); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform float uAlpha; varying vec3 vC; varying float vA; void main(){ vec2 c = gl_PointCoord-0.5; float d = length(c); if(d>0.5) discard; float a = smoothstep(0.5,0.0,d); gl_FragColor = vec4(vC, a*vA*uAlpha); }"});this.points=new pf(this.geo,i),this.points.frustumCulled=!1;for(let s=0;s<t;s++)this.life[s]=0}emit(t,e,i,s,r,o=0,a=1,l=0){const h=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos.set([t.x,t.y,t.z],h*3),this.vel.set([e.x,e.y,e.z],h*3),this.col.set([i.r,i.g,i.b],h*3),this.size[h]=s,this.life[h]=r,this.maxLife[h]=r,this.grow[h]=o,this.drag[h]=a,this.grav[h]=l,this.alpha[h]=1}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0){this.alpha[e]=0;continue}this.life[e]-=t;const i=e*3,s=Math.pow(this.drag[e],t*60);this.vel[i]*=s,this.vel[i+1]=this.vel[i+1]*s-this.grav[e]*t,this.vel[i+2]*=s,this.pos[i]+=this.vel[i]*t,this.pos[i+1]+=this.vel[i+1]*t,this.pos[i+2]+=this.vel[i+2]*t,this.size[e]+=this.grow[e]*t;const r=this.life[e]/this.maxLife[e];this.alpha[e]=Math.max(0,Math.min(1,r*1.6))}for(const e of["position","color","size","alpha"])this.geo.getAttribute(e).needsUpdate=!0}}const Ne=2,_a=[{x:0,h:4.2,col:16766720,label:"1"},{x:-12,h:2.8,col:14213375,label:"2"},{x:12,h:1.8,col:13467442,label:"3"}],Vi=-4,ud=78;function Lo(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]}class W_{constructor(t,e,i){this.group=new Ae,this.racers=[],this.spots=[],this.trims=[],this.rockets=[],this.bursts=[],this.fwTimer2=0,this.salvoDone=!1,this.fwIdx=0,this.conf=[],this.jumbo=null,this.jumboFrame=null,this.disposed=!1,this.t=0,this.fwTimer=0,this.textures=[],this.camPos=new U(0,10,60),this.camLook=new U(0,3,10),this.scene=t,this.fx=i;const s=this.group;t.add(s),this.skyMat=Cf({bot:327695,hor:2755146,top:5,n1:61695,n2:16722902,n3:16766720,sun1:16777215,sun2:16777215,sunOn:0,nebBelow:1,stars:.993,sunDir:[0,1,0]}),this.sky=new ft(new me(1400,48,24),this.skyMat),this.sky.renderOrder=-10,t.add(this.sky);const r=this.tex(dd());r.wrapS=r.wrapT=_n,r.repeat.set(6,4),this.floorMat=new Se({color:1706538,emissive:16777215,emissiveMap:r,emissiveIntensity:.8,metalness:.6,roughness:.3});const o=new ft(new zt(60,Ne,34),[new Se({color:2228275,emissive:4456550}),new Se({color:2228275,emissive:4456550}),this.floorMat,new Se({color:1114136}),new Se({color:2228275,emissive:6946944}),new Se({color:2228275})]);o.position.set(0,Ne/2,0),s.add(o);const a=this.tex(dd());a.wrapS=a.wrapT=_n,a.repeat.set(40,40);const l=new ft(new Ie(600,600),new Se({color:655380,emissive:16777215,emissiveMap:a,emissiveIntensity:.35}));l.rotation.x=-Math.PI/2,s.add(l);const h=[16722902,61695,3800852,16766720];[[0,Ne,17,60],[0,Ne,-17,60],[30,Ne,0,0],[-30,Ne,0,0]].forEach(([T,y,P,_],O)=>{const V=new Ft({color:h[O]});this.trims.push(V);const L=_?new zt(_,.3,.3):new zt(.3,.3,34),S=new ft(L,V);S.position.set(T,y+.1,P),s.add(S)});const u=this.tex(q_()),d=new ft(new Ie(60,18),new Ft({map:u,transparent:!0}));d.position.set(0,Ne+13,-18),s.add(d),this.buildMarquee(s),this.buildFireworks(s),this.buildConfetti(s);{const P=Ne+10.6,_=new ft(new zt(22+1.2,16.5+1.2,.5),new Ft({color:1703984}));_.position.set(0,P,-17.2),s.add(_),this.jumboFrame=new Ft({color:16766720,transparent:!0,opacity:.95,blending:ue,depthWrite:!1});const O=new ft(new zt(22+1.9,16.5+1.9,.3),this.jumboFrame);O.position.set(0,P,-17.45),s.add(O),new p_().load(is(e[0].kartArt),L=>{if(this.disposed){L.dispose();return}L.colorSpace=Xe,L.anisotropy=4,this.textures.push(L);const S=new ft(new Ie(22,16.5),new Ft({map:L,toneMapped:!1}));S.position.set(0,P,-16.9),s.add(S),this.jumbo=S})}_a.forEach((T,y)=>{const P=new Se({color:T.col,metalness:.9,roughness:.2,emissive:T.col,emissiveIntensity:.35}),_=new ft(new zt(8,T.h,8),P);_.position.set(T.x,Ne+T.h/2,Vi),s.add(_);const O=new ft(new Ie(4,4),new Ft({map:this.tex(X_(T.label,T.col)),transparent:!0}));O.position.set(T.x,Ne+T.h/2,Vi+4.02),s.add(O);const V=new ft(new mh(3.2,3.8,32),new Ft({color:T.col,transparent:!0,opacity:.9,blending:ue,side:pe,depthWrite:!1}));V.rotation.x=-Math.PI/2,V.position.set(T.x,Ne+T.h+.05,Vi),s.add(V);const L=new Ft({color:h[y],transparent:!0,opacity:.55,blending:ue,depthWrite:!1});this.slab(s,T.x,6,Ne,0,Ne+T.h,6,P),this.slab(s,T.x,30,0,17,Ne,6,new Se({color:2755136,emissive:h[y],emissiveIntensity:.35}));const S=new ft(new Ie(1.2,50),L);S.rotation.x=-Math.PI/2,S.position.set(T.x,.05,55),s.add(S);const x=new ft(new Ie(1.2,11),L);x.rotation.x=-Math.PI/2,x.position.set(T.x,Ne+.06,11.5),s.add(x)});const f=[16722902,61695,3800852,16766720,9055231];for(let T=0;T<5;T++){const y=new fn(7,46,24,1,!0);y.translate(0,-23,0);const P=new ft(y,new Ft({color:f[T],transparent:!0,opacity:.16,blending:ue,depthWrite:!1,side:pe}));P.position.set(-28+T*14,44,-14),P.userData.ph=T,s.add(P),this.spots.push(P)}this.trophy=new Ae;const v=new Se({color:16766720,metalness:1,roughness:.18,emissive:11171584,emissiveIntensity:.5}),M=[[0,0],[2.2,0],[2.2,.6],[.8,1],[.6,2.6],[1.2,3.2],[2.6,4.4],[3.2,6.6],[3.4,7.2],[0,7.2]].map(([T,y])=>new gt(T,y));this.trophy.add(new ft(new ys(M,32),v));for(const T of[-1,1]){const y=new ft(new _e(1.4,.3,10,24,Math.PI*1.2),v);y.position.set(T*3.2,5.2,0),y.rotation.z=T>0?-Math.PI*.6:Math.PI*1.6,this.trophy.add(y)}const m=new ft(new Ie(5,5),new Ft({map:this.tex(Rf()),transparent:!0,side:pe,blending:ue,depthWrite:!1}));m.position.y=9.4,this.trophy.add(m);const p=new ft(new _e(5,.15,8,48),new Ft({color:16766720,transparent:!0,opacity:.8,blending:ue}));p.rotation.x=Math.PI/2,p.position.y=3.6,this.trophy.add(p),this.trophy.scale.setScalar(.5),this.trophy.position.set(0,Ne+20.2,Vi-12),s.add(this.trophy);const A=new v_(16767114,400,90,1.6);A.position.set(0,22,6),s.add(A),e.forEach((T,y)=>{const P=Pf(T,y,!1);P.model.root.position.set(_a[y].x,0,ud+y*6),s.add(P.model.root),this.racers.push({kart:P,slot:y,delay:[.15,0,.3][y],parkedAt:-1})})}tex(t){const e=new $i(t);return e.colorSpace=Xe,this.textures.push(e),e}slab(t,e,i,s,r,o,a,l){const h=Math.hypot(r-i,o-s),c=new ft(new zt(a,.4,h),l);c.position.set(e,(s+o)/2-.2,(i+r)/2),c.rotation.x=Math.atan2(o-s,i-r),t.add(c)}heightAt(t,e){const i=_a[e].h;return t>30?0:t>17?Ne*(30-t)/13:t>6?Ne:t>0?Ne+i*(6-t)/6:Ne+i}get driveDone(){return this.racers.every(t=>t.parkedAt>=0)}update(t,e,i){this.t+=t;const s=this.t;this.skyMat.uniforms.uTime.value=e;const r=3.5;for(const l of this.racers){const h=l.kart,c=h.model.root,u=_a[l.slot],d=Fe.clamp((s-l.delay)/r,0,1),f=1-Math.pow(1-d,2.6),v=ud+l.slot*6,M=v+(Vi-v)*f,m=this.heightAt(M,l.slot),p=M-.8,A=this.heightAt(p,l.slot),T=d<1?(v-Vi)*2.6*Math.pow(1-d,1.6)/r:0;c.position.set(u.x+Math.sin(s*3+l.slot)*.6*(1-f),m,M),h.wheelRot+=T*t*2;for(const P of h.model.wheels)P.rotation.x=h.wheelRot;const y=d<.75;for(const P of h.model.flames)P.visible=y||l.parkedAt>=0&&Math.sin(s*6+l.slot)>.6,P.scale.set(1,1+Math.random(),1),P.material.color.setHex(y?16742912:61695);if(d<1){if(c.lookAt(u.x,A,p),y&&Math.random()<.7){const P=c.position.clone();P.y+=.8,P.z+=2.4,this.fx.emit(P,new U((Math.random()-.5)*2,1+Math.random(),4+Math.random()*3),new Ct(16750848),.9,.35,-1,.92,0)}if(Math.random()<.3){const P=c.position.clone();P.y+=.6,P.z+=2.2,this.fx.emit(P,new U(0,1.5,2),new Ct(10066346),.8,.8,1.5,.95,-.5)}}else{l.parkedAt<0&&(l.parkedAt=s,this.burst(c.position.clone().add(new U(0,3,0)),40));const P=s-l.parkedAt,_=Fe.clamp(P/.9,0,1),O=Math.PI*(1-Math.pow(1-_,3));c.rotation.set(0,Math.PI+O,0);const V=P>1?Math.max(0,Math.sin((P-1)*5+l.slot*1.3))*(l.slot===0?.9:.55):0;c.position.y=m+V,h.model.body.rotation.z=P>1?Math.sin(P*9+l.slot)*.06:0,h.model.body.position.y=Math.sin(P*40)*.04}h.model.glow.material.opacity=.45+Math.sin(s*6+l.slot)*.2}this.floorMat.emissiveIntensity=.55+Math.sin(s*4)*.3,this.trims.forEach((l,h)=>l.color.setHSL((s*.2+h*.25)%1,1,.55)),this.spots.forEach(l=>{l.rotation.z=Math.sin(s*.8+l.userData.ph)*.45,l.rotation.x=Math.cos(s*.6+l.userData.ph)*.25}),this.trophy.rotation.y=s*.8,this.trophy.position.y=Ne+20.2+Math.sin(s*1.5)*.4,this.jumboFrame&&this.jumboFrame.color.setHSL(.13+Math.sin(s*2)*.03,1,.5+Math.sin(s*5)*.1),this.fwTimer-=t,this.updateShow(t,s);const o=new U,a=new U(0,6,Vi);if(s<3.6)o.set(Math.sin(s*.3)*8,9+s*.4,52-s*3.5),a.set(0,3+s*.3,12-s*4);else{const l=(s-3.6)*.28;o.set(Math.sin(l)*36,10+Math.sin(l*.7)*2.5,Vi+Math.cos(l)*34)}this.camPos.lerp(o,1-Math.exp(-t*2.5)),this.camLook.lerp(a,1-Math.exp(-t*3)),i.position.copy(this.camPos),i.up.set(0,1,0),i.lookAt(this.camLook),i.fov=60,i.updateProjectionMatrix(),this.sky.position.copy(i.position)}buildMarquee(t){const s=Ne+19.9,r=-13.6,o=new ft(new zt(58+1.4,3.5+1.4,.6),new Ft({color:1179679}));o.position.set(0,s,r-.35),t.add(o);const a=(d,f,v,M,m)=>{const p=new ft(new zt(d,f,.3),new Ft({color:m}));p.position.set(v,s+M,r),t.add(p)};a(58+1.4,.32,0,3.5/2+.5,3800852),a(58+1.4,.32,0,-3.5/2-.5,16722902),a(.32,3.5+1.4,-58/2-.5,0,16766720),a(.32,3.5+1.4,58/2+.5,0,61695);const l=new me(.17,6,5),h=new Ft({color:16774320});for(let d=0;d<=44;d++)for(const f of[-1,1]){const v=new ft(l,h);v.position.set(-58/2+d*(58/44),s+f*(3.5/2+.5),r+.22),t.add(v)}const c=this.tex(K_());c.wrapS=_n,c.wrapT=Yi,c.repeat.set(58/3.5/Y_,1),c.anisotropy=4,this.marqueeTex=c;const u=new ft(new Ie(58,3.5),new Ft({map:c,toneMapped:!1}));u.position.set(0,s,r+.02),t.add(u)}buildFireworks(t){for(let e=0;e<8;e++){const i=new ft(new me(.6,10,8),new Ft({color:16777215})),s=new ft(new ge(.15,.5,8,8,1,!0),new Ft({color:16764006,transparent:!0,opacity:.75,blending:ue,depthWrite:!1}));i.visible=s.visible=!1,t.add(i),t.add(s),this.rockets.push({mesh:i,trail:s,vel:new U,apex:0,col:new Ct,live:!1})}}flashTex(){if(!this.textures.includes(dr)){if(!dr){const[t,e]=Lo(64,64),i=e.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.3,"rgba(255,255,255,0.6)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64),dr=new $i(t)}this.textures.push(dr)}return dr}launch(t){const e=this.rockets.find(r=>!r.live);if(!e)return;const i=[-25,-19,25,-30,19,-22,30],s=i[t%i.length]+(Math.random()-.5)*4;e.live=!0,e.mesh.visible=e.trail.visible=!0,e.mesh.position.set(s,Ne,-12-Math.random()*2),e.vel.set((Math.random()-.5)*4,34+Math.random()*5,0),e.apex=28+Math.random()*3,e.col.setHSL(xa[this.fwIdx++%xa.length],1,.6),e.mesh.material.color.copy(e.col).lerp(new Ct(16777215),.6),e.trail.material.color.copy(e.col)}explode(t,e){let s=this.bursts.find(h=>h.life<=0);if(!s){if(this.bursts.length>=10)return;const h=new Be,c=new Float32Array(300*3),u=new Float32Array(300*3),d=new Float32Array(300*3);h.setAttribute("position",new Oe(c,3).setUsage(gr)),h.setAttribute("color",new Oe(d,3));const f=new ff({size:1.5,sizeAttenuation:!0,vertexColors:!0,map:this.flashTex(),transparent:!0,blending:ue,depthWrite:!1}),v=new pf(h,f);v.frustumCulled=!1,this.group.add(v);const M=new Rv(new hf({map:this.flashTex(),transparent:!0,blending:ue,depthWrite:!1}));this.group.add(M);const m=72,p=new Be,A=new Float32Array(m*2*3),T=new Float32Array(m*3),y=new Float32Array(m*2*3);p.setAttribute("position",new Oe(A,3).setUsage(gr)),p.setAttribute("color",new Oe(y,3));const P=new Dv(p,new df({vertexColors:!0,transparent:!0,blending:ue,depthWrite:!1}));P.frustumCulled=!1,this.group.add(P),s={pts:v,pos:c,vel:u,life:0,maxLife:1,flash:M,lines:P,lpos:A,lvel:T,anchor:new U},this.bursts.push(s)}const r=s.pts.geometry.getAttribute("color"),o=new Ct(16777215),a=new Ct().setHSL(xa[(this.fwIdx+2)%xa.length],1,.62),l=13+Math.random()*3;for(let h=0;h<300;h++){const c=h%3!==0,u=new U().randomDirection(),d=c?l*(.92+Math.random()*.12):l*Math.random()*.8;s.pos.set([t.x,t.y,t.z],h*3),s.vel.set([u.x*d,u.y*d,u.z*d],h*3);const f=(h%7===0?a:e).clone().lerp(o,Math.random()*.35);r.setXYZ(h,f.r,f.g,f.b)}r.needsUpdate=!0,s.pts.geometry.getAttribute("position").needsUpdate=!0;{const h=s.lines.geometry.getAttribute("color"),c=s.lvel.length/3;s.anchor.copy(t);for(let u=0;u<c;u++){const d=new U().randomDirection(),f=l*1.15*(.8+Math.random()*.35);s.lvel.set([d.x*f,d.y*f,d.z*f],u*3);for(const M of[0,1])s.lpos.set([t.x,t.y,t.z],(u*2+M)*3);const v=(u%4===0?a:e).clone().lerp(o,Z_(u));h.setXYZ(u*2,1,1,1),h.setXYZ(u*2+1,v.r,v.g,v.b)}h.needsUpdate=!0,s.lines.geometry.getAttribute("position").needsUpdate=!0,s.lines.visible=!0,s.lines.material.opacity=1}s.life=s.maxLife=2.3+Math.random()*.5,s.pts.visible=!0,s.pts.material.opacity=1,s.flash.visible=!1,s.flash.position.copy(t),s.flash.material.color.copy(e).lerp(o,.5)}updateShow(t,e){this.marqueeTex&&(this.marqueeTex.offset.x=(this.marqueeTex.offset.x+t*.14)%1),!this.salvoDone&&e>.3&&(this.salvoDone=!0,this.launch(0),this.launch(1),this.launch(2),this.fwTimer2=.75),this.fwTimer2-=t,this.salvoDone&&this.fwTimer2<=0&&(this.fwTimer2=.6+Math.random()*.3,this.launch(3+Math.floor(Math.random()*4)),Math.random()<.6&&this.launch(Math.floor(Math.random()*3)));for(const r of this.rockets){if(!r.live)continue;r.vel.y-=6*t,r.mesh.position.addScaledVector(r.vel,t),r.trail.position.copy(r.mesh.position),r.trail.position.y-=4.2;const o=r.mesh.position.clone();o.y-=1,this.fx.emit(o,new U((Math.random()-.5)*2,-4,(Math.random()-.5)*2),r.col,2.2,.55,0,.95,2),(r.mesh.position.y>=r.apex||r.vel.y<8)&&(r.live=!1,r.mesh.visible=r.trail.visible=!1,this.explode(r.mesh.position.clone(),r.col))}for(const r of this.bursts){if(r.life<=0)continue;r.life-=t;const o=1-r.life/r.maxLife;if(r.life<=0){r.pts.visible=!1,r.flash.visible=!1,r.lines.visible=!1;continue}const a=Math.pow(.955,t*60);for(let c=0;c<r.pos.length/3;c++){const u=c*3;r.vel[u]*=a,r.vel[u+2]*=a,r.vel[u+1]=r.vel[u+1]*a-7*t,r.pos[u]+=r.vel[u]*t,r.pos[u+1]+=r.vel[u+1]*t,r.pos[u+2]+=r.vel[u+2]*t}r.pts.geometry.getAttribute("position").needsUpdate=!0;{const c=r.lvel.length/3,u=Math.max(.12,.42-o*.3);r.anchor.y-=2.5*o*t*4;for(let d=0;d<c;d++){const f=d*3;r.lvel[f]*=a,r.lvel[f+2]*=a,r.lvel[f+1]=r.lvel[f+1]*a-7*t;const v=r.lpos[d*6]+r.lvel[f]*t,M=r.lpos[d*6+1]+r.lvel[f+1]*t,m=r.lpos[d*6+2]+r.lvel[f+2]*t;r.lpos[d*6]=v,r.lpos[d*6+1]=M,r.lpos[d*6+2]=m,r.lpos[d*6+3]=v-r.lvel[f]*u,r.lpos[d*6+4]=M-r.lvel[f+1]*u,r.lpos[d*6+5]=m-r.lvel[f+2]*u}r.lines.geometry.getAttribute("position").needsUpdate=!0,r.lines.material.opacity=Math.min(1,(1-o)*1.6)}const l=r.pts.material;l.opacity=Math.min(1,(1-o)*1.8)*(.75+.25*Math.sin(r.life*40)),l.size=1.5-o*.6;const h=4+o*14;r.flash.scale.set(h,h,1),r.flash.material.opacity=Math.max(0,1-o*5)}const i=new de,s=new Wn;for(let r=0;r<this.conf.length;r++){const o=this.conf[r];o.v.y=Math.max(o.v.y-9*t,-5.5),o.p.y+=o.v.y*t,o.p.x+=(o.v.x+Math.sin(e*o.sw+o.ph)*2.2)*t,o.p.z+=Math.cos(e*o.sw*.8+o.ph)*1.2*t,o.r.x+=o.w.x*t,o.r.y+=o.w.y*t,o.r.z+=o.w.z*t,o.p.y<Ne+.1&&(o.p.y=36+Math.random()*10,o.p.x=(Math.random()-.5)*64,o.p.z=-16+Math.random()*40,o.v.y=-2-Math.random()*2),s.setFromEuler(o.r),i.compose(o.p,s,j_),this.confetti.setMatrixAt(r,i)}this.confetti.instanceMatrix.needsUpdate=!0}buildConfetti(t){const i=new Ie(1,.58),s=new Ft({side:pe,toneMapped:!1});this.confetti=new In(i,s,320),this.confetti.frustumCulled=!1;const r=[16766720,8191744,16722902,61695,16773194,16777215,16742912,11559167].map(o=>new Ct(o));for(let o=0;o<320;o++)this.conf.push({p:new U((Math.random()-.5)*64,Ne+Math.random()*40,-16+Math.random()*40),v:new U((Math.random()-.5)*1.5,-2-Math.random()*3,0),r:new Ze(Math.random()*6,Math.random()*6,Math.random()*6),w:new U((Math.random()-.5)*10,(Math.random()-.5)*10,(Math.random()-.5)*10),ph:Math.random()*6.28,sw:1.5+Math.random()*2}),this.confetti.setColorAt(o,r[o%r.length]);t.add(this.confetti)}burst(t,e){const i=Math.random();for(let s=0;s<e;s++){const r=new U().randomDirection().multiplyScalar(8+Math.random()*10);this.fx.emit(t,r,new Ct().setHSL((i+Math.random()*.25)%1,1,.6),1+Math.random(),.9+Math.random()*.6,0,.94,6)}}dispose(){this.disposed=!0;const t=new Set,e=new Set,i=s=>s.traverse(r=>{const o=r;o.geometry&&e.add(o.geometry),o.material&&(Array.isArray(o.material)?o.material:[o.material]).forEach(a=>t.add(a))});i(this.group),i(this.sky),this.confetti&&this.confetti.dispose();for(const s of this.bursts)s.flash.material.dispose();dr=null,t.forEach(s=>s.dispose()),e.forEach(s=>s.dispose()),this.textures.forEach(s=>s.dispose()),this.scene.remove(this.group),this.scene.remove(this.sky)}}function dd(){const[n,t]=Lo(128,128);return t.fillStyle="#000",t.fillRect(0,0,128,128),t.shadowBlur=8,t.lineWidth=3,t.strokeStyle="#ff2bd6",t.shadowColor="#ff2bd6",t.strokeRect(1,1,126,126),t.lineWidth=1.5,t.strokeStyle="#00f0ff",t.shadowColor="#00f0ff",t.beginPath(),t.moveTo(64,0),t.lineTo(64,128),t.moveTo(0,64),t.lineTo(128,64),t.stroke(),n}function X_(n,t){const[e,i]=Lo(128,128),s="#"+t.toString(16).padStart(6,"0");return i.font="900 110px Trebuchet MS, sans-serif",i.textAlign="center",i.textBaseline="middle",i.shadowColor="#ffffff",i.shadowBlur=16,i.fillStyle="#1a0026",i.fillText(n,64,70),i.lineWidth=6,i.strokeStyle=s,i.strokeText(n,64,70),e}function q_(){const[n,t]=Lo(1024,300),e=t.createLinearGradient(0,0,1024,0);e.addColorStop(0,"rgba(255,43,214,0)"),e.addColorStop(.5,"rgba(80,0,120,0.75)"),e.addColorStop(1,"rgba(0,240,255,0)"),t.fillStyle=e,t.fillRect(0,40,1024,220),t.shadowBlur=20,t.shadowColor="#39ff14",t.fillStyle="rgba(57,255,20,0.35)";for(const i of[60,964])t.fillRect(i-4,60,8,190);return n}const Y_=1024/200;let dr=null;function Z_(n){return n%3*.12}const xa=[.13,.33,.88,.5,.07,.76],j_=new U(1,1,1);function K_(){const[n,t]=Lo(1024,200);t.fillStyle="#07000f",t.fillRect(0,0,1024,200),t.fillStyle="rgba(90,40,120,0.35)";for(let i=6;i<200;i+=12)for(let s=6;s<1024;s+=12)t.beginPath(),t.arc(s,i,2.2,0,Math.PI*2),t.fill();t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.font="900 150px Trebuchet MS, Arial Black, sans-serif";const e="★    VICTORY    ★    VICTORY";return t.shadowBlur=34,t.shadowColor="#39ff14",t.strokeStyle="#39ff14",t.lineWidth=12,t.strokeText(e,512,106),t.shadowBlur=14,t.shadowColor="#ffd700",t.fillStyle="#ffffff",t.fillText(e,512,106),n}let ne=null,bn=null,Ri=null,ni=null;const If="ckk_sfx_vol",Df="ckk_music_vol",Mh=n=>Number.isFinite(n)?Math.min(1,Math.max(0,n)):1;function Uf(n){try{const t=localStorage.getItem(n);return t===null?1:Mh(parseFloat(t))}catch{return 1}}let lo=Uf(If),co=Uf(Df);const Nf=.22;let yh=!1,Gi=null,wh=!1;const Wc=[];let _s=null,xr=null;function J_(n){Wc.push(n)}const Io=()=>ne,Sh=()=>Ri,$_=()=>({sfx:(ni==null?void 0:ni.gain.value)??null,music:(Ri==null?void 0:Ri.gain.value)??null,master:(bn==null?void 0:bn.gain.value)??null}),So=()=>lo,bh=()=>co;function Q_(n){lo=Mh(n);try{localStorage.setItem(If,String(lo))}catch{}ni&&ne&&ni.gain.setTargetAtTime(lo,ne.currentTime,.02)}function tx(n){co=Mh(n);try{localStorage.setItem(Df,String(co))}catch{}Ri&&ne&&Ri.gain.setTargetAtTime(Nf*co,ne.currentTime,.02)}function Xc(){ne&&ne.state==="suspended"&&ne.resume()}function Eh(){wh&&ne&&ne.state==="running"&&ne.suspend()}function Fs(n){wh=n,ne&&(n?ne.suspend():ne.resume())}function Fn(){if(ne){ne.state==="suspended"&&!wh&&ne.resume(),Wc.forEach(n=>n());return}try{const n=window.AudioContext||window.webkitAudioContext;ne=new n,bn=ne.createGain(),bn.gain.value=yh?0:.5,Gi=ne.createDynamicsCompressor(),Gi.threshold.value=-16,Gi.knee.value=14,Gi.ratio.value=4,Gi.attack.value=.004,Gi.release.value=.18,bn.connect(Gi),Gi.connect(ne.destination),Ri=ne.createGain(),Ri.gain.value=Nf*co,Ri.connect(bn),ni=ne.createGain(),ni.gain.value=lo,ni.connect(bn),_s=ne.createOscillator(),_s.type="sawtooth",_s.frequency.value=50;const t=ne.createBiquadFilter();t.type="lowpass",t.frequency.value=500,xr=ne.createGain(),xr.gain.value=0,_s.connect(t),t.connect(xr),xr.connect(ni),_s.start(),Wc.forEach(e=>e())}catch{ne=null}}function Os(){return yh}function ex(n){yh=n,bn&&ne&&bn.gain.setTargetAtTime(n?0:.5,ne.currentTime,.02)}function Ma(n,t,e=1){if(!ne||!_s||!xr)return;const i=ne.currentTime;_s.frequency.setTargetAtTime((45+n*120)*e,i,.05),xr.gain.setTargetAtTime(t?.05+n*.06:0,i,.08)}function Me(n,t,e="square",i=.25,s,r=0,o){if(!ne||!bn)return;const a=ne.currentTime+r,l=ne.createOscillator(),h=ne.createGain();l.type=e,l.frequency.setValueAtTime(n,a),s&&l.frequency.exponentialRampToValueAtTime(Math.max(20,s),a+t),h.gain.setValueAtTime(i,a),h.gain.exponentialRampToValueAtTime(8e-4,a+t),l.connect(h),h.connect(ni||bn),l.start(a),l.stop(a+t+.02)}function zn(n,t=.3,e=1200,i=0){if(!ne||!bn)return;const s=ne.currentTime+i,r=Math.floor(ne.sampleRate*n),o=ne.createBuffer(1,r,ne.sampleRate),a=o.getChannelData(0);for(let u=0;u<r;u++)a[u]=(Math.random()*2-1)*(1-u/r);const l=ne.createBufferSource();l.buffer=o;const h=ne.createBiquadFilter();h.type="lowpass",h.frequency.value=e;const c=ne.createGain();c.gain.value=t,l.connect(h),h.connect(c),c.connect(ni||bn),l.start(s)}const oe={preview:()=>{Me(880,.09,"triangle",.3),Me(1320,.14,"triangle",.25,void 0,.08)},count:()=>Me(440,.25,"square",.25),go:()=>{Me(880,.5,"square",.3),Me(1320,.5,"square",.15,void 0,.05)},item:()=>{for(let n=0;n<6;n++)Me(500+n*120,.06,"square",.12,void 0,n*.05)},roll:()=>Me(700+Math.random()*500,.04,"square",.08),got:()=>{Me(660,.1,"triangle",.25),Me(990,.18,"triangle",.25,void 0,.09)},boost:()=>Me(200,.5,"sawtooth",.2,900),turbo:()=>{Me(300,.35,"square",.2,1200),zn(.3,.15,3e3)},fire:()=>{Me(600,.2,"square",.2,150),zn(.15,.2,2e3)},drop:()=>Me(300,.15,"triangle",.25,120),boom:()=>{zn(.8,.6,700),Me(120,.6,"sawtooth",.3,30)},hit:()=>{Me(400,.3,"sawtooth",.25,60),zn(.25,.25,1500)},splat:()=>{zn(.3,.3,500),Me(180,.25,"sine",.3,60)},smoke:()=>zn(.5,.12,900),paper:()=>{zn(.25,.3,4e3),Me(1200,.1,"triangle",.12,400)},lock:()=>{Me(1500,.08,"square",.15),Me(1500,.08,"square",.15,void 0,.15)},bump:()=>Me(140,.12,"square",.18,70),lap:()=>{[523,659,784,1046].forEach((n,t)=>Me(n,.15,"square",.2,void 0,t*.1))},win:()=>{[523,659,784,1046,784,1046,1318].forEach((n,t)=>Me(n,.2,"square",.22,void 0,t*.13))},roar:()=>{zn(1.4,.55,500),Me(70,1.3,"sawtooth",.35,140),Me(105,1.1,"sawtooth",.22,210,.05),Me(420,.5,"square",.12,840,.15)},pulse:()=>{for(let n=0;n<4;n++)Me(95-n*8,.22,"sine",.5,40,n*.16);Me(55,1,"sawtooth",.18,30),zn(.7,.18,300)},surge:()=>{zn(.9,.35,5e3),Me(220,.8,"sawtooth",.2,1400),Me(330,.6,"square",.08,1800,.08)},roach:()=>{zn(.4,.22,6e3),Me(1800,.45,"triangle",.12,600)},scorch:()=>{zn(.5,.3,1800),Me(240,.3,"sawtooth",.18,80)},lose:()=>{[523,466,415,349].forEach((n,t)=>Me(n,.3,"triangle",.25,void 0,t*.2))}},ho=["auto","grandprix","island","rainbow","haunted","desert","volcano","snowland","off"],Rs={auto:"AUTO",grandprix:"Grand Prix",island:"Island",rainbow:"Rainbow",haunted:"Haunted Swing",desert:"Desert",volcano:"Volcano Rock",snowland:"Snowland",off:"OFF"},Qa={auto:"🎵",grandprix:"🏁",island:"🌴",rainbow:"🌈",haunted:"👻",desert:"🏜️",volcano:"🌋",snowland:"❄️",off:"🔇"},Th={cosmic:"grandprix",haze:"grandprix",skyline:"grandprix",beach:"island",jungle:"island",rainbow:"rainbow",nexus:"rainbow",graveyard:"haunted",castle:"haunted",desert:"desert",volcano:"volcano",ice:"snowland"},Zt=n=>440*Math.pow(2,(n-69)/12),ss=()=>Io(),jr={};let fd=null;function pd(n){const t=ss();if(fd!==t){fd=t;for(const r in jr)delete jr[r]}if(jr[n])return jr[n];const e=48,i=new Float32Array(e),s=new Float32Array(e);return[0,1,.55,.4,.3,0,.16,0,.1].forEach((r,o)=>{s[o]=r}),jr[n]=t.createPeriodicWave(i,s)}let Kr=null;function nx(n){if(!Kr||Kr.sampleRate!==n.sampleRate){Kr=n.createBuffer(1,n.sampleRate,n.sampleRate);const t=Kr.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}return Kr}function jt(n){const t=ss(),e=t.createOscillator();n.wave?e.setPeriodicWave(n.wave):e.type=n.type??"sine",e.frequency.setValueAtTime(n.glide??n.f,n.t),n.glide&&n.glide!==n.f&&e.frequency.exponentialRampToValueAtTime(n.f,n.t+(n.glideT??.08)),n.det&&(e.detune.value=n.det);let i=e;if(n.lp){const o=t.createBiquadFilter();o.type="lowpass",o.Q.value=n.q??.8,o.frequency.setValueAtTime(n.lpFrom??n.lp,n.t),n.lpFrom&&o.frequency.exponentialRampToValueAtTime(n.lp,n.t+Math.min(n.dur*.7,.25)),e.connect(o),i=o}const s=t.createGain(),r=n.a??.004;if(s.gain.setValueAtTime(1e-4,n.t),s.gain.linearRampToValueAtTime(n.vol,n.t+r),n.hold){const o=Math.min(.12,n.dur*.4);s.gain.setValueAtTime(n.vol,Math.max(n.t+r,n.t+n.dur-o)),s.gain.linearRampToValueAtTime(1e-4,n.t+n.dur)}else s.gain.exponentialRampToValueAtTime(1e-4,n.t+n.dur);if(i.connect(s),s.connect(n.d),n.vib){const o=t.createOscillator();o.frequency.value=n.vib;const a=t.createGain();a.gain.setValueAtTime(0,n.t),a.gain.linearRampToValueAtTime(n.vibD??15,n.t+(n.vibDelay??.15)),o.connect(a),a.connect(e.detune),o.start(n.t),o.stop(n.t+n.dur+.05)}e.start(n.t),e.stop(n.t+n.dur+.05)}function An(n){const t=ss(),e=t.createBufferSource();e.buffer=nx(t),e.loop=!0;const i=t.createBiquadFilter();i.type=n.type??"highpass",i.frequency.value=n.f??6e3,i.Q.value=n.q??.7;const s=t.createGain();s.gain.setValueAtTime(n.vol,n.t),s.gain.exponentialRampToValueAtTime(1e-4,n.t+n.dur),e.connect(i),i.connect(s),s.connect(n.d),e.start(n.t,Math.random()*.5),e.stop(n.t+n.dur+.03)}function $n(n,t,e=.85,i=150,s=46,r=.28){const o=ss(),a=o.createOscillator();a.type="sine",a.frequency.setValueAtTime(i,t),a.frequency.exponentialRampToValueAtTime(s,t+.1);const l=o.createGain();l.gain.setValueAtTime(e,t),l.gain.exponentialRampToValueAtTime(1e-4,t+r),a.connect(l),l.connect(n),a.start(t),a.stop(t+r+.03),An({t,dur:.012,vol:e*.25,d:n,f:2500})}const Qn=(n,t,e=.3,i=190)=>{An({t,dur:.16,vol:e,d:n,type:"bandpass",f:2200,q:.8}),jt({f:i,glide:i*1.7,glideT:.04,t,dur:.11,vol:e*.6,d:n,type:"triangle"})},md=(n,t,e=.22)=>{for(let i=0;i<3;i++)An({t:t+i*.011,dur:.025,vol:e,d:n,type:"bandpass",f:1500,q:1});An({t:t+.03,dur:.14,vol:e*.7,d:n,type:"bandpass",f:1400,q:.9})},Xi=(n,t,e=.04,i=!1)=>An({t,dur:i?.22:.04,vol:e,d:n,f:7500}),gd=(n,t,e=.2)=>{jt({f:1750,t,dur:.035,vol:e,d:n,type:"square"}),An({t,dur:.04,vol:e*.5,d:n,type:"bandpass",f:3e3})},Mr=(n,t,e=.12)=>An({t,dur:1.3,vol:e,d:n,f:3500}),vd=(n,t,e,i,s)=>{jt({f:t,t:e,dur:i,vol:s,d:n,a:.006}),jt({f:t,t:e,dur:i,vol:s*.4,d:n,det:5,a:.006}),jt({f:t*4,t:e,dur:.22,vol:s*.2,d:n})},qc=(n,t,e,i,s)=>{for(const r of[-7,7])jt({f:t,t:e,dur:i,vol:s,d:n,type:"sawtooth",det:r,lp:2600,lpFrom:700,a:.015,hold:!0})};function Bs(n,t,e,i,s,r=3.5,o=2){const a=ss(),l=a.createOscillator(),h=a.createOscillator(),c=a.createGain(),u=a.createGain();l.frequency.value=t,h.frequency.value=t*r,c.gain.setValueAtTime(t*o,e),c.gain.exponentialRampToValueAtTime(t*.05,e+i),u.gain.setValueAtTime(s,e),u.gain.exponentialRampToValueAtTime(1e-4,e+i),h.connect(c),c.connect(l.frequency),l.connect(u),u.connect(n),l.start(e),h.start(e),l.stop(e+i+.05),h.stop(e+i+.05)}const wi=(...n)=>n.map(t=>t.split(",").map(e=>e.trim().split(/\s+/).map(Number))),ms=(n,t,e,i)=>{for(const[s,r,o]of n[t])s===e&&i(r,o)},ya=(n,t,e,i,s=.07)=>{for(const r of[-6,6])jt({f:t,t:e,dur:i,vol:s*.7,d:n,type:"sawtooth",det:r,lp:3200,lpFrom:800,q:1.4,a:.02,hold:!0,vib:5.5,vibD:14,vibDelay:.16});jt({f:t,t:e,dur:i,vol:s*.45,d:n,type:"square",lp:1900,a:.02,hold:!0})},Ff=(n,t,e,i,s)=>t.forEach(r=>{for(const o of[-8,8])jt({f:Zt(r+12),t:e,dur:i,vol:s,d:n,type:"sawtooth",det:o,lp:3400,lpFrom:1e3,q:1.2,a:.008})}),Ha=(n,t,e,i,s=.34)=>{jt({f:t,t:e,dur:i,vol:s,d:n,type:"sawtooth",lp:420,lpFrom:2800,q:2.2,a:.003}),jt({f:t,t:e,dur:i*.9,vol:s*.8,d:n,a:.004}),jt({f:t*2,t:e,dur:.05,vol:s*.22,d:n,type:"square",lp:2600,a:.002})},_d=(n,t,e,i,s)=>{const r=Math.max(i,.32);jt({f:t,t:e,dur:r,vol:s,d:n,a:.004}),jt({f:t*2,t:e,dur:r*.6,vol:s*.5,d:n,a:.004}),jt({f:t*3.01,t:e,dur:r*.3,vol:s*.16,d:n,a:.003}),Bs(n,t,e,r*.5,s*.2,2,.7)},ix=(n,t,e,i)=>{jt({f:t,t:e,dur:.3,vol:i,d:n,a:.002}),jt({f:t*4,t:e,dur:.06,vol:i*.5,d:n,a:.001})},Si=(n,t,e,i,s)=>Bs(n,t,e,i,s,3.5,.9),ql=(n,t,e,i,s)=>{jt({f:t,t:e,dur:i,vol:s,d:n,type:"triangle",a:.003}),jt({f:t*2,t:e,dur:i*.45,vol:s*.35,d:n,a:.003}),jt({f:t*3,t:e,dur:.08,vol:s*.12,d:n,a:.002})},sx=(n,t,e,i,s)=>{jt({f:t,t:e,dur:Math.min(i,.35),vol:s,d:n,type:"sawtooth",lp:2400,lpFrom:6500,q:1,a:.002}),jt({f:t*2,t:e,dur:.1,vol:s*.35,d:n,type:"square",lp:5e3,a:.002})},xd=(n,t,e,i,s)=>{jt({f:t,t:e,dur:i,vol:s,d:n,a:.05,hold:!0,vib:5.2,vibD:12,vibDelay:.12}),jt({f:t*2,t:e,dur:i,vol:s*.18,d:n,type:"triangle",a:.05,hold:!0}),An({t:e,dur:Math.min(i,.12),vol:s*.25,d:n,type:"bandpass",f:t*2,q:2})},rx=(n,t,e,i,s)=>t.forEach(r=>{for(const o of[-10,10])jt({f:Zt(r),t:e,dur:i,vol:s,d:n,type:"sawtooth",det:o,lp:2300,a:.18,hold:!0,vib:4.8,vibD:6,vibDelay:.4})}),ox=(n,t,e,i,s)=>t.forEach((r,o)=>{const a=e+o*.011;jt({f:Zt(r),t:a,dur:i,vol:s,d:n,type:"triangle",a:.003}),jt({f:Zt(r),t:a,dur:i*.7,vol:s*.6,d:n,type:"sawtooth",lp:1400,lpFrom:3200,a:.002})}),ax=(n,t,e,i,s)=>{jt({f:t,t:e,dur:i,vol:s,d:n,type:"square",lp:700,lpFrom:3800,q:1.5,a:.002}),jt({f:t*2,t:e,dur:i*.6,vol:s*.4,d:n,type:"sawtooth",lp:2400,lpFrom:5e3,a:.002})},Md=(n,t,e,i=.2)=>{const s=e?330:205;jt({f:s,glide:s*1.35,glideT:.025,t,dur:.14,vol:i,d:n,a:.002}),An({t,dur:.03,vol:i*.4,d:n,type:"bandpass",f:1400,q:1.2})},Yl=(n,t,e,i=.3)=>jt({f:e,glide:e*1.5,glideT:.06,t,dur:.22,vol:i,d:n,a:.002}),yd=(n,t,e=.03)=>An({t,dur:.05,vol:e,d:n,f:5800}),Zl=(n,t,e=.035)=>{An({t,dur:.1,vol:e,d:n,f:8500});for(const i of[2600,3400])Bs(n,i,t,.08,e*.12,5.1,.5)},wd=(n,t,e=.12)=>{An({t,dur:.2,vol:e,d:n,type:"bandpass",f:3600,q:.6}),jt({f:180,t,dur:.07,vol:e*.5,d:n,type:"triangle"})},lx=(n,t,e=.035)=>{An({t,dur:.3,vol:e,d:n,f:9e3}),Bs(n,3300,t,.25,e*.15,3.7,.6)},cx=(n,t,e=.014)=>{for(const i of[2400,3100,3900])Bs(n,i,t+Math.random()*.012,.13,e,5.1,.4);An({t,dur:.06,vol:e*1.2,d:n,f:9500})},hx={0:[0,2],3:[12,1],6:[7,1],8:[0,2],10:[12,1],11:[7,1],14:[5,1]};function jl(n,t,e,i,s){const r=t%16,o=(t>>4)%8,a=n.bus,l=s.CH[o],h=s.ROOT[o],c=s.ROOT[(o+1)%8],u=s.lv;r===0&&l.forEach((f,v)=>vd(a,Zt(f),e+v*.008,i*5,.06)),(r===6||r===10||r===3&&o%2===1)&&l.slice(1).forEach(f=>vd(a,Zt(f),e,i*1.8,.045)),s.stabs&&(r===2&&o%2===0||r===14&&o%2===1||r===8&&o%4===3)&&Ff(a,l.slice(0,3),e,i*1.6,.04);const d=hx[r];d&&!(u<.7&&(r===3||r===11||r===14))&&Ha(a,Zt(h+12+d[0]),e,i*d[1],.3*(.7+.3*u)),r===15&&o%2===1&&Ha(a,Zt(c+11),e,i,.2),(r===0||r===8)&&jt({f:Zt(h),t:e,dur:i*3,vol:.22,d:a,a:.01}),(r===0||r===10||u>.7&&r===7)&&$n(a,e,.62+.18*u,140,50,.2),(r===4||r===12)&&Qn(a,e,.14+.12*u,200),u>.7&&(r===7||r===15||r===9)&&o%2===0&&Qn(a,e,.04,220),u>.7&&o%4===3&&r>=12&&r%2===0&&Qn(a,e,.06,220),r%2===0&&Xi(a,e,(r%4===2?.04:.026)*(.5+.5*u)),r===14&&u>.7&&Xi(a,e,.045,!0),r===0&&o%4===0&&u>.7&&Mr(a,e,o===0?.09:.05),ms(s.M,o,r,(f,v)=>s.lead(a,Zt(f),e,i*v*.92))}const Ah={grandprix:(()=>{const n={ROOT:[36,33,38,31,40,33,29,31],CH:[[64,67,71,74],[61,64,67,71],[65,69,72,76],[59,65,69,76],[59,62,67,71],[61,64,67,71],[60,64,65,69],[59,65,69,74]],M:wi("0 79 2, 3 76 1, 4 79 2, 6 84 3, 10 83 2, 12 79 4","0 81 3, 4 79 1, 5 76 2, 8 73 2, 10 76 2, 12 81 4","0 77 2, 2 81 2, 4 84 3, 8 81 2, 10 77 2, 12 76 2, 14 74 2","0 79 3, 4 77 1, 5 76 1, 6 74 2, 8 71 4, 12 74 2, 14 77 2","0 79 2, 2 83 2, 4 86 3, 8 83 2, 10 79 2, 12 83 4","0 85 2, 2 81 2, 4 76 3, 8 73 2, 10 76 2, 12 81 4","0 84 3, 4 81 2, 6 77 2, 8 81 2, 10 84 2, 12 86 2, 14 84 2","0 83 3, 4 79 1, 5 77 1, 6 79 2, 8 84 4, 12 79 2, 14 83 2"),lead:(t,e,i,s)=>ya(t,e,i,s,.07),lv:1,stabs:!0};return{bpm:134,swing:.08,step:(t,e,i,s)=>jl(t,e,i,s,n)}})(),menu:(()=>{const n={ROOT:[43,40,45,38,47,40,45,38],CH:[[59,62,66,69],[55,59,62,67],[55,60,64,67],[57,60,64,66],[57,62,66,71],[56,59,62,66],[55,60,64,67],[57,60,64,66]],M:wi("0 79 2, 3 83 2, 6 86 3, 10 83 2, 12 79 2, 14 81 2","0 83 2, 3 79 2, 6 76 3, 10 79 2, 12 83 4","0 84 2, 3 81 2, 6 84 2, 8 88 3, 12 86 2, 14 84 2","0 81 2, 3 78 2, 6 74 2, 8 78 2, 10 81 2, 12 84 4","0 86 3, 4 83 2, 6 78 2, 8 83 2, 10 86 2, 12 83 4","0 83 2, 2 80 2, 4 76 2, 6 80 2, 8 83 2, 10 86 2, 12 88 4","0 88 3, 4 84 2, 6 81 2, 8 84 2, 10 88 2, 12 86 2, 14 84 2","0 81 2, 2 84 2, 4 86 4, 8 81 2, 10 78 2, 12 74 4"),lead:(t,e,i,s)=>{for(const r of[-5,5])jt({f:e,t:i,dur:s,vol:.04,d:t,type:"sawtooth",det:r,lp:1700,lpFrom:600,q:2,a:.03,hold:!0,vib:5,vibD:12,vibDelay:.2})},lv:.55,stabs:!1};return{bpm:122,swing:.1,step:(t,e,i,s)=>jl(t,e,i,s,n)}})(),island:(()=>{const n=[43,40,36,38,35,40,33,38],t=[[55,59,62],[55,59,64],[55,60,64],[54,57,60,62],[54,59,62],[55,59,64],[55,57,60,64],[54,57,60,62]],e=wi("0 79 2, 3 83 2, 6 86 2, 8 83 2, 11 79 2, 14 81 2","0 83 2, 3 79 2, 6 76 2, 8 79 3, 12 83 2, 14 86 2","0 84 2, 3 88 2, 6 84 2, 8 79 2, 11 84 2, 14 79 2","0 81 2, 3 78 2, 6 74 2, 8 78 2, 10 81 2, 12 86 4","0 86 2, 3 83 2, 6 78 2, 8 83 2, 11 86 2, 14 83 2","0 88 3, 4 86 1, 5 83 2, 8 79 2, 11 83 2, 14 86 2","0 88 2, 3 84 2, 6 81 2, 8 84 2, 11 88 2, 14 86 2","0 86 2, 3 84 2, 6 81 2, 8 78 3, 12 81 2, 14 83 2"),i={0:[0,2.5],6:[7,1.5],8:[0,2.5],11:[7,1.5],14:[12,1.5]};return{bpm:124,swing:.04,step(s,r,o,a){const l=r%16,h=(r>>4)%8,c=s.bus,u=t[h],d=i[l];if(d){const f=Zt(n[h]+d[0]);jt({f,t:o,dur:a*d[1],vol:.34,d:c,type:"triangle",a:.006}),jt({f,t:o,dur:a*d[1],vol:.2,d:c,type:"sawtooth",lp:600,lpFrom:1500,a:.005})}(l===2||l===6||l===10||l===14)&&ox(c,u,o,a*1.6,.04),(l===4||l===12)&&ix(c,Zt(u[l/4%u.length]+12),o,.05),(l===0||l===8||l===11&&h%2===1)&&$n(c,o,.6,130,50,.2),(l===4||l===12)&&gd(c,o,.14),(l===3||l===6||l===14)&&Md(c,o,!0,.15),(l===8||l===11)&&Md(c,o,!1,.17),yd(c,o,l%4===0?.04:.024),l===14&&h%2===1&&Zl(c,o,.04),ms(e,h,l,(f,v)=>_d(c,Zt(f),o,a*v,.1)),h>=4&&l%4===0&&_d(c,Zt(t[h][0]+12),o,a*2,.025)}}})(),rainbow:(()=>{const n=[38,33,35,31,31,33,35,33],t=[[62,66,69,74],[61,64,69,73],[62,66,71,74],[59,62,67,71],[59,62,67,71],[61,64,69,73],[62,66,71,74],[61,64,69,73]],e=wi("0 78 2, 2 81 2, 4 86 4, 8 85 2, 10 86 2, 12 88 4","0 85 3, 4 81 2, 6 85 2, 8 88 4, 12 86 2, 14 85 2","0 86 3, 4 83 2, 6 86 2, 8 90 4, 12 88 2, 14 86 2","0 83 2, 2 86 2, 4 88 2, 6 86 2, 8 83 4, 12 79 2, 14 83 2","0 86 4, 4 83 2, 6 79 2, 8 83 2, 10 86 2, 12 88 4","0 90 4, 4 88 2, 6 85 2, 8 81 2, 10 85 2, 12 88 4","0 90 2, 2 88 2, 4 86 4, 8 83 2, 10 86 2, 12 90 4","0 88 3, 4 85 2, 6 81 2, 8 85 4, 12 88 2, 14 85 2");return{bpm:142,swing:0,step(i,s,r,o){const a=s%16,l=(s>>4)%8,h=i.bus,c=t[l],u=n[l];if(a===0&&rx(h,c,r,o*15.6,.014),a%4===0||a%4===2||a%4===3){const d=Zt(u+(a%4===3?12:0));jt({f:d,t:r,dur:o*1.5,vol:.3,d:h,type:"triangle",a:.005}),jt({f:d,t:r,dur:o*1.2,vol:.14,d:h,type:"sawtooth",lp:700,lpFrom:1600,a:.004})}if(a%4===0&&$n(h,r,.74,150,50,.2),a===15&&l%2===1&&$n(h,r,.5),(a===4||a===12)&&(Qn(h,r,.26,210),md(h,r,.08)),l%4===3&&a>=12&&Qn(h,r,.07+(a-12)*.025,220),a%4===2?Xi(h,r,.06,!0):a%2===0&&Xi(h,r,.03),a%2===1&&Zl(h,r,.02),a===0&&l%4===0&&Mr(h,r,.1),a%2===0){const d=[0,1,2,3,2,1,2,3][a/2%8];Si(h,Zt(c[d]+24),r,o*3,.026)}ms(e,l,a,(d,f)=>{ya(h,Zt(d),r,o*f*.93,.065),jt({f:Zt(d-12),t:r,dur:o*f*.93,vol:.02,d:h,type:"sawtooth",lp:2e3,a:.03,hold:!0}),f>=3&&Si(h,Zt(d+12),r,.7,.03)})}}})(),haunted:(()=>{const n=[[57,60,64],[57,60,65],[57,62,65],[56,59,62,64],[57,60,64],[55,60,64],[57,60,65],[56,59,62,64]],t=[[45,47,48,52],[41,43,45,48],[38,41,45,41],[40,44,47,46],[45,48,52,48],[48,52,55,52],[41,45,48,45],[40,44,47,46]],e=wi("0 81 1, 1 84 1, 2 88 2, 4 86 2, 6 84 2, 8 81 2, 10 80 2, 12 81 4","0 77 1, 1 81 1, 2 84 2, 4 83 2, 6 81 2, 8 77 4, 12 79 2, 14 77 2","0 74 1, 1 77 1, 2 81 2, 4 79 2, 6 77 2, 8 74 2, 10 77 2, 12 81 4","0 80 2, 2 83 2, 4 86 2, 6 83 2, 8 80 2, 10 83 2, 12 88 2, 14 87 2","0 88 2, 2 86 1, 3 84 1, 4 81 4, 8 84 2, 10 86 2, 12 88 4","0 84 2, 2 88 2, 4 91 2, 6 88 2, 8 84 4, 12 79 2, 14 84 2","0 89 2, 2 88 1, 3 87 1, 4 86 2, 6 84 2, 8 81 2, 10 84 2, 12 89 4","0 88 2, 2 86 2, 4 83 2, 6 80 2, 8 76 2, 10 80 2, 12 83 2, 14 87 2");return{bpm:132,swing:0,step(i,s,r,o){const a=s%16,l=(s>>4)%8,h=i.bus,c=n[l],u=r+(a%4===2?o*.62:0);if(a===0&&c.forEach(d=>jt({f:Zt(d-12),t:u,dur:o*15.5,vol:.022,d:h,wave:pd("organ"),lp:1600,a:.12,hold:!0,vib:5,vibD:14,vibDelay:.3})),a%4===0){const d=t[l][a/4];Ha(h,Zt(d+12),u,o*3,.2),jt({f:Zt(d),t:u,dur:o*3,vol:.22,d:h,a:.01})}(a===4||a===12)&&(c.forEach(d=>jt({f:Zt(d),t:u,dur:o*2,vol:.03,d:h,wave:pd("organ"),lp:2600,lpFrom:4200,a:.004})),wd(h,u,.14)),(a===0||a===8&&l%2===1)&&$n(h,u,.5,120,48,.2),(a===0||a===4||a===6||a===8||a===12||a===14)&&lx(h,u,a%4===2?.03:.04),(a===4||a===12)&&Xi(h,u,.035),a===10&&l%2===0&&gd(h,u,.06),l%4===3&&a>=12&&a%2===0&&wd(h,u,.05),ms(e,l,a,(d,f)=>sx(h,Zt(d),u,o*f,.08)),a===0&&l%4===1&&Si(h,Zt(n[l][2]+31),u,1.2,.025),a===8&&l===3&&Si(h,Zt(100),u,1,.02)}}})(),desert:(()=>{const n=[40,41,40,45,45,43,41,40],t=[[56,59,62,65],[57,60,65],[56,59,62,65],[57,60,64],[57,60,64],[55,59,62],[57,60,65],[56,59,62,65]],e=wi("0 76 2, 2 80 2, 4 83 3, 8 84 2, 10 83 2, 12 80 2, 14 77 2","0 77 2, 2 81 2, 4 84 3, 8 86 2, 10 84 2, 12 81 4","0 83 2, 2 80 2, 4 76 2, 6 80 2, 8 83 4, 12 84 2, 14 83 2","0 81 3, 4 84 2, 6 88 2, 8 86 2, 10 84 2, 12 81 2, 14 83 2","0 88 3, 4 84 1, 5 86 1, 6 88 2, 8 86 2, 10 84 2, 12 81 4","0 83 2, 2 86 2, 4 88 2, 6 86 2, 8 83 4, 12 79 2, 14 83 2","0 84 2, 2 81 2, 4 77 2, 6 81 2, 8 84 4, 12 89 2, 14 88 2","0 88 2, 2 86 2, 4 84 2, 6 83 2, 8 80 2, 10 83 2, 12 76 4"),i={0:[0,1.5],3:[12,1],5:[0,1],7:[7,1],8:[0,1.5],10:[12,1],11:[7,1],14:[5,1]};return{bpm:128,swing:.06,step(s,r,o,a){const l=r%16,h=(r>>4)%8,c=s.bus,u=t[h],d=i[l];d&&Ha(c,Zt(n[h]+12+d[0]),o,a*d[1],.28),(l===0||l===3||l===6||l===10||l===13)&&u.slice(0,3).forEach(f=>ax(c,Zt(f),o,a*1.1,.045)),(l===0||l===7||l===10)&&$n(c,o,.68,135,50,.2),(l===4||l===12)&&(Qn(c,o,.2,200),md(c,o,.06)),(l===3||l===11)&&Yl(c,o,150,.18),l===6&&Yl(c,o,190,.14),h%4===3&&l>=12&&Yl(c,o,120+(l-12)*25,.2),yd(c,o,l%4===0?.045:.026),l%4===2&&Zl(c,o,.025),ms(e,h,l,(f,v)=>{xd(c,Zt(f),o,a*v*.92,.1),h>=4&&ya(c,Zt(f-12),o,a*v*.9,.03)}),l===0&&h%2===0&&jt({f:Zt(n[h]+24),t:o,dur:a*6,vol:.02,d:c,type:"triangle",a:.02,hold:!0,vib:5,vibD:10})}}})(),volcano:(()=>{const n=[40,36,43,38,40,36,38,35],t=wi("0 83 3, 3 83 1, 4 86 3, 8 88 4, 12 86 2, 14 83 2","0 84 3, 3 84 1, 4 88 3, 8 86 4, 12 84 2, 14 81 2","0 86 3, 3 83 1, 4 79 3, 8 83 4, 12 86 2, 14 91 2","0 90 4, 4 86 2, 6 81 2, 8 78 2, 10 81 2, 12 86 4","0 88 2, 2 91 2, 4 88 2, 6 86 2, 8 83 4, 12 79 2, 14 83 2","0 88 2, 2 84 2, 4 79 2, 6 84 2, 8 88 4, 12 91 2, 14 88 2","0 90 2, 2 86 2, 4 81 2, 6 86 2, 8 90 4, 12 86 4","0 87 2, 2 90 2, 4 87 2, 6 83 2, 8 90 2, 10 87 2, 12 83 4"),e=[[64,67,71],[60,64,67],[62,67,71],[62,66,69],[64,67,71],[60,64,67],[62,66,69],[59,63,66,69]],i=[0,3,4,6,8,11,12,14];return{bpm:146,swing:0,setup(s){const r=ss(),o=r.createGain(),a=r.createWaveShaper(),l=new Float32Array(1024);for(let u=0;u<1024;u++){const d=u/511.5-1;l[u]=Math.tanh(d*4)}a.curve=l,a.oversample="2x";const h=r.createBiquadFilter();h.type="lowpass",h.frequency.value=3600;const c=r.createGain();c.gain.value=.55,o.connect(a),a.connect(h),h.connect(c),c.connect(s.bus),s.fx.dist=o,s.nodes.push(o,a,h,c)},step(s,r,o,a){const l=r%16,h=(r>>4)%8,c=s.bus,u=n[h]+12;if(i.includes(l)){const d=a*(l%4===0?1.6:.8);for(const[f,v]of[[0,-5],[7,5],[12,0]])jt({f:Zt(u+12+f),t:o,dur:d,vol:.05,d:s.fx.dist,type:"sawtooth",det:v,a:.004})}l%2===0&&jt({f:Zt(u-12+(l%8===6?12:0)),t:o,dur:a*1.5,vol:.3,d:c,type:"triangle",a:.004}),(l===0||l===8||h%2===1&&l===10||l===3||l===6||l===11)&&$n(c,o,.66,140,50,.14),(l===4||l===12)&&Qn(c,o,.28,210),h%4===3&&l>=12&&Qn(c,o,.1+(l-12)*.03,220),Xi(c,o,l%2===0?.04:.02),l===0&&h%4===0&&Mr(c,o,h===0?.12:.08),(l===0||h%4===3&&(l===6||l===10)||l===8)&&Ff(c,e[h],o,a*1.4,.04),ms(t,h,l,(d,f)=>jt({f:Zt(d),t:o,dur:a*f*.95,vol:.058,d:c,type:"sawtooth",lp:4300,lpFrom:2200,a:.015,vib:5.5,vibD:22,vibDelay:.22,hold:!0}))}}})(),snowland:(()=>{const n=[41,38,34,36,34,33,31,36],t=[[57,60,64,67],[57,60,65,69],[58,62,65,69],[58,64,67,70],[57,62,65,69],[55,60,64,67],[58,62,65,69],[58,64,67,70]],e=wi("0 84 2, 2 81 2, 4 84 2, 6 89 3, 10 88 2, 12 84 4","0 86 2, 2 84 2, 4 81 2, 6 86 3, 10 84 2, 12 81 4","0 82 2, 2 86 2, 4 89 3, 8 86 2, 10 82 2, 12 86 2, 14 84 2","0 84 2, 2 88 2, 4 82 2, 6 84 2, 8 79 4, 12 81 2, 14 82 2","0 86 2, 2 89 2, 4 88 2, 6 86 2, 8 89 4, 12 86 2, 14 84 2","0 88 2, 2 84 2, 4 81 2, 6 84 2, 8 88 4, 12 91 2, 14 88 2","0 89 2, 2 86 2, 4 82 2, 6 86 2, 8 89 3, 12 91 2, 14 89 2","0 88 2, 2 84 2, 4 79 2, 6 82 2, 8 84 4, 12 88 2, 14 84 2"),i={0:[0,2],3:[7,1],6:[12,1],8:[0,2],11:[7,1.5],14:[5,1]};return{bpm:130,swing:.06,step(s,r,o,a){const l=r%16,h=(r>>4)%8,c=s.bus,u=t[h],d=i[l];if(d){const f=Zt(n[h]+12+d[0]);jt({f,t:o,dur:a*d[1],vol:.3,d:c,type:"triangle",a:.005}),jt({f,t:o,dur:a*d[1],vol:.12,d:c,type:"sawtooth",lp:500,lpFrom:2200,a:.004})}l===0&&u.forEach((f,v)=>ql(c,Zt(f),o+v*.01,a*4,.045)),(l===6||l===10)&&u.slice(1).forEach(f=>ql(c,Zt(f),o,a*1.5,.032)),(l===0||l===7||l===10)&&$n(c,o,.62,140,50,.2),(l===4||l===12)&&Qn(c,o,.18,210),l%2===0&&Xi(c,o,l%4===2?.035:.022),l%2===0&&cx(c,o,l%4===0?.018:.012),l%4===0&&Si(c,Zt(u[(l/4+h)%u.length]+24),o,.9,.03),h%4===3&&l>=12&&Qn(c,o,.05+(l-12)*.02,220),ms(e,h,l,(f,v)=>{ql(c,Zt(f),o,a*v+.15,.08),(h>=4||v>=3)&&xd(c,Zt(f),o,a*v*.9,.04),v>=3&&Si(c,Zt(f+12),o,.8,.03)})}}})(),podium:(()=>{const n={ROOT:[36,33,38,31,36,40,29,31],CH:[[64,67,71,74],[60,64,67,71],[65,69,72,76],[59,65,69,74],[64,67,71,74],[56,59,62,66],[60,64,65,69],[59,65,69,74]],M:wi("0 84 2, 2 88 2, 4 91 3, 8 88 2, 10 84 2, 12 88 4","0 81 2, 2 84 2, 4 88 3, 8 84 2, 10 81 2, 12 84 4","0 86 2, 2 89 2, 4 89 3, 8 86 2, 10 81 2, 12 86 4","0 83 2, 2 86 2, 4 89 3, 8 86 2, 10 83 2, 12 79 4","0 84 2, 2 88 2, 4 91 3, 8 91 2, 10 88 2, 12 84 4","0 83 2, 2 80 2, 4 83 2, 6 86 2, 8 88 4, 12 86 2, 14 83 2","0 89 2, 2 84 2, 4 81 2, 6 84 2, 8 89 4, 12 88 2, 14 84 2","0 86 2, 2 83 2, 4 79 2, 6 83 2, 8 86 4, 12 91 4"),lead:(e,i,s,r)=>{ya(e,i,s,r,.07),Si(e,i*2,s,.5,.02)},lv:1,stabs:!0},t=(e,i,s,r,o)=>i.forEach(a=>qc(e,Zt(a),s,r,o));return{bpm:132,swing:.05,step(e,i,s,r){const o=e.bus;if(i<32){const l=i%16;i>>4===0?((l===0||l===3||l===6)&&t(o,[64,67,72],s,r*2,.06),l===8&&t(o,[60,67,72,76],s,r*8,.07),l>=12&&Qn(o,s,.1+.05*(l-12),220),l===0&&Mr(o,s,.12),(l===0||l===8)&&$n(o,s,.8)):(l===0&&t(o,[62,67,71,74],s,r*2,.07),l===2&&t(o,[64,67,72,76],s,r*2,.07),l===4&&(t(o,[48,60,67,72,76,79],s,r*11,.075),Mr(o,s,.16),$n(o,s,.9),[88,91,96].forEach((c,u)=>Si(o,Zt(c),s+u*.05,1.6,.05))),l===0&&$n(o,s,.8),l>=8&&l%2===0&&Xi(o,s,.04));return}jl(e,i-32,s,r,n),(i-32)%16%4===0&&Si(o,Zt(n.CH[(i-32>>4)%8][0]+24),s,.8,.02)}}})()};let ze=null,Sd,Ei=1,uo=1,bs={scene:"menu"},Ki=(()=>{try{const n=localStorage.getItem("ckk.music");return n&&ho.includes(n)?n:(n&&localStorage.removeItem("ckk.music"),"auto")}catch{return"auto"}})(),Of="grandprix",fo;const Va={events:0,sessions:0};let xs=null,to=null;function ux(){return Ki==="off"?null:bs.scene==="menu"?"menu":bs.scene==="podium"?"podium":bs.scene==="preview"?bs.genre:Ki==="auto"?Of:Ki}function bo(n=!1){const t=Io(),e=Sh();if(!t||!e)return;const i=ux();!n&&(ze&&ze.key===i&&!ze.dead||!ze&&!i)||(ze&&fx(ze),ze=i?dx(i):null,Sd===void 0&&(Sd=window.setInterval(px,40)))}function dx(n){var o;const t=ss(),e=t.createGain();e.gain.setValueAtTime(1e-4,t.currentTime),e.gain.linearRampToValueAtTime(1,t.currentTime+.35);const i=Sh();e.connect(i),xs||(xs=t.createAnalyser(),xs.fftSize=1024,i.connect(xs),to=new Float32Array(xs.fftSize));const s={key:n,bus:e,i:0,next:t.currentTime+.08,nodes:[e],stops:[],fx:{},dead:!1,last:0},r=Ah[n];return(o=r.setup)==null||o.call(r,s,60/r.bpm/4/Ei),Va.sessions++,s}function fx(n){n.dead=!0;const t=ss();n.bus.gain.cancelScheduledValues(t.currentTime),n.bus.gain.setValueAtTime(n.bus.gain.value,t.currentTime),n.bus.gain.linearRampToValueAtTime(1e-4,t.currentTime+.5),setTimeout(()=>{n.stops.forEach(e=>{try{e.stop()}catch{}}),n.nodes.forEach(e=>{try{e.disconnect()}catch{}})},1100)}function px(){const n=Io();if(!n||!ze||n.state!=="running")return;const t=Ah[ze.key];for(ze.next<n.currentTime-.25&&(ze.next=n.currentTime+.05);ze.next<n.currentTime+.3;){Ei+=(uo-Ei)*.3,Math.abs(uo-Ei)<.002&&(Ei=uo);const e=60/t.bpm/4/Ei,i=ze.i%16,s=ze.next+(i&1?e*t.swing:0);try{t.step(ze,ze.i,s,e)}catch{}ze.i++,ze.next+=e,Va.events++}}J_(()=>bo());function tl(){return Ki}function Bf(n){Ki=n;try{localStorage.setItem("ckk.music",n)}catch{}Ch(),bo()}function zf(n=1){const t=ho.length;return Bf(ho[(ho.indexOf(Ki)+n+t)%t]),Ki}function Hf(n){Of=Th[n]??"grandprix"}function Vs(n,t=!1){Ch(),bs={scene:n},n==="race"&&(uo=1,Ei=1),bo(t&&n!=="menu")}function Vf(n){Ch(),bs={scene:"preview",genre:n},bo(),fo=window.setTimeout(()=>{fo=void 0,bs={scene:"menu"},bo()},9e3)}function Ch(){fo!==void 0&&(clearTimeout(fo),fo=void 0)}function Gf(){uo=1.14;const n=Io(),t=Sh();if(!n||!t)return;const e=n.currentTime+.02;[[67,0],[72,.1],[76,.2],[79,.3],[84,.4]].forEach(([i,s])=>{qc(t,Zt(i),e+s,.12,.06),Bs(t,Zt(i+12),e+s,.5,.03,3.5,.9)}),[72,76,79,84].forEach(i=>qc(t,Zt(i),e+.56,.6,.07)),Mr(t,e+.56,.08),[91,96,100].forEach((i,s)=>Bs(t,Zt(i),e+.56+s*.07,1.2,.04,3.5,1.2))}function mx(){var t;let n=0;if(xs&&to){xs.getFloatTimeDomainData(to);for(let e=0;e<to.length;e++)n=Math.max(n,Math.abs(to[e]))}return{key:(ze==null?void 0:ze.key)??null,bpm:ze?+(Ah[ze.key].bpm*Ei).toFixed(1):0,tempoMul:+Ei.toFixed(3),choice:Ki,events:Va.events,sessions:Va.sessions,peak:+n.toFixed(3),state:((t=Io())==null?void 0:t.state)??"none"}}const gx=Object.freeze(Object.defineProperty({__proto__:null,CHOICES:ho,ICON:Qa,LABEL:Rs,TRACK_GENRE:Th,cycleChoice:zf,finalLap:Gf,getChoice:tl,info:mx,preview:Vf,scene:Vs,setChoice:Bf,setRaceTrack:Hf},Symbol.toStringTag,{value:"Module"}));function vx(n){Object.assign(n,{ult:0,ultMesh:null,blazed:0,blazeAura:null,steerHist:[],surge:0,scorch:0,scorchMesh:null})}const Yc=5.5,kf=.8,_x=4,bd=.18,xx=22,Ed=3.2,wt=n=>document.getElementById(n),Rh=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;Rh&&document.body.classList.add("touch");const wa=wt("app"),Wf=wt("game"),Xn=new Tv({antialias:!0,powerPreference:"high-performance"});let eo=Math.min(window.devicePixelRatio||1,2);Xn.setPixelRatio(eo);Xn.outputColorSpace=Xe;Xn.toneMapping=Dd;Xn.toneMappingExposure=1.15;Wf.appendChild(Xn.domElement);const qe=new Av;qe.fog=new ch(2754616,.0026);const We=new Dn(70,16/9,.3,3200);qe.add(new x_(7360688,.7));const Eo=new m_(16742399,2228394,.8);qe.add(Eo);const Xf=new Ef(16773344,1.6);Xf.position.set(150,260,-500);qe.add(Xf);const qf=new Ef(61695,.6);qf.position.set(-300,120,400);qe.add(qf);let vn=0,xn=1,Pi=0,ri="circuit",Le=null,Ps=null;const Ph=n=>({cup:n,race:0,pts:Object.fromEntries(kn.map(t=>[t.id,0])),best:Object.fromEntries(kn.map(t=>[t.id,9])),time:Object.fromEntries(kn.map(t=>[t.id,0])),last:[]});function Mx(n){return[...kn].sort((t,e)=>n.pts[e.id]-n.pts[t.id]||n.best[t.id]-n.best[e.id]||n.time[t.id]-n.time[e.id])}function yx(){const n=Un[xn].label;return Le?"Race "+(Le.race+1)+"/4 · "+ts[Le.cup].name+" · "+mt.def.name+" · "+n:mt.def.name+" · "+n}let mt=new xh(Qi[0]);const wx=Qi.map(n=>new xh(n));function To(n){mt.group.parent&&mt.dispose(),mt=new xh(Qi[n]),mt.build(qe,Xn.capabilities.getMaxAnisotropy());const t=mt.theme,e=qe.fog;e.color.setHex(t.fog),e.density=t.fogDensity,Eo.color.setHex(t.hemi[0]),Eo.groundColor.setHex(t.hemi[1]),Xn.toneMappingExposure=t.exposure,Ao=mt.length,$x()}const je=new Lf(900,!0);qe.add(je.points);const Di=new Lf(500,!1);qe.add(Di.points);let Sx=!0;function el(){const n=window.innerHeight>window.innerWidth;document.body.classList.toggle("force-rot",Rh&&Sx&&n);const t=wa.clientWidth||window.innerWidth,e=wa.clientHeight||window.innerHeight;wa.style.setProperty("--vh",e/100+"px"),wa.style.setProperty("--vw",t/100+"px"),document.body.classList.toggle("short",e<520),Xn.setSize(t,e,!1),We.aspect=t/e,We.updateProjectionMatrix(),je.points.material.uniforms.uScale.value=e*.9,Di.points.material.uniforms.uScale.value=e*.9}let Td=0;const Yf=()=>{clearTimeout(Td),Td=window.setTimeout(el,80)};window.addEventListener("resize",Yf);window.addEventListener("orientationchange",Yf);el();async function Lh(){var n,t,e,i;try{const s=document.documentElement;document.fullscreenElement||await(((n=s.requestFullscreen)==null?void 0:n.call(s,{navigationUI:"hide"}))??((t=s.webkitRequestFullscreen)==null?void 0:t.call(s)))}catch{}try{await((i=(e=window.screen.orientation)==null?void 0:e.lock)==null?void 0:i.call(e,"landscape"))}catch{}setTimeout(el,300)}let he="menu",Ir=0,be=[],Qt,hi=0,fr=0,po=-1,pr=!1,Ke=0,Ao=mt.length,di=[],Gn=[],Ls=[],Is=[];function an(n){n.removeFromParent(),n.traverse(t=>{const e=t;e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>{i!==jc&&i.dispose()})})}const Hn={},ai={};let mo=!1;addEventListener("keydown",n=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(n.key)&&n.preventDefault(),!n.repeat&&(Hn[n.code]=!0,(n.code==="Space"||n.code==="ShiftLeft"||n.code==="ShiftRight")&&he==="race"&&(mo=!0),n.code==="KeyR"&&(he==="race"||he==="countdown")&&Gs(),(n.code==="Escape"||n.code==="KeyP")&&(he==="race"||he==="paused")&&Ih(),n.code==="KeyM"&&jf(),n.code==="KeyN"&&sl(),n.code==="Enter"&&he==="menu"?nl():n.code==="Enter"&&he==="select"&&il())});addEventListener("keyup",n=>{Hn[n.code]=!1});const no=new Map;document.querySelectorAll(".tb").forEach(n=>{const t=n.dataset.k;n.addEventListener("pointerdown",i=>{i.preventDefault(),Fn();try{n.setPointerCapture(i.pointerId)}catch{}no.set(i.pointerId,t),ai[t]=!0,n.classList.add("pressed"),t==="fire"&&he==="race"&&(mo=!0)});const e=i=>{no.get(i.pointerId)===t&&(no.delete(i.pointerId),[...no.values()].includes(t)||(ai[t]=!1,n.classList.remove("pressed")))};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e),n.addEventListener("lostpointercapture",e),n.addEventListener("contextmenu",i=>i.preventDefault())});function Zf(){no.clear();for(const n in ai)ai[n]=!1;document.querySelectorAll(".tb.pressed").forEach(n=>n.classList.remove("pressed"))}addEventListener("blur",Zf);document.addEventListener("visibilitychange",()=>{document.hidden?(Zf(),Fs(!0)):he!=="paused"&&Fs(!1)});Wf.addEventListener("pointerdown",()=>Fn());["pointerdown","touchstart","keydown","click"].forEach(n=>addEventListener(n,()=>Fn(),{passive:!0,capture:!0}));function mr(){const n=wt("class-pills");n.innerHTML="",Un.forEach((r,o)=>{const a=document.createElement("button");a.className="pill"+(o===xn?" sel":""),a.innerHTML="<b>"+r.label+"</b><small>"+r.nick+"</small>",a.onclick=()=>{xn=o,oe.got(),mr()},n.appendChild(a)});const t=wt("mode-pills");t.innerHTML="",[["circuit","🏆 CIRCUIT","4 TRACKS"],["single","🏁 SINGLE","1 RACE"]].forEach(([r,o,a])=>{const l=document.createElement("button");l.className="pill"+(ri===r?" sel":""),l.innerHTML="<b>"+o+"</b><small>"+a+"</small>",l.onclick=()=>{ri=r,oe.got(),mr()},t.appendChild(l)});const e=wt("cup-tabs");e.innerHTML="",ts.forEach((r,o)=>{const a=document.createElement("button");a.className="cup"+(o===Pi?" sel":""),a.style.setProperty("--acc",r.accent),a.textContent="🏆 "+r.name,a.onclick=()=>{Pi=o;const l=ri==="circuit"||!r.tracks.includes(vn)?r.tracks[0]:vn;(l!==vn||mt.def.id!==Qi[l].id)&&(vn=l,To(l)),oe.got(),mr()},e.appendChild(a)});const i=wt("track-cards");i.innerHTML="",i.classList.toggle("gp",ri==="circuit"),ts[Pi].tracks.forEach((r,o)=>{const a=Qi[r],l=document.createElement("div");if(l.className="tcard"+(ri==="circuit"||r===vn?" sel":""),l.style.setProperty("--acc",a.accent),ri==="circuit"){const u=document.createElement("span");u.className="rnum",u.textContent=String(o+1),l.appendChild(u)}const h=document.createElement("canvas");h.width=160,h.height=100,bx(h,wx[r],a.accent),l.appendChild(h);const c=document.createElement("div");c.className="tinfo",c.innerHTML='<div class="tn">'+a.name+'</div><span class="tag">'+a.tag+'</span><div class="tv">'+a.vibe+"</div>",l.appendChild(c),l.onclick=()=>{ri==="circuit"&&(ri="single"),vn!==r&&(vn=r,To(r)),oe.got(),mr()},i.appendChild(l)});const s=wt("cards");s.innerHTML="",kn.forEach((r,o)=>{const a=document.createElement("div");a.className="card"+(o===Ir?" sel":"");const l=(h,c)=>"<div>"+h+'</div><div class="bar"><i style="width:'+c*20+'%"></i></div>';a.innerHTML='<img src="'+is(r.kartArt)+'" alt="'+r.name+'"/><div class="nm">'+r.name+'</div><div class="q">"'+r.quote+'"</div><div class="stats"><b>'+r.role+"</b>"+l("Speed",r.speed)+l("Accel",r.accel)+l("Handling",r.handling)+"</div>",a.onclick=()=>{Ir=o,Fn(),oe.got(),mr()},a.ondblclick=()=>il(),s.appendChild(a)})}function bx(n,t,e){const i=n.getContext("2d");let s=1/0,r=-1/0,o=1/0,a=-1/0;for(const d of t.pos)s=Math.min(s,d.x),r=Math.max(r,d.x),o=Math.min(o,d.z),a=Math.max(a,d.z);const l=Math.min(140/(r-s),84/(a-o)),h=(s+r)/2,c=(o+a)/2;i.clearRect(0,0,160,100),i.lineJoin="round",i.beginPath(),t.pos.forEach((d,f)=>{const v=80+(d.x-h)*l,M=50+(d.z-c)*l;f?i.lineTo(v,M):i.moveTo(v,M)}),i.closePath(),i.shadowColor=e,i.shadowBlur=10,i.strokeStyle=e,i.lineWidth=7,i.stroke(),i.shadowBlur=0,i.strokeStyle="#fff",i.lineWidth=2,i.stroke();const u=t.pos[0];i.fillStyle="#fff",i.beginPath(),i.arc(80+(u.x-h)*l,50+(u.z-c)*l,4,0,7),i.fill()}function Ex(){wt("guide-list").innerHTML=wo.map(n=>'<div class="gitem"><img src="'+is(n.icon)+'" alt=""/><div><b>'+n.name+"</b><p>"+n.desc+"</p></div></div>").join("")}Ex();function pi(n){typeof es<"u"&&Fr();for(const t of["menu","select","guide","results","pausemenu"])wt(t).classList.toggle("hidden",t!==n)}function nl(){Fr(),Fn(),Vs("menu"),al(),mt.group.parent||To(vn),he="select",mr(),pi("select"),wt("hud").classList.add("hidden")}wt("btn-play").onclick=()=>{Rh&&Lh(),nl()};wt("btn-guide").onclick=()=>pi("guide");wt("btn-guide-back").onclick=()=>pi("menu");wt("btn-back").onclick=()=>{he="menu",pi("menu"),Vs("menu")};wt("btn-go").onclick=()=>il();wt("btn-change").onclick=()=>nl();wt("btn-gp-next").onclick=()=>{Le&&(Le.race++,Gs())};wt("btn-cer-again").onclick=()=>{al(),Le&&(Le=Ph(Le.cup)),Gs()};wt("btn-cer-next").onclick=()=>{al(),Le?(Pi=(Le.cup+1)%ts.length,Le=Ph(Pi)):(vn=(vn+1)%Qi.length,Pi=Math.floor(vn/4)),Gs()};wt("btn-cer-setup").onclick=()=>nl();wt("btn-cer-more").onclick=()=>wt("cer-rest").classList.toggle("hidden");function il(){ri==="circuit"?Le=Ph(Pi):Le=null,Gs()}wt("btn-resume").onclick=()=>Ih();wt("btn-restart").onclick=()=>{Fs(!1),Gs()};wt("btn-quit").onclick=()=>{Fs(!1),he="menu",Le=null,rl(),pi("menu"),wt("hud").classList.add("hidden"),Vs("menu")};wt("btn-pause").onclick=()=>Ih();wt("btn-fs").onclick=()=>Lh();wt("btn-fs2").onclick=()=>Lh();wt("btn-gas").onclick=()=>{pr=!pr,wt("btn-gas").classList.toggle("on",pr),document.body.classList.toggle("autogas",pr),wt("btn-gas").textContent=pr?"⛽ AUTO":"⛽ OFF"};function Tx(){wt("btn-sound").textContent=Os()?"🔇":"🔊",Do()}function jf(){ex(!Os()),Tx()}wt("btn-sound").onclick=()=>{Fn(),Kf("hud")};let es=!1;const La={sfx:1,music:1};{const n=wt("pause-mix"),t=wt("mixer");t.querySelectorAll(".mx-row").forEach(i=>n.appendChild(i.cloneNode(!0)));const e=t.querySelector(".mx-foot").cloneNode(!0);e.querySelectorAll("button").forEach(i=>{i.removeAttribute("id"),i.classList.add(i.textContent.includes("MUTE")?"mx-mute":"mx-style")}),n.appendChild(e)}function Do(){const n=So(),t=bh();document.querySelectorAll(".mx-range").forEach(i=>{const r=i.dataset.ch==="sfx"?n:t;i.value=String(Math.round(r*100)),i.style.setProperty("--p",Math.round(r*100)+"%")}),document.querySelectorAll(".mx-pct").forEach(i=>{const s=i.dataset.ch;i.textContent=Math.round((s==="sfx"?n:t)*100)+"%"}),document.querySelectorAll(".mx-ico").forEach(i=>{const s=i.dataset.ch,r=s==="sfx"?n:t;i.textContent=s==="sfx"?r<=0?"🔇":"🔊":r<=0?"🔕":"🎵",i.classList.toggle("off",r<=0)});const e=tl();document.querySelectorAll("#mx-style, .mx-style").forEach(i=>i.textContent=Qa[e]+" "+Rs[e]),document.querySelectorAll("#mx-mute, .mx-mute").forEach(i=>{i.textContent=Os()?"🔇 UNMUTE ALL":"🔊 MUTE ALL",i.classList.toggle("on",Os())})}function Zc(n,t){n==="sfx"?Q_(t):tx(t),t>0&&(La[n]=t),Do()}function Ax(n){es=!0;const t=wt("mixer");t.classList.remove("hidden"),t.classList.toggle("from-setup",n==="setup"),t.classList.toggle("from-hud",n==="hud"),Do()}function Fr(){es&&(es=!1,wt("mixer").classList.add("hidden"),Eh())}function Kf(n){es?Fr():Ax(n)}wt("btn-vol-setup").onclick=()=>{Fn(),Kf("setup")};wt("mx-close").onclick=()=>Fr();for(const n of[wt("mixer"),wt("pause-mix")]){for(const t of["pointerdown","pointermove","pointerup","touchstart","touchmove","touchend","mousedown","click"])n.addEventListener(t,e=>e.stopPropagation());n.addEventListener("keydown",t=>t.stopPropagation())}document.querySelectorAll(".mx-range").forEach(n=>{const t=n.dataset.ch;n.addEventListener("input",()=>{Fn(),he==="paused"&&Xc(),Zc(t,Number(n.value)/100)}),n.addEventListener("change",()=>{t==="sfx"&&So()>0&&!Os()&&(Xc(),oe.preview(),he==="paused"&&setTimeout(()=>{he==="paused"&&!es&&Eh()},600))})});document.querySelectorAll(".mx-ico").forEach(n=>n.addEventListener("click",()=>{Fn();const t=n.dataset.ch,e=t==="sfx"?So():bh();e>0?(La[t]=e,Zc(t,0)):Zc(t,La[t]>0?La[t]:1),t==="sfx"&&So()>0&&!Os()&&(Xc(),oe.preview(),he==="paused"&&setTimeout(()=>{he==="paused"&&!es&&Eh()},600))}));document.querySelectorAll("#mx-mute, .mx-mute").forEach(n=>n.addEventListener("click",()=>{Fn(),jf()}));document.querySelectorAll("#mx-style, .mx-style").forEach(n=>n.addEventListener("click",()=>sl()));document.addEventListener("pointerdown",n=>{if(!es)return;const t=n.target;wt("mixer").contains(t)||t.closest("#btn-sound, #btn-vol-setup")||Fr()},!0);Do();document.querySelectorAll("button").forEach(n=>n.addEventListener("click",()=>Fn()));function Jf(){const n=tl();wt("btn-music").textContent=Qa[n],wt("btn-music").title="Music: "+Rs[n]+" (N)",wt("btn-music-setup").innerHTML="<b>🎵 "+Rs[n]+"</b><small>MUSIC</small>",wt("btn-music-setup").classList.toggle("sel",n!=="auto")}let Ad=0;function sl(){Fn(),zf(),Jf();const n=tl(),t=wt("music-toast");t.textContent=Qa[n]+" Music: "+(n==="auto"?"AUTO ("+Rs[Th[mt.def.id]??"grandprix"]+")":Rs[n]),t.classList.add("show"),clearTimeout(Ad),Ad=window.setTimeout(()=>t.classList.remove("show"),1800),he==="select"&&n!=="auto"&&n!=="off"&&Vf(n)}wt("btn-music").onclick=()=>sl();wt("btn-music-setup").onclick=()=>sl();Jf();function Ih(){Fr(),he==="race"?(he="paused",pi("pausemenu"),Do(),Fs(!0)):he==="paused"&&(he="race",pi(null),Fs(!1))}{const n=["title-banner.png",...kn.map(i=>i.portrait),...kn.map(i=>i.kartArt),...wo.map(i=>i.icon)];let t=0;const e=()=>{++t>=n.length&&wt("loading").classList.add("hidden")};n.forEach(i=>{const s=new Image;s.onload=e,s.onerror=e,s.src=is(i)}),setTimeout(()=>wt("loading").classList.add("hidden"),5e3)}function rl(){for(const n of be)n.ultMesh&&an(n.ultMesh),an(n.model.root),n.ultMesh=null,n.blazeAura=null,n.scorchMesh=null;for(const n of di)n.mesh&&an(n.mesh);for(const n of Gn)an(n.mesh);for(const n of Ls)an(n.mesh),an(n.ring);for(const n of Is)an(n.ring),an(n.dome);be=[],di=[],Gn=[],Ls=[],Is=[]}function Gs(){Fs(!1),Fn(),rl(),al(),Le&&(Pi=Le.cup,vn=ts[Le.cup].tracks[Le.race]),(mt.def.id!==Qi[vn].id||!mt.group.parent)&&To(vn);const n=[Ir,...kn.map((e,i)=>i).filter(e=>e!==Ir)],t=n.map((e,i)=>i);n.forEach((e,i)=>{const s=i===0?4:t[i-1+(i-1>=4?1:0)],r=Pf(kn[e],i,i===0),o=Un[xn];if(r.maxSpeed*=o.speed,r.accel*=o.accel,r.turn*=o.turn,r.s=-8-Math.floor(s/2)*8,r.d=s%2?5:-5,r.laneTarget=r.d,!r.isPlayer){const a=o.aiSkill[0]+Math.random()*(o.aiSkill[1]-o.aiSkill[0])+i*.006;r.maxSpeed*=a}vx(r),qe.add(r.model.root),be.push(r)}),Qt=be[0];for(const e of mt.itemBoxes)e.respawn=0;Hf(mt.def.id),Vs("race",!0),hi=0,fr=3.999,po=-1,he="countdown",Ke=0,wt("hud-portrait").src=is(Qt.hero.portrait),Ga(null,!1),pi(null),wt("hud").classList.remove("hidden");for(const e of["goo","papers","haze","boostfx","lock-warn","blazed","surgefx","ultfx"])wt(e).classList.add("hidden");for(const e of be)t0(e,0);a0(),wt("hud-track").textContent=yx(),Nn((Le?"RACE "+(Le.race+1)+"/4 · ":"")+mt.def.name.toUpperCase()+" · "+Un[xn].label),br=2.8,Kc=-1}function $f(n){n=Fe.clamp(Math.round(n),1,6);const t=(n-1)/5,e=[["dabs",30-20*t],["joint",25-15*t],["paper",15],["bomb",15+5*t],["bazooka",15+5*t],["torpedo",25*t],["indica",n>=2&&n<=5?14:6],["roach",n>=2?10+8*t:0],["sativa",n>=2?8+10*t:3]];if(n===6){const i=e.reduce((s,r)=>s+r[1],0);e.push(["420",i*.38/.62])}return e}function Qf(n){const t=$f(n);let e=Math.random()*t.reduce((i,s)=>i+s[1],0);for(const[i,s]of t)if(e-=s,e<=0)return i;return"bomb"}let Kl=0;function Ga(n,t){const e=wt("item-img"),i=wt("fire-img");if(wt("item-box").classList.toggle("rolling",t),n){const s=is(_h(n).icon);e.getAttribute("src")!==s&&(e.src=s),e.style.display="",wt("item-none").style.display="none",t||(i.src=s)}else e.style.display="none",e.removeAttribute("src"),wt("item-none").style.display="",i.removeAttribute("src")}const En=new U,ka=new U,te=mt.sample(0);function t0(n,t){mt.sample(n.s,te);const e=En.copy(te.tan).multiplyScalar(Math.cos(n.yaw)).addScaledVector(te.right,Math.sin(n.yaw)).normalize();n.fwd.copy(e),n.pos.copy(te.pos).addScaledVector(te.right,n.d).addScaledVector(te.up,.05+n.hop);const i=n.model.root;i.position.copy(n.pos),i.up.copy(te.up),i.lookAt(ka.copy(n.pos).add(e));const s=n.model.body,r=n.drifting?n.driftDir*.38:0;s.rotation.y+=((n.spin>0?n.spinAngle:r)-s.rotation.y)*(n.spin>0?1:.2),s.rotation.z=-n.steer*.06*Math.min(1,n.speed/30)+(n.sticky>0?Math.sin(t*18)*.08:0),s.position.y=Math.sin(t*25+n.idx)*.03*Math.min(1,n.speed/20),n.wheelRot+=n.speed*.033*2;for(const h of n.model.wheels)h.rotation.x=n.wheelRot;for(const h of n.model.frontWheels)h.rotation.y=-n.steer*.45;const o=n.boost>0,a=n.surge>0;for(const h of n.model.flames)h.visible=o||n.speed>n.maxSpeed*.9,a?h.scale.set(1.7,2.6+Math.random()*1,1.7):h.scale.set(1,o?1.6+Math.random()*.8:.5+Math.random()*.3,1),h.material.color.setHex(a?Math.random()<.5?3800852:8257371:o?16742912:61695);const l=n.model.glow;if(l.material.opacity=.4+Math.sin(t*6+n.idx)*.15,n.model.cape){const h=n.model.cape,c=h.geometry.getAttribute("position"),u=h.userData.base,d=Math.min(1,n.speed/40);for(let f=0;f<c.count;f++){const v=u[f*3+1],M=u[f*3],m=-v/1.8;c.setXYZ(f,M,v*(1-d*.5),-m*d*1.4+Math.sin(t*12+v*4+M)*.12*m)}c.needsUpdate=!0}if(n.invuln>0&&n.spin<=0?i.visible=Math.floor(t*20)%2===0:i.visible=!0,n.ult>0&&(i.visible=!1),n.ultMesh){const h=n.ultMesh;h.position.copy(n.pos).addScaledVector(te.up,1.75),h.quaternion.copy(i.quaternion);const c=h.userData.spin;c.rotation.z=-t*9;const u=Yc-n.ult,d=Math.max(.05,Math.min(1,u/.3,n.ult/.3));h.scale.setScalar(d*(1+Math.sin(t*30)*.015)),h.userData.glow.scale.setScalar(1+Math.sin(t*22)*.18)}if(n.blazeAura){const h=n.blazeAura;h.rotation.z=t*4,h.scale.setScalar(1+Math.sin(t*9)*.12),h.material.opacity=.55+Math.sin(t*13)*.25}n.scorchMesh&&(n.scorchMesh.material.opacity=Math.min(1,n.scorch/.6)*(.85+Math.random()*.15))}function Dh(){const n=[...be].sort((t,e)=>t.finished&&e.finished?t.finishTime-e.finishTime:t.finished?-1:e.finished?1:e.s-t.s);return n.forEach((t,e)=>t.place=e),n}function gi(n,t,e,i=new U){return mt.point(n,t,e,i)}const jc=new Se({color:16756768,metalness:.4,roughness:.08,emissive:11162880,emissiveIntensity:.6,transparent:!0,opacity:.92});function Wa(n){const t=n.item;if(!t)return;n.item=null,n.isPlayer&&Ga(null,!1);const e=n.isPlayer||Math.abs(mt.delta(Qt.s,n.s))<60;switch(t){case"dabs":{for(const i of[[-5,0],[-9,(Math.random()-.5)*6]]){const s=n.s+i[0],r=Fe.clamp(n.d+i[1],-mt.halfW+2,mt.halfW-2),o=i[0]===-5?2.8:2,a=new Ae,l=new ft(new Ai(o,20),jc);l.rotation.x=-Math.PI/2,a.add(l);for(let h=0;h<5;h++){const c=new ft(new me(.3+Math.random()*.4,8,6),jc);c.position.set((Math.random()-.5)*o*1.4,.1,(Math.random()-.5)*o*1.4),c.scale.y=.4,a.add(c)}mt.sample(s,te),a.position.copy(te.pos).addScaledVector(te.right,r).addScaledVector(te.up,.12),a.up.copy(te.up),a.lookAt(En.copy(a.position).add(te.tan)),qe.add(a),di.push({kind:"dab",s,d:r,r:o,life:28,owner:n,age:0,mesh:a})}e&&oe.drop();break}case"joint":n.jointTimer=4,n.jointEmit=0,e&&oe.smoke();break;case"bomb":Gn.push({kind:"bomb",s:n.s+3,d:n.d,h:1.6,vh:10,v:Math.max(n.speed,20)+26,life:1.7,owner:n,mesh:zx()}),e&&oe.fire();break;case"bazooka":Gn.push({kind:"rocket",s:n.s+3,d:n.d,h:1.2,vh:0,v:Math.max(n.speed,20)+80,life:2.4,owner:n,mesh:Hx()}),e&&oe.fire();break;case"torpedo":{const i=Dh();let s=i.find(r=>r!==n&&!r.finished);if(s&&i[0]===n&&(s=i.find(r=>r!==n&&!r.finished)),!s)break;Gn.push({kind:"torpedo",s:n.s+3,d:n.d,h:1.3,vh:0,v:Math.max(n.speed+25,82),life:16,owner:n,target:s,mesh:Vx()}),e&&oe.fire(),s.isPlayer&&oe.lock();break}case"paper":{let i=be.filter(s=>s!==n&&!s.finished&&s.s>n.s);i.length===0&&(i=be.filter(s=>s!==n&&!s.finished).sort((s,r)=>Math.abs(s.s-n.s)-Math.abs(r.s-n.s)).slice(0,2));for(const s of i)s.invuln>0||(s.isPlayer?(s.blind=3.5,s0()):(s.blind=2.2,s.swerve=Math.random()<.5?-1:1));oe.paper();break}case"420":Px(n,e);break;case"indica":Ix(n,e);break;case"roach":{const i=be.filter(o=>o!==n&&!o.finished),r=i.filter(o=>mt.delta(n.s,o.s)>0).sort((o,a)=>mt.delta(n.s,o.s)-mt.delta(n.s,a.s))[0]??i.sort((o,a)=>Math.abs(mt.delta(n.s,o.s))-Math.abs(mt.delta(n.s,a.s)))[0];if(!r)break;Gn.push({kind:"roach",s:n.s+3,d:n.d,h:1.25,vh:0,v:Math.max(n.speed+45,105),life:8,owner:n,target:r,mesh:Fx()}),e&&oe.roach(),r.isPlayer&&oe.lock();break}case"sativa":{n.surge=Ed,n.boost=Math.max(n.boost,Ed),n.speed=Math.max(n.speed,n.maxSpeed*.9),e&&oe.surge();break}}n.isPlayer&&Nn(t==="420"?"🔥 420 ULTIMATE! 🔥":_h(t).name.toUpperCase()+"!")}let ki=null,Jr=null;function Cx(){if(ki)return ki;const n=document.createElement("canvas");n.width=256,n.height=256;const t=n.getContext("2d");t.fillStyle="#6b3f1d",t.fillRect(0,0,256,256);for(let e=0;e<2500;e++){const i=60+Math.random()*70;t.fillStyle="rgba("+(i+40|0)+","+(i*.6|0)+","+(i*.3|0)+",0.35)",t.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*6,1+Math.random()*2)}t.lineWidth=7;for(let e=-4;e<8;e++)t.strokeStyle="rgba(40,20,8,0.75)",t.beginPath(),t.moveTo(e*48,0),t.lineTo(e*48+128,256),t.stroke(),t.strokeStyle="rgba(170,110,60,0.45)",t.lineWidth=2,t.beginPath(),t.moveTo(e*48+6,0),t.lineTo(e*48+134,256),t.stroke(),t.lineWidth=7;t.strokeStyle="rgba(57,255,20,0.55)",t.lineWidth=3;for(let e=0;e<4;e++)t.beginPath(),t.moveTo(0,32+e*64),t.lineTo(256,32+e*64),t.stroke();return ki=new $i(n),ki.colorSpace=Xe,ki.wrapS=ki.wrapT=_n,ki.repeat.set(2,1),ki}function Rx(){const n=new Ae,t=new Ae;n.add(t);const e=new Se({map:Cx(),color:12615760,roughness:.85,emissive:2757124,emissiveIntensity:.6}),i=new ft(new ge(1.25,1.75,7,24,1),e);i.rotation.x=Math.PI/2,t.add(i);const s=new ft(new ge(.75,1.25,1.4,24,1),e);s.rotation.x=Math.PI/2,s.position.z=4.2,t.add(s);const r=new ft(new ge(.62,.75,.25,20),new Se({color:3809036,roughness:1}));r.rotation.x=Math.PI/2,r.position.z=5,t.add(r);const o=new ft(new ge(1.75,1.7,.35,24),new Se({color:9078144,roughness:1}));o.rotation.x=Math.PI/2,o.position.z=-3.6,t.add(o);const a=new ft(new ge(1.62,1.5,.4,24),new Ft({color:16726528}));a.rotation.x=Math.PI/2,a.position.z=-3.9,t.add(a);const l=new ft(new Ai(1.2,24),new Ft({color:16756736}));l.rotation.y=Math.PI,l.position.z=-4.12,t.add(l);for(let c=0;c<3;c++){const u=new ft(new _e(1.42+c*.12,.06,6,28),new Ft({color:c===1?16766720:3800852,transparent:!0,opacity:.85,blending:ue,depthWrite:!1}));u.position.z=-1.8+c*1.8,t.add(u)}const h=new ft(new me(1.9,16,12),new Ft({color:16734720,transparent:!0,opacity:.32,blending:ue,depthWrite:!1}));return h.position.z=-4,h.scale.z=.6,n.add(h),n.userData.spin=t,n.userData.glow=h,qe.add(n),n}function Px(n,t){n.ultMesh&&an(n.ultMesh),n.ult=Yc,n.invuln=Math.max(n.invuln,Yc+kf),n.sticky=0,n.hazed=0,n.spin=0,n.spinAngle=0,n.drifting=!1,n.driftTime=0,n.jointTimer=0,n.blind>0&&(n.blind=0,n.isPlayer&&ol&&r0()),n0(n),i0(n),n.ultMesh=Rx();const e=gi(n.s,n.d,1.6);for(let i=0;i<26;i++)Di.emit(e,new U().randomDirection().multiplyScalar(5+Math.random()*6),new Ct().setHSL(.1,.15,.55+Math.random()*.3),2.5+Math.random()*3,.9,1.5,.95,0);for(let i=0;i<50;i++)je.emit(e,new U().randomDirection().multiplyScalar(10+Math.random()*14),new Ct(i%2?3800852:16766720),1+Math.random(),.7,1,.93,6);t&&(oe.roar(),n.isPlayer&&(Ke=Math.max(Ke,.9)))}function Lx(n){n.ult=0,n.invuln=Math.max(n.invuln,kf),n.ultMesh&&(an(n.ultMesh),n.ultMesh=null),n.speed=Math.min(n.speed,n.maxSpeed*1.15);const t=gi(n.s,n.d,1.4);for(let e=0;e<30;e++)Di.emit(t,new U().randomDirection().multiplyScalar(5),new Ct().setHSL(.3,.3,.7),3+Math.random()*3,1,1.2,.95,0);n.isPlayer&&(Nn("BACK ON WHEELS!"),oe.turbo())}function Ix(n,t){const e=new ft(new _e(1,.06,8,72),new Ft({color:13656319,transparent:!0,opacity:1,depthWrite:!1})),i=new ft(new _e(.82,.035,6,72),new Ft({color:16739327,transparent:!0,opacity:1,blending:ue,depthWrite:!1}));e.add(i);const s=new ft(new me(1,36,14,0,Math.PI*2,0,Math.PI/2),new Ft({color:8003542,transparent:!0,opacity:.38,depthWrite:!1,side:pe})),r=new ft(new me(1,36,10,0,Math.PI*2,0,Math.PI/2),new Ft({color:12599551,wireframe:!0,transparent:!0,opacity:.5,blending:ue,depthWrite:!1}));s.add(r),qe.add(e,s);const o={owner:n,t:0,hit:new Set,ring:e,dome:s};Is.push(o),e0(o,.01),t&&(oe.pulse(),n.isPlayer&&(Ke=Math.max(Ke,.5)))}const Dx=new U(0,1,0);function e0(n,t){const e=n.owner;mt.sample(e.s,te);const i=En.copy(te.pos).addScaledVector(te.right,e.d).addScaledVector(te.up,.4);n.ring.position.copy(i),n.ring.lookAt(ka.copy(i).add(te.up)),n.ring.scale.set(t,t,Math.max(1,t*.4)),n.dome.position.copy(i),n.dome.quaternion.setFromUnitVectors(Dx,te.up),n.dome.scale.set(t,t*.42,t)}function Ux(n){for(const t of Is){t.t+=n;const e=Math.min(1,t.t/.75),i=xx*(1-(1-e)*(1-e));e0(t,Math.max(.01,i));const s=Math.max(0,1-Math.max(0,t.t-.35)/.55),r=Math.max(0,1-t.t/.9);if(t.ring.material.opacity=s,t.ring.children[0].material.opacity=s,t.dome.material.opacity=.38*r,t.dome.children[0].material.opacity=.5*r,Math.random()<.9){const o=Math.random()*Math.PI*2,a=gi(t.owner.s+Math.cos(o)*i,t.owner.d+Math.sin(o)*i,.8);je.emit(a,new U(0,2+Math.random()*3,0),new Ct(Math.random()<.5?11544319:16739327),1.2,.5,0,.95,0)}for(const o of be){if(o===t.owner||o.finished||t.hit.has(o))continue;const a=mt.delta(t.owner.s,o.s),l=o.d-t.owner.d;a*a+l*l<i*i&&(t.hit.add(o),o.invuln<=0&&Nx(o))}}Is=Is.filter(t=>t.t>.9?(an(t.ring),an(t.dome),!1):!0)}function Nx(n){if(n.blazed=_x,n.steerHist.length=0,n.isPlayer?(wt("blazed").classList.remove("hidden"),Nn("💜 BLAZED! CONTROLS INVERTED!"),br=2.2,oe.hit()):n.swerve=Math.random()<.5?-1:1,!n.blazeAura){const t=new ft(new _e(2,.12,8,40),new Ft({color:11544319,transparent:!0,opacity:.8,blending:ue,depthWrite:!1}));t.rotation.x=Math.PI/2,t.position.y=.35,n.model.root.add(t),n.blazeAura=t}}function n0(n){n.blazed=0,n.steerHist.length=0,n.blazeAura&&(an(n.blazeAura),n.blazeAura=null),n.isPlayer&&wt("blazed").classList.add("hidden")}function Fx(){const n=new Ae,t=new Ae;n.add(t),n.userData.spin=t;const e=new Se({color:16777215,emissive:13619151,emissiveIntensity:.45,roughness:.7}),i=new ft(new ge(.2,.42,2.6,14,1),e);i.rotation.x=Math.PI/2,t.add(i);const s=new fn(.24,.9,6,6),r=s.getAttribute("position");for(let c=0;c<r.count;c++){const u=r.getX(c),d=r.getY(c),f=r.getZ(c),v=(d+.45)*5;r.setXYZ(c,u*Math.cos(v)-f*Math.sin(v),d,u*Math.sin(v)+f*Math.cos(v))}s.computeVertexNormals();const o=new ft(s,e);o.rotation.x=Math.PI/2,o.position.z=1.7,t.add(o);const a=new ft(new me(.08,6,4),e);a.position.set(.05,.04,2.17),t.add(a);const l=new ft(new me(.42,12,8),new Ft({color:16734720}));l.scale.z=.45,l.position.z=-1.32,t.add(l);const h=new ft(new me(.8,12,8),new Ft({color:16747034,transparent:!0,opacity:.55,blending:ue,depthWrite:!1}));return h.position.z=-1.4,n.add(h),n.scale.setScalar(1.35),qe.add(n),n}function Ox(){if(Jr)return Jr;const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(128,64,6,128,64,120);e.addColorStop(0,"rgba(10,6,4,1)"),e.addColorStop(.55,"rgba(25,15,10,0.95)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,256,128);for(let i=0;i<70;i++){const s=40+Math.random()*176,r=20+Math.random()*88,o=1+Math.random()*4;t.fillStyle=Math.random()<.6?"rgba(255,"+(90+Math.random()*100|0)+",0,0.95)":"rgba(70,70,70,0.9)",t.beginPath(),t.arc(s,r,o,0,7),t.fill()}t.strokeStyle="rgba(255,120,0,0.8)",t.lineWidth=2;for(let i=0;i<9;i++){t.beginPath();let s=128,r=64;t.moveTo(s,r);for(let o=0;o<5;o++)s+=(Math.random()-.5)*50,r+=(Math.random()-.5)*30,t.lineTo(s,r);t.stroke()}return Jr=new $i(n),Jr.colorSpace=Xe,Jr}function Bx(n){if(n.scorch=4,!n.scorchMesh){const e=new ft(new Ie(2.6,1.1),new Ft({map:Ox(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,side:pe}));e.rotation.y=Math.PI,e.position.set(0,.62,-2),n.model.body.add(e),n.scorchMesh=e}const t=En.copy(n.pos).addScaledVector(n.fwd,-1.9);t.y+=.8;for(let e=0;e<30;e++)je.emit(t,new U().randomDirection().multiplyScalar(6+Math.random()*8),new Ct(e%3?16742912:2236962),.8+Math.random(),.5,1,.93,6);(n.isPlayer||Math.abs(mt.delta(Qt.s,n.s))<60)&&oe.scorch()}function i0(n){n.scorch=0,n.scorchMesh&&(an(n.scorchMesh),n.scorchMesh=null)}function zx(){const n=new Ae,t=new ft(new ge(.42,.42,2.2,10),new Se({color:7027226,roughness:.8}));t.rotation.x=Math.PI/2,n.add(t);const e=new ft(new ge(.44,.44,.3,10),new Ft({color:3800852}));e.rotation.x=Math.PI/2,e.position.z=-.4,n.add(e);const i=new ft(new me(.45,10,8),new Ft({color:16729088}));return i.position.z=1.15,n.add(i),qe.add(n),n}function Hx(){const n=new Ae,t=new ft(new ge(.35,.45,2,10),new Se({color:3800852,emissive:2140672,emissiveIntensity:.8,transparent:!0,opacity:.85}));t.rotation.x=Math.PI/2,n.add(t);const e=new ft(new fn(.35,.8,10),new Ft({color:11992988}));e.rotation.x=Math.PI/2,e.position.z=1.4,n.add(e);const i=new ft(new me(.6,10,8),new Ft({color:61695,transparent:!0,opacity:.6}));return i.position.z=-.9,n.add(i),qe.add(n),n}function Vx(){const n=new Ae,t=new Se({color:11544319,emissive:7995647,emissiveIntensity:.9,transparent:!0,opacity:.8,metalness:.2,roughness:.05}),e=new ft(new ge(.2,.25,2.4,10),t);e.rotation.x=Math.PI/2,n.add(e);const i=new ft(new me(.7,14,10),t);i.position.set(0,.3,1.2),n.add(i);const s=new ft(new me(.45,8,6),new Ft({color:3800852}));return s.position.set(0,.6,1.2),s.scale.y=.5,n.add(s),qe.add(n),n}function Sa(n,t,e,i,s){const r=gi(n,t,1.5),o=new ft(new me(1,20,14),new Ft({color:6749986,transparent:!0,opacity:.8,blending:ue,depthWrite:!1})),a=new ft(new _e(1,.25,8,32),new Ft({color:16746496,transparent:!0,opacity:.9,blending:ue,depthWrite:!1}));o.position.copy(r),a.position.copy(r),mt.sample(n,te),a.lookAt(En.copy(r).add(te.up)),qe.add(o,a),Ls.push({mesh:o,ring:a,t:0,max:e});const l=new Ct(6749986),h=new Ct(16737792),c=new Ct(16772693);for(let d=0;d<70;d++){const f=new U().randomDirection().multiplyScalar(8+Math.random()*18);f.y=Math.abs(f.y),je.emit(r,f,[l,h,c][d%3],1.2+Math.random()*1.5,.6+Math.random()*.5,2,.93,8)}for(const d of be){if(d.finished)continue;const f=Math.abs(mt.delta(n,d.s)),v=Math.abs(d.d-t);(d===s||f*f+v*v<e*e)&&Uh(d,d===s?1.4:1.1)}const u=Qt.pos.distanceTo(r);Ke=Math.max(Ke,Fe.clamp(1.4-u/60,0,1.4)),u<120&&oe.boom()}function Uh(n,t){if(n.invuln>0||n.spin>0)return;const e=n.hero.heavy?.6:1;n.spin=1.1*t*e,n.speed*=n.hero.heavy?.5:.25,n.hop=0,n.vy=7*e,n.drifting=!1,n.driftTime=0,n.invuln=n.spin+1,n.isPlayer&&(oe.hit(),Nn("OUCH!"),Ke=Math.max(Ke,.8))}let br=0;function Nn(n){const t=wt("banner-msg");t.textContent=n,t.classList.toggle("long",n.length>16),t.classList.add("show"),br=1.2}let ol=!1;function s0(){const n=wt("papers");n.classList.remove("hidden","peel"),n.offsetWidth,ol=!0,oe.paper()}function Gx(n,t){let e=0,i=0,s=0,r=!1;if(n.ult>0&&!n.finished)return n.isPlayer&&(mo=!1),n.steer=Fe.clamp(-n.d*.08,-1,1),{throttle:1,brake:0,steer:n.steer,drift:!1};if(n.isPlayer&&!n.finished){const o=Hn.ArrowLeft||Hn.KeyA||ai.left,a=Hn.ArrowRight||Hn.KeyD||ai.right,l=Hn.ArrowUp||Hn.KeyW||ai.gas,h=Hn.ArrowDown||Hn.KeyS||ai.brake;let c=(a?1:0)-(o?1:0);if(n.blazed>0){const u=n.steerHist;for(u.push(hi,c),u.length>400&&u.splice(0,u.length-400);u.length>=4&&u[2]<=hi-bd;)u.splice(0,2);c=u.length>=2&&u[0]<=hi-bd?-u[1]:0}n.steer+=Fe.clamp(c-n.steer,-t*7,t*7),s=n.steer,e=l||pr&&!h?1:0,i=h?1:0,r=!!(Hn.KeyX||Hn.KeyC||ai.drift),mo&&(mo=!1,n.item&&n.rolling<=0&&Wa(n))}else{n.laneTimer-=t,n.laneTimer<=0&&(n.laneTimer=2+Math.random()*3,n.laneTarget=(Math.random()*2-1)*(mt.halfW-3));for(const u of di){const d=mt.delta(n.s,u.s);d>0&&d<30&&Math.abs(u.d-n.laneTarget)<u.r+2.5&&(n.laneTarget=Fe.clamp(u.d+(u.d>0?-1:1)*(u.r+4),-mt.halfW+2,mt.halfW-2))}if(!n.item&&n.rolling<=0)for(const u of mt.itemBoxes){const d=mt.delta(n.s,u.s);if(d>5&&d<50&&u.respawn<=0){Math.abs(u.d-n.d)<6&&(n.laneTarget=u.d);break}}for(const u of mt.colliders){const d=mt.delta(n.s,u.s);d>0&&d<35&&Math.abs(u.d-n.laneTarget)<u.radius+3.2&&(n.laneTarget=Fe.clamp(u.d-Math.sign(u.d||1)*(u.radius+4.5),-mt.halfW+2,mt.halfW-2))}n.blind>0&&(n.laneTarget=Fe.clamp(n.d+n.swerve*6,-mt.halfW+1,mt.halfW-1)),n.blazed>0&&(n.laneTarget=Fe.clamp(n.d+Math.sin(hi*2.6+n.idx)*7*n.swerve,-mt.halfW+1,mt.halfW-1));const o=Math.max(10,n.speed*.45),a=(mt.curvatureAt(n.s+o*.5)+mt.curvatureAt(n.s+o))*.5,l=Fe.clamp((n.laneTarget-n.d)*(n.blazed>0?.025:.06),-.35,.35),h=a*n.speed*Math.cos(n.yaw)+(l-n.yaw)*3.2;s=Fe.clamp(h/n.turn,-1.25,1.25),n.steer=Fe.clamp(s,-1,1);const c=n.turn*Un[xn].corner/Math.max(1e-4,Math.abs(mt.curvatureAt(n.s+o)));if(e=n.speed<c?1:0,i=n.speed>c*1.12?.6:0,n.item&&n.rolling<=0){n.useTimer-=t;let u=n.useTimer<=0;n.item==="bazooka"&&(u=u&&(be.some(d=>d!==n&&mt.delta(n.s,d.s)>5&&mt.delta(n.s,d.s)<70&&Math.abs(d.d-n.d)<3.5)||n.useTimer<-6)),(n.item==="dabs"||n.item==="joint")&&(u=u&&(be.some(d=>d!==n&&mt.delta(d.s,n.s)>3&&mt.delta(d.s,n.s)<40)||n.useTimer<-5)),n.item==="indica"&&(u=u&&(be.some(d=>d!==n&&!d.finished&&Math.abs(mt.delta(n.s,d.s))<18&&Math.abs(d.d-n.d)<12)||n.useTimer<-6)),n.item==="roach"&&(u=u&&(be.some(d=>d!==n&&!d.finished&&mt.delta(n.s,d.s)>5&&mt.delta(n.s,d.s)<140)||n.useTimer<-6)),n.item==="420"&&(u=!0),u&&Wa(n)}}return{throttle:e,brake:i,steer:s,drift:r}}function kx(n,t,e,i){const s=i?Gx(n,t):{throttle:0,brake:0,steer:0,drift:!1};n.boost=Math.max(0,n.boost-t),n.sticky=Math.max(0,n.sticky-t),n.hazed=Math.max(0,n.hazed-t),n.invuln=Math.max(0,n.invuln-t),n.bumpCd=Math.max(0,n.bumpCd-t),n.blind>0&&(n.blind-=t,n.blind<=0&&n.isPlayer&&r0()),n.ult>0&&(n.ult-=t,n.spin=0,n.ult<=0&&Lx(n)),n.blazed>0&&(n.blazed-=t,n.blazed<=0&&n0(n)),n.surge>0&&(n.surge=Math.max(0,n.surge-t)),n.scorch>0&&(n.scorch-=t,n.scorch<=0&&i0(n)),n.vy-=30*t,n.hop=Math.max(0,n.hop+n.vy*t),n.hop<=0&&(n.vy=0);let r=n.maxSpeed;if(!n.isPlayer&&!n.finished){const l=mt.length*0+(Qt.s-n.s),h=Un[xn].rubber;r*=1+Fe.clamp(l/350,h[0],h[1])}if(n.boost>0&&(r*=1.38),n.sticky>0&&(r*=.38),n.hazed>0&&(r*=.6),n.blind>0&&!n.isPlayer&&(r*=.75),n.blazed>0&&!n.isPlayer&&(r*=.9),Math.abs(n.d)>mt.halfW&&(r*=.85),n.ult>0&&(r=n.maxSpeed*1.55),n.spin>0)n.spin-=t,n.spinAngle+=t*15,n.speed*=Math.exp(-2.5*t),n.spin<=0&&(n.spinAngle=0);else{n.boost>0&&n.speed<r&&(n.speed=Math.min(r,n.speed+(n.surge>0?110:60)*t)),n.ult>0&&n.speed<r&&(n.speed=Math.min(r,n.speed+120*t)),s.throttle?n.speed+=n.accel*t*(n.speed<r*.5?1.3:1):n.speed-=7*t,s.brake&&(n.speed-=38*s.brake*t),n.speed>r&&(n.speed=Math.max(r,n.speed-45*t)),n.speed<-12&&(n.speed=-12),!s.throttle&&!s.brake&&Math.abs(n.speed)<1&&(n.speed=0),s.drift&&!n.drifting&&Math.abs(s.steer)>.3&&n.speed>18&&n.hop<=0&&(n.drifting=!0,n.driftDir=Math.sign(s.steer),n.driftTime=0,n.vy=5),n.drifting&&(!s.drift||n.speed<12)&&(n.driftTime>.9&&(n.boost=Math.max(n.boost,n.driftTime>1.8?1.5:.9),n.isPlayer&&(oe.turbo(),Nn(n.driftTime>1.8?"SUPER TURBO!":"MINI-TURBO!"))),n.drifting=!1,n.driftTime=0);let l;const h=Math.min(1,Math.abs(n.speed)/14)*Math.sign(n.speed||1);if(n.drifting?(n.driftTime+=t,l=n.turn*(n.driftDir*.95+s.steer*.55)*h):l=s.steer*n.turn*h*(n.sticky>0?.6:1),n.blind>0&&!n.isPlayer&&(l+=Math.sin(e*7+n.idx)*.8),n.sticky>0&&(l+=Math.sin(e*16+n.idx)*.6),n.blazed>0&&!n.isPlayer&&(l+=Math.sin(e*5+n.idx*2)*.5),n.ult>0){const c=Fe.clamp(-n.d*.08,-.3,.3);n.yaw+=(c-n.yaw)*Math.min(1,t*6),l=0}n.yaw+=l*t}const o=n.speed*Math.cos(n.yaw)*t;n.ult<=0&&(n.yaw-=mt.curvatureAt(n.s)*o),n.yaw=Fe.clamp(n.yaw,-1.35,1.35),n.s+=o,n.d+=n.speed*Math.sin(n.yaw)*t;const a=mt.halfW+1.4;if(Math.abs(n.d)>a){const l=Math.sign(n.d);if(n.d=l*a,Math.sign(n.yaw)===l&&(n.yaw*=-.25),n.bumpCd<=0&&n.speed>10){n.speed*=.72,n.bumpCd=.4,n.isPlayer&&(oe.bump(),Ke=Math.max(Ke,.3));const h=gi(n.s,n.d,.8);for(let c=0;c<8;c++)je.emit(h,new U((Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8),new Ct(16772744),.5,.4,0,.95,10)}}if(n.ult>0?Wx(n,t):Xx(n),n.drifting&&n.isPlayer===!1&&Math.random()<.02&&(n.drifting=!1),n.drifting){const l=new Ct(n.driftTime>1.8?16722902:n.driftTime>.9?16746496:61695);for(const h of[-1.2,1.2]){const c=En.copy(n.pos).addScaledVector(n.fwd,-1.4);mt.sample(n.s,te),c.addScaledVector(te.right,h),je.emit(c,new U((Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4),l,.45,.3,0,.95,12)}}if(n.boost>0&&n.ult<=0){const l=En.copy(n.pos).addScaledVector(n.fwd,-2.6);l.y+=.8,je.emit(l,n.fwd.clone().multiplyScalar(-6),new Ct(n.surge>0?3800852:16750848),n.surge>0?1.4:.9,.25,-1,.9,0)}if(n.surge>0&&n.ult<=0){mt.sample(n.s,te);for(const l of[-.5,.5]){const h=En.copy(n.pos).addScaledVector(n.fwd,-2.4).addScaledVector(te.right,l);h.y+=1,je.emit(h,n.fwd.clone().multiplyScalar(-10-Math.random()*8).add(new U((Math.random()-.5)*5,Math.random()*4,(Math.random()-.5)*5)),new Ct(Math.random()<.5?3800852:8257371),.5+Math.random()*.6,.35,1,.93,0)}}if(n.scorch>0&&Math.random()<t*16){const l=En.copy(n.pos).addScaledVector(n.fwd,-2);l.y+=.7,Di.emit(l,new U((Math.random()-.5)*1.5,1.5+Math.random()*1.5,(Math.random()-.5)*1.5),new Ct().setHSL(0,0,.08+Math.random()*.22),1+Math.random()*1.2,1.1,1.8,.97,0)}n.jointTimer>0&&(n.jointTimer-=t,n.jointEmit-=t,n.jointEmit<=0&&(n.jointEmit=.11,di.push({kind:"smoke",s:n.s-3,d:n.d,r:3.4,life:4,owner:n,age:0})));for(const l of mt.boostPads){const h=mt.delta(l.s,n.s);h>=0&&h<=l.len&&Math.abs(n.d-l.d)<l.halfW+.6&&(n.boost<.5&&n.isPlayer&&oe.boost(),n.boost=Math.max(n.boost,1.1))}for(const l of mt.itemBoxes)if(!(l.respawn>0)&&Math.abs(mt.delta(n.s,l.s))<2&&Math.abs(n.d-l.d)<2.2){l.respawn=2.5;const h=l.mesh.position;for(let c=0;c<18;c++)je.emit(h,new U().randomDirection().multiplyScalar(9),new Ct(c%2?16766720:3800852),.7,.5,0,.93,5);!n.item&&n.rolling<=0&&(n.rolling=n.isPlayer?1.3:.8,n.isPlayer&&oe.item())}if(n.rolling>0&&(n.rolling-=t,n.isPlayer&&(Kl-=t,Kl<=0&&(Kl=.08,Ga(wo[Math.floor(Math.random()*wo.length)].id,!0),oe.roll())),n.rolling<=0&&(n.item=Qf(n.place+1),n.useTimer=Un[xn].aiItemDelay[0]+Math.random()*(Un[xn].aiItemDelay[1]-Un[xn].aiItemDelay[0]),n.isPlayer&&(Ga(n.item,!1),oe.got(),Nn(_h(n.item).name+"!")))),i&&!n.finished){const l=Math.floor(n.s/Ao);l>n.lastLap&&(n.lastLap=l,n.isPlayer&&l<Ss&&l>=1&&(l===Ss-1?Gf():oe.lap(),Nn(l===Ss-1?"FINAL LAP!":"LAP "+(l+1)))),n.s>=Ss*Ao&&(n.finished=!0,n.finishTime=hi,n.isPlayer&&eM())}}function Wx(n,t){mt.sample(n.s,te);const e=En.copy(n.pos).addScaledVector(n.fwd,-4.6).addScaledVector(te.up,1.75);if(Math.random()<t*45){const i=ka.copy(e).addScaledVector(te.right,(Math.random()-.5)*3).addScaledVector(te.up,.8);Di.emit(i,new U((Math.random()-.5)*4,3+Math.random()*3,(Math.random()-.5)*4),new Ct().setHSL(.08,.12,.5+Math.random()*.3),2.5+Math.random()*2.5,1.3,2.4,.97,0)}if(Math.random()<t*40&&je.emit(e,new U().randomDirection().multiplyScalar(6+Math.random()*8),new Ct(Math.random()<.5?3800852:16766720),.7+Math.random()*.6,.5,1,.94,4),Math.random()<t*30){const i=ka.copy(n.pos).addScaledVector(n.fwd,(Math.random()-.3)*7).addScaledVector(te.right,(Math.random()<.5?-1:1)*1.6);je.emit(i,new U((Math.random()-.5)*6,3+Math.random()*4,(Math.random()-.5)*6),new Ct(16766720),.5,.35,1,.94,8)}for(const i of be){if(i===n||i.finished||i.ult>0)continue;const s=mt.delta(n.s,i.s),r=i.d-n.d;if(Math.abs(s)<5.2&&Math.abs(r)<4.5){const o=r===0?Math.random()<.5?-1:1:Math.sign(r);i.d=Fe.clamp(n.d+o*6.2,-mt.halfW-1.2,mt.halfW+1.2),Math.abs(i.d-n.d)<4.5&&(i.d=Fe.clamp(n.d-o*6.2,-mt.halfW-1.2,mt.halfW+1.2)),i.yaw=o*.6,Uh(i,1.2),i.vy=Math.max(i.vy,9);const a=gi(i.s,i.d,1.2);for(let l=0;l<40;l++)je.emit(a,new U().randomDirection().multiplyScalar(8+Math.random()*12),new Ct([3800852,16766720,16737792][l%3]),.9+Math.random(),.55,1.5,.93,6);(n.isPlayer||i.isPlayer)&&(oe.boom(),Ke=Math.max(Ke,.7)),i.isPlayer&&Nn("BLUNT-SMACKED!")}}}const Jl=1.3;function Xx(n){for(const t of mt.colliders){const e=t.radius+Jl,i=mt.delta(t.s,n.s);if(i>e||i<-e)continue;const s=n.d-t.d,r=i*i+s*s;if(r>=e*e||Math.abs(n.pos.y-t.y)>t.halfHeight+2.5)continue;const o=Math.sqrt(r)||.001,a=i/o,l=s/o;n.s+=a*(e-o),n.d=Fe.clamp(n.d+l*(e-o),-mt.halfW-1.4,mt.halfW+1.4);const h=n.speed*Math.cos(n.yaw),c=n.speed*Math.sin(n.yaw),u=h*a+c*l;if(u>=0)continue;const d=Math.min(1,-u/Math.max(4,Math.abs(n.speed))),f=.35+.15*d,v=(h-u*a)*(1-.18*d),M=(c-u*l)*(1-.18*d),m=v-f*u*a,p=M-f*u*l,A=Math.hypot(m,p);if(m>=0?(n.speed=A,n.yaw=Fe.clamp(Math.atan2(p,Math.max(m,.001)),-1.35,1.35)):(n.speed=-Math.min(A,12),n.yaw=Fe.clamp(Math.atan2(-p,-m),-1.35,1.35)),n.drifting=!1,n.isPlayer||(n.laneTarget=Fe.clamp(t.d-Math.sign(t.d||1)*(t.radius+5),-mt.halfW+2,mt.halfW-2),n.laneTimer=1.5,n.speed<6&&(n.speed=6)),n.bumpCd<=0&&-u>4){n.bumpCd=.25;const T=gi(n.s-a*Jl,n.d-l*Jl,1);for(let y=0;y<6+Math.round(d*10);y++)je.emit(T,new U((Math.random()-.5)*10,Math.random()*7,(Math.random()-.5)*10),new Ct(y%2?16772744:16747069),.5,.45,0,.95,10);n.isPlayer&&(oe.bump(),Ke=Math.max(Ke,.25+d*.6),d>.6&&Nn("BONK!"))}}}function qx(){for(let n=0;n<be.length;n++)for(let t=n+1;t<be.length;t++){const e=be[n],i=be[t];if(e.ult>0||i.ult>0)continue;const s=mt.delta(e.s,i.s),r=i.d-e.d;if(Math.abs(s)<3.2&&Math.abs(r)<2.2){const o=(2.2-Math.abs(r))*.5*(r>=0?1:-1),a=e.hero.heavy?.3:.5,l=i.hero.heavy?.3:.5;if(e.d-=o*l*1.6,i.d+=o*a*1.6,Math.abs(s)<2.5){const h=s>0?i:e,c=s>0?e:i;c.speed=Math.min(c.speed,h.speed*.98)}(e.isPlayer||i.isPlayer)&&e.bumpCd<=0&&(oe.bump(),e.bumpCd=.3)}}}function Yx(n){for(const t of di){if(t.life-=n,t.age+=n,t.kind==="smoke"){if(Math.random()<n*14){const e=gi(t.s+(Math.random()-.5)*3,t.d+(Math.random()-.5)*3,.8+Math.random());Di.emit(e,new U(Math.random()-.5,1+Math.random()*1.5,Math.random()-.5),new Ct().setHSL(.3,.6,.75+Math.random()*.2),2.5+Math.random()*2,1.6,2.2,.98,0)}}else if(t.mesh){const e=t.life<1?t.life:Math.min(1,t.age*5);t.mesh.scale.setScalar(Math.max(.01,e))}for(const e of be){if(e.finished||e===t.owner&&t.age<1.2)continue;const i=mt.delta(t.s,e.s),s=e.d-t.d;i*i+s*s<(t.r+1)*(t.r+1)&&e.hop<1.5&&(t.kind==="dab"?e.sticky<=0&&e.invuln<=0&&(e.sticky=1.6,e.speed*=.55,e.isPlayer&&(oe.splat(),Zx(),Nn("STUCK IN THE DAB!")),t.life=Math.min(t.life,6)):(e.hazed<=0&&e.invuln<=0&&e.isPlayer&&Nn("HAZED!"),e.invuln<=0&&(e.hazed=Math.max(e.hazed,.9))))}}di=di.filter(t=>t.life<=0?(t.mesh&&an(t.mesh),!1):!0)}let Ia=0;function Zx(){const n=wt("goo");n.classList.remove("hidden"),n.style.animation="none",n.offsetWidth,n.style.animation="",Ia=2.2}function r0(){const n=wt("papers");n.classList.add("peel"),setTimeout(()=>{n.classList.add("hidden"),n.classList.remove("peel"),ol=!1},650)}function jx(n){for(const t of Gn){if(t.life-=n,(t.kind==="torpedo"||t.kind==="roach")&&t.target){const i=t.target,s=mt.delta(t.s,i.s),r=t.kind==="roach";if(t.d+=Fe.clamp(i.d-t.d,-(r?20:14)*n,(r?20:14)*n),t.v=Math.max(t.v,i.speed+(r?35:22)),Math.abs(s)<2.6&&Math.abs(i.d-t.d)<2.5){if(r){const o=i.invuln<=0&&i.spin<=0;if(Uh(i,1.2),o)Bx(i);else{const a=gi(i.s,i.d,1.2);for(let l=0;l<14;l++)je.emit(a,new U().randomDirection().multiplyScalar(7),new Ct(16777215),.7,.4,0,.93,4)}}else Sa(i.s,i.d,5,t.owner,i);t.life=0;continue}r&&s<-8&&(t.life=Math.min(t.life,.3)),i.finished&&(t.life=Math.min(t.life,.01))}if(t.s+=t.v*n,t.kind==="bomb"&&(t.vh-=26*n,t.h+=t.vh*n,t.h<.6&&(t.h=.6,t.vh=Math.abs(t.vh)*.4,t.v*=.7)),t.kind!=="torpedo"&&t.kind!=="roach"){for(const i of be)if(!(i===t.owner||i.finished)&&Math.abs(mt.delta(t.s,i.s))<2.4&&Math.abs(i.d-t.d)<2.3){Sa(t.s,t.d,t.kind==="bomb"?10:4.5,t.owner,i),t.life=0;break}}if(t.life<=0&&t.kind==="bomb"&&t.mesh.parent?Sa(t.s,t.d,10,t.owner):t.life<=0&&t.kind==="rocket"&&t.mesh.parent&&Sa(t.s,t.d,3,t.owner),mt.sample(t.s,te),t.mesh.position.copy(te.pos).addScaledVector(te.right,t.d).addScaledVector(te.up,t.h),t.mesh.up.copy(te.up),t.mesh.lookAt(En.copy(t.mesh.position).add(te.tan)),t.kind==="bomb"&&t.mesh.rotateX(-performance.now()*.01%(Math.PI*2)),t.kind==="roach"){t.mesh.userData.spin.rotation.z=performance.now()*.012;const i=En.copy(t.mesh.position).addScaledVector(te.tan,-1.7);Di.emit(i,new U((Math.random()-.5)*.6,.4+Math.random()*.5,(Math.random()-.5)*.6),new Ct().setHSL(0,0,.92+Math.random()*.08),.7+Math.random()*.35,.9,.9,.97,0),je.emit(i,new U((Math.random()-.5)*1.5,Math.random()*1.5,(Math.random()-.5)*1.5),new Ct(16738816),.45,.2,0,.95,0);continue}const e=t.kind==="rocket"?new Ct(3800852):t.kind==="torpedo"?new Ct(11544319):new Ct(16733440);je.emit(En.copy(t.mesh.position).addScaledVector(te.tan,-1.4),new U((Math.random()-.5)*2,Math.random()*2,(Math.random()-.5)*2),e,t.kind==="bomb"?.6:1,.45,1,.95,0)}Gn=Gn.filter(t=>t.life<=0?(an(t.mesh),!1):!0);for(const t of Ls){t.t+=n;const e=t.t/.6,i=t.max*(1-Math.pow(1-Math.min(1,e),3));t.mesh.scale.setScalar(Math.max(.01,i)),t.mesh.material.opacity=Math.max(0,.8*(1-e)),t.ring.scale.setScalar(Math.max(.01,i*1.25)),t.ring.material.opacity=Math.max(0,.9*(1-e))}Ls=Ls.filter(t=>t.t>.6?(an(t.mesh),an(t.ring),!1):!0),Ux(n)}const yr=new U,Xa=new U;let $l=0,Ql=70;function o0(n,t){mt.sample(Qt.s,te);const e=En.copy(te.tan).multiplyScalar(Math.cos(Qt.yaw*.7)).addScaledVector(te.right,Math.sin(Qt.yaw*.7));e.y*=.5,e.normalize();const i=Qt.ult>0?1:0;n.copy(Qt.pos).addScaledVector(e,-9.5-i*6),n.y+=4.4+i*5.2,t.copy(Qt.pos).addScaledVector(e,7),t.y+=1.6}function a0(){o0(yr,Xa),We.position.copy(yr),We.lookAt(Xa)}function Kx(n,t){const e=new U,i=new U;o0(e,i);const s=1-Math.exp(-n*(7+Math.max(0,Qt.speed-40)*.3));yr.lerp(e,s),Xa.lerp(i,1-Math.exp(-n*12));const r=Qt.pos.y+1.5;yr.y<r&&(yr.y=r),We.position.copy(yr),Ke>0&&(We.position.x+=(Math.random()-.5)*Ke,We.position.y+=(Math.random()-.5)*Ke,Ke=Math.max(0,Ke-n*2.2)),We.up.set(0,1,0),We.lookAt(Xa);const o=-Qt.steer*.05-(Qt.drifting?Qt.driftDir*.06:0);$l+=(o-$l)*Math.min(1,n*5),We.rotateZ($l);const a=70+(Qt.boost>0?12:0)+(Qt.surge>0?6:0)+(Qt.ult>0?14:0)+Math.min(6,Math.max(0,Qt.speed-Qt.maxSpeed*.75)*.2);Ql+=(a-Ql)*Math.min(1,n*4),We.fov=Ql,We.updateProjectionMatrix(),mt.sky.position.copy(We.position)}const Jx=wt("minimap"),Ve=Jx.getContext("2d");let Nh=1,l0=0,c0=0;const Es=n=>150+(n-l0)*Nh,Ts=n=>150+(n-c0)*Nh,qa=document.createElement("canvas");qa.width=qa.height=300;function $x(){let n=1/0,t=-1/0,e=1/0,i=-1/0;for(const o of mt.pos)n=Math.min(n,o.x),t=Math.max(t,o.x),e=Math.min(e,o.z),i=Math.max(i,o.z);Nh=250/Math.max(t-n,i-e),l0=(n+t)/2,c0=(e+i)/2;const s=qa.getContext("2d");s.clearRect(0,0,300,300),s.lineJoin="round",s.beginPath(),mt.pos.forEach((o,a)=>a?s.lineTo(Es(o.x),Ts(o.z)):s.moveTo(Es(o.x),Ts(o.z))),s.closePath(),s.strokeStyle=mt.def.accent,s.globalAlpha=.6,s.lineWidth=16,s.stroke(),s.globalAlpha=1,s.strokeStyle="#1a0a2a",s.lineWidth=10,s.stroke(),s.strokeStyle="#ffffff",s.lineWidth=2,s.stroke();const r=mt.pos[0];s.fillStyle="#fff",s.fillRect(Es(r.x)-7,Ts(r.z)-2,14,4)}function Qx(){Ve.clearRect(0,0,300,300),Ve.drawImage(qa,0,0);for(const n of di){const t=gi(n.s,n.d,0);Ve.fillStyle=n.kind==="dab"?"#ffb020":"rgba(200,255,200,0.5)",Ve.beginPath(),Ve.arc(Es(t.x),Ts(t.z),n.kind==="dab"?4:3,0,7),Ve.fill()}for(const n of Gn){const t=n.mesh.position;Ve.fillStyle=n.kind==="roach"?"#ffffff":n.kind==="torpedo"?"#b026ff":n.kind==="rocket"?"#39ff14":"#ff5500",Ve.fillRect(Es(t.x)-3,Ts(t.z)-3,6,6)}for(const n of be)n!==Qt&&(Ve.fillStyle="#"+n.hero.glow.toString(16).padStart(6,"0"),Ve.strokeStyle="#000",Ve.lineWidth=2,Ve.beginPath(),Ve.arc(Es(n.pos.x),Ts(n.pos.z),7,0,7),Ve.fill(),Ve.stroke());Ve.fillStyle="#fff",Ve.strokeStyle="#ff2bd6",Ve.lineWidth=3,Ve.beginPath(),Ve.arc(Es(Qt.pos.x),Ts(Qt.pos.z),10,0,7),Ve.fill(),Ve.stroke()}const Cd={};function As(n,t){Cd[n]!==t&&(Cd[n]=t,wt(n).innerHTML=t)}function h0(n){const t=Math.floor(n/60),e=n-t*60;return t+":"+(e<10?"0":"")+e.toFixed(2)}function tM(){As("hud-pos",ws[Qt.place]+"<small>/6</small>"),As("hud-lap",Math.min(Ss,Math.max(1,Math.floor(Qt.s/Ao)+1))+"/"+Ss),As("hud-time",h0(hi)),As("hud-speed",String(Math.round(Math.abs(Qt.speed)*2.4)));const n=Gn.some(t=>t.kind==="torpedo"&&t.target===Qt);wt("lock-warn").classList.toggle("hidden",!n),wt("haze").classList.toggle("hidden",!(Qt.hazed>0)),wt("boostfx").classList.toggle("hidden",!(Qt.boost>0)||Qt.surge>0||Qt.ult>0),wt("surgefx").classList.toggle("hidden",!(Qt.surge>0)||Qt.ult>0),wt("ultfx").classList.toggle("hidden",!(Qt.ult>0)),wt("blazed").classList.toggle("hidden",!(Qt.blazed>0)),Qt.blind>0&&!ol&&s0()}function eM(){po=3.5;const n=Dh().indexOf(Qt);Nn(n===0?"🏆 YOU WIN! 🏆":"FINISH! "+ws[n]),n===0?oe.win():n<=2?oe.lap():oe.lose()}function nM(){he="results",wt("res-sub").textContent=mt.def.name+" · "+Un[xn].label+" "+Un[xn].nick;for(const r of be)r.finished||(r.finished=!0,r.finishTime=hi+Math.max(0,Ss*Ao-r.s)/Math.max(20,r.maxSpeed*.9));const n=[...be].sort((r,o)=>r.finishTime-o.finishTime);if(!Le){Rd(n.map(r=>r.hero),n.map((r,o)=>({hero:r.hero,info:ws[o]+" · "+h0(r.finishTime)})));return}const t=Le;t.last=[],n.forEach((r,o)=>{const a=r.hero.id;t.pts[a]+=sd[o],t.best[a]=Math.min(t.best[a],o),t.time[a]+=r.finishTime,t.last.push({id:a,pts:sd[o],time:r.finishTime})});const e=Mx(t);if(t.race>=3){Rd(e,e.map((r,o)=>({hero:r,info:ws[o]+" · "+t.pts[r.id]+" pts"})));return}wt("res-title").textContent="RACE "+(t.race+1)+" / 4 COMPLETE",wt("res-sub").textContent=ts[t.cup].name+" · "+mt.def.name+" · "+Un[xn].label;const i=r=>'<img src="'+is(kn.find(o=>o.id===r).kartArt)+'" alt=""/>',s=Qt.hero.id;wt("podium").innerHTML='<div class="col"><h3>THIS RACE</h3>'+t.last.map((r,o)=>'<div class="row'+(r.id===s?" me":"")+'"><span class="rk">'+ws[o]+"</span>"+i(r.id)+'<span class="nm">'+kn.find(a=>a.id===r.id).name+'</span><span class="pt">+'+r.pts+"</span></div>").join("")+'</div><div class="col"><h3>CIRCUIT STANDINGS</h3>'+e.map((r,o)=>'<div class="row'+(r.id===s?" me":"")+'"><span class="rk">'+ws[o]+"</span>"+i(r.id)+'<span class="nm">'+r.name+'</span><span class="pt big">'+t.pts[r.id]+"</span></div>").join("")+"</div>",wt("result-table").innerHTML="Next up: <b>"+Qi[ts[t.cup].tracks[t.race+1]].name+"</b> (Race "+(t.race+2)+"/4)",pi("results"),Vs("menu")}function Rd(n,t){rl(),mt.group.parent&&mt.dispose(),he="podium",pi(null),wt("hud").classList.add("hidden"),Vs("podium",!0);const e=qe.fog;e.color.setHex(1179679),e.density=.0035,Eo.color.setHex(16746751),Eo.groundColor.setHex(2228394),Xn.toneMappingExposure=1.15,Ps=new W_(qe,n.slice(0,3),je);const i=Un[xn];wt("cer-title").textContent=Le?"🏆 CIRCUIT CHAMPION!":"🏁 PODIUM FINISH!",wt("cer-sub").textContent=(Le?ts[Le.cup].name:mt.def.name)+" · "+i.label+" "+i.nick;const s=["🥇","🥈","🥉"],r=kn[Ir].id;wt("cer-top3").innerHTML=t.slice(0,3).map((o,a)=>'<div class="ct m'+(a+1)+(o.hero.id===r?" me":"")+'"><img src="'+is(o.hero.kartArt)+'" alt=""/><div><div class="md">'+s[a]+" "+o.hero.name+(o.hero.id===r?" (YOU)":"")+'</div><div class="inf">'+o.info+"</div></div></div>").join(""),wt("cer-rest").innerHTML=t.slice(3).map((o,a)=>'<span class="'+(o.hero.id===r?"me":"")+'">'+ws[a+3]+" "+o.hero.name+" — "+o.info.replace(/^\S+ · /,"")+"</span>").join(""),wt("cer-rest").classList.add("hidden"),wt("btn-cer-next").textContent=Le?"NEXT CUP ▶":"NEXT TRACK ▶",wt("ceremony").classList.remove("hidden")}function al(){Ps&&(Ps.dispose(),Ps=null),wt("ceremony").classList.add("hidden")}let Pd=performance.now(),Wi=0,Kc=-1,ba=0,tc=0;function u0(n){requestAnimationFrame(u0);let t=(n-Pd)/1e3;if(Pd=n,t>.1&&(t=.1),Wi+=t,ba+=t,tc++,ba>2.5&&(ba/tc>.024&&eo>1&&(eo=Math.max(1,eo-.25),Xn.setPixelRatio(eo),el()),ba=0,tc=0),mt.group.parent&&mt.update(Wi,t),he==="countdown"||he==="race"||he==="results"&&be.length){const e=he==="race"||he==="results";if(he==="countdown"){fr-=t;const r=Math.ceil(fr-1);r!==Kc&&(Kc=r,r>=1?(As("countdown",String(r)),oe.count()):r===0&&(As("countdown","GO!"),oe.go(),he="race"))}else fr>-1&&(fr-=t,fr<=-1&&As("countdown",""));const i=t>1/45?2:1,s=t/i;for(let r=0;r<i;r++){for(const o of be)kx(o,s,Wi,e&&he!=="countdown");qx()}he==="race"&&(hi+=t),Yx(t),jx(t),Dh();for(const r of be)t0(r,Wi);Kx(t),he!=="results"&&(tM(),Qx()),Ma(Math.min(1,Math.abs(Qt.speed)/60),he==="race",Qt.surge>0?1.45:Qt.ult>0?1.25:1),po>0&&(po-=t,po<=0&&nM()),Ia>0&&(Ia-=t,Ia<=0&&wt("goo").classList.add("hidden"))}else if(he==="paused")Ma(0,!1);else if(he==="podium"&&Ps)Ps.update(t,Wi,We),Ma(0,!1);else if(mt.group.parent){const e=Wi*25;mt.sample(e,te),We.position.copy(te.pos).addScaledVector(te.right,Math.sin(Wi*.3)*18).add(new U(0,12+Math.sin(Wi*.5)*5,0)),We.up.set(0,1,0),We.lookAt(mt.point(e+40,0,2)),We.fov=70,We.updateProjectionMatrix(),mt.sky.position.copy(We.position),Ma(0,!1)}br>0&&(br-=t,br<=0&&wt("banner-msg").classList.remove("show")),je.update(t),Di.update(t),Xn.render(qe,We)}To(0);requestAnimationFrame(u0);window.__ckk={get mode(){return he},get karts(){return be},startRace:Gs,get track(){return mt},renderer:Xn,setTrack:n=>{vn=n},get gp(){return Le},setMode:(n,t=0)=>{ri=n,Pi=t},startSetupRace:il,finishNow:()=>{const n=be[0];n&&(n.s=3*mt.length-15)},get stage(){return Ps},get touch(){return ai},get music(){return gx},audio:{get getSfxVolume(){return So()},get getMusicVolume(){return bh()},get isMuted(){return Os()},gains:$_},setClass:n=>{xn=n},selectHero:n=>{Ir=n},useItem:n=>{Qt.item=n,Wa(Qt)},useItemFor:(n,t)=>{const e=be[n];e&&(e.item=t,Wa(e))},rollItem:n=>Qf(n),itemWeights:n=>$f(n),get raceTime(){return hi},snapCamera:a0,get projs(){return Gn},get pulses(){return Is},get hazards(){return di},get blasts(){return Ls},clearRace:rl};
