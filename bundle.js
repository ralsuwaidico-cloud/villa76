(()=>{var ia="170",di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vg=0,Kd=1,Wg=2;var bm=1,Vu=2,ji=3,Ei=0,nn=1,Ct=2,qt=0,Br=1,jd=2,Jd=3,Qd=4,Wu=5,Wn=100,Xg=101,Yg=102,qg=103,$g=104,so=200,Zg=201,Kg=202,jg=203,Sh=204,wh=205,el=206,Jg=207,tl=208,Qg=209,ex=210,tx=211,nx=212,ix=213,sx=214,Eh=0,Th=1,Ah=2,Gr=3,Rh=4,Ch=5,Ph=6,Ih=7,Sm=0,rx=1,ox=2,As=0,Xu=1,Yu=2,qu=3,sa=4,ax=5,$u=6,Zu=7,ep="attached",cx="detached",wm=300,Vr=301,Wr=302,Fh=303,Lh=304,nl=306,$t=1e3,li=1001,ar=1002,Bt=1003,ra=1004;var Es=1005;var mn=1006,or=1007;var Xn=1008;var ui=1009,Em=1010,Tm=1011,zo=1012,Ku=1013,cr=1014,hi=1015,Kn=1016,ju=1017,Ju=1018,Cs=1020,Am=35902,Rm=1021,Cm=1022,gn=1023,Pm=1024,Im=1025,kr=1026,Ps=1027,Qu=1028,ef=1029,Fm=1030,tf=1031;var nf=1033,xc=33776,yc=33777,_c=33778,vc=33779,Dh=35840,Nh=35841,Uh=35842,Oh=35843,Bh=36196,kh=37492,zh=37496,Hh=37808,Gh=37809,Vh=37810,Wh=37811,Xh=37812,Yh=37813,qh=37814,$h=37815,Zh=37816,Kh=37817,jh=37818,Jh=37819,Qh=37820,eu=37821,Mc=36492,tu=36494,nu=36495,Lm=36283,iu=36284,su=36285,ru=36286;var Is=2300,Fs=2301,Gl=2302,tp=2400,np=2401,ip=2402,lx=2500;var Dm=0,il=1,oa=2,hx=3200,ux=3201;var sf=0,fx=1,wi="",_t="srgb",vn="srgb-linear",sl="linear",yt="srgb";var Mr=7680;var sp=519,dx=512,px=513,mx=514,Nm=515,gx=516,xx=517,yx=518,_x=519,ou=35044;var rp="300 es",Ji=2e3,bc=2001,es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],op=1234567,No=Math.PI/180,Xr=180/Math.PI;function Yn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function Vt(i,e,t){return Math.max(e,Math.min(t,i))}function rf(i,e){return(i%e+e)%e}function vx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mx(i,e,t){return i!==e?(t-i)/(e-i):0}function Uo(i,e,t){return(1-t)*i+t*e}function bx(i,e,t,n){return Uo(i,e,1-Math.exp(-t*n))}function Sx(i,e=1){return e-Math.abs(rf(i,e*2)-e)}function wx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ex(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ax(i,e){return i+Math.random()*(e-i)}function Rx(i){return i*(.5-Math.random())}function Cx(i){i!==void 0&&(op=i);let e=op+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Px(i){return i*No}function Ix(i){return i*Xr}function Fx(i){return(i&i-1)===0&&i!==0}function Lx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zs={DEG2RAD:No,RAD2DEG:Xr,generateUUID:Yn,clamp:Vt,euclideanModulo:rf,mapLinear:vx,inverseLerp:Mx,lerp:Uo,damp:bx,pingpong:Sx,smoothstep:wx,smootherstep:Ex,randInt:Tx,randFloat:Ax,randFloatSpread:Rx,seededRandom:Cx,degToRad:Px,radToDeg:Ix,isPowerOfTwo:Fx,ceilPowerOfTwo:Lx,floorPowerOfTwo:Dx,setQuaternionFromProperEuler:Nx,normalize:bt,denormalize:ci},re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],_=s[4],y=s[7],T=s[2],S=s[5],A=s[8];return r[0]=o*x+a*v+c*T,r[3]=o*p+a*_+c*S,r[6]=o*m+a*y+c*A,r[1]=l*x+h*v+u*T,r[4]=l*p+h*_+u*S,r[7]=l*m+h*y+u*A,r[2]=f*x+d*v+g*T,r[5]=f*p+d*_+g*S,r[8]=f*m+d*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vl.makeScale(e,t)),this}rotate(e){return this.premultiply(Vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vl=new tt;function Um(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ux(){let i=Ho("canvas");return i.style.display="block",i}var ap={};function Lo(i){i in ap||(ap[i]=!0,console.warn(i))}function Ox(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Bx(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kx(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var rt={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(i.r=zr(i.r),i.g=zr(i.g),i.b=zr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?sl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cp=[.64,.33,.3,.6,.15,.06],lp=[.2126,.7152,.0722],hp=[.3127,.329],up=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fp=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt.define({[vn]:{primaries:cp,whitePoint:hp,transfer:sl,toXYZ:up,fromXYZ:fp,luminanceCoefficients:lp,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:cp,whitePoint:hp,transfer:yt,toXYZ:up,fromXYZ:fp,luminanceCoefficients:lp,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}});var br,au=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{br===void 0&&(br=Ho("canvas")),br.width=e.width,br.height=e.height;let n=br.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=br}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zx=0,Yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wl(s[o].image)):r.push(Wl(s[o]))}else r=Wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?au.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hx=0,Zt=class i extends es{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=mn,o=Xn,a=gn,c=ui,l=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Yn(),this.name="",this.source=new Yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $t:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $t:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=wm;Zt.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,T=(m+1)/2,S=(h+f)/4,A=(u+x)/4,C=(g+p)/4;return _>y&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=A/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=C/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cu=class extends es{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Zt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Yr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends cu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sc=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lu=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let p=1-a,m=c*f+l*d+h*g+u*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let T=Math.sqrt(_),S=Math.atan2(T,m*v);p=Math.sin(p*S)/T,a=Math.sin(a*S)/T}let y=a*v;if(c=c*p+f*y,l=l*p+d*y,h=h*p+g*y,u=u*p+x*y,p===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xl.copy(this).projectOnVector(e),this.sub(Xl)}reflect(e){return this.sub(Xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new R,dp=new yn,Rn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),Ha.subVectors(this.max,Eo),Sr.subVectors(e.a,Eo),wr.subVectors(e.b,Eo),Er.subVectors(e.c,Eo),_s.subVectors(wr,Sr),vs.subVectors(Er,wr),js.subVectors(Sr,Er);let t=[0,-_s.z,_s.y,0,-vs.z,vs.y,0,-js.z,js.y,_s.z,0,-_s.x,vs.z,0,-vs.x,js.z,0,-js.x,-_s.y,_s.x,0,-vs.y,vs.x,0,-js.y,js.x,0];return!Yl(t,Sr,wr,Er,Ha)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,Sr,wr,Er,Ha))?!1:(Ga.crossVectors(_s,vs),t=[Ga.x,Ga.y,Ga.z],Yl(t,Sr,wr,Er,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xi=[new R,new R,new R,new R,new R,new R,new R,new R],ri=new R,za=new Rn,Sr=new R,wr=new R,Er=new R,_s=new R,vs=new R,js=new R,Eo=new R,Ha=new R,Ga=new R,Js=new R;function Yl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Js.fromArray(i,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),c=e.dot(Js),l=t.dot(Js),h=n.dot(Js);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Gx=new Rn,To=new R,ql=new R,Un=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(To,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(ql)),this.expandByPoint(To.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yi=new R,$l=new R,Va=new R,Ms=new R,Zl=new R,Wa=new R,Kl=new R,ts=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$l.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),Ms.copy(this.origin).sub($l);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Va),a=Ms.dot(this.direction),c=-Ms.dot(Va),l=Ms.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($l).addScaledVector(Va,f),d}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,n,s,r){Zl.subVectors(t,e),Wa.subVectors(n,e),Kl.crossVectors(Zl,Wa);let o=this.direction.dot(Kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ms.subVectors(this.origin,e);let c=a*this.direction.dot(Wa.crossVectors(Ms,Wa));if(c<0)return null;let l=a*this.direction.dot(Zl.cross(Ms));if(l<0||c+l>o)return null;let h=-a*Ms.dot(Kl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,p)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vx,e,Wx)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),bs.crossVectors(n,Dn),bs.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),bs.crossVectors(n,Dn)),bs.normalize(),Xa.crossVectors(Dn,bs),s[0]=bs.x,s[4]=Xa.x,s[8]=Dn.x,s[1]=bs.y,s[5]=Xa.y,s[9]=Dn.y,s[2]=bs.z,s[6]=Xa.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],_=n[7],y=n[11],T=n[15],S=s[0],A=s[4],C=s[8],b=s[12],M=s[1],P=s[5],L=s[9],O=s[13],B=s[2],W=s[6],z=s[10],J=s[14],X=s[3],ie=s[7],pe=s[11],me=s[15];return r[0]=o*S+a*M+c*B+l*X,r[4]=o*A+a*P+c*W+l*ie,r[8]=o*C+a*L+c*z+l*pe,r[12]=o*b+a*O+c*J+l*me,r[1]=h*S+u*M+f*B+d*X,r[5]=h*A+u*P+f*W+d*ie,r[9]=h*C+u*L+f*z+d*pe,r[13]=h*b+u*O+f*J+d*me,r[2]=g*S+x*M+p*B+m*X,r[6]=g*A+x*P+p*W+m*ie,r[10]=g*C+x*L+p*z+m*pe,r[14]=g*b+x*O+p*J+m*me,r[3]=v*S+_*M+y*B+T*X,r[7]=v*A+_*P+y*W+T*ie,r[11]=v*C+_*L+y*z+T*pe,r[15]=v*b+_*O+y*J+T*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+p*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=u*p*l-x*f*l+x*c*d-a*p*d-u*c*m+a*f*m,_=g*f*l-h*p*l-g*c*d+o*p*d+h*c*m-o*f*m,y=h*x*l-g*u*l+g*a*d-o*x*d-h*a*m+o*u*m,T=g*u*c-h*x*c-g*a*f+o*x*f+h*a*p-o*u*p,S=t*v+n*_+s*y+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=v*A,e[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*m-n*f*m)*A,e[2]=(a*p*r-x*c*r+x*s*l-n*p*l-a*s*m+n*c*m)*A,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*A,e[4]=_*A,e[5]=(h*p*r-g*f*r+g*s*d-t*p*d-h*s*m+t*f*m)*A,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*m-t*c*m)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=y*A,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*m-t*u*m)*A,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=T*A,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*p+t*u*p)*A,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*p-t*a*p)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,v=c*l,_=c*h,y=c*u,T=n.x,S=n.y,A=n.z;return s[0]=(1-(x+m))*T,s[1]=(d+y)*T,s[2]=(g-_)*T,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+m))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(g+_)*A,s[9]=(p-v)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],oi.copy(this);let l=1/r,h=1/o,u=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ji){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===Ji)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===bc)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ji){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h,g,x;if(a===Ji)g=(o+r)*u,x=-2*u;else if(a===bc)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Tr=new R,oi=new Be,Vx=new R(0,0,0),Wx=new R(1,1,1),bs=new R,Xa=new R,Dn=new R,pp=new Be,mp=new yn,Ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mp.setFromEuler(this),this.setFromQuaternion(mp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xx=0,gp=new R,Ar=new yn,qi=new Be,Ya=new R,Ao=new R,Yx=new R,qx=new yn,xp=new R(1,0,0),yp=new R(0,1,0),_p=new R(0,0,1),vp={type:"added"},$x={type:"removed"},Rr={type:"childadded",child:null},jl={type:"childremoved",child:null},Lt=class i extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Ti,n=new yn,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new tt}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(xp,e)}rotateY(e){return this.rotateOnAxis(yp,e)}rotateZ(e){return this.rotateOnAxis(_p,e)}translateOnAxis(e,t){return gp.copy(e).applyQuaternion(this.quaternion),this.position.add(gp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xp,e)}translateY(e){return this.translateOnAxis(yp,e)}translateZ(e){return this.translateOnAxis(_p,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ya.copy(e):Ya.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Ao,Ya,this.up):qi.lookAt(Ya,Ao,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(qi),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vp),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($x),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vp),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,Yx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,qx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new R(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new R,$i=new R,Jl=new R,Zi=new R,Cr=new R,Pr=new R,Mp=new R,Ql=new R,eh=new R,th=new R,nh=new mt,ih=new mt,sh=new mt,sr=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),$i.subVectors(n,t),Jl.subVectors(e,t);let o=ai.dot(ai),a=ai.dot($i),c=ai.dot(Jl),l=$i.dot($i),h=$i.dot(Jl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zi.x),c.addScaledVector(o,Zi.y),c.addScaledVector(a,Zi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,n),sh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nh,r.x),o.addScaledVector(ih,r.y),o.addScaledVector(sh,r.z),o}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),$i.subVectors(e,t),ai.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),ai.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Cr.subVectors(s,n),Pr.subVectors(r,n),Ql.subVectors(e,n);let c=Cr.dot(Ql),l=Pr.dot(Ql);if(c<=0&&l<=0)return t.copy(n);eh.subVectors(e,s);let h=Cr.dot(eh),u=Pr.dot(eh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Cr,o);th.subVectors(e,r);let d=Cr.dot(th),g=Pr.dot(th);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Pr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Mp.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Mp,a);let m=1/(p+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(Cr,o).addScaledVector(Pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},qa={h:0,s:0,l:0};function rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=rf(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rh(o,r,e+1/3),this.g=rh(o,r,e),this.b=rh(o,r,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=_t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Om[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return rt.fromWorkingColorSpace(pn.copy(this),e),Math.round(Vt(pn.r*255,0,255))*65536+Math.round(Vt(pn.g*255,0,255))*256+Math.round(Vt(pn.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=_t){rt.fromWorkingColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(qa);let n=Uo(Ss.h,qa.h,t),s=Uo(Ss.s,qa.s,t),r=Uo(Ss.l,qa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Ve;Ve.NAMES=Om;var Zx=0,In=class extends es{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=Yn(),this.name="",this.blending=Br,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=wh,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Br&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sh&&(n.blendSrc=this.blendSrc),this.blendDst!==wh&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},sn=class extends In{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Sm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new R,$a=new re,ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$a.fromBufferAttribute(this,t),$a.applyMatrix3(e),this.setXY(t,$a.x,$a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ou&&(e.usage=this.usage),e}};var wc=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ec=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kx=0,Vn=new Be,oh=new Lt,Ir=new R,Nn=new Rn,Ro=new Rn,tn=new R,ut=class i extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Um(e)?Ec:wc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Nn.min,Ro.min),Nn.expandByPoint(tn),tn.addVectors(Nn.max,Ro.max),Nn.expandByPoint(tn)):(Nn.expandByPoint(Ro.min),Nn.expandByPoint(Ro.max))}Nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(Ir.fromBufferAttribute(e,l),tn.add(Ir)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new R,c[C]=new R;let l=new R,h=new R,u=new R,f=new re,d=new re,g=new re,x=new R,p=new R;function m(C,b,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(x),a[b].add(x),a[M].add(x),c[C].add(p),c[b].add(p),c[M].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,b=v.length;C<b;++C){let M=v[C],P=M.start,L=M.count;for(let O=P,B=P+L;O<B;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let _=new R,y=new R,T=new R,S=new R;function A(C){T.fromBufferAttribute(s,C),S.copy(T);let b=a[C];_.copy(b),_.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(S,b);let P=y.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,b=v.length;C<b;++C){let M=v[C],P=M.start,L=M.count;for(let O=P,B=P+L;O<B;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new ht(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bp=new Be,Qs=new ts,Za=new Un,Sp=new R,Ka=new R,ja=new R,Ja=new R,ah=new R,Qa=new R,wp=new R,ec=new R,Te=class extends Lt{constructor(e=new ut,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Qa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ah.fromBufferAttribute(u,e),o?Qa.addScaledVector(ah,h):Qa.addScaledVector(ah.sub(t),h))}t.add(Qa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(Za.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Za,Sp)===null||Qs.origin.distanceToSquared(Sp)>(e.far-e.near)**2))&&(bp.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(bp),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,T=_;y<T;y+=3){let S=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);s=tc(this,m,e,n,l,h,u,S,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),_=a.getX(p+1),y=a.getX(p+2);s=tc(this,o,e,n,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,T=_;y<T;y+=3){let S=y,A=y+1,C=y+2;s=tc(this,m,e,n,l,h,u,S,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=p,_=p+1,y=p+2;s=tc(this,o,e,n,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function jx(i,e,t,n,s,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ei,a),c===null)return null;ec.copy(a),ec.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ec);return l<t.near||l>t.far?null:{distance:l,point:ec.clone(),object:i}}function tc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ka),i.getVertexPosition(c,ja),i.getVertexPosition(l,Ja);let h=jx(i,e,t,n,Ka,ja,Ja,wp);if(h){let u=new R;sr.getBarycoord(wp,Ka,ja,Ja,u),s&&(h.uv=sr.getInterpolatedAttribute(s,a,c,l,u,new re)),r&&(h.uv1=sr.getInterpolatedAttribute(r,a,c,l,u,new re)),o&&(h.normal=sr.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new R,materialIndex:0};sr.getNormal(Ka,ja,Ja,f.normal),h.face=f,h.barycoord=u}return h}var nt=class i extends ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function g(x,p,m,v,_,y,T,S,A,C,b){let M=y/A,P=T/C,L=y/2,O=T/2,B=S/2,W=A+1,z=C+1,J=0,X=0,ie=new R;for(let pe=0;pe<z;pe++){let me=pe*P-O;for(let Ne=0;Ne<W;Ne++){let Ye=Ne*M-L;ie[x]=Ye*v,ie[p]=me*_,ie[m]=B,l.push(ie.x,ie.y,ie.z),ie[x]=0,ie[p]=0,ie[m]=S>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Ne/A),u.push(1-pe/C),J+=1}}for(let pe=0;pe<C;pe++)for(let me=0;me<A;me++){let Ne=f+me+W*pe,Ye=f+me+W*(pe+1),te=f+(me+1)+W*(pe+1),ue=f+(me+1)+W*pe;c.push(Ne,Ye,ue),c.push(Ye,te,ue),X+=6}a.addGroup(d,X,b),d+=X,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=qr(i[t]);for(let s in n)e[s]=n[s]}return e}function Jx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var On={clone:qr,merge:An},Qx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ey=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends In{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qx,this.fragmentShader=ey,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=Jx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Tc=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new R,Ep=new re,Tp=new re,Yt=class extends Tc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,Ep,Tp),t.subVectors(Tp,Ep)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(No*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fr=-90,Lr=1,hu=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(Fr,Lr,e,t);s.layers=this.layers,this.add(s);let r=new Yt(Fr,Lr,e,t);r.layers=this.layers,this.add(r);let o=new Yt(Fr,Lr,e,t);o.layers=this.layers,this.add(o);let a=new Yt(Fr,Lr,e,t);a.layers=this.layers,this.add(a);let c=new Yt(Fr,Lr,e,t);c.layers=this.layers,this.add(c);let l=new Yt(Fr,Lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ji)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ac=class extends Zt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Vr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uu=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ac(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nt(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:qt});r.uniforms.tEquirect.value=t;let o=new Te(s,r),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=mn),new hu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ch=new R,ty=new R,ny=new tt,Pn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ch.subVectors(n,t).cross(ty.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ch),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ny.getNormalMatrix(e),s=this.coplanarPoint(ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new Un,nc=new R,Vo=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ji){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],v=s[13],_=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,p-d,y-m).normalize(),n[1].setComponents(c+r,f+l,p+d,y+m).normalize(),n[2].setComponents(c+o,f+h,p+g,y+v).normalize(),n[3].setComponents(c-o,f-h,p-g,y-v).normalize(),n[4].setComponents(c-a,f-u,p-x,y-_).normalize(),t===Ji)n[5].setComponents(c+a,f+u,p+x,y+_).normalize();else if(t===bc)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(nc.x=s.normal.x>0?e.max.x:e.min.x,nc.y=s.normal.y>0?e.max.y:e.min.y,nc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function km(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function iy(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var _n=class i extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*f-o;for(let _=0;_<l;_++){let y=_*u-r;g.push(y,-v,0),x.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let _=v+l*m,y=v+l*(m+1),T=v+1+l*(m+1),S=v+1+l*m;d.push(_,y,S),d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},sy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ry=`#ifdef USE_ALPHAHASH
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
#endif`,oy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ay=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ly=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hy=`#ifdef USE_AOMAP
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
#endif`,uy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fy=`#ifdef USE_BATCHING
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
#endif`,dy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,py=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,my=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xy=`#ifdef USE_IRIDESCENCE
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
#endif`,yy=`#ifdef USE_BUMPMAP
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
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,My=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ey=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ty=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ay=`#define PI 3.141592653589793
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
} // validated`,Ry=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cy=`vec3 transformedNormal = objectNormal;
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
#endif`,Py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Iy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ny=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uy=`#ifdef USE_ENVMAP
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
#endif`,Oy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,By=`#ifdef USE_ENVMAP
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
#endif`,ky=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zy=`#ifdef USE_ENVMAP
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
#endif`,Hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xy=`#ifdef USE_GRADIENTMAP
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
}`,Yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zy=`uniform bool receiveShadow;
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
#endif`,Ky=`#ifdef USE_ENVMAP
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
#endif`,jy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t_=`PhysicalMaterial material;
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
#endif`,n_=`struct PhysicalMaterial {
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
}`,i_=`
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d_=`#if defined( USE_POINTS_UV )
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
#endif`,p_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G_=`float getShadowMask() {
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
}`,V_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,X_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sv=`uniform sampler2D t2D;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`#ifdef ENVMAP_TYPE_CUBE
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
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
}`,hv=`#if DEPTH_PACKING == 3200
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
}`,uv=`#define DISTANCE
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
}`,fv=`#define DISTANCE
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`uniform float scale;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,yv=`uniform vec3 diffuse;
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
}`,_v=`#define LAMBERT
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
}`,vv=`#define LAMBERT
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
}`,Mv=`#define MATCAP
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
}`,bv=`#define MATCAP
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
}`,Sv=`#define NORMAL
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
}`,wv=`#define NORMAL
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
}`,Ev=`#define PHONG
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
}`,Tv=`#define PHONG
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
}`,Av=`#define STANDARD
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
}`,Rv=`#define STANDARD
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
}`,Cv=`#define TOON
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
}`,Pv=`#define TOON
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
}`,Iv=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Dv=`uniform vec3 color;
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
}`,Nv=`uniform float rotation;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:sy,alphahash_pars_fragment:ry,alphamap_fragment:oy,alphamap_pars_fragment:ay,alphatest_fragment:cy,alphatest_pars_fragment:ly,aomap_fragment:hy,aomap_pars_fragment:uy,batching_pars_vertex:fy,batching_vertex:dy,begin_vertex:py,beginnormal_vertex:my,bsdfs:gy,iridescence_fragment:xy,bumpmap_pars_fragment:yy,clipping_planes_fragment:_y,clipping_planes_pars_fragment:vy,clipping_planes_pars_vertex:My,clipping_planes_vertex:by,color_fragment:Sy,color_pars_fragment:wy,color_pars_vertex:Ey,color_vertex:Ty,common:Ay,cube_uv_reflection_fragment:Ry,defaultnormal_vertex:Cy,displacementmap_pars_vertex:Py,displacementmap_vertex:Iy,emissivemap_fragment:Fy,emissivemap_pars_fragment:Ly,colorspace_fragment:Dy,colorspace_pars_fragment:Ny,envmap_fragment:Uy,envmap_common_pars_fragment:Oy,envmap_pars_fragment:By,envmap_pars_vertex:ky,envmap_physical_pars_fragment:Ky,envmap_vertex:zy,fog_vertex:Hy,fog_pars_vertex:Gy,fog_fragment:Vy,fog_pars_fragment:Wy,gradientmap_pars_fragment:Xy,lightmap_pars_fragment:Yy,lights_lambert_fragment:qy,lights_lambert_pars_fragment:$y,lights_pars_begin:Zy,lights_toon_fragment:jy,lights_toon_pars_fragment:Jy,lights_phong_fragment:Qy,lights_phong_pars_fragment:e_,lights_physical_fragment:t_,lights_physical_pars_fragment:n_,lights_fragment_begin:i_,lights_fragment_maps:s_,lights_fragment_end:r_,logdepthbuf_fragment:o_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:c_,logdepthbuf_vertex:l_,map_fragment:h_,map_pars_fragment:u_,map_particle_fragment:f_,map_particle_pars_fragment:d_,metalnessmap_fragment:p_,metalnessmap_pars_fragment:m_,morphinstance_vertex:g_,morphcolor_vertex:x_,morphnormal_vertex:y_,morphtarget_pars_vertex:__,morphtarget_vertex:v_,normal_fragment_begin:M_,normal_fragment_maps:b_,normal_pars_fragment:S_,normal_pars_vertex:w_,normal_vertex:E_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:R_,clearcoat_pars_fragment:C_,iridescence_pars_fragment:P_,opaque_fragment:I_,packing:F_,premultiplied_alpha_fragment:L_,project_vertex:D_,dithering_fragment:N_,dithering_pars_fragment:U_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:B_,shadowmap_pars_fragment:k_,shadowmap_pars_vertex:z_,shadowmap_vertex:H_,shadowmask_pars_fragment:G_,skinbase_vertex:V_,skinning_pars_vertex:W_,skinning_vertex:X_,skinnormal_vertex:Y_,specularmap_fragment:q_,specularmap_pars_fragment:$_,tonemapping_fragment:Z_,tonemapping_pars_fragment:K_,transmission_fragment:j_,transmission_pars_fragment:J_,uv_pars_fragment:Q_,uv_pars_vertex:ev,uv_vertex:tv,worldpos_vertex:nv,background_vert:iv,background_frag:sv,backgroundCube_vert:rv,backgroundCube_frag:ov,cube_vert:av,cube_frag:cv,depth_vert:lv,depth_frag:hv,distanceRGBA_vert:uv,distanceRGBA_frag:fv,equirect_vert:dv,equirect_frag:pv,linedashed_vert:mv,linedashed_frag:gv,meshbasic_vert:xv,meshbasic_frag:yv,meshlambert_vert:_v,meshlambert_frag:vv,meshmatcap_vert:Mv,meshmatcap_frag:bv,meshnormal_vert:Sv,meshnormal_frag:wv,meshphong_vert:Ev,meshphong_frag:Tv,meshphysical_vert:Av,meshphysical_frag:Rv,meshtoon_vert:Cv,meshtoon_frag:Pv,points_vert:Iv,points_frag:Fv,shadow_vert:Lv,shadow_frag:Dv,sprite_vert:Nv,sprite_frag:Uv},we={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Si={basic:{uniforms:An([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:An([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ve(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:An([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:An([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:An([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ve(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:An([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:An([we.points,we.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:An([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:An([we.common,we.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:An([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:An([we.sprite,we.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:An([we.common,we.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:An([we.lights,we.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Si.physical={uniforms:An([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var ic={r:0,b:0,g:0},tr=new Ti,Ov=new Be;function Bv(i,e,t,n,s,r,o){let a=new Ve(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,y=g(v);y===null?m(a,c):y&&y.isColor&&(m(y,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===nl)?(h===void 0&&(h=new Te(new nt(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:qr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),tr.copy(_.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(tr)),h.material.toneMapped=rt.getTransfer(y.colorSpace)!==yt,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Te(new _n(2,2),new Nt({name:"BackgroundMaterial",uniforms:qr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=rt.getTransfer(y.colorSpace)!==yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,_){v.getRGB(ic,Bm(i)),n.buffers.color.setClear(ic.r,ic.g,ic.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:p}}function kv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,P,L,O,B){let W=!1,z=u(O,L,P);r!==z&&(r=z,l(r.object)),W=d(M,O,L,B),W&&g(M,O,L,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(M,P,L,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,L){let O=L.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let W=B[P.id];W===void 0&&(W={},B[P.id]=W);let z=W[O];return z===void 0&&(z=f(c()),W[O]=z),z}function f(M){let P=[],L=[],O=[];for(let B=0;B<t;B++)P[B]=0,L[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:O,object:M,attributes:{},index:null}}function d(M,P,L,O){let B=r.attributes,W=P.attributes,z=0,J=L.getAttributes();for(let X in J)if(J[X].location>=0){let pe=B[X],me=W[X];if(me===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),pe===void 0||pe.attribute!==me||me&&pe.data!==me.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function g(M,P,L,O){let B={},W=P.attributes,z=0,J=L.getAttributes();for(let X in J)if(J[X].location>=0){let pe=W[X];pe===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor));let me={};me.attribute=pe,pe&&pe.data&&(me.data=pe.data),B[X]=me,z++}r.attributes=B,r.attributesNum=z,r.index=O}function x(){let M=r.newAttributes;for(let P=0,L=M.length;P<L;P++)M[P]=0}function p(M){m(M,0)}function m(M,P){let L=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;L[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),B[M]!==P&&(i.vertexAttribDivisor(M,P),B[M]=P)}function v(){let M=r.newAttributes,P=r.enabledAttributes;for(let L=0,O=P.length;L<O;L++)P[L]!==M[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function _(M,P,L,O,B,W,z){z===!0?i.vertexAttribIPointer(M,P,L,B,W):i.vertexAttribPointer(M,P,L,O,B,W)}function y(M,P,L,O){x();let B=O.attributes,W=L.getAttributes(),z=P.defaultAttributeValues;for(let J in W){let X=W[J];if(X.location>=0){let ie=B[J];if(ie===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){let pe=ie.normalized,me=ie.itemSize,Ne=e.get(ie);if(Ne===void 0)continue;let Ye=Ne.buffer,te=Ne.type,ue=Ne.bytesPerElement,N=te===i.INT||te===i.UNSIGNED_INT||ie.gpuType===Ku;if(ie.isInterleavedBufferAttribute){let D=ie.data,$=D.stride,ge=ie.offset;if(D.isInstancedInterleavedBuffer){for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e,D.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let _e=0;_e<X.locationSize;_e++)p(X.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let _e=0;_e<X.locationSize;_e++)_(X.location+_e,me/X.locationSize,te,pe,$*ue,(ge+me/X.locationSize*_e)*ue,N)}else{if(ie.isInstancedBufferAttribute){for(let D=0;D<X.locationSize;D++)m(X.location+D,ie.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let D=0;D<X.locationSize;D++)p(X.location+D);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let D=0;D<X.locationSize;D++)_(X.location+D,me/X.locationSize,te,pe,me*ue,me/X.locationSize*D*ue,N)}}else if(z!==void 0){let pe=z[J];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(X.location,pe);break;case 3:i.vertexAttrib3fv(X.location,pe);break;case 4:i.vertexAttrib4fv(X.location,pe);break;default:i.vertexAttrib1fv(X.location,pe)}}}}v()}function T(){C();for(let M in n){let P=n[M];for(let L in P){let O=P[L];for(let B in O)h(O[B].object),delete O[B];delete P[L]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let L in P){let O=P[L];for(let B in O)h(O[B].object),delete O[B];delete P[L]}delete n[M.id]}function A(M){for(let P in n){let L=n[P];if(L[M.id]===void 0)continue;let O=L[M.id];for(let B in O)h(O[B].object),delete O[B];delete L[M.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function zv(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Hv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ui&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hi&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function Gv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Pn,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,_=v*4,y=m.clippingState||null;c.value=y,y=h(g,f,_,d);for(let T=0;T!==_;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Vv(i){let e=new WeakMap;function t(o,a){return a===Fh?o.mapping=Vr:a===Lh&&(o.mapping=Wr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fh||a===Lh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new uu(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ai=class extends Tc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ur=4,Ap=[.125,.215,.35,.446,.526,.582],rr=20,lh=new Ai,Rp=new Ve,hh=null,uh=0,fh=0,dh=!1,ir=(1+Math.sqrt(5))/2,Dr=1/ir,Cp=[new R(-ir,Dr,0),new R(ir,Dr,0),new R(-Dr,0,ir),new R(Dr,0,ir),new R(0,ir,-Dr),new R(0,ir,Dr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],$r=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hh,uh,fh),this._renderer.xr.enabled=dh,e.scissorTest=!1,sc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vr||e.mapping===Wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Kn,format:gn,colorSpace:vn,depthBuffer:!1},s=Pp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wv(r)),this._blurMaterial=Xv(r,e,t)}return s}_compileMaterial(e){let t=new Te(this._lodPlanes[0],e);this._renderer.compile(t,lh)}_sceneToCubeUV(e,t,n,s){let a=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Rp),h.toneMapping=As,h.autoClear=!1;let d=new sn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new Te(new nt,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(Rp),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;sc(s,v*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vr||e.mapping===Wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ip());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;sc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,lh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cp[(s-r-1)%Cp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Te(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*rr-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):rr;p>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${rr}`);let m=[],v=0;for(let A=0;A<rr;++A){let C=A/x,b=Math.exp(-C*C/2);m.push(b),A===0?v+=b:A<p&&(v+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let y=this._sizeLods[s],T=3*y*(s>_-Ur?s-_+Ur:0),S=4*(this._cubeSize-y);sc(t,T,S,3*y,2*y),c.setRenderTarget(t),c.render(u,lh)}};function Wv(i){let e=[],t=[],n=[],s=i,r=i-Ur+1+Ap.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ur?c=Ap[o-i+Ur-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*d),_=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,C=S>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(b,x*g*S),_.set(f,p*g*S);let M=[S,S,S,S,S,S];y.set(M,m*g*S)}let T=new ut;T.setAttribute("position",new ht(v,x)),T.setAttribute("uv",new ht(_,p)),T.setAttribute("faceIndex",new ht(y,m)),e.push(T),s>Ur&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pp(i,e,t){let n=new xn(i,e,t);return n.texture.mapping=nl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Xv(i,e,t){let n=new Float32Array(rr),s=new R(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:of(),fragmentShader:`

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
		`,blending:qt,depthTest:!1,depthWrite:!1})}function Ip(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:of(),fragmentShader:`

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
		`,blending:qt,depthTest:!1,depthWrite:!1})}function Fp(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qt,depthTest:!1,depthWrite:!1})}function of(){return`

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
	`}function Yv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Fh||c===Lh,h=c===Vr||c===Wr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new $r(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new $r(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function qv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Lo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $v(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let T=v[_+0],S=v[_+1],A=v[_+2];f.push(T,S,S,A,A,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let T=_+0,S=_+1,A=_+2;f.push(T,S,S,A,A,T)}}else return;let p=new(Um(f)?Ec:wc)(f,1);p.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Zv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}function u(f,d,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v]*x[v];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jv(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*u),A=new Sc(S,y,T,u);A.type=hi,A.needsUpdate=!0;let C=_*4;for(let M=0;M<u;M++){let P=p[M],L=m[M],O=v[M],B=y*T*4*M;for(let W=0;W<P.count;W++){let z=W*C;d===!0&&(s.fromBufferAttribute(P,W),S[B+z+0]=s.x,S[B+z+1]=s.y,S[B+z+2]=s.z,S[B+z+3]=0),g===!0&&(s.fromBufferAttribute(L,W),S[B+z+4]=s.x,S[B+z+5]=s.y,S[B+z+6]=s.z,S[B+z+7]=0),x===!0&&(s.fromBufferAttribute(O,W),S[B+z+8]=s.x,S[B+z+9]=s.y,S[B+z+10]=s.z,S[B+z+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new re(y,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Zr=class extends Zt{constructor(e,t,n,s,r,o,a,c,l,h=kr){if(h!==kr&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===kr&&(n=cr),n===void 0&&h===Ps&&(n=Cs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Bt,this.minFilter=c!==void 0?c:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zm=new Zt,Lp=new Zr(1,1),Hm=new Sc,Gm=new lu,Vm=new Ac,Dp=[],Np=[],Up=new Float32Array(16),Op=new Float32Array(9),Bp=new Float32Array(4);function ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dp[s];if(r===void 0&&(r=new Float32Array(s),Dp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=Np[e];t===void 0&&(t=new Int32Array(e),Np[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function t1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function i1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;Bp.set(n),i.uniformMatrix2fv(this.addr,!1,Bp),jt(t,n)}}function s1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;Op.set(n),i.uniformMatrix3fv(this.addr,!1,Op),jt(t,n)}}function r1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;Up.set(n),i.uniformMatrix4fv(this.addr,!1,Up),jt(t,n)}}function o1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function h1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function p1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lp.compareFunction=Nm,r=Lp):r=zm,t.setTexture2D(e||r,s)}function m1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gm,s)}function g1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vm,s)}function x1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hm,s)}function y1(i){switch(i){case 5126:return Qv;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return i1;case 35675:return s1;case 35676:return r1;case 5124:case 35670:return o1;case 35667:case 35671:return a1;case 35668:case 35672:return c1;case 35669:case 35673:return l1;case 5125:return h1;case 36294:return u1;case 36295:return f1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return x1}}function _1(i,e){i.uniform1fv(this.addr,e)}function v1(i,e){let t=ro(e,this.size,2);i.uniform2fv(this.addr,t)}function M1(i,e){let t=ro(e,this.size,3);i.uniform3fv(this.addr,t)}function b1(i,e){let t=ro(e,this.size,4);i.uniform4fv(this.addr,t)}function S1(i,e){let t=ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function w1(i,e){let t=ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function E1(i,e){let t=ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function T1(i,e){i.uniform1iv(this.addr,e)}function A1(i,e){i.uniform2iv(this.addr,e)}function R1(i,e){i.uniform3iv(this.addr,e)}function C1(i,e){i.uniform4iv(this.addr,e)}function P1(i,e){i.uniform1uiv(this.addr,e)}function I1(i,e){i.uniform2uiv(this.addr,e)}function F1(i,e){i.uniform3uiv(this.addr,e)}function L1(i,e){i.uniform4uiv(this.addr,e)}function D1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||zm,r[o])}function N1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gm,r[o])}function U1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Vm,r[o])}function O1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hm,r[o])}function B1(i){switch(i){case 5126:return _1;case 35664:return v1;case 35665:return M1;case 35666:return b1;case 35674:return S1;case 35675:return w1;case 35676:return E1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return P1;case 36294:return I1;case 36295:return F1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return O1}}var fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y1(t.type)}},du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B1(t.type)}},pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function kp(i,e){i.seq.push(e),i.map[e.id]=e}function k1(i,e,t){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),o=ph.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kp(t,l===void 0?new fu(a,i,e):new du(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new pu(a),kp(t,u)),t=u}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);k1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var z1=37297,H1=0;function G1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Hp=new tt;function V1(i){rt._getMatrix(Hp,rt.workingColorSpace,i);let e=`mat3( ${Hp.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case sl:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+G1(i.getShaderSource(e),o)}else return s}function W1(i,e){let t=V1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function X1(i,e){let t;switch(e){case Xu:t="Linear";break;case Yu:t="Reinhard";break;case qu:t="Cineon";break;case sa:t="ACESFilmic";break;case $u:t="AgX";break;case Zu:t="Neutral";break;case ax:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new R;function Y1(){rt.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function $1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Do(i){return i!==""}function Vp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K1=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(i){return i.replace(K1,J1)}var j1=new Map;function J1(i,e){let t=st[e];if(t===void 0){let n=j1.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mu(t)}var Q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xp(i){return i.replace(Q1,eM)}function eM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function tM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function nM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vr:case Wr:e="ENVMAP_TYPE_CUBE";break;case nl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wr:e="ENVMAP_MODE_REFRACTION";break}return e}function sM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sm:e="ENVMAP_BLENDING_MULTIPLY";break;case rx:e="ENVMAP_BLENDING_MIX";break;case ox:e="ENVMAP_BLENDING_ADD";break}return e}function rM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function oM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=tM(t),l=nM(t),h=iM(t),u=sM(t),f=rM(t),d=q1(t),g=$1(r),x=s.createProgram(),p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Do).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Do).join(`
`),m.length>0&&(m+=`
`)):(p=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),m=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==As?"#define TONE_MAPPING":"",t.toneMapping!==As?st.tonemapping_pars_fragment:"",t.toneMapping!==As?X1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,W1("linearToOutputTexel",t.outputColorSpace),Y1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),o=mu(o),o=Vp(o,t),o=Wp(o,t),a=mu(a),a=Vp(a,t),a=Wp(a,t),o=Xp(o),a=Xp(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+p+o,y=v+m+a,T=zp(s,s.VERTEX_SHADER,_),S=zp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(T).trim(),B=s.getShaderInfoLog(S).trim(),W=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,S);else{let J=Gp(s,T,"vertex"),X=Gp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+J+`
`+X)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(O===""||B==="")&&(z=!1);z&&(P.diagnostics={runnable:W,programLog:L,vertexShader:{log:O,prefix:p},fragmentShader:{log:B,prefix:m}})}s.deleteShader(T),s.deleteShader(S),C=new Hr(s,x),b=Z1(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,z1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var aM=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xu(e),t.set(e,n)),n}},xu=class{constructor(e){this.id=aM++,this.code=e,this.usedTimes=0}};function cM(i,e,t,n,s,r,o){let a=new Go,c=new gu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,P,L,O){let B=L.fog,W=O.geometry,z=b.isMeshStandardMaterial?L.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||z),X=J&&J.mapping===nl?J.image.height:null,ie=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,me=pe!==void 0?pe.length:0,Ne=0;W.morphAttributes.position!==void 0&&(Ne=1),W.morphAttributes.normal!==void 0&&(Ne=2),W.morphAttributes.color!==void 0&&(Ne=3);let Ye,te,ue,N;if(ie){let Mt=Si[ie];Ye=Mt.vertexShader,te=Mt.fragmentShader}else Ye=b.vertexShader,te=b.fragmentShader,c.update(b),ue=c.getVertexShaderID(b),N=c.getFragmentShaderID(b);let D=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),ge=O.isInstancedMesh===!0,_e=O.isBatchedMesh===!0,Ue=!!b.map,j=!!b.matcap,ee=!!J,F=!!b.aoMap,Me=!!b.lightMap,se=!!b.bumpMap,ne=!!b.normalMap,le=!!b.displacementMap,Ae=!!b.emissiveMap,ve=!!b.metalnessMap,I=!!b.roughnessMap,w=b.anisotropy>0,Y=b.clearcoat>0,ae=b.dispersion>0,fe=b.iridescence>0,ce=b.sheen>0,Oe=b.transmission>0,be=w&&!!b.anisotropyMap,Ee=Y&&!!b.clearcoatMap,Je=Y&&!!b.clearcoatNormalMap,de=Y&&!!b.clearcoatRoughnessMap,Le=fe&&!!b.iridescenceMap,Xe=fe&&!!b.iridescenceThicknessMap,qe=ce&&!!b.sheenColorMap,De=ce&&!!b.sheenRoughnessMap,ct=!!b.specularMap,$e=!!b.specularColorMap,ft=!!b.specularIntensityMap,k=Oe&&!!b.transmissionMap,Se=Oe&&!!b.thicknessMap,Q=!!b.gradientMap,he=!!b.alphaMap,Pe=b.alphaTest>0,Re=!!b.alphaHash,Qe=!!b.extensions,Dt=As;b.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let fn={shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:Ye,fragmentShader:te,defines:b.defines,customVertexShaderID:ue,customFragmentShaderID:N,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:_e,batchingColor:_e&&O._colorsTexture!==null,instancing:ge,instancingColor:ge&&O.instanceColor!==null,instancingMorph:ge&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:vn,alphaToCoverage:!!b.alphaToCoverage,map:Ue,matcap:j,envMap:ee,envMapMode:ee&&J.mapping,envMapCubeUVHeight:X,aoMap:F,lightMap:Me,bumpMap:se,normalMap:ne,displacementMap:f&&le,emissiveMap:Ae,normalMapObjectSpace:ne&&b.normalMapType===fx,normalMapTangentSpace:ne&&b.normalMapType===sf,metalnessMap:ve,roughnessMap:I,anisotropy:w,anisotropyMap:be,clearcoat:Y,clearcoatMap:Ee,clearcoatNormalMap:Je,clearcoatRoughnessMap:de,dispersion:ae,iridescence:fe,iridescenceMap:Le,iridescenceThicknessMap:Xe,sheen:ce,sheenColorMap:qe,sheenRoughnessMap:De,specularMap:ct,specularColorMap:$e,specularIntensityMap:ft,transmission:Oe,transmissionMap:k,thicknessMap:Se,gradientMap:Q,opaque:b.transparent===!1&&b.blending===Br&&b.alphaToCoverage===!1,alphaMap:he,alphaTest:Pe,alphaHash:Re,combine:b.combine,mapUv:Ue&&x(b.map.channel),aoMapUv:F&&x(b.aoMap.channel),lightMapUv:Me&&x(b.lightMap.channel),bumpMapUv:se&&x(b.bumpMap.channel),normalMapUv:ne&&x(b.normalMap.channel),displacementMapUv:le&&x(b.displacementMap.channel),emissiveMapUv:Ae&&x(b.emissiveMap.channel),metalnessMapUv:ve&&x(b.metalnessMap.channel),roughnessMapUv:I&&x(b.roughnessMap.channel),anisotropyMapUv:be&&x(b.anisotropyMap.channel),clearcoatMapUv:Ee&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Je&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(b.sheenRoughnessMap.channel),specularMapUv:ct&&x(b.specularMap.channel),specularColorMapUv:$e&&x(b.specularColorMap.channel),specularIntensityMapUv:ft&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:Se&&x(b.thicknessMap.channel),alphaMapUv:he&&x(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ne||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(Ue||he),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:$,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ne,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Ue&&b.map.isVideoTexture===!0&&rt.getTransfer(b.map.colorSpace)===yt,decodeVideoTextureEmissive:Ae&&b.emissiveMap.isVideoTexture===!0&&rt.getTransfer(b.emissiveMap.colorSpace)===yt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ct,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Qe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&b.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return fn.vertexUv1s=l.has(1),fn.vertexUv2s=l.has(2),fn.vertexUv3s=l.has(3),l.clear(),fn}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(v(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],P;if(M){let L=Si[M];P=On.clone(L.uniforms)}else P=b.uniforms;return P}function T(b,M){let P;for(let L=0,O=h.length;L<O;L++){let B=h[L];if(B.cacheKey===M){P=B,++P.usedTimes;break}}return P===void 0&&(P=new oM(i,M,b,r),h.push(P)),P}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:C}}function lM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function hM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $p(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||hM),n.length>1&&n.sort(f||qp),s.length>1&&s.sort(f||qp)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function uM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new $p,i.set(n,[o])):s>=r.length?(o=new $p,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function fM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ve};break;case"SpotLight":t={position:new R,direction:new R,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function dM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var pM=0;function mM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gM(i){let e=new fM,t=dM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new Be,o=new Be;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,v=0,_=0,y=0,T=0,S=0,A=0;l.sort(mM);for(let b=0,M=l.length;b<M;b++){let P=l[b],L=P.color,O=P.intensity,B=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*O,u+=L.g*O,f+=L.b*O;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],O);A++}else if(P.isDirectionalLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,X=t.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=z,d++}else if(P.isSpotLight){let z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(L).multiplyScalar(O),z.distance=B,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[x]=z;let J=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,J.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[x]=J.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=W,y++}x++}else if(P.isRectAreaLight){let z=e.get(P);z.color.copy(L).multiplyScalar(O),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=z,p++}else if(P.isPointLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let J=P.shadow,X=t.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=z,g++}else if(P.isHemisphereLight){let z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(O),z.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[m]=z,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=A,n.version=pM++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let _=l[m];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Zp(i){let e=new gM(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function xM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zp(i),e.set(s,[a])):r>=o.length?(a=new Zp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var yu=class extends In{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_u=class extends In{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},yM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_M=`uniform sampler2D shadow_pass;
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
}`;function vM(i,e,t){let n=new Vo,s=new re,r=new re,o=new mt,a=new yu({depthPacking:ux}),c=new _u,l={},h=t.maxTextureSize,u={[Ei]:nn,[nn]:Ei,[Ct]:Ct},f=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:yM,fragmentShader:_M}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ut;g.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bm;let m=this.type;this.render=function(S,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(qt),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=m!==ji&&this.type===ji,B=m===ji&&this.type!==ji;for(let W=0,z=S.length;W<z;W++){let J=S[W],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ie=X.getFrameExtents();if(s.multiply(ie),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,X.mapSize.y=r.y)),X.map===null||O===!0||B===!0){let me=this.type!==ji?{minFilter:Bt,magFilter:Bt}:{};X.map!==null&&X.map.dispose(),X.map=new xn(s.x,s.y,me),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let pe=X.getViewportCount();for(let me=0;me<pe;me++){let Ne=X.getViewport(me);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),L.viewport(o),X.updateMatrices(J,me),n=X.getFrustum(),y(A,C,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===ji&&v(X,C),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,P)};function v(S,A){let C=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new xn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,C,d,x,null)}function _(S,A,C,b){let M=null,P=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let L=M.uuid,O=A.uuid,B=l[L];B===void 0&&(B={},l[L]=B);let W=B[O];W===void 0&&(W=M.clone(),B[O]=W,A.addEventListener("dispose",T)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,b===ji?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=C}return M}function y(S,A,C,b,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ji)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let O=e.update(S),B=S.material;if(Array.isArray(B)){let W=O.groups;for(let z=0,J=W.length;z<J;z++){let X=W[z],ie=B[X.materialIndex];if(ie&&ie.visible){let pe=_(S,ie,b,M);S.onBeforeShadow(i,S,A,C,O,pe,X),i.renderBufferDirect(C,null,O,pe,S,X),S.onAfterShadow(i,S,A,C,O,pe,X)}}}else if(B.visible){let W=_(S,B,b,M);S.onBeforeShadow(i,S,A,C,O,W,null),i.renderBufferDirect(C,null,O,W,S,null),S.onAfterShadow(i,S,A,C,O,W,null)}}let L=S.children;for(let O=0,B=L.length;O<B;O++)y(L[O],A,C,b,M)}function T(S){S.target.removeEventListener("dispose",T);for(let C in l){let b=l[C],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var MM={[Eh]:Th,[Ah]:Ph,[Rh]:Ih,[Gr]:Ch,[Th]:Eh,[Ph]:Ah,[Ih]:Rh,[Ch]:Gr};function bM(i,e){function t(){let k=!1,Se=new mt,Q=null,he=new mt(0,0,0,0);return{setMask:function(Pe){Q!==Pe&&!k&&(i.colorMask(Pe,Pe,Pe,Pe),Q=Pe)},setLocked:function(Pe){k=Pe},setClear:function(Pe,Re,Qe,Dt,fn){fn===!0&&(Pe*=Dt,Re*=Dt,Qe*=Dt),Se.set(Pe,Re,Qe,Dt),he.equals(Se)===!1&&(i.clearColor(Pe,Re,Qe,Dt),he.copy(Se))},reset:function(){k=!1,Q=null,he.set(-1,0,0,0)}}}function n(){let k=!1,Se=!1,Q=null,he=null,Pe=null;return{setReversed:function(Re){if(Se!==Re){let Qe=e.get("EXT_clip_control");Se?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);let Dt=Pe;Pe=null,this.setClear(Dt)}Se=Re},getReversed:function(){return Se},setTest:function(Re){Re?D(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(Re){Q!==Re&&!k&&(i.depthMask(Re),Q=Re)},setFunc:function(Re){if(Se&&(Re=MM[Re]),he!==Re){switch(Re){case Eh:i.depthFunc(i.NEVER);break;case Th:i.depthFunc(i.ALWAYS);break;case Ah:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case Rh:i.depthFunc(i.EQUAL);break;case Ch:i.depthFunc(i.GEQUAL);break;case Ph:i.depthFunc(i.GREATER);break;case Ih:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Re}},setLocked:function(Re){k=Re},setClear:function(Re){Pe!==Re&&(Se&&(Re=1-Re),i.clearDepth(Re),Pe=Re)},reset:function(){k=!1,Q=null,he=null,Pe=null,Se=!1}}}function s(){let k=!1,Se=null,Q=null,he=null,Pe=null,Re=null,Qe=null,Dt=null,fn=null;return{setTest:function(Mt){k||(Mt?D(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Mt){Se!==Mt&&!k&&(i.stencilMask(Mt),Se=Mt)},setFunc:function(Mt,ii,Vi){(Q!==Mt||he!==ii||Pe!==Vi)&&(i.stencilFunc(Mt,ii,Vi),Q=Mt,he=ii,Pe=Vi)},setOp:function(Mt,ii,Vi){(Re!==Mt||Qe!==ii||Dt!==Vi)&&(i.stencilOp(Mt,ii,Vi),Re=Mt,Qe=ii,Dt=Vi)},setLocked:function(Mt){k=Mt},setClear:function(Mt){fn!==Mt&&(i.clearStencil(Mt),fn=Mt)},reset:function(){k=!1,Se=null,Q=null,he=null,Pe=null,Re=null,Qe=null,Dt=null,fn=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,v=null,_=null,y=null,T=null,S=null,A=new Ve(0,0,0),C=0,b=!1,M=null,P=null,L=null,O=null,B=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=J>=2);let ie=null,pe={},me=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),Ye=new mt().fromArray(me),te=new mt().fromArray(Ne);function ue(k,Se,Q,he){let Pe=new Uint8Array(4),Re=i.createTexture();i.bindTexture(k,Re),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<Q;Qe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Se+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Re}let N={};N[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),N[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),N[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(i.DEPTH_TEST),o.setFunc(Gr),se(!1),ne(Kd),D(i.CULL_FACE),F(qt);function D(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function $(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function ge(k,Se){return u[k]!==Se?(i.bindFramebuffer(k,Se),u[k]=Se,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Se),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function _e(k,Se){let Q=d,he=!1;if(k){Q=f.get(Se),Q===void 0&&(Q=[],f.set(Se,Q));let Pe=k.textures;if(Q.length!==Pe.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Qe=Pe.length;Re<Qe;Re++)Q[Re]=i.COLOR_ATTACHMENT0+Re;Q.length=Pe.length,he=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,he=!0);he&&i.drawBuffers(Q)}function Ue(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let j={[Wn]:i.FUNC_ADD,[Xg]:i.FUNC_SUBTRACT,[Yg]:i.FUNC_REVERSE_SUBTRACT};j[qg]=i.MIN,j[$g]=i.MAX;let ee={[so]:i.ZERO,[Zg]:i.ONE,[Kg]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[ex]:i.SRC_ALPHA_SATURATE,[tl]:i.DST_COLOR,[el]:i.DST_ALPHA,[jg]:i.ONE_MINUS_SRC_COLOR,[wh]:i.ONE_MINUS_SRC_ALPHA,[Qg]:i.ONE_MINUS_DST_COLOR,[Jg]:i.ONE_MINUS_DST_ALPHA,[tx]:i.CONSTANT_COLOR,[nx]:i.ONE_MINUS_CONSTANT_COLOR,[ix]:i.CONSTANT_ALPHA,[sx]:i.ONE_MINUS_CONSTANT_ALPHA};function F(k,Se,Q,he,Pe,Re,Qe,Dt,fn,Mt){if(k===qt){x===!0&&($(i.BLEND),x=!1);return}if(x===!1&&(D(i.BLEND),x=!0),k!==Wu){if(k!==p||Mt!==b){if((m!==Wn||y!==Wn)&&(i.blendEquation(i.FUNC_ADD),m=Wn,y=Wn),Mt)switch(k){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jd:i.blendFunc(i.ONE,i.ONE);break;case Jd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jd:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,_=null,T=null,S=null,A.set(0,0,0),C=0,p=k,b=Mt}return}Pe=Pe||Se,Re=Re||Q,Qe=Qe||he,(Se!==m||Pe!==y)&&(i.blendEquationSeparate(j[Se],j[Pe]),m=Se,y=Pe),(Q!==v||he!==_||Re!==T||Qe!==S)&&(i.blendFuncSeparate(ee[Q],ee[he],ee[Re],ee[Qe]),v=Q,_=he,T=Re,S=Qe),(Dt.equals(A)===!1||fn!==C)&&(i.blendColor(Dt.r,Dt.g,Dt.b,fn),A.copy(Dt),C=fn),p=k,b=!1}function Me(k,Se){k.side===Ct?$(i.CULL_FACE):D(i.CULL_FACE);let Q=k.side===nn;Se&&(Q=!Q),se(Q),k.blending===Br&&k.transparent===!1?F(qt):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let he=k.stencilWrite;a.setTest(he),he&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ae(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function ne(k){k!==Vg?(D(i.CULL_FACE),k!==P&&(k===Kd?i.cullFace(i.BACK):k===Wg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),P=k}function le(k){k!==L&&(z&&i.lineWidth(k),L=k)}function Ae(k,Se,Q){k?(D(i.POLYGON_OFFSET_FILL),(O!==Se||B!==Q)&&(i.polygonOffset(Se,Q),O=Se,B=Q)):$(i.POLYGON_OFFSET_FILL)}function ve(k){k?D(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function I(k){k===void 0&&(k=i.TEXTURE0+W-1),ie!==k&&(i.activeTexture(k),ie=k)}function w(k,Se,Q){Q===void 0&&(ie===null?Q=i.TEXTURE0+W-1:Q=ie);let he=pe[Q];he===void 0&&(he={type:void 0,texture:void 0},pe[Q]=he),(he.type!==k||he.texture!==Se)&&(ie!==Q&&(i.activeTexture(Q),ie=Q),i.bindTexture(k,Se||N[k]),he.type=k,he.texture=Se)}function Y(){let k=pe[ie];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Oe(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Je(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qe(k){Ye.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ye.copy(k))}function De(k){te.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),te.copy(k))}function ct(k,Se){let Q=l.get(Se);Q===void 0&&(Q=new WeakMap,l.set(Se,Q));let he=Q.get(k);he===void 0&&(he=i.getUniformBlockIndex(Se,k.name),Q.set(k,he))}function $e(k,Se){let he=l.get(Se).get(k);c.get(Se)!==he&&(i.uniformBlockBinding(Se,he,k.__bindingPointIndex),c.set(Se,he))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ie=null,pe={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,v=null,_=null,y=null,T=null,S=null,A=new Ve(0,0,0),C=0,b=!1,M=null,P=null,L=null,O=null,B=null,Ye.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:$,bindFramebuffer:ge,drawBuffers:_e,useProgram:Ue,setBlending:F,setMaterial:Me,setFlipSided:se,setCullFace:ne,setLineWidth:le,setPolygonOffset:Ae,setScissorTest:ve,activeTexture:I,bindTexture:w,unbindTexture:Y,compressedTexImage2D:ae,compressedTexImage3D:fe,texImage2D:Le,texImage3D:Xe,updateUBOMapping:ct,uniformBlockBinding:$e,texStorage2D:Je,texStorage3D:de,texSubImage2D:ce,texSubImage3D:Oe,compressedTexSubImage2D:be,compressedTexSubImage3D:Ee,scissor:qe,viewport:De,reset:ft}}function Kp(i,e,t,n){let s=SM(n);switch(t){case Rm:return i*e;case Pm:return i*e;case Im:return i*e*2;case Qu:return i*e/s.components*s.byteLength;case ef:return i*e/s.components*s.byteLength;case Fm:return i*e*2/s.components*s.byteLength;case tf:return i*e*2/s.components*s.byteLength;case Cm:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case nf:return i*e*4/s.components*s.byteLength;case xc:case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _c:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nh:case Oh:return Math.max(i,16)*Math.max(e,8)/4;case Dh:case Uh:return Math.max(i,8)*Math.max(e,8)/2;case Bh:case kh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $h:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mc:case tu:case nu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lm:case iu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case su:case ru:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function SM(i){switch(i){case ui:case Em:return{byteLength:1,components:1};case zo:case Tm:case Kn:return{byteLength:2,components:1};case ju:case Ju:return{byteLength:2,components:4};case cr:case Ku:case hi:return{byteLength:4,components:1};case Am:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function wM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return d?new OffscreenCanvas(I,w):Ho("canvas")}function x(I,w,Y){let ae=1,fe=ve(I);if((fe.width>Y||fe.height>Y)&&(ae=Y/Math.max(fe.width,fe.height)),ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ce=Math.floor(ae*fe.width),Oe=Math.floor(ae*fe.height);u===void 0&&(u=g(ce,Oe));let be=w?g(ce,Oe):u;return be.width=ce,be.height=Oe,be.getContext("2d").drawImage(I,0,0,ce,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+ce+"x"+Oe+")."),be}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,w,Y,ae,fe=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ce=w;if(w===i.RED&&(Y===i.FLOAT&&(ce=i.R32F),Y===i.HALF_FLOAT&&(ce=i.R16F),Y===i.UNSIGNED_BYTE&&(ce=i.R8)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ce=i.R8UI),Y===i.UNSIGNED_SHORT&&(ce=i.R16UI),Y===i.UNSIGNED_INT&&(ce=i.R32UI),Y===i.BYTE&&(ce=i.R8I),Y===i.SHORT&&(ce=i.R16I),Y===i.INT&&(ce=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(ce=i.RG32F),Y===i.HALF_FLOAT&&(ce=i.RG16F),Y===i.UNSIGNED_BYTE&&(ce=i.RG8)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ce=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ce=i.RG16UI),Y===i.UNSIGNED_INT&&(ce=i.RG32UI),Y===i.BYTE&&(ce=i.RG8I),Y===i.SHORT&&(ce=i.RG16I),Y===i.INT&&(ce=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),Y===i.UNSIGNED_INT&&(ce=i.RGB32UI),Y===i.BYTE&&(ce=i.RGB8I),Y===i.SHORT&&(ce=i.RGB16I),Y===i.INT&&(ce=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ce=i.RGBA32UI),Y===i.BYTE&&(ce=i.RGBA8I),Y===i.SHORT&&(ce=i.RGBA16I),Y===i.INT&&(ce=i.RGBA32I)),w===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),w===i.RGBA){let Oe=fe?sl:rt.getTransfer(ae);Y===i.FLOAT&&(ce=i.RGBA32F),Y===i.HALF_FLOAT&&(ce=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ce=Oe===yt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(I,w){let Y;return I?w===null||w===cr||w===Cs?Y=i.DEPTH24_STENCIL8:w===hi?Y=i.DEPTH32F_STENCIL8:w===zo&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===cr||w===Cs?Y=i.DEPTH_COMPONENT24:w===hi?Y=i.DEPTH_COMPONENT32F:w===zo&&(Y=i.DEPTH_COMPONENT16),Y}function T(I,w){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Bt&&I.minFilter!==mn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function S(I){let w=I.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&h.delete(w)}function A(I){let w=I.target;w.removeEventListener("dispose",A),M(w)}function C(I){let w=n.get(I);if(w.__webglInit===void 0)return;let Y=I.source,ae=f.get(Y);if(ae){let fe=ae[w.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&b(I),Object.keys(ae).length===0&&f.delete(Y)}n.remove(I)}function b(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let Y=I.source,ae=f.get(Y);delete ae[w.__cacheKey],o.memory.textures--}function M(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let fe=0;fe<w.__webglFramebuffer[ae].length;fe++)i.deleteFramebuffer(w.__webglFramebuffer[ae][fe]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Y=I.textures;for(let ae=0,fe=Y.length;ae<fe;ae++){let ce=n.get(Y[ae]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(Y[ae])}n.remove(I)}let P=0;function L(){P=0}function O(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function B(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function W(I,w){let Y=n.get(I);if(I.isVideoTexture&&le(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){let ae=I.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(Y,I,w);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function z(I,w){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){te(Y,I,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function J(I,w){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){te(Y,I,w);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function X(I,w){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){ue(Y,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let ie={[$t]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[ar]:i.MIRRORED_REPEAT},pe={[Bt]:i.NEAREST,[ra]:i.NEAREST_MIPMAP_NEAREST,[Es]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[or]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},me={[dx]:i.NEVER,[_x]:i.ALWAYS,[px]:i.LESS,[Nm]:i.LEQUAL,[mx]:i.EQUAL,[yx]:i.GEQUAL,[gx]:i.GREATER,[xx]:i.NOTEQUAL};function Ne(I,w){if(w.type===hi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===mn||w.magFilter===or||w.magFilter===Es||w.magFilter===Xn||w.minFilter===mn||w.minFilter===or||w.minFilter===Es||w.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ie[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ie[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ie[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,pe[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,pe[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,me[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Bt||w.minFilter!==Es&&w.minFilter!==Xn||w.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ye(I,w){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));let ae=w.source,fe=f.get(ae);fe===void 0&&(fe={},f.set(ae,fe));let ce=B(w);if(ce!==I.__cacheKey){fe[ce]===void 0&&(fe[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),fe[ce].usedTimes++;let Oe=fe[I.__cacheKey];Oe!==void 0&&(fe[I.__cacheKey].usedTimes--,Oe.usedTimes===0&&b(w)),I.__cacheKey=ce,I.__webglTexture=fe[ce].texture}return Y}function te(I,w,Y){let ae=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=i.TEXTURE_3D);let fe=Ye(I,w),ce=w.source;t.bindTexture(ae,I.__webglTexture,i.TEXTURE0+Y);let Oe=n.get(ce);if(ce.version!==Oe.__version||fe===!0){t.activeTexture(i.TEXTURE0+Y);let be=rt.getPrimaries(rt.workingColorSpace),Ee=w.colorSpace===wi?null:rt.getPrimaries(w.colorSpace),Je=w.colorSpace===wi||be===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let de=x(w.image,!1,s.maxTextureSize);de=Ae(w,de);let Le=r.convert(w.format,w.colorSpace),Xe=r.convert(w.type),qe=_(w.internalFormat,Le,Xe,w.colorSpace,w.isVideoTexture);Ne(ae,w);let De,ct=w.mipmaps,$e=w.isVideoTexture!==!0,ft=Oe.__version===void 0||fe===!0,k=ce.dataReady,Se=T(w,de);if(w.isDepthTexture)qe=y(w.format===Ps,w.type),ft&&($e?t.texStorage2D(i.TEXTURE_2D,1,qe,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,qe,de.width,de.height,0,Le,Xe,null));else if(w.isDataTexture)if(ct.length>0){$e&&ft&&t.texStorage2D(i.TEXTURE_2D,Se,qe,ct[0].width,ct[0].height);for(let Q=0,he=ct.length;Q<he;Q++)De=ct[Q],$e?k&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,De.width,De.height,Le,Xe,De.data):t.texImage2D(i.TEXTURE_2D,Q,qe,De.width,De.height,0,Le,Xe,De.data);w.generateMipmaps=!1}else $e?(ft&&t.texStorage2D(i.TEXTURE_2D,Se,qe,de.width,de.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de.width,de.height,Le,Xe,de.data)):t.texImage2D(i.TEXTURE_2D,0,qe,de.width,de.height,0,Le,Xe,de.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$e&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,qe,ct[0].width,ct[0].height,de.depth);for(let Q=0,he=ct.length;Q<he;Q++)if(De=ct[Q],w.format!==gn)if(Le!==null)if($e){if(k)if(w.layerUpdates.size>0){let Pe=Kp(De.width,De.height,w.format,w.type);for(let Re of w.layerUpdates){let Qe=De.data.subarray(Re*Pe/De.data.BYTES_PER_ELEMENT,(Re+1)*Pe/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Re,De.width,De.height,1,Le,Qe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,De.width,De.height,de.depth,Le,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,qe,De.width,De.height,de.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,De.width,De.height,de.depth,Le,Xe,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,qe,De.width,De.height,de.depth,0,Le,Xe,De.data)}else{$e&&ft&&t.texStorage2D(i.TEXTURE_2D,Se,qe,ct[0].width,ct[0].height);for(let Q=0,he=ct.length;Q<he;Q++)De=ct[Q],w.format!==gn?Le!==null?$e?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,De.width,De.height,Le,De.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,qe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?k&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,De.width,De.height,Le,Xe,De.data):t.texImage2D(i.TEXTURE_2D,Q,qe,De.width,De.height,0,Le,Xe,De.data)}else if(w.isDataArrayTexture)if($e){if(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,qe,de.width,de.height,de.depth),k)if(w.layerUpdates.size>0){let Q=Kp(de.width,de.height,w.format,w.type);for(let he of w.layerUpdates){let Pe=de.data.subarray(he*Q/de.data.BYTES_PER_ELEMENT,(he+1)*Q/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,de.width,de.height,1,Le,Xe,Pe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Le,Xe,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,de.width,de.height,de.depth,0,Le,Xe,de.data);else if(w.isData3DTexture)$e?(ft&&t.texStorage3D(i.TEXTURE_3D,Se,qe,de.width,de.height,de.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Le,Xe,de.data)):t.texImage3D(i.TEXTURE_3D,0,qe,de.width,de.height,de.depth,0,Le,Xe,de.data);else if(w.isFramebufferTexture){if(ft)if($e)t.texStorage2D(i.TEXTURE_2D,Se,qe,de.width,de.height);else{let Q=de.width,he=de.height;for(let Pe=0;Pe<Se;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,qe,Q,he,0,Le,Xe,null),Q>>=1,he>>=1}}else if(ct.length>0){if($e&&ft){let Q=ve(ct[0]);t.texStorage2D(i.TEXTURE_2D,Se,qe,Q.width,Q.height)}for(let Q=0,he=ct.length;Q<he;Q++)De=ct[Q],$e?k&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Le,Xe,De):t.texImage2D(i.TEXTURE_2D,Q,qe,Le,Xe,De);w.generateMipmaps=!1}else if($e){if(ft){let Q=ve(de);t.texStorage2D(i.TEXTURE_2D,Se,qe,Q.width,Q.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,Xe,de)}else t.texImage2D(i.TEXTURE_2D,0,qe,Le,Xe,de);p(w)&&m(ae),Oe.__version=ce.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ue(I,w,Y){if(w.image.length!==6)return;let ae=Ye(I,w),fe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let ce=n.get(fe);if(fe.version!==ce.__version||ae===!0){t.activeTexture(i.TEXTURE0+Y);let Oe=rt.getPrimaries(rt.workingColorSpace),be=w.colorSpace===wi?null:rt.getPrimaries(w.colorSpace),Ee=w.colorSpace===wi||Oe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Je=w.isCompressedTexture||w.image[0].isCompressedTexture,de=w.image[0]&&w.image[0].isDataTexture,Le=[];for(let he=0;he<6;he++)!Je&&!de?Le[he]=x(w.image[he],!0,s.maxCubemapSize):Le[he]=de?w.image[he].image:w.image[he],Le[he]=Ae(w,Le[he]);let Xe=Le[0],qe=r.convert(w.format,w.colorSpace),De=r.convert(w.type),ct=_(w.internalFormat,qe,De,w.colorSpace),$e=w.isVideoTexture!==!0,ft=ce.__version===void 0||ae===!0,k=fe.dataReady,Se=T(w,Xe);Ne(i.TEXTURE_CUBE_MAP,w);let Q;if(Je){$e&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,ct,Xe.width,Xe.height);for(let he=0;he<6;he++){Q=Le[he].mipmaps;for(let Pe=0;Pe<Q.length;Pe++){let Re=Q[Pe];w.format!==gn?qe!==null?$e?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,0,0,Re.width,Re.height,qe,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,ct,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,0,0,Re.width,Re.height,qe,De,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,ct,Re.width,Re.height,0,qe,De,Re.data)}}}else{if(Q=w.mipmaps,$e&&ft){Q.length>0&&Se++;let he=ve(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,ct,he.width,he.height)}for(let he=0;he<6;he++)if(de){$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Le[he].width,Le[he].height,qe,De,Le[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ct,Le[he].width,Le[he].height,0,qe,De,Le[he].data);for(let Pe=0;Pe<Q.length;Pe++){let Qe=Q[Pe].image[he].image;$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,0,0,Qe.width,Qe.height,qe,De,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,ct,Qe.width,Qe.height,0,qe,De,Qe.data)}}else{$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,qe,De,Le[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ct,qe,De,Le[he]);for(let Pe=0;Pe<Q.length;Pe++){let Re=Q[Pe];$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,0,0,qe,De,Re.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,ct,qe,De,Re.image[he])}}}p(w)&&m(i.TEXTURE_CUBE_MAP),ce.__version=fe.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function N(I,w,Y,ae,fe,ce){let Oe=r.convert(Y.format,Y.colorSpace),be=r.convert(Y.type),Ee=_(Y.internalFormat,Oe,be,Y.colorSpace),Je=n.get(w),de=n.get(Y);if(de.__renderTarget=w,!Je.__hasExternalTextures){let Le=Math.max(1,w.width>>ce),Xe=Math.max(1,w.height>>ce);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,ce,Ee,Le,Xe,w.depth,0,Oe,be,null):t.texImage2D(fe,ce,Ee,Le,Xe,0,Oe,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,fe,de.__webglTexture,0,se(w)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,fe,de.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function D(I,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let ae=w.depthTexture,fe=ae&&ae.isDepthTexture?ae.type:null,ce=y(w.stencilBuffer,fe),Oe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=se(w);ne(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ce,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ce,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ce,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,I)}else{let ae=w.textures;for(let fe=0;fe<ae.length;fe++){let ce=ae[fe],Oe=r.convert(ce.format,ce.colorSpace),be=r.convert(ce.type),Ee=_(ce.internalFormat,Oe,be,ce.colorSpace),Je=se(w);Y&&ne(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,Ee,w.width,w.height):ne(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,Ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(w.depthTexture);ae.__renderTarget=w,(!ae.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);let fe=ae.__webglTexture,ce=se(w);if(w.depthTexture.format===kr)ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(w.depthTexture.format===Ps)ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function ge(I){let w=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ae=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){let fe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",fe)};ae.addEventListener("dispose",fe),w.__depthDisposeCallback=fe}w.__boundDepthTexture=ae}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");$(w.__webglFramebuffer,I)}else if(Y){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=i.createRenderbuffer(),D(w.__webglDepthbuffer[ae],I,!1);else{let fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,ce)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),D(w.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(I,w,Y){let ae=n.get(I);w!==void 0&&N(ae.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ge(I)}function Ue(I){let w=I.texture,Y=n.get(I),ae=n.get(w);I.addEventListener("dispose",A);let fe=I.textures,ce=I.isWebGLCubeRenderTarget===!0,Oe=fe.length>1;if(Oe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=w.version,o.memory.textures++),ce){Y.__webglFramebuffer=[];for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[be]=[];for(let Ee=0;Ee<w.mipmaps.length;Ee++)Y.__webglFramebuffer[be][Ee]=i.createFramebuffer()}else Y.__webglFramebuffer[be]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let be=0;be<w.mipmaps.length;be++)Y.__webglFramebuffer[be]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let be=0,Ee=fe.length;be<Ee;be++){let Je=n.get(fe[be]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ne(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let be=0;be<fe.length;be++){let Ee=fe[be];Y.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[be]);let Je=r.convert(Ee.format,Ee.colorSpace),de=r.convert(Ee.type),Le=_(Ee.internalFormat,Je,de,Ee.colorSpace,I.isXRRenderTarget===!0),Xe=se(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Le,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Y.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),D(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,w);for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)N(Y.__webglFramebuffer[be][Ee],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ee);else N(Y.__webglFramebuffer[be],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);p(w)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let be=0,Ee=fe.length;be<Ee;be++){let Je=fe[be],de=n.get(Je);t.bindTexture(i.TEXTURE_2D,de.__webglTexture),Ne(i.TEXTURE_2D,Je),N(Y.__webglFramebuffer,I,Je,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),p(Je)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(be=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ae.__webglTexture),Ne(be,w),w.mipmaps&&w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)N(Y.__webglFramebuffer[Ee],I,w,i.COLOR_ATTACHMENT0,be,Ee);else N(Y.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,be,0);p(w)&&m(be),t.unbindTexture()}I.depthBuffer&&ge(I)}function j(I){let w=I.textures;for(let Y=0,ae=w.length;Y<ae;Y++){let fe=w[Y];if(p(fe)){let ce=v(I),Oe=n.get(fe).__webglTexture;t.bindTexture(ce,Oe),m(ce),t.unbindTexture()}}}let ee=[],F=[];function Me(I){if(I.samples>0){if(ne(I)===!1){let w=I.textures,Y=I.width,ae=I.height,fe=i.COLOR_BUFFER_BIT,ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(I),be=w.length>1;if(be)for(let Ee=0;Ee<w.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ee=0;Ee<w.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ee]);let Je=n.get(w[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,Y,ae,0,0,Y,ae,fe,i.NEAREST),c===!0&&(ee.length=0,F.length=0,ee.push(i.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ee.push(ce),F.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Ee=0;Ee<w.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ee]);let Je=n.get(w[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function se(I){return Math.min(s.maxSamples,I.samples)}function ne(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function le(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Ae(I,w){let Y=I.colorSpace,ae=I.format,fe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==vn&&Y!==wi&&(rt.getTransfer(Y)===yt?(ae!==gn||fe!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=z,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=_e,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=N,this.useMultisampledRTT=ne}function EM(i,e){function t(n,s=wi){let r,o=rt.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===ju)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ju)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Am)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Em)return i.BYTE;if(n===Tm)return i.SHORT;if(n===zo)return i.UNSIGNED_SHORT;if(n===Ku)return i.INT;if(n===cr)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===Rm)return i.ALPHA;if(n===Cm)return i.RGB;if(n===gn)return i.RGBA;if(n===Pm)return i.LUMINANCE;if(n===Im)return i.LUMINANCE_ALPHA;if(n===kr)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===Qu)return i.RED;if(n===ef)return i.RED_INTEGER;if(n===Fm)return i.RG;if(n===tf)return i.RG_INTEGER;if(n===nf)return i.RGBA_INTEGER;if(n===xc||n===yc||n===_c||n===vc)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_c)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dh||n===Nh||n===Uh||n===Oh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bh||n===kh||n===zh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bh||n===kh)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hh||n===Gh||n===Vh||n===Wh||n===Xh||n===Yh||n===qh||n===$h||n===Zh||n===Kh||n===jh||n===Jh||n===Qh||n===eu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$h)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===tu||n===nu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lm||n===iu||n===su||n===ru)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===su)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ru)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vu=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},lt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},TM={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(TM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},AM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RM=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Zt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:AM,fragmentShader:RM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Te(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends es{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=new Mu,p=t.getContextAttributes(),m=null,v=null,_=[],y=[],T=new re,S=null,A=new Yt;A.viewport=new mt;let C=new Yt;C.viewport=new mt;let b=[A,C],M=new vu,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ue=_[te];return ue===void 0&&(ue=new Oo,_[te]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(te){let ue=_[te];return ue===void 0&&(ue=new Oo,_[te]=ue),ue.getGripSpace()},this.getHand=function(te){let ue=_[te];return ue===void 0&&(ue=new Oo,_[te]=ue),ue.getHandSpace()};function O(te){let ue=y.indexOf(te.inputSource);if(ue===-1)return;let N=_[ue];N!==void 0&&(N.update(te.inputSource,te.frame,l||o),N.dispatchEvent({type:te.type,data:te.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let te=0;te<_.length;te++){let ue=y[te];ue!==null&&(y[te]=null,_[te].disconnect(ue))}P=null,L=null,x.reset(),e.setRenderTarget(m),d=null,f=null,u=null,s=null,v=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let ue={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new xn(d.framebufferWidth,d.framebufferHeight,{format:gn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ue=null,N=null,D=null;p.depth&&(D=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=p.stencil?Ps:kr,N=p.stencil?Cs:cr);let $={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer($),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new xn(f.textureWidth,f.textureHeight,{format:gn,type:ui,depthTexture:new Zr(f.textureWidth,f.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(te){for(let ue=0;ue<te.removed.length;ue++){let N=te.removed[ue],D=y.indexOf(N);D>=0&&(y[D]=null,_[D].disconnect(N))}for(let ue=0;ue<te.added.length;ue++){let N=te.added[ue],D=y.indexOf(N);if(D===-1){for(let ge=0;ge<_.length;ge++)if(ge>=y.length){y.push(N),D=ge;break}else if(y[ge]===null){y[ge]=N,D=ge;break}if(D===-1)break}let $=_[D];$&&$.connect(N)}}let z=new R,J=new R;function X(te,ue,N){z.setFromMatrixPosition(ue.matrixWorld),J.setFromMatrixPosition(N.matrixWorld);let D=z.distanceTo(J),$=ue.projectionMatrix.elements,ge=N.projectionMatrix.elements,_e=$[14]/($[10]-1),Ue=$[14]/($[10]+1),j=($[9]+1)/$[5],ee=($[9]-1)/$[5],F=($[8]-1)/$[0],Me=(ge[8]+1)/ge[0],se=_e*F,ne=_e*Me,le=D/(-F+Me),Ae=le*-F;if(ue.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ae),te.translateZ(le),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),$[10]===-1)te.projectionMatrix.copy(ue.projectionMatrix),te.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let ve=_e+le,I=Ue+le,w=se-Ae,Y=ne+(D-Ae),ae=j*Ue/I*ve,fe=ee*Ue/I*ve;te.projectionMatrix.makePerspective(w,Y,ae,fe,ve,I),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function ie(te,ue){ue===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ue.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ue=te.near,N=te.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(N=x.depthFar)),M.near=C.near=A.near=ue,M.far=C.far=A.far=N,(P!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,L=M.far),A.layers.mask=te.layers.mask|2,C.layers.mask=te.layers.mask|4,M.layers.mask=A.layers.mask|C.layers.mask;let D=te.parent,$=M.cameras;ie(M,D);for(let ge=0;ge<$.length;ge++)ie($[ge],D);$.length===2?X(M,A,C):M.projectionMatrix.copy(A.projectionMatrix),pe(te,M,D)};function pe(te,ue,N){N===null?te.matrix.copy(ue.matrixWorld):(te.matrix.copy(N.matrixWorld),te.matrix.invert(),te.matrix.multiply(ue.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ue.projectionMatrix),te.projectionMatrixInverse.copy(ue.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Xr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(te){c=te,f!==null&&(f.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let me=null;function Ne(te,ue){if(h=ue.getViewerPose(l||o),g=ue,h!==null){let N=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let D=!1;N.length!==M.cameras.length&&(M.cameras.length=0,D=!0);for(let ge=0;ge<N.length;ge++){let _e=N[ge],Ue=null;if(d!==null)Ue=d.getViewport(_e);else{let ee=u.getViewSubImage(f,_e);Ue=ee.viewport,ge===0&&(e.setRenderTargetTextures(v,ee.colorTexture,f.ignoreDepthValues?void 0:ee.depthStencilTexture),e.setRenderTarget(v))}let j=b[ge];j===void 0&&(j=new Yt,j.layers.enable(ge),j.viewport=new mt,b[ge]=j),j.matrix.fromArray(_e.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(_e.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ge===0&&(M.matrix.copy(j.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),D===!0&&M.cameras.push(j)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")){let ge=u.getDepthInformation(N[0]);ge&&ge.isValid&&ge.texture&&x.init(e,ge,s.renderState)}}for(let N=0;N<_.length;N++){let D=y[N],$=_[N];D!==null&&$!==void 0&&$.update(D,ue,l||o)}me&&me(te,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let Ye=new km;Ye.setAnimationLoop(Ne),this.setAnimationLoop=function(te){me=te},this.dispose=function(){}}},nr=new Ti,CM=new Be;function PM(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Bm(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===nn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===nn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,y=v.envMapRotation;_&&(p.envMap.value=_,nr.copy(y),nr.x*=-1,nr.y*=-1,nr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),p.envMapRotation.value.setFromMatrix4(CM.makeRotationFromEuler(nr)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function IM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function l(v,_){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",p));let T=_.program;n.updateUBOMapping(v,T);let S=e.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),T=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,A=y.length;S<A;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=C.length;b<M;b++){let P=C[b];if(d(P,S,b,T)===!0){let L=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],B=0;for(let W=0;W<O.length;W++){let z=O[W],J=x(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,L+B,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,y,T){let S=v.value,A=_+"_"+y;if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:T[A]=S.clone(),!0;{let C=T[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(v){let _=v.uniforms,y=0,T=16;for(let A=0,C=_.length;A<C;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,P=b.length;M<P;M++){let L=b[M],O=Array.isArray(L.value)?L.value:[L.value];for(let B=0,W=O.length;B<W;B++){let z=O[B],J=x(z),X=y%T,ie=X%J.boundary,pe=X+ie;y+=ie,pe!==0&&T-pe<J.storage&&(y+=T-pe),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=J.storage}}}let S=y%T;return S>0&&(y+=T-S),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){let _=v.target;_.removeEventListener("dispose",p);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Rc=class{constructor(e={}){let{canvas:t=Ux(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this.toneMapping=As,this.toneMappingExposure=1;let y=this,T=!1,S=0,A=0,C=null,b=-1,M=null,P=new mt,L=new mt,O=null,B=new Ve(0),W=0,z=t.width,J=t.height,X=1,ie=null,pe=null,me=new mt(0,0,z,J),Ne=new mt(0,0,z,J),Ye=!1,te=new Vo,ue=!1,N=!1,D=new Be,$=new Be,ge=new R,_e=new mt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function ee(){return C===null?X:1}let F=n;function Me(E,H){return t.getContext(E,H)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ia}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Re,!1),F===null){let H="webgl2";if(F=Me(H,E),F===null)throw Me(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let se,ne,le,Ae,ve,I,w,Y,ae,fe,ce,Oe,be,Ee,Je,de,Le,Xe,qe,De,ct,$e,ft,k;function Se(){se=new qv(F),se.init(),$e=new EM(F,se),ne=new Hv(F,se,e,$e),le=new bM(F,se),ne.reverseDepthBuffer&&f&&le.buffers.depth.setReversed(!0),Ae=new Kv(F),ve=new lM,I=new wM(F,se,le,ve,ne,$e,Ae),w=new Vv(y),Y=new Yv(y),ae=new iy(F),ft=new kv(F,ae),fe=new $v(F,ae,Ae,ft),ce=new Jv(F,fe,ae,Ae),qe=new jv(F,ne,I),de=new Gv(ve),Oe=new cM(y,w,Y,se,ne,ft,de),be=new PM(y,ve),Ee=new uM,Je=new xM(se),Xe=new Bv(y,w,Y,le,ce,d,c),Le=new vM(y,ce,ne),k=new IM(F,Ae,ne,le),De=new zv(F,se,Ae),ct=new Zv(F,se,Ae),Ae.programs=Oe.programs,y.capabilities=ne,y.extensions=se,y.properties=ve,y.renderLists=Ee,y.shadowMap=Le,y.state=le,y.info=Ae}Se();let Q=new bu(y,F);this.xr=Q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(z,J,!1))},this.getSize=function(E){return E.set(z,J)},this.setSize=function(E,H,Z=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,J=H,t.width=Math.floor(E*X),t.height=Math.floor(H*X),Z===!0&&(t.style.width=E+"px",t.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(z*X,J*X).floor()},this.setDrawingBufferSize=function(E,H,Z){z=E,J=H,X=Z,t.width=Math.floor(E*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(me)},this.setViewport=function(E,H,Z,K){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,H,Z,K),le.viewport(P.copy(me).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(Ne)},this.setScissor=function(E,H,Z,K){E.isVector4?Ne.set(E.x,E.y,E.z,E.w):Ne.set(E,H,Z,K),le.scissor(L.copy(Ne).multiplyScalar(X).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(E){le.setScissorTest(Ye=E)},this.setOpaqueSort=function(E){ie=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(E=!0,H=!0,Z=!0){let K=0;if(E){let V=!1;if(C!==null){let xe=C.texture.format;V=xe===nf||xe===tf||xe===ef}if(V){let xe=C.texture.type,Ce=xe===ui||xe===cr||xe===zo||xe===Cs||xe===ju||xe===Ju,ze=Xe.getClearColor(),He=Xe.getClearAlpha(),Ke=ze.r,et=ze.g,Ge=ze.b;Ce?(g[0]=Ke,g[1]=et,g[2]=Ge,g[3]=He,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Ke,x[1]=et,x[2]=Ge,x[3]=He,F.clearBufferiv(F.COLOR,0,x))}else K|=F.COLOR_BUFFER_BIT}H&&(K|=F.DEPTH_BUFFER_BIT),Z&&(K|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ee.dispose(),Je.dispose(),ve.dispose(),w.dispose(),Y.dispose(),ce.dispose(),ft.dispose(),k.dispose(),Oe.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Gd),Q.removeEventListener("sessionend",Vd),Ks.stop()};function he(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=Ae.autoReset,H=Le.enabled,Z=Le.autoUpdate,K=Le.needsUpdate,V=Le.type;Se(),Ae.autoReset=E,Le.enabled=H,Le.autoUpdate=Z,Le.needsUpdate=K,Le.type=V}function Re(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Qe(E){let H=E.target;H.removeEventListener("dispose",Qe),Dt(H)}function Dt(E){fn(E),ve.remove(E)}function fn(E){let H=ve.get(E).programs;H!==void 0&&(H.forEach(function(Z){Oe.releaseProgram(Z)}),E.isShaderMaterial&&Oe.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,Z,K,V,xe){H===null&&(H=Ue);let Ce=V.isMesh&&V.matrixWorld.determinant()<0,ze=zg(E,H,Z,K,V);le.setMaterial(K,Ce);let He=Z.index,Ke=1;if(K.wireframe===!0){if(He=fe.getWireframeAttribute(Z),He===void 0)return;Ke=2}let et=Z.drawRange,Ge=Z.attributes.position,dt=et.start*Ke,Tt=(et.start+et.count)*Ke;xe!==null&&(dt=Math.max(dt,xe.start*Ke),Tt=Math.min(Tt,(xe.start+xe.count)*Ke)),He!==null?(dt=Math.max(dt,0),Tt=Math.min(Tt,He.count)):Ge!=null&&(dt=Math.max(dt,0),Tt=Math.min(Tt,Ge.count));let At=Tt-dt;if(At<0||At===1/0)return;ft.setup(V,K,ze,Z,He);let Cn,gt=De;if(He!==null&&(Cn=ae.get(He),gt=ct,gt.setIndex(Cn)),V.isMesh)K.wireframe===!0?(le.setLineWidth(K.wireframeLinewidth*ee()),gt.setMode(F.LINES)):gt.setMode(F.TRIANGLES);else if(V.isLine){let We=K.linewidth;We===void 0&&(We=1),le.setLineWidth(We*ee()),V.isLineSegments?gt.setMode(F.LINES):V.isLineLoop?gt.setMode(F.LINE_LOOP):gt.setMode(F.LINE_STRIP)}else V.isPoints?gt.setMode(F.POINTS):V.isSprite&&gt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)gt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))gt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let We=V._multiDrawStarts,Wi=V._multiDrawCounts,xt=V._multiDrawCount,si=He?ae.get(He).bytesPerElement:1,vr=ve.get(K).currentProgram.getUniforms();for(let Ln=0;Ln<xt;Ln++)vr.setValue(F,"_gl_DrawID",Ln),gt.render(We[Ln]/si,Wi[Ln])}else if(V.isInstancedMesh)gt.renderInstances(dt,At,V.count);else if(Z.isInstancedBufferGeometry){let We=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Wi=Math.min(Z.instanceCount,We);gt.renderInstances(dt,At,Wi)}else gt.render(dt,At)};function Mt(E,H,Z){E.transparent===!0&&E.side===Ct&&E.forceSinglePass===!1?(E.side=nn,E.needsUpdate=!0,ka(E,H,Z),E.side=Ei,E.needsUpdate=!0,ka(E,H,Z),E.side=Ct):ka(E,H,Z)}this.compile=function(E,H,Z=null){Z===null&&(Z=E),m=Je.get(Z),m.init(H),_.push(m),Z.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),E!==Z&&E.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();let K=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let xe=V.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){let ze=xe[Ce];Mt(ze,Z,V),K.add(ze)}else Mt(xe,Z,V),K.add(xe)}),_.pop(),m=null,K},this.compileAsync=function(E,H,Z=null){let K=this.compile(E,H,Z);return new Promise(V=>{function xe(){if(K.forEach(function(Ce){ve.get(Ce).currentProgram.isReady()&&K.delete(Ce)}),K.size===0){V(E);return}setTimeout(xe,10)}se.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let ii=null;function Vi(E){ii&&ii(E)}function Gd(){Ks.stop()}function Vd(){Ks.start()}let Ks=new km;Ks.setAnimationLoop(Vi),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(E){ii=E,Q.setAnimationLoop(E),E===null?Ks.stop():Ks.start()},Q.addEventListener("sessionstart",Gd),Q.addEventListener("sessionend",Vd),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(H),H=Q.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,H,C),m=Je.get(E,_.length),m.init(H),_.push(m),$.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),te.setFromProjectionMatrix($),N=this.localClippingEnabled,ue=de.init(this.clippingPlanes,N),p=Ee.get(E,v.length),p.init(),v.push(p),Q.enabled===!0&&Q.isPresenting===!0){let xe=y.xr.getDepthSensingMesh();xe!==null&&Hl(xe,H,-1/0,y.sortObjects)}Hl(E,H,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(ie,pe),j=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,j&&Xe.addToRenderList(p,E),this.info.render.frame++,ue===!0&&de.beginShadows();let Z=m.state.shadowsArray;Le.render(Z,E,H),ue===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=p.opaque,V=p.transmissive;if(m.setupLights(),H.isArrayCamera){let xe=H.cameras;if(V.length>0)for(let Ce=0,ze=xe.length;Ce<ze;Ce++){let He=xe[Ce];Xd(K,V,E,He)}j&&Xe.render(E);for(let Ce=0,ze=xe.length;Ce<ze;Ce++){let He=xe[Ce];Wd(p,E,He,He.viewport)}}else V.length>0&&Xd(K,V,E,H),j&&Xe.render(E),Wd(p,E,H);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,H),ft.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],ue===!0&&de.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Hl(E,H,Z,K){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||te.intersectsSprite(E)){K&&_e.setFromMatrixPosition(E.matrixWorld).applyMatrix4($);let Ce=ce.update(E),ze=E.material;ze.visible&&p.push(E,Ce,ze,Z,_e.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||te.intersectsObject(E))){let Ce=ce.update(E),ze=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),_e.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),_e.copy(Ce.boundingSphere.center)),_e.applyMatrix4(E.matrixWorld).applyMatrix4($)),Array.isArray(ze)){let He=Ce.groups;for(let Ke=0,et=He.length;Ke<et;Ke++){let Ge=He[Ke],dt=ze[Ge.materialIndex];dt&&dt.visible&&p.push(E,Ce,dt,Z,_e.z,Ge)}}else ze.visible&&p.push(E,Ce,ze,Z,_e.z,null)}}let xe=E.children;for(let Ce=0,ze=xe.length;Ce<ze;Ce++)Hl(xe[Ce],H,Z,K)}function Wd(E,H,Z,K){let V=E.opaque,xe=E.transmissive,Ce=E.transparent;m.setupLightsView(Z),ue===!0&&de.setGlobalState(y.clippingPlanes,Z),K&&le.viewport(P.copy(K)),V.length>0&&Ba(V,H,Z),xe.length>0&&Ba(xe,H,Z),Ce.length>0&&Ba(Ce,H,Z),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Xd(E,H,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new xn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Kn:ui,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let xe=m.state.transmissionRenderTarget[K.id],Ce=K.viewport||P;xe.setSize(Ce.z,Ce.w);let ze=y.getRenderTarget();y.setRenderTarget(xe),y.getClearColor(B),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),j&&Xe.render(Z);let He=y.toneMapping;y.toneMapping=As;let Ke=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),ue===!0&&de.setGlobalState(y.clippingPlanes,K),Ba(E,Z,K),I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe),se.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Ge=0,dt=H.length;Ge<dt;Ge++){let Tt=H[Ge],At=Tt.object,Cn=Tt.geometry,gt=Tt.material,We=Tt.group;if(gt.side===Ct&&At.layers.test(K.layers)){let Wi=gt.side;gt.side=nn,gt.needsUpdate=!0,Yd(At,Z,K,Cn,gt,We),gt.side=Wi,gt.needsUpdate=!0,et=!0}}et===!0&&(I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe))}y.setRenderTarget(ze),y.setClearColor(B,W),Ke!==void 0&&(K.viewport=Ke),y.toneMapping=He}function Ba(E,H,Z){let K=H.isScene===!0?H.overrideMaterial:null;for(let V=0,xe=E.length;V<xe;V++){let Ce=E[V],ze=Ce.object,He=Ce.geometry,Ke=K===null?Ce.material:K,et=Ce.group;ze.layers.test(Z.layers)&&Yd(ze,H,Z,He,Ke,et)}}function Yd(E,H,Z,K,V,xe){E.onBeforeRender(y,H,Z,K,V,xe),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(y,H,Z,K,E,xe),V.transparent===!0&&V.side===Ct&&V.forceSinglePass===!1?(V.side=nn,V.needsUpdate=!0,y.renderBufferDirect(Z,H,K,V,E,xe),V.side=Ei,V.needsUpdate=!0,y.renderBufferDirect(Z,H,K,V,E,xe),V.side=Ct):y.renderBufferDirect(Z,H,K,V,E,xe),E.onAfterRender(y,H,Z,K,V,xe)}function ka(E,H,Z){H.isScene!==!0&&(H=Ue);let K=ve.get(E),V=m.state.lights,xe=m.state.shadowsArray,Ce=V.state.version,ze=Oe.getParameters(E,V.state,xe,H,Z),He=Oe.getProgramCacheKey(ze),Ke=K.programs;K.environment=E.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(E.isMeshStandardMaterial?Y:w).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Ke===void 0&&(E.addEventListener("dispose",Qe),Ke=new Map,K.programs=Ke);let et=Ke.get(He);if(et!==void 0){if(K.currentProgram===et&&K.lightsStateVersion===Ce)return $d(E,ze),et}else ze.uniforms=Oe.getUniforms(E),E.onBeforeCompile(ze,y),et=Oe.acquireProgram(ze,He),Ke.set(He,et),K.uniforms=ze.uniforms;let Ge=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=de.uniform),$d(E,ze),K.needsLights=Gg(E),K.lightsStateVersion=Ce,K.needsLights&&(Ge.ambientLightColor.value=V.state.ambient,Ge.lightProbe.value=V.state.probe,Ge.directionalLights.value=V.state.directional,Ge.directionalLightShadows.value=V.state.directionalShadow,Ge.spotLights.value=V.state.spot,Ge.spotLightShadows.value=V.state.spotShadow,Ge.rectAreaLights.value=V.state.rectArea,Ge.ltc_1.value=V.state.rectAreaLTC1,Ge.ltc_2.value=V.state.rectAreaLTC2,Ge.pointLights.value=V.state.point,Ge.pointLightShadows.value=V.state.pointShadow,Ge.hemisphereLights.value=V.state.hemi,Ge.directionalShadowMap.value=V.state.directionalShadowMap,Ge.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ge.spotShadowMap.value=V.state.spotShadowMap,Ge.spotLightMatrix.value=V.state.spotLightMatrix,Ge.spotLightMap.value=V.state.spotLightMap,Ge.pointShadowMap.value=V.state.pointShadowMap,Ge.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=et,K.uniformsList=null,et}function qd(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=Hr.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function $d(E,H){let Z=ve.get(E);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function zg(E,H,Z,K,V){H.isScene!==!0&&(H=Ue),I.resetTextureUnits();let xe=H.fog,Ce=K.isMeshStandardMaterial?H.environment:null,ze=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:vn,He=(K.isMeshStandardMaterial?Y:w).get(K.envMap||Ce),Ke=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,et=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ge=!!Z.morphAttributes.position,dt=!!Z.morphAttributes.normal,Tt=!!Z.morphAttributes.color,At=As;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(At=y.toneMapping);let Cn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gt=Cn!==void 0?Cn.length:0,We=ve.get(K),Wi=m.state.lights;if(ue===!0&&(N===!0||E!==M)){let Gn=E===M&&K.id===b;de.setState(K,E,Gn)}let xt=!1;K.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Wi.state.version||We.outputColorSpace!==ze||V.isBatchedMesh&&We.batching===!1||!V.isBatchedMesh&&We.batching===!0||V.isBatchedMesh&&We.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&We.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&We.instancing===!1||!V.isInstancedMesh&&We.instancing===!0||V.isSkinnedMesh&&We.skinning===!1||!V.isSkinnedMesh&&We.skinning===!0||V.isInstancedMesh&&We.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&We.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&We.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&We.instancingMorph===!1&&V.morphTexture!==null||We.envMap!==He||K.fog===!0&&We.fog!==xe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==de.numPlanes||We.numIntersection!==de.numIntersection)||We.vertexAlphas!==Ke||We.vertexTangents!==et||We.morphTargets!==Ge||We.morphNormals!==dt||We.morphColors!==Tt||We.toneMapping!==At||We.morphTargetsCount!==gt)&&(xt=!0):(xt=!0,We.__version=K.version);let si=We.currentProgram;xt===!0&&(si=ka(K,H,V));let vr=!1,Ln=!1,So=!1,Rt=si.getUniforms(),bi=We.uniforms;if(le.useProgram(si.program)&&(vr=!0,Ln=!0,So=!0),K.id!==b&&(b=K.id,Ln=!0),vr||M!==E){le.buffers.depth.getReversed()?(D.copy(E.projectionMatrix),Bx(D),kx(D),Rt.setValue(F,"projectionMatrix",D)):Rt.setValue(F,"projectionMatrix",E.projectionMatrix),Rt.setValue(F,"viewMatrix",E.matrixWorldInverse);let xs=Rt.map.cameraPosition;xs!==void 0&&xs.setValue(F,ge.setFromMatrixPosition(E.matrixWorld)),ne.logarithmicDepthBuffer&&Rt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Rt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ln=!0,So=!0)}if(V.isSkinnedMesh){Rt.setOptional(F,V,"bindMatrix"),Rt.setOptional(F,V,"bindMatrixInverse");let Gn=V.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Rt.setValue(F,"boneTexture",Gn.boneTexture,I))}V.isBatchedMesh&&(Rt.setOptional(F,V,"batchingTexture"),Rt.setValue(F,"batchingTexture",V._matricesTexture,I),Rt.setOptional(F,V,"batchingIdTexture"),Rt.setValue(F,"batchingIdTexture",V._indirectTexture,I),Rt.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&Rt.setValue(F,"batchingColorTexture",V._colorsTexture,I));let wo=Z.morphAttributes;if((wo.position!==void 0||wo.normal!==void 0||wo.color!==void 0)&&qe.update(V,Z,si),(Ln||We.receiveShadow!==V.receiveShadow)&&(We.receiveShadow=V.receiveShadow,Rt.setValue(F,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(bi.envMap.value=He,bi.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(bi.envMapIntensity.value=H.environmentIntensity),Ln&&(Rt.setValue(F,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&Hg(bi,So),xe&&K.fog===!0&&be.refreshFogUniforms(bi,xe),be.refreshMaterialUniforms(bi,K,X,J,m.state.transmissionRenderTarget[E.id]),Hr.upload(F,qd(We),bi,I)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Hr.upload(F,qd(We),bi,I),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Rt.setValue(F,"center",V.center),Rt.setValue(F,"modelViewMatrix",V.modelViewMatrix),Rt.setValue(F,"normalMatrix",V.normalMatrix),Rt.setValue(F,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Gn=K.uniformsGroups;for(let xs=0,ys=Gn.length;xs<ys;xs++){let Zd=Gn[xs];k.update(Zd,si),k.bind(Zd,si)}}return si}function Hg(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Gg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,H,Z){ve.get(E.texture).__webglTexture=H,ve.get(E.depthTexture).__webglTexture=Z;let K=ve.get(E);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){let Z=ve.get(E);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,Z=0){C=E,S=H,A=Z;let K=!0,V=null,xe=!1,Ce=!1;if(E){let He=ve.get(E);if(He.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(F.FRAMEBUFFER,null),K=!1;else if(He.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(He.__hasExternalTextures)I.rebindTextures(E,ve.get(E.texture).__webglTexture,ve.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ge=E.depthTexture;if(He.__boundDepthTexture!==Ge){if(Ge!==null&&ve.has(Ge)&&(E.width!==Ge.image.width||E.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let Ke=E.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ce=!0);let et=ve.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(et[H])?V=et[H][Z]:V=et[H],xe=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?V=ve.get(E).__webglMultisampledFramebuffer:Array.isArray(et)?V=et[Z]:V=et,P.copy(E.viewport),L.copy(E.scissor),O=E.scissorTest}else P.copy(me).multiplyScalar(X).floor(),L.copy(Ne).multiplyScalar(X).floor(),O=Ye;if(le.bindFramebuffer(F.FRAMEBUFFER,V)&&K&&le.drawBuffers(E,V),le.viewport(P),le.scissor(L),le.setScissorTest(O),xe){let He=ve.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,He.__webglTexture,Z)}else if(Ce){let He=ve.get(E.texture),Ke=H||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.__webglTexture,Z||0,Ke)}b=-1},this.readRenderTargetPixels=function(E,H,Z,K,V,xe,Ce){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(ze=ze[Ce]),ze){le.bindFramebuffer(F.FRAMEBUFFER,ze);try{let He=E.texture,Ke=He.format,et=He.type;if(!ne.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-K&&Z>=0&&Z<=E.height-V&&F.readPixels(H,Z,K,V,$e.convert(Ke),$e.convert(et),xe)}finally{let He=C!==null?ve.get(C).__webglFramebuffer:null;le.bindFramebuffer(F.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,H,Z,K,V,xe,Ce){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(ze=ze[Ce]),ze){let He=E.texture,Ke=He.format,et=He.type;if(!ne.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=E.width-K&&Z>=0&&Z<=E.height-V){le.bindFramebuffer(F.FRAMEBUFFER,ze);let Ge=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ge),F.bufferData(F.PIXEL_PACK_BUFFER,xe.byteLength,F.STREAM_READ),F.readPixels(H,Z,K,V,$e.convert(Ke),$e.convert(et),0);let dt=C!==null?ve.get(C).__webglFramebuffer:null;le.bindFramebuffer(F.FRAMEBUFFER,dt);let Tt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ox(F,Tt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ge),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xe),F.deleteBuffer(Ge),F.deleteSync(Tt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,Z=0){E.isTexture!==!0&&(Lo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1]);let K=Math.pow(2,-Z),V=Math.floor(E.image.width*K),xe=Math.floor(E.image.height*K),Ce=H!==null?H.x:0,ze=H!==null?H.y:0;I.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Ce,ze,V,xe),le.unbindTexture()},this.copyTextureToTexture=function(E,H,Z=null,K=null,V=0){E.isTexture!==!0&&(Lo("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,E=arguments[1],H=arguments[2],V=arguments[3]||0,Z=null);let xe,Ce,ze,He,Ke,et,Ge,dt,Tt,At=E.isCompressedTexture?E.mipmaps[V]:E.image;Z!==null?(xe=Z.max.x-Z.min.x,Ce=Z.max.y-Z.min.y,ze=Z.isBox3?Z.max.z-Z.min.z:1,He=Z.min.x,Ke=Z.min.y,et=Z.isBox3?Z.min.z:0):(xe=At.width,Ce=At.height,ze=At.depth||1,He=0,Ke=0,et=0),K!==null?(Ge=K.x,dt=K.y,Tt=K.z):(Ge=0,dt=0,Tt=0);let Cn=$e.convert(H.format),gt=$e.convert(H.type),We;H.isData3DTexture?(I.setTexture3D(H,0),We=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(I.setTexture2DArray(H,0),We=F.TEXTURE_2D_ARRAY):(I.setTexture2D(H,0),We=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let Wi=F.getParameter(F.UNPACK_ROW_LENGTH),xt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),si=F.getParameter(F.UNPACK_SKIP_PIXELS),vr=F.getParameter(F.UNPACK_SKIP_ROWS),Ln=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,At.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,He),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ke),F.pixelStorei(F.UNPACK_SKIP_IMAGES,et);let So=E.isDataArrayTexture||E.isData3DTexture,Rt=H.isDataArrayTexture||H.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let bi=ve.get(E),wo=ve.get(H),Gn=ve.get(bi.__renderTarget),xs=ve.get(wo.__renderTarget);le.bindFramebuffer(F.READ_FRAMEBUFFER,Gn.__webglFramebuffer),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,xs.__webglFramebuffer);for(let ys=0;ys<ze;ys++)So&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.get(E).__webglTexture,V,et+ys),E.isDepthTexture?(Rt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.get(H).__webglTexture,V,Tt+ys),F.blitFramebuffer(He,Ke,xe,Ce,Ge,dt,xe,Ce,F.DEPTH_BUFFER_BIT,F.NEAREST)):Rt?F.copyTexSubImage3D(We,V,Ge,dt,Tt+ys,He,Ke,xe,Ce):F.copyTexSubImage2D(We,V,Ge,dt,Tt+ys,He,Ke,xe,Ce);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Rt?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(We,V,Ge,dt,Tt,xe,Ce,ze,Cn,gt,At.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(We,V,Ge,dt,Tt,xe,Ce,ze,Cn,At.data):F.texSubImage3D(We,V,Ge,dt,Tt,xe,Ce,ze,Cn,gt,At):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,V,Ge,dt,xe,Ce,Cn,gt,At.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,V,Ge,dt,At.width,At.height,Cn,At.data):F.texSubImage2D(F.TEXTURE_2D,V,Ge,dt,xe,Ce,Cn,gt,At);F.pixelStorei(F.UNPACK_ROW_LENGTH,Wi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,si),F.pixelStorei(F.UNPACK_SKIP_ROWS,vr),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ln),V===0&&H.generateMipmaps&&F.generateMipmap(We),le.unbindTexture()},this.copyTextureToTexture3D=function(E,H,Z=null,K=null,V=0){return E.isTexture!==!0&&(Lo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,K=arguments[1]||null,E=arguments[2],H=arguments[3],V=arguments[4]||0),Lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,Z,K,V)},this.initRenderTarget=function(E){ve.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),le.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,le.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Ls=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ou,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new R,Xo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var jp=new R,Jp=new mt,Qp=new mt,FM=new R,em=new Be,oc=new R,mh=new Un,tm=new Be,gh=new ts,Cc=class extends Te{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ep,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oc),this.boundingBox.expandByPoint(oc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oc),this.boundingSphere.expandByPoint(oc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mh.copy(this.boundingSphere),mh.applyMatrix4(s),e.ray.intersectsSphere(mh)!==!1&&(tm.copy(s).invert(),gh.copy(e.ray).applyMatrix4(tm),!(this.boundingBox!==null&&gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ep?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Jp.fromBufferAttribute(s.attributes.skinIndex,e),Qp.fromBufferAttribute(s.attributes.skinWeight,e),jp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Qp.getComponent(r);if(o!==0){let a=Jp.getComponent(r);em.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(FM.copy(jp).applyMatrix4(em),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Yo=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ds=class extends Zt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Bt,h=Bt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nm=new Be,LM=new Be,Pc=class i{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:LM;nm.multiplyMatrices(a,t[r]),nm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ds(t,e,e,gn,hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Yo),this.bones.push(o),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},lr=class extends ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new Be,im=new Be,ac=[],sm=new Rn,DM=new Be,Co=new Te,Po=new Un,Kr=class extends Te{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,DM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),sm.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(sm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Po.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),im.multiplyMatrices(n,Nr),Co.matrixWorld=im,Co.raycast(e,ac);for(let o=0,a=ac.length;o<a;o++){let c=ac[o];c.instanceId=r,c.object=this,t.push(c)}ac.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,Qu,hi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var qn=class extends In{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ic=new R,Fc=new R,rm=new Be,Io=new ts,cc=new Un,xh=new R,om=new R,Ri=class extends Lt{constructor(e=new ut,t=new qn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ic.fromBufferAttribute(t,s-1),Fc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ic.distanceTo(Fc);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(s),cc.radius+=r,e.ray.intersectsSphere(cc)===!1)return;rm.copy(s).invert(),Io.copy(e.ray).applyMatrix4(rm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){let m=h.getX(x),v=h.getX(x+1),_=lc(this,e,Io,c,m,v);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=lc(this,e,Io,c,x,p);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){let m=lc(this,e,Io,c,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=lc(this,e,Io,c,g-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lc(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Ic.fromBufferAttribute(o,s),Fc.fromBufferAttribute(o,r),t.distanceSqToSegment(Ic,Fc,xh,om)>n)return;xh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xh);if(!(c<e.near||c>e.far))return{distance:c,point:om.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var am=new R,cm=new R,hr=class extends Ri{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)am.fromBufferAttribute(t,s),cm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+am.distanceTo(cm);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Lc=class extends Ri{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qo=class extends In{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lm=new Be,Su=new ts,hc=new Un,uc=new R,Dc=class extends Lt{constructor(e=new ut,t=new qo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(s),hc.radius+=r,e.ray.intersectsSphere(hc)===!1)return;lm.copy(s).invert(),Su.copy(e.ray).applyMatrix4(lm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=l.getX(g);uc.fromBufferAttribute(u,p),hm(uc,p,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)uc.fromBufferAttribute(u,g),hm(uc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hm(i,e,t,n,s,r,o){let a=Su.distanceSqToPoint(i);if(a<t){let c=new R;Su.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var jr=class extends Zt{constructor(e,t,n,s,r,o,a,c,l,h,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var fi=class extends Zt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new re:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,s=[],r=[],o=[],a=new R,c=new Be;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Vt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},$o=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wu=class extends $o{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function af(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var fc=new R,yh=new af,_h=new af,vh=new af,ns=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(fc.subVectors(s[0],s[1]).add(s[0]),l=fc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),yh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,p),_h.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,p),vh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),_h.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),vh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(yh.calc(c),_h.calc(c),vh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function um(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function NM(i,e){let t=1-i;return t*t*e}function UM(i,e){return 2*(1-i)*i*e}function OM(i,e){return i*i*e}function Bo(i,e,t,n){return NM(i,e)+UM(i,t)+OM(i,n)}function BM(i,e){let t=1-i;return t*t*t*e}function kM(i,e){let t=1-i;return 3*t*t*i*e}function zM(i,e){return 3*(1-i)*i*i*e}function HM(i,e){return i*i*i*e}function ko(i,e,t,n,s){return BM(i,e)+kM(i,t)+zM(i,n)+HM(i,s)}var Nc=class extends $n{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ko(e,s.x,r.x,o.x,a.x),ko(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eu=class extends $n{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ko(e,s.x,r.x,o.x,a.x),ko(e,s.y,r.y,o.y,a.y),ko(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uc=class extends $n{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends $n{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oc=class extends $n{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Bo(e,s.x,r.x,o.x),Bo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bc=class extends $n{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Bo(e,s.x,r.x,o.x),Bo(e,s.y,r.y,o.y),Bo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(um(a,c.x,l.x,h.x,u.x),um(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},zc=Object.freeze({__proto__:null,ArcCurve:wu,CatmullRomCurve3:ns,CubicBezierCurve:Nc,CubicBezierCurve3:Eu,EllipseCurve:$o,LineCurve:Uc,LineCurve3:Tu,QuadraticBezierCurve:Oc,QuadraticBezierCurve3:Bc,SplineCurve:kc}),Au=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new zc[s.type]().fromJSON(s))}return this}},Jr=class extends Au{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uc(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Oc(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Nc(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new kc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new $o(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qr=class i extends ut{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Vt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new R,f=new re,d=new R,g=new R,x=new R,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=t;v++){let _=n+v*h*s,y=Math.sin(_),T=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*T,o.push(u.x,u.y,u.z),f.x=v/t,f.y=S/(e.length-1),a.push(f.x,f.y);let A=c[3*S+0]*y,C=c[3*S+1],b=c[3*S+0]*T;l.push(A,C,b)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let y=_+v*e.length,T=y,S=y+e.length,A=y+e.length+1,C=y+1;r.push(T,S,C),r.push(A,C,S)}this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Hc=class i extends ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new R,h=new re;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ut=class i extends ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(d,2));function v(){let y=new R,T=new R,S=0,A=(t-e)/n;for(let C=0;C<=r;C++){let b=[],M=C/r,P=M*(t-e)+e;for(let L=0;L<=s;L++){let O=L/s,B=O*c+a,W=Math.sin(B),z=Math.cos(B);T.x=P*W,T.y=-M*n+p,T.z=P*z,u.push(T.x,T.y,T.z),y.set(W,A,z).normalize(),f.push(y.x,y.y,y.z),d.push(O,1-M),b.push(g++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let M=x[b][C],P=x[b+1][C],L=x[b+1][C+1],O=x[b][C+1];(e>0||b!==0)&&(h.push(M,P,O),S+=3),(t>0||b!==r-1)&&(h.push(P,L,O),S+=3)}l.addGroup(m,S,0),m+=S}function _(y){let T=g,S=new re,A=new R,C=0,b=y===!0?e:t,M=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let L=0;L<=s;L++){let B=L/s*c+a,W=Math.cos(B),z=Math.sin(B);A.x=b*z,A.y=p*M,A.z=b*W,u.push(A.x,A.y,A.z),f.push(0,M,0),S.x=W*.5+.5,S.y=z*.5*M+.5,d.push(S.x,S.y),g++}for(let L=0;L<s;L++){let O=T+L,B=P+L;y===!0?h.push(B,B+1,O):h.push(B+1,B,O),C+=3}l.addGroup(m,C,y===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gc=class i extends Ut{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ru=class i extends ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(r.slice(),3)),this.setAttribute("uv",new Ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new R,y=new R,T=new R;for(let S=0;S<t.length;S+=3)d(t[S+0],_),d(t[S+1],y),d(t[S+2],T),c(_,y,T,v)}function c(v,_,y,T){let S=T+1,A=[];for(let C=0;C<=S;C++){A[C]=[];let b=v.clone().lerp(y,C/S),M=_.clone().lerp(y,C/S),P=S-C;for(let L=0;L<=P;L++)L===0&&C===S?A[C][L]=b:A[C][L]=b.clone().lerp(M,L/P)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){let M=Math.floor(b/2);b%2===0?(f(A[C][M+1]),f(A[C+1][M]),f(A[C][M])):(f(A[C][M+1]),f(A[C+1][M+1]),f(A[C+1][M]))}}function l(v){let _=new R;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new R;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=p(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;o.push(y,1-T)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],T=o[v+4],S=Math.max(_,y,T),A=Math.min(_,y,T);S>.9&&A<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let v=new R,_=new R,y=new R,T=new R,S=new re,A=new re,C=new re;for(let b=0,M=0;b<r.length;b+=9,M+=6){v.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),T.copy(v).add(_).add(y).divideScalar(3);let P=p(T);x(S,M+0,v,P),x(A,M+2,_,P),x(C,M+4,y,P)}}function x(v,_,y,T){T<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ci=class extends Jr{constructor(e){super(e),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Jr().fromJSON(s))}return this}},GM={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Wm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=qM(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Zo(r,o,t,a,c,d,0),o}};function Wm(i,e,t,n,s){let r,o;if(s===sb(i,e,t,n)>0)for(r=e;r<t;r+=n)o=fm(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=fm(r,i[r],i[r+1],o);return o&&ol(o,o.next)&&(jo(o),o=o.next),o}function ur(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ol(t,t.next)||Ft(t.prev,t,t.next)===0)){if(jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&JM(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?WM(i,n,s,r):VM(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),jo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=XM(ur(i),e,t),Zo(i,e,t,n,s,r,2)):o===2&&YM(i,e,t,n,s,r):Zo(ur(i),e,t,n,s,r,1);break}}}function VM(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Or(s,a,r,c,o,l,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function WM(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ft(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,p=h>u?h>f?h:f:u>f?u:f,m=Cu(d,g,e,t,n),v=Cu(x,p,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Or(a,h,c,u,l,f,_.x,_.y)&&Ft(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Or(a,h,c,u,l,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Or(a,h,c,u,l,f,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Or(a,h,c,u,l,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function XM(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ol(s,r)&&Xm(s,n,n.next,r)&&Ko(s,r)&&Ko(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),jo(n),jo(n.next),n=i=r),n=n.next}while(n!==i);return ur(n)}function YM(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tb(o,a)){let c=Ym(o,a);o=ur(o,o.next),c=ur(c,c.next),Zo(o,e,t,n,s,r,0),Zo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qM(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Wm(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(eb(l));for(s.sort($M),r=0;r<s.length;r++)t=ZM(s[r],t);return t}function $M(i,e){return i.x-e.x}function ZM(i,e){let t=KM(i,e);if(!t)return e;let n=Ym(t,i);return ur(n,n.next),ur(t,t.next)}function KM(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Or(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ko(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&jM(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function jM(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function JM(i,e,t,n){let s=i;do s.z===0&&(s.z=Cu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,QM(s)}function QM(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Cu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function eb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Or(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function tb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!nb(i,e)&&(Ko(i,e)&&Ko(e,i)&&ib(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||ol(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ol(i,e){return i.x===e.x&&i.y===e.y}function Xm(i,e,t,n){let s=pc(Ft(i,e,t)),r=pc(Ft(i,e,n)),o=pc(Ft(t,n,i)),a=pc(Ft(t,n,e));return!!(s!==r&&o!==a||s===0&&dc(i,t,e)||r===0&&dc(i,n,e)||o===0&&dc(t,i,n)||a===0&&dc(t,e,n))}function dc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function pc(i){return i>0?1:i<0?-1:0}function nb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ko(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function ib(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ym(i,e){let t=new Pu(i.i,i.x,i.y),n=new Pu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fm(i,e,t,n){let s=new Pu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sb(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Rs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];dm(e),pm(n,e);let o=e.length;t.forEach(dm);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,pm(n,t[c]);let a=GM.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function dm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function pm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ns=class i extends ut{constructor(e=new Ci([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:rb,_,y=!1,T,S,A,C;m&&(_=m.getSpacedPoints(h),y=!0,f=!1,T=m.computeFrenetFrames(h,!1),S=new R,A=new R,C=new R),f||(p=0,d=0,g=0,x=0);let b=a.extractPoints(l),M=b.shape,P=b.holes;if(!Rs.isClockWise(M)){M=M.reverse();for(let j=0,ee=P.length;j<ee;j++){let F=P[j];Rs.isClockWise(F)&&(P[j]=F.reverse())}}let O=Rs.triangulateShape(M,P),B=M;for(let j=0,ee=P.length;j<ee;j++){let F=P[j];M=M.concat(F)}function W(j,ee,F){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ee,F)}let z=M.length,J=O.length;function X(j,ee,F){let Me,se,ne,le=j.x-ee.x,Ae=j.y-ee.y,ve=F.x-j.x,I=F.y-j.y,w=le*le+Ae*Ae,Y=le*I-Ae*ve;if(Math.abs(Y)>Number.EPSILON){let ae=Math.sqrt(w),fe=Math.sqrt(ve*ve+I*I),ce=ee.x-Ae/ae,Oe=ee.y+le/ae,be=F.x-I/fe,Ee=F.y+ve/fe,Je=((be-ce)*I-(Ee-Oe)*ve)/(le*I-Ae*ve);Me=ce+le*Je-j.x,se=Oe+Ae*Je-j.y;let de=Me*Me+se*se;if(de<=2)return new re(Me,se);ne=Math.sqrt(de/2)}else{let ae=!1;le>Number.EPSILON?ve>Number.EPSILON&&(ae=!0):le<-Number.EPSILON?ve<-Number.EPSILON&&(ae=!0):Math.sign(Ae)===Math.sign(I)&&(ae=!0),ae?(Me=-Ae,se=le,ne=Math.sqrt(w)):(Me=le,se=Ae,ne=Math.sqrt(w/2))}return new re(Me/ne,se/ne)}let ie=[];for(let j=0,ee=B.length,F=ee-1,Me=j+1;j<ee;j++,F++,Me++)F===ee&&(F=0),Me===ee&&(Me=0),ie[j]=X(B[j],B[F],B[Me]);let pe=[],me,Ne=ie.concat();for(let j=0,ee=P.length;j<ee;j++){let F=P[j];me=[];for(let Me=0,se=F.length,ne=se-1,le=Me+1;Me<se;Me++,ne++,le++)ne===se&&(ne=0),le===se&&(le=0),me[Me]=X(F[Me],F[ne],F[le]);pe.push(me),Ne=Ne.concat(me)}for(let j=0;j<p;j++){let ee=j/p,F=d*Math.cos(ee*Math.PI/2),Me=g*Math.sin(ee*Math.PI/2)+x;for(let se=0,ne=B.length;se<ne;se++){let le=W(B[se],ie[se],Me);D(le.x,le.y,-F)}for(let se=0,ne=P.length;se<ne;se++){let le=P[se];me=pe[se];for(let Ae=0,ve=le.length;Ae<ve;Ae++){let I=W(le[Ae],me[Ae],Me);D(I.x,I.y,-F)}}}let Ye=g+x;for(let j=0;j<z;j++){let ee=f?W(M[j],Ne[j],Ye):M[j];y?(A.copy(T.normals[0]).multiplyScalar(ee.x),S.copy(T.binormals[0]).multiplyScalar(ee.y),C.copy(_[0]).add(A).add(S),D(C.x,C.y,C.z)):D(ee.x,ee.y,0)}for(let j=1;j<=h;j++)for(let ee=0;ee<z;ee++){let F=f?W(M[ee],Ne[ee],Ye):M[ee];y?(A.copy(T.normals[j]).multiplyScalar(F.x),S.copy(T.binormals[j]).multiplyScalar(F.y),C.copy(_[j]).add(A).add(S),D(C.x,C.y,C.z)):D(F.x,F.y,u/h*j)}for(let j=p-1;j>=0;j--){let ee=j/p,F=d*Math.cos(ee*Math.PI/2),Me=g*Math.sin(ee*Math.PI/2)+x;for(let se=0,ne=B.length;se<ne;se++){let le=W(B[se],ie[se],Me);D(le.x,le.y,u+F)}for(let se=0,ne=P.length;se<ne;se++){let le=P[se];me=pe[se];for(let Ae=0,ve=le.length;Ae<ve;Ae++){let I=W(le[Ae],me[Ae],Me);y?D(I.x,I.y+_[h-1].y,_[h-1].x+F):D(I.x,I.y,u+F)}}}te(),ue();function te(){let j=s.length/3;if(f){let ee=0,F=z*ee;for(let Me=0;Me<J;Me++){let se=O[Me];$(se[2]+F,se[1]+F,se[0]+F)}ee=h+p*2,F=z*ee;for(let Me=0;Me<J;Me++){let se=O[Me];$(se[0]+F,se[1]+F,se[2]+F)}}else{for(let ee=0;ee<J;ee++){let F=O[ee];$(F[2],F[1],F[0])}for(let ee=0;ee<J;ee++){let F=O[ee];$(F[0]+z*h,F[1]+z*h,F[2]+z*h)}}n.addGroup(j,s.length/3-j,0)}function ue(){let j=s.length/3,ee=0;N(B,ee),ee+=B.length;for(let F=0,Me=P.length;F<Me;F++){let se=P[F];N(se,ee),ee+=se.length}n.addGroup(j,s.length/3-j,1)}function N(j,ee){let F=j.length;for(;--F>=0;){let Me=F,se=F-1;se<0&&(se=j.length-1);for(let ne=0,le=h+p*2;ne<le;ne++){let Ae=z*ne,ve=z*(ne+1),I=ee+Me+Ae,w=ee+se+Ae,Y=ee+se+ve,ae=ee+Me+ve;ge(I,w,Y,ae)}}}function D(j,ee,F){c.push(j),c.push(ee),c.push(F)}function $(j,ee,F){_e(j),_e(ee),_e(F);let Me=s.length/3,se=v.generateTopUV(n,s,Me-3,Me-2,Me-1);Ue(se[0]),Ue(se[1]),Ue(se[2])}function ge(j,ee,F,Me){_e(j),_e(ee),_e(Me),_e(ee),_e(F),_e(Me);let se=s.length/3,ne=v.generateSideWallUV(n,s,se-6,se-3,se-2,se-1);Ue(ne[0]),Ue(ne[1]),Ue(ne[3]),Ue(ne[1]),Ue(ne[2]),Ue(ne[3])}function _e(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function Ue(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ob(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zc[s.type]().fromJSON(s)),new i(n,e.options)}},rb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new re(r,o),new re(a,c),new re(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new re(o,1-c),new re(l,1-u),new re(f,1-g),new re(x,1-m)]:[new re(a,1-c),new re(h,1-u),new re(d,1-g),new re(p,1-m)]}};function ob(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vc=class i extends Ru{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Wc=class i extends ut{constructor(e=new Ci([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(o,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;Rs.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];Rs.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=Rs.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];d=d.concat(v)}for(let p=0,m=d.length;p<m;p++){let v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){let v=x[p],_=v[0]+u,y=v[1]+u,T=v[2]+u;n.push(_,y,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ab(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function ab(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Jo=class i extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new R,f=new R,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],_=m/n,y=0;m===0&&o===0?y=.5/t:m===n&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let S=T/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(S+y,1-_),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=h[m][v+1],y=h[m][v],T=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&d.push(_,y,S),(m!==n-1||c<Math.PI)&&d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fr=class i extends ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new R,u=new R,f=new R;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var is=class i extends ut{constructor(e=new Bc(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,c=new R,l=new re,h=new R,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(d,2));function x(){for(let _=0;_<t;_++)p(_);p(r===!1?t:0),v(),m()}function p(_){h=e.getPointAt(_/t,h);let y=o.normals[_],T=o.binormals[_];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,C=Math.sin(A),b=-Math.cos(A);c.x=b*y.x+C*T.x,c.y=b*y.y+C*T.y,c.z=b*y.z+C*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let T=(s+1)*(_-1)+(y-1),S=(s+1)*_+(y-1),A=(s+1)*_+y,C=(s+1)*(_-1)+y;g.push(T,S,C),g.push(S,A,C)}}function v(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)l.x=_/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new zc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Xc=class extends Nt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ln=class extends In{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sf,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rn=class extends ln{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yc=class extends In{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sf,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};function mc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function mm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function qm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Iu=class extends Us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tp,endingEnd:tp}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case np:r=e,a=2*t-n;break;case ip:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case np:o=e,c=2*n-t;break;case ip:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*x+.5*g,y=d*p-d*x;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+v*o[l+T]+_*o[c+T]+y*o[u+T];return r}},Fu=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Lu=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mc(t,this.TimeBufferType),this.values=mc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mc(e.times,Array),values:mc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Iu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Fs:t=this.InterpolantFactoryMethodLinear;break;case Gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&cb(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Fs;var Os=class extends Zn{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Is;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Zn{};qc.prototype.ValueTypeName="color";var ss=class extends Zn{};ss.prototype.ValueTypeName="number";var Du=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)yn.slerpFlat(r,0,o,l-a,o,l,c);return r}},rs=class extends Zn{InterpolantFactoryMethodLinear(e){return new Du(this.times,this.values,this.getValueSize(),e)}};rs.prototype.ValueTypeName="quaternion";rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends Zn{constructor(e,t,n){super(e,t,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Is;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Zn{};os.prototype.ValueTypeName="vector";var $c=class{constructor(e="",t=-1,n=[],s=lx){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Yn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ub(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=lb(c);c=mm(c,1,h),l=mm(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ss(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let p=[],m=[];qm(d,p,m,g),p.length!==0&&x.push(new u(f,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let p=[],m=[];for(let v=0;v!==f[g].morphTargets.length;++v){let _=f[g];p.push(_.time),m.push(_.morphTarget===x?1:0)}s.push(new ss(".morphTargetInfluence["+x+"]",p,m))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(os,d+".position",f,"pos",s),n(rs,d+".quaternion",f,"rot",s),n(os,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function hb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ss;case"vector":case"vector2":case"vector3":case"vector4":return os;case"color":return qc;case"quaternion":return rs;case"bool":case"boolean":return Os;case"string":return Bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ub(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=hb(i.type);if(i.times===void 0){let t=[],n=[];qm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ts={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Nu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},fb=new Nu,as=class{constructor(e){this.manager=e!==void 0?e:fb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},Uu=class extends Error{constructor(e,t){super(e),this.response=t}},Qo=class extends as{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ts.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:n,onError:s});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ki[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,p=new ReadableStream({start(m){v();function v(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{x+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let S=0,A=h.length;S<A;S++){let C=h[S];C.onProgress&&C.onProgress(T)}m.enqueue(y),v()}},_=>{m.error(_)})}}});return new Response(p)}else throw new Uu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Ts.add(e,l);let h=Ki[e];delete Ki[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ki[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ki[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ou=class extends as{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ts.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ho("img");function c(){h(),Ts.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var eo=class extends as{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,o=new Ou(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},to=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zc=class extends to{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mh=new Be,gm=new R,xm=new R,ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vo,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gm.setFromMatrixPosition(e.matrixWorld),t.position.copy(gm),xm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xm),t.updateMatrixWorld(),Mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bu=class extends ea{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Kc=class extends to{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ym=new Be,Fo=new R,bh=new R,ku=class extends ea{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fo),bh.copy(n.position),bh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(bh),n.updateMatrixWorld(),s.makeTranslation(-Fo.x,-Fo.y,-Fo.z),ym.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ym)}},dr=class extends to{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ku}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zu=class extends ea{constructor(){super(new Ai(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends to{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new zu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ks=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var jc=class extends as{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ts.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ts.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ts.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ts.add(e,c),r.manager.itemStart(e)}};var io=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_m(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=_m();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function _m(){return performance.now()}var cf="\\[\\]\\.:\\/",db=new RegExp("["+cf+"]","g"),lf="[^"+cf+"]",pb="[^"+cf.replace("\\.","")+"]",mb=/((?:WC+[\/:])*)/.source.replace("WC",lf),gb=/(WCOD+)?/.source.replace("WCOD",pb),xb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lf),yb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lf),_b=new RegExp("^"+mb+gb+xb+yb+"$"),vb=["material","materials","bones","map"],Hu=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(db,"")}static parseTrackName(e){let t=_b.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Hu;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NE=new Float32Array(1);var vm=new Be,ta=class{constructor(e,t,n=0,s=1/0){this.ray=new ts(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vm),this}intersectObject(e,t=!0,n=[]){return Gu(e,this,n,t),n.sort(Mm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Gu(e[s],this,n,t);return n.sort(Mm),n}};function Mm(i,e){return i.distance-e.distance}function Gu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Gu(r[o],e,t,!0)}}var na=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Vt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var gc=new Rn,Jc=class extends hr{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(8*3),r=new ut;r.setIndex(new ht(n,1)),r.setAttribute("position",new ht(s,3)),super(r,new qn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&gc.setFromObject(this.object),gc.isEmpty())return;let t=gc.min,n=gc.max,s=this.geometry.attributes.position,r=s.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=t.x,r[4]=n.y,r[5]=n.z,r[6]=t.x,r[7]=t.y,r[8]=n.z,r[9]=n.x,r[10]=t.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=t.z,r[15]=t.x,r[16]=n.y,r[17]=t.z,r[18]=t.x,r[19]=t.y,r[20]=t.z,r[21]=n.x,r[22]=t.y,r[23]=t.z,s.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};var Qc=class extends es{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ia}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ia);var $m={type:"change"},uf={type:"start"},Km={type:"end"},al=new ts,Zm=new Pn,Mb=Math.cos(70*zs.DEG2RAD),Jt=new R,Fn=2*Math.PI,wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hf=1e-6,ca=class extends Qc{constructor(e,t=null){super(e,t),this.state=wt.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:di.ROTATE,MIDDLE:di.DOLLY,RIGHT:di.PAN},this.touches={ONE:Pi.ROTATE,TWO:Pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new yn,this._lastTargetPosition=new R,this._quat=new yn().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new na,this._sphericalDelta=new na,this._scale=1,this._panOffset=new R,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new R,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Sb.bind(this),this._onPointerDown=bb.bind(this),this._onPointerUp=wb.bind(this),this._onContextMenu=Ib.bind(this),this._onMouseWheel=Ab.bind(this),this._onKeyDown=Rb.bind(this),this._onTouchStart=Cb.bind(this),this._onTouchMove=Pb.bind(this),this._onMouseDown=Eb.bind(this),this._onMouseMove=Tb.bind(this),this._interceptControlDown=Fb.bind(this),this._interceptControlUp=Lb.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($m),this.update(),this.state=wt.NONE}update(e=null){let t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Fn:n>Math.PI&&(n-=Fn),s<-Math.PI?s+=Fn:s>Math.PI&&(s-=Fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Jt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(al.origin.copy(this.object.position),al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(al.direction))<Mb?this.object.lookAt(this.target):(Zm.setFromNormalAndCoplanarPoint(this.object.up,this.target),al.intersectPlane(Zm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>hf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hf||this._lastTargetPosition.distanceToSquared(this.target)>hf?(this.dispatchEvent($m),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Fn/60*this.autoRotateSpeed*e:Fn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Jt.copy(s).sub(this.target);let r=Jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function bb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Sb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function wb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Km),this.state=wt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Eb(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=wt.DOLLY;break;case di.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}break;case di.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(uf)}function Tb(i){switch(this.state){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ab(i){this.enabled===!1||this.enableZoom===!1||this.state!==wt.NONE||(i.preventDefault(),this.dispatchEvent(uf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Km))}function Rb(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Cb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Pi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=wt.TOUCH_ROTATE;break;case Pi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=wt.TOUCH_PAN;break;default:this.state=wt.NONE}break;case 2:switch(this.touches.TWO){case Pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=wt.TOUCH_DOLLY_PAN;break;case Pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=wt.TOUCH_DOLLY_ROTATE;break;default:this.state=wt.NONE}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(uf)}function Pb(i){switch(this._trackPointer(i),this.state){case wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=wt.NONE}}function Ib(i){this.enabled!==!1&&i.preventDefault()}function Fb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var jm={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},pr=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new mf(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new bf(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new _f(e)}),this.register(function(e){return new wf(e)}),this.register(function(e){return new Ef(e)}),this.register(function(e){return new Tf(e)}),this.register(function(e){return new Af(e)}),this.register(function(e){return new Rf(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,s){let r=new pf,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,s,r,t)})}},ot={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},ff="KHR_mesh_quantization",Bn={};Bn[Bt]=ot.NEAREST;Bn[ra]=ot.NEAREST_MIPMAP_NEAREST;Bn[Es]=ot.NEAREST_MIPMAP_LINEAR;Bn[mn]=ot.LINEAR;Bn[or]=ot.LINEAR_MIPMAP_NEAREST;Bn[Xn]=ot.LINEAR_MIPMAP_LINEAR;Bn[li]=ot.CLAMP_TO_EDGE;Bn[$t]=ot.REPEAT;Bn[ar]=ot.MIRRORED_REPEAT;var Jm={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Db=new Ve,Qm=12,Nb=1179937895,Ub=2,e0=8,Ob=1313821514,Bb=5130562;function la(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function kb(i){return new TextEncoder().encode(i).buffer}function zb(i){return la(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Hb(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<i.itemSize;r++){let o;i.itemSize>4?o=i.array[s*i.itemSize+r]:(r===0?o=i.getX(s):r===1?o=i.getY(s):r===2?o=i.getZ(s):r===3&&(o=i.getW(s)),i.normalized===!0&&(o=zs.normalize(o,i.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function i0(i){return Math.ceil(i/4)*4}function df(i,e=0){let t=i0(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let s=i.byteLength;s<t;s++)n[s]=e;return n.buffer}return i}function t0(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function n0(i,e){if(i.toBlob!==void 0)return new Promise(n=>i.toBlob(n,e));let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}var pf=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+ia}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;n=s.options;let a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),u=Object.keys(c);if(h.length>0&&(o.extensionsUsed=h),u.length>0&&(o.extensionsRequired=u),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),n.binary===!0){let f=new FileReader;f.readAsArrayBuffer(l),f.onloadend=function(){let d=df(f.result),g=new DataView(new ArrayBuffer(e0));g.setUint32(0,d.byteLength,!0),g.setUint32(4,Bb,!0);let x=df(kb(JSON.stringify(o)),32),p=new DataView(new ArrayBuffer(e0));p.setUint32(0,x.byteLength,!0),p.setUint32(4,Ob,!0);let m=new ArrayBuffer(Qm),v=new DataView(m);v.setUint32(0,Nb,!0),v.setUint32(4,Ub,!0);let _=Qm+p.byteLength+x.byteLength+g.byteLength+d.byteLength;v.setUint32(8,_,!0);let y=new Blob([m,p,x,g,d],{type:"application/octet-stream"}),T=new FileReader;T.readAsArrayBuffer(y),T.onloadend=function(){t(T.result)}}}else if(o.buffers&&o.buffers.length>0){let f=new FileReader;f.readAsDataURL(l),f.onloadend=function(){let d=f.result;o.buffers[0].uri=d,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new R;for(let s=0,r=e.count;s<r;s++)if(Math.abs(n.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),s=new R;for(let r=0,o=n.count;r<o;r++)s.fromBufferAttribute(n,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(s.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(d){return d.colorSpace===_t?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof jr&&(e=await this.decompressTextureAsync(e)),t instanceof jr&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=t0();c.width=o,c.height=a;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);let h=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);let d=n(e),g=l.getImageData(0,0,o,a).data;for(let x=2;x<g.length;x+=4)h.data[x]=d(g[x]/256)*256}if(r){l.drawImage(r,0,0,o,a);let d=n(t),g=l.getImageData(0,0,o,a).data;for(let x=1;x<g.length;x+=4)h.data[x]=d(g[x]/256)*256}l.putImageData(h,0,0);let f=(e||t).clone();return f.source=new Yr(c),f.colorSpace=wi,f.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case ot.BYTE:case ot.UNSIGNED_BYTE:a=1;break;case ot.SHORT:case ot.UNSIGNED_SHORT:a=2;break;default:a=4}let c=e.itemSize*a;r===ot.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=i0(s*c),h=new DataView(new ArrayBuffer(l)),u=0;for(let g=n;g<n+s;g++){for(let x=0;x<e.itemSize;x++){let p;e.itemSize>4?p=e.array[g*e.itemSize+x]:(x===0?p=e.getX(g):x===1?p=e.getY(g):x===2?p=e.getZ(g):x===3&&(p=e.getW(g)),e.normalized===!0&&(p=zs.normalize(p,e.array))),t===ot.FLOAT?h.setFloat32(u,p,!0):t===ot.INT?h.setInt32(u,p,!0):t===ot.UNSIGNED_INT?h.setUint32(u,p,!0):t===ot.SHORT?h.setInt16(u,p,!0):t===ot.UNSIGNED_SHORT?h.setUint16(u,p,!0):t===ot.BYTE?h.setInt8(u,p):t===ot.UNSIGNED_BYTE&&h.setUint8(u,p),u+=a}u%c!==0&&(u+=c-u%c)}let f={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(f.target=r),r===ot.ARRAY_BUFFER&&(f.byteStride=c),this.byteOffset+=l,o.bufferViews.push(f),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=df(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=ot.FLOAT;else if(e.array.constructor===Int32Array)a=ot.INT;else if(e.array.constructor===Uint32Array)a=ot.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=ot.SHORT;else if(e.array.constructor===Uint16Array)a=ot.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=ot.BYTE;else if(e.array.constructor===Uint8Array)a=ot.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let c=Hb(e,n,s),l;t!==void 0&&(l=e===t.index?ot.ELEMENT_ARRAY_BUFFER:ot.ARRAY_BUFFER);let h=this.processBufferView(e,a,n,s,l),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(e,t,n,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(e)||o.images.set(e,{});let h=o.images.get(e),u=s+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];a.images||(a.images=[]);let f={mimeType:s},d=t0();d.width=Math.min(e.width,c.maxTextureSize),d.height=Math.min(e.height,c.maxTextureSize);let g=d.getContext("2d",{willReadFrequently:!0});if(n===!0&&(g.translate(0,d.height),g.scale(1,-1)),e.data!==void 0){t!==gn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let p=new Uint8ClampedArray(e.height*e.width*4);for(let m=0;m<p.length;m+=4)p[m+0]=e.data[m+0],p[m+1]=e.data[m+1],p[m+2]=e.data[m+2],p[m+3]=e.data[m+3];g.putImageData(new ImageData(p,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(n0(d,s).then(p=>r.processBufferViewImage(p)).then(p=>{f.bufferView=p})):d.toDataURL!==void 0?f.uri=d.toDataURL(s):l.push(n0(d,s).then(p=>new FileReader().readAsDataURL(p)).then(p=>{f.uri=p}));let x=a.images.push(f)-1;return h[u]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:Bn[e.magFilter],minFilter:Bn[e.minFilter],wrapS:Bn[e.wrapS],wrapT:Bn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof jr&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,a)});let c=r.textures.push(a)-1;return s.textures.set(e,c),c}async processMaterialAsync(e){let t=this.cache,n=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(la(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(c,a),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let l={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(l,e.emissiveMap),s.emissiveTexture=l}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===Ct&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});let o=n.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,n=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let y=0,T=e.material.length;y<T;y++)s.push(e.material[y].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=ot.LINES:e.isLineLoop?a=ot.LINE_LOOP:e.isLine?a=ot.LINE_STRIP:e.isPoints?a=ot.POINTS:a=e.material.wireframe?ot.LINES:ot.TRIANGLES;let c={},l={},h=[],u=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=o.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let g=null;for(let y in o.attributes){if(y.slice(0,5)==="morph")continue;let T=o.attributes[y];if(y=f[y]||y.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(y)||(y="_"+y),t.attributes.has(this.getUID(T))){l[y]=t.attributes.get(this.getUID(T));continue}g=null;let A=T.array;y==="JOINTS_0"&&!(A instanceof Uint16Array)&&!(A instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new ht(new Uint16Array(A),T.itemSize,T.normalized)):(A instanceof Uint32Array||A instanceof Int32Array)&&!y.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${y}" converted to type FLOAT.`),g=pr.Utils.toFloat32BufferAttribute(T));let C=this.processAccessor(g||T,o);C!==null&&(y.startsWith("_")||this.detectMeshQuantization(y,T),l[y]=C,t.attributes.set(this.getUID(T),C))}if(d!==void 0&&o.setAttribute("normal",d),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let y=[],T=[],S={};if(e.morphTargetDictionary!==void 0)for(let A in e.morphTargetDictionary)S[e.morphTargetDictionary[A]]=A;for(let A=0;A<e.morphTargetInfluences.length;++A){let C={},b=!1;for(let M in o.morphAttributes){if(M!=="position"&&M!=="normal"){b||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),b=!0);continue}let P=o.morphAttributes[M][A],L=M.toUpperCase(),O=o.attributes[M];if(t.attributes.has(this.getUID(P,!0))){C[L]=t.attributes.get(this.getUID(P,!0));continue}let B=P.clone();if(!o.morphTargetsRelative)for(let W=0,z=P.count;W<z;W++)for(let J=0;J<P.itemSize;J++)J===0&&B.setX(W,P.getX(W)-O.getX(W)),J===1&&B.setY(W,P.getY(W)-O.getY(W)),J===2&&B.setZ(W,P.getZ(W)-O.getZ(W)),J===3&&B.setW(W,P.getW(W)-O.getW(W));C[L]=this.processAccessor(B,o),t.attributes.set(this.getUID(O,!0),C[L])}u.push(C),y.push(e.morphTargetInfluences[A]),e.morphTargetDictionary!==void 0&&T.push(S[A])}c.weights=y,T.length>0&&(c.extras={},c.extras.targetNames=T)}let x=Array.isArray(e.material);if(x&&o.groups.length===0)return null;let p=!1;if(x&&o.index===null){let y=[];for(let T=0,S=o.attributes.position.count;T<S;T++)y[T]=T;o.setIndex(y),p=!0}let m=x?e.material:[e.material],v=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let y=0,T=v.length;y<T;y++){let S={mode:a,attributes:l};if(this.serializeUserData(o,S),u.length>0&&(S.targets=u),o.index!==null){let C=this.getUID(o.index);(v[y].start!==void 0||v[y].count!==void 0)&&(C+=":"+v[y].start+":"+v[y].count),t.attributes.has(C)?S.indices=t.attributes.get(C):(S.indices=this.processAccessor(o.index,o,v[y].start,v[y].count),t.attributes.set(C,S.indices)),S.indices===null&&delete S.indices}let A=await this.processMaterialAsync(m[v[y].materialIndex]);A!==null&&(S.material=A),h.push(S)}p===!0&&o.setIndex(null),c.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(y){y.writeMesh&&y.writeMesh(e,c)});let _=n.meshes.push(c)-1;return t.meshes.set(r,_),_}detectMeshQuantization(e,t){if(this.extensionsUsed[ff])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let s=e.split("_",1)[0];jm[s]&&jm[s].includes(n)&&(this.extensionsUsed[ff]=!0,this.extensionsRequired[ff]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,s={type:n?"orthographic":"perspective"};return n?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:zs.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let n=this.json,s=this.nodeMap;n.animations||(n.animations=[]),e=pr.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let c=0;c<r.length;++c){let l=r[c],h=pt.parseTrackName(l.name),u=pt.findNode(t,h.nodeName),f=Jm[h.propertyName];if(h.objectName==="bones"&&(u.isSkinnedMesh===!0?u=u.skeleton.getBoneByName(h.objectIndex):u=void 0),!u||!f){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',l.name);continue}let d=1,g=l.values.length/l.times.length;f===Jm.morphTargetInfluences&&(g/=u.morphTargetInfluences.length);let x;l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(x="CUBICSPLINE",g/=3):l.getInterpolation()===Is?x="STEP":x="LINEAR",a.push({input:this.processAccessor(new ht(l.times,d)),output:this.processAccessor(new ht(l.values,g)),interpolation:x}),o.push({sampler:a.length-1,target:{node:s.get(u),path:f}})}return n.animations.push({name:e.name||"clip_"+n.animations.length,samplers:a,channels:o}),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,s=t.nodes[n.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],c=new Float32Array(r.bones.length*16),l=new Be;for(let u=0;u<r.bones.length;++u)a.push(n.get(r.bones[u])),l.copy(r.boneInverses[u]),l.multiply(e.bindMatrix).toArray(c,u*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new ht(c,16)),joints:a,skeleton:n.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(n.trs){let a=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();la(a,[0,0,0,1])||(r.rotation=a),la(c,[0,0,0])||(r.translation=c),la(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),zb(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));if(e.isSkinnedMesh&&this.skins.push(e),e.children.length>0){let a=[];for(let c=0,l=e.children.length;c<l;c++){let h=e.children[c];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&a.push(u)}}a.length>0&&(r.children=a)}await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)});let o=t.nodes.push(r)-1;return s.set(e,o),o}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let c=e.children[o];if(c.visible||n.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new Ls;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let n=[];for(let s=0;s<e.length;s++)e[s]instanceof Ls?await this.processSceneAsync(e[s]):n.push(e[s]);n.length>0&&await this.processObjectsAsync(n);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},mf=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,s=n.json,r=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},gf=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},xf=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},yf=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},_f=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},vf=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Mf=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},bf=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Sf=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Db)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},wf=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Ef=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Tf=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Af=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.bumpMap){let o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Rf=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new Be,l=new R,h=new yn,u=new R;for(let d=0;d<s.count;d++)s.getMatrixAt(d,c),c.decompose(l,h,u),l.toArray(r,d*3),h.toArray(o,d*4),u.toArray(a,d*3);let f={TRANSLATION:n.processAccessor(new ht(r,3)),ROTATION:n.processAccessor(new ht(o,4)),SCALE:n.processAccessor(new ht(a,3))};s.instanceColor&&(f._COLOR_0=n.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};pr.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),s=new i.TimeBufferType(i.times.length+1),r=new i.ValueBufferType(i.values.length+n),o=i.createInterpolant(new i.ValueBufferType(n)),a;if(i.times.length===0){s[0]=e;for(let c=0;c<n;c++)r[c]=0;a=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;s[0]=e,s.set(i.times,1),r.set(o.evaluate(e),0),r.set(i.values,n),a=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;s[s.length-1]=e,s.set(i.times,0),r.set(i.values,0),r.set(o.evaluate(e),i.values.length),a=s.length-1}else for(let c=0;c<i.times.length;c++){if(Math.abs(i.times[c]-e)<.001)return c;if(i.times[c]<e&&i.times[c+1]>e){s.set(i.times.slice(0,c+1),0),s[c+1]=e,s.set(i.times.slice(c+1),c+2),r.set(i.values.slice(0,(c+1)*n),0),r.set(o.evaluate(e),(c+1)*n),r.set(i.values.slice((c+1)*n),(c+2)*n),a=c+1;break}}return i.times=s,i.values=r,a},mergeMorphTargetTracks:function(i,e){let t=[],n={},s=i.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=pt.parseTrackName(o.name),c=pt.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Fs)}let l=c.morphTargetInfluences.length,h=c.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let u;if(n[c.uuid]===void 0){u=o.clone();let d=new u.ValueBufferType(l*u.times.length);for(let g=0;g<u.times.length;g++)d[g*l+h]=u.values[g];u.name=(a.nodeName||"")+".morphTargetInfluences",u.values=d,n[c.uuid]=u,t.push(u);continue}let f=o.createInterpolant(new o.ValueBufferType(1));u=n[c.uuid];for(let d=0;d<u.times.length;d++)u.values[d*l+h]=f.evaluate(u.times[d]);for(let d=0;d<o.times.length;d++){let g=this.insertKeyframe(u,o.times[d]);u.values[g*l+h]=o.values[d]}}return i.tracks=t,i},toFloat32BufferAttribute:function(i){let e=new ht(new Float32Array(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return e.array.set(i.array),e;for(let t=0,n=i.count;t<n;t++)for(let s=0;s<i.itemSize;s++)e.setComponent(t,s,i.getComponent(t,s));return e}};function Wt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ut,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=s0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=s0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function s0(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ht(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Cf(i,e){if(e===Dm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===oa||e===il){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===oa)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var cl=class extends as{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Kf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ks.extractUrlBase(e);o=ks.resolveURL(l,this.path)}else o=ks.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Qo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===l0){try{o[at.KHR_BINARY_GLTF]=new jf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new sd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:o[u]=new Df;break;case at.KHR_DRACO_MESH_COMPRESSION:o[u]=new Jf(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[u]=new Qf;break;case at.KHR_MESH_QUANTIZATION:o[u]=new ed;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Gb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lf=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ve(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],vn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new no(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new dr(h),l.distance=u;break;case"spot":l=new Kc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,cs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Df=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return sn}extendParams(e,t,n){let s=[];e.color=new Ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],vn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,_t))}return Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Uf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(a,a)}return Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Bf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},kf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],vn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,_t)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},zf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Hf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(a[0],a[1],a[2],vn),Promise.all(r)}},Gf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Vf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(a[0],a[1],a[2],vn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,_t)),Promise.all(r)}},Wf=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Xf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Yf=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},qf=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},$f=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zf=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Kf=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new Be,p=new R,m=new yn,v=new R(1,1,1),_=new Kr(g.geometry,g.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&v.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,x.compose(p,m,v));for(let y in c)if(y==="_COLOR_0"){let T=c[y];_.instanceColor=new lr(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);Lt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},l0="glTF",ha=12,r0={JSON:1313821514,BIN:5130562},jf=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ha),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==l0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ha,r=new DataView(e,ha),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===r0.JSON){let l=new Uint8Array(e,ha+o,a);this.content=n.decode(l)}else if(c===r0.BIN){let l=ha+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Jf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=nd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=nd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=oo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}u(d)},a,l,vn,f)})})}},Qf=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ed=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},ll=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,p=-2*d+3*f,m=d-f,v=1-p,_=m-f+u;for(let y=0;y!==a;y++){let T=o[x+y+a],S=o[x+y+c]*h,A=o[g+y+a],C=o[g+y]*h;r[y]=v*T+_*S+p*A+m*C}return r}},Vb=new yn,td=class extends ll{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Vb.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},o0={9728:Bt,9729:mn,9984:ra,9985:or,9986:Es,9987:Xn},a0={33071:li,33648:ar,10497:$t},Pf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Wb={CUBICSPLINE:void 0,LINEAR:Fs,STEP:Is},If={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Xb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ln({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),i.DefaultMaterial}function mr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function cs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Yb(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function qb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $b(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ff(t.attributes):e=i.indices+":"+Ff(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ff(i.targets[n]);return e}function Ff(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function id(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Kb=new Be,sd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Gb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new eo(this.options.manager):this.textureLoader=new jc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return mr(r,a,s),cs(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ks.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Pf[s.type],a=oo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new ht(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Pf[s.type],l=oo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(d&&d!==u){let m=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(v);_||(x=new l(a,m*d,s.count*d/h),_=new Wo(x,d/h),t.cache.add(v,_)),p=new Xo(_,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),p=new ht(x,c,g);if(s.sparse!==void 0){let m=Pf.SCALAR,v=oo[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new v(o[1],_,s.sparse.count*m),S=new l(o[2],y,s.sparse.count*c);a!==null&&(p=new ht(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let A=0,C=T.length;A<C;A++){let b=T[A];if(p.setX(b,S[A*c]),c>=2&&p.setY(b,S[A*c+1]),c>=3&&p.setZ(b,S[A*c+2]),c>=4&&p.setW(b,S[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=o0[f.magFilter]||mn,h.minFilter=o0[f.minFilter]||Xn,h.wrapS=a0[f.wrapS]||$t,h.wrapT=a0[f.wrapT]||$t,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Bt&&h.minFilter!==mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let p=new Zt(x);p.needsUpdate=!0,f(p)}),t.load(ks.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),cs(u,o),u.userData.mimeType=o.mimeType||Zb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new qo,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new qn,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ln}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let u=s[at.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ve(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],vn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,_t)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ct);let h=r.alphaMode||If.OPAQUE;if(h===If.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===If.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==sn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==sn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==sn){let u=r.emissiveFactor;a.emissive=new Ve().setRGB(u[0],u[1],u[2],vn)}return r.emissiveTexture!==void 0&&o!==sn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,_t)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),cs(u,r),t.associations.set(u,{materials:e}),r.extensions&&mr(s,u,r),u})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return c0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=$b(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=c0(new ut,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Xb(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],p=o[d],m,v=l[d];if(p.mode===jn.TRIANGLES||p.mode===jn.TRIANGLE_STRIP||p.mode===jn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Cc(x,v):new Te(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===jn.TRIANGLE_STRIP?m.geometry=Cf(m.geometry,il):p.mode===jn.TRIANGLE_FAN&&(m.geometry=Cf(m.geometry,oa));else if(p.mode===jn.LINES)m=new hr(x,v);else if(p.mode===jn.LINE_STRIP)m=new Ri(x,v);else if(p.mode===jn.LINE_LOOP)m=new Lc(x,v);else if(p.mode===jn.POINTS)m=new Dc(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&qb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),cs(m,r),p.extensions&&mr(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&mr(s,u[0],r),u[0];let f=new lt;r.extensions&&mr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(zs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ai(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),cs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Be;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Pc(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let v=0,_=f.length;v<_;v++){let y=f[v],T=d[v],S=g[v],A=x[v],C=p[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let b=n._createAnimationTracks(y,T,S,A,C);if(b)for(let M=0;M<b.length;M++)m.push(b[M])}return new $c(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Kb)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Yo:l.length>1?h=new lt:l.length===1?h=l[0]:h=new Lt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),cs(h,r),r.extensions&&mr(n,h,r),r.matrix!==void 0){let u=new Be;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new lt;n.name&&(r.name=s.createUniqueName(n.name)),cs(r,n),n.extensions&&mr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof In||f instanceof Zt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Hs[r.path]===Hs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Hs[r.path]){case Hs.weights:l=ss;break;case Hs.rotation:l=rs;break;case Hs.position:case Hs.scale:l=os;break;default:switch(n.itemSize){case 1:l=ss;break;case 2:case 3:default:l=os;break}break}let h=s.interpolation!==void 0?Wb[s.interpolation]:Fs,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+Hs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=id(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof rs?td:ll;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function jb(i,e,t){let n=e.attributes,s=new Rn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),a.normalized){let h=id(oo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new R,c=new R;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=id(oo[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Un;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function c0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=nd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return rt.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),cs(i,e),jb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Yb(i,e.targets,t):i})}var ao=class i extends Te{constructor(){let e=i.SkyShader,t=new Nt({name:e.name,uniforms:On.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:nn,depthWrite:!1});super(new nt(1,1,1),t),this.isSky=!0}};ao.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new R},up:{value:new R(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var co={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Jb=new Ai(-1,1,1,-1,0,1),rd=class extends ut{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}},Qb=new rd,Gs=class{constructor(e){this._mesh=new Te(Qb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Jb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var hl=class extends kn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=On.clone(e.uniforms),this.material=new Nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Gs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ua=class extends kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ul=class extends kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var fl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new re);this._width=n.width,this._height=n.height,t=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hl(co),this.copyPass.material.blending=qt,this.clock=new io}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ua!==void 0&&(o instanceof ua?n=!0:o instanceof ul&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var dl=class extends kn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ve}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var fa={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new re},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Be},cameraProjectionMatrixInverse:{value:new Be},cameraWorldMatrix:{value:new Be},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new R(-1,-1,-1)},sceneBoxMax:{value:new R(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},da={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},pl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function h0(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=eS(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],c=2*Math.PI*a/n,l=new R(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Ds(s,e,e);return r.wrapS=$t,r.wrapT=$t,r.needsUpdate=!0,r}function eS(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var pa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:od(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new re},cameraProjectionMatrixInverse:{value:new Be},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function od(i,e,t){let n=tS(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function tS(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new R(Math.cos(r),Math.sin(r),o))}return n}var ml=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,c=Math.floor(e+a),l=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(c+l)*h,f=c-u,d=l-u,g=e-f,x=t-d,p,m;g>x?(p=1,m=0):(p=0,m=1);let v=g-p+h,_=x-m+h,y=g-1+2*h,T=x-1+2*h,S=c&255,A=l&255,C=this.perm[S+this.perm[A]]%12,b=this.perm[S+p+this.perm[A+m]]%12,M=this.perm[S+1+this.perm[A+1]]%12,P=.5-g*g-x*x;P<0?n=0:(P*=P,n=P*P*this.dot(this.grad3[C],g,x));let L=.5-v*v-_*_;L<0?s=0:(L*=L,s=L*L*this.dot(this.grad3[b],v,_));let O=.5-y*y-T*T;return O<0?r=0:(O*=O,r=O*O*this.dot(this.grad3[M],y,T)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),u=Math.floor(t+l),f=Math.floor(n+l),d=1/6,g=(h+u+f)*d,x=h-g,p=u-g,m=f-g,v=e-x,_=t-p,y=n-m,T,S,A,C,b,M;v>=_?_>=y?(T=1,S=0,A=0,C=1,b=1,M=0):v>=y?(T=1,S=0,A=0,C=1,b=0,M=1):(T=0,S=0,A=1,C=1,b=0,M=1):_<y?(T=0,S=0,A=1,C=0,b=1,M=1):v<y?(T=0,S=1,A=0,C=0,b=1,M=1):(T=0,S=1,A=0,C=1,b=1,M=0);let P=v-T+d,L=_-S+d,O=y-A+d,B=v-C+2*d,W=_-b+2*d,z=y-M+2*d,J=v-1+3*d,X=_-1+3*d,ie=y-1+3*d,pe=h&255,me=u&255,Ne=f&255,Ye=this.perm[pe+this.perm[me+this.perm[Ne]]]%12,te=this.perm[pe+T+this.perm[me+S+this.perm[Ne+A]]]%12,ue=this.perm[pe+C+this.perm[me+b+this.perm[Ne+M]]]%12,N=this.perm[pe+1+this.perm[me+1+this.perm[Ne+1]]]%12,D=.6-v*v-_*_-y*y;D<0?s=0:(D*=D,s=D*D*this.dot3(this.grad3[Ye],v,_,y));let $=.6-P*P-L*L-O*O;$<0?r=0:($*=$,r=$*$*this.dot3(this.grad3[te],P,L,O));let ge=.6-B*B-W*W-z*z;ge<0?o=0:(ge*=ge,o=ge*ge*this.dot3(this.grad3[ue],B,W,z));let _e=.6-J*J-X*X-ie*ie;return _e<0?a=0:(_e*=_e,a=_e*_e*this.dot3(this.grad3[N],J,X,ie)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,u,f,d,g,x=(e+t+n+s)*c,p=Math.floor(e+x),m=Math.floor(t+x),v=Math.floor(n+x),_=Math.floor(s+x),y=(p+m+v+_)*l,T=p-y,S=m-y,A=v-y,C=_-y,b=e-T,M=t-S,P=n-A,L=s-C,O=b>M?32:0,B=b>P?16:0,W=M>P?8:0,z=b>L?4:0,J=M>L?2:0,X=P>L?1:0,ie=O+B+W+z+J+X,pe=o[ie][0]>=3?1:0,me=o[ie][1]>=3?1:0,Ne=o[ie][2]>=3?1:0,Ye=o[ie][3]>=3?1:0,te=o[ie][0]>=2?1:0,ue=o[ie][1]>=2?1:0,N=o[ie][2]>=2?1:0,D=o[ie][3]>=2?1:0,$=o[ie][0]>=1?1:0,ge=o[ie][1]>=1?1:0,_e=o[ie][2]>=1?1:0,Ue=o[ie][3]>=1?1:0,j=b-pe+l,ee=M-me+l,F=P-Ne+l,Me=L-Ye+l,se=b-te+2*l,ne=M-ue+2*l,le=P-N+2*l,Ae=L-D+2*l,ve=b-$+3*l,I=M-ge+3*l,w=P-_e+3*l,Y=L-Ue+3*l,ae=b-1+4*l,fe=M-1+4*l,ce=P-1+4*l,Oe=L-1+4*l,be=p&255,Ee=m&255,Je=v&255,de=_&255,Le=a[be+a[Ee+a[Je+a[de]]]]%32,Xe=a[be+pe+a[Ee+me+a[Je+Ne+a[de+Ye]]]]%32,qe=a[be+te+a[Ee+ue+a[Je+N+a[de+D]]]]%32,De=a[be+$+a[Ee+ge+a[Je+_e+a[de+Ue]]]]%32,ct=a[be+1+a[Ee+1+a[Je+1+a[de+1]]]]%32,$e=.6-b*b-M*M-P*P-L*L;$e<0?h=0:($e*=$e,h=$e*$e*this.dot4(r[Le],b,M,P,L));let ft=.6-j*j-ee*ee-F*F-Me*Me;ft<0?u=0:(ft*=ft,u=ft*ft*this.dot4(r[Xe],j,ee,F,Me));let k=.6-se*se-ne*ne-le*le-Ae*Ae;k<0?f=0:(k*=k,f=k*k*this.dot4(r[qe],se,ne,le,Ae));let Se=.6-ve*ve-I*I-w*w-Y*Y;Se<0?d=0:(Se*=Se,d=Se*Se*this.dot4(r[De],ve,I,w,Y));let Q=.6-ae*ae-fe*fe-ce*ce-Oe*Oe;return Q<0?g=0:(Q*=Q,g=Q*Q*this.dot4(r[ct],ae,fe,ce,Oe)),27*(h+u+f+d+g)}};var ma=class i extends kn{constructor(e,t,n,s,r,o,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=h0(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new xn(this.width,this.height,{type:Kn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Nt({defines:Object.assign({},fa.defines),uniforms:On.clone(fa.uniforms),vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader,blending:qt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Yc,this.normalMaterial.blending=qt,this.pdMaterial=new Nt({defines:Object.assign({},pa.defines),uniforms:On.clone(pa.uniforms),vertexShader:pa.vertexShader,fragmentShader:pa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Nt({defines:Object.assign({},da.defines),uniforms:On.clone(da.uniforms),vertexShader:da.vertexShader,fragmentShader:da.fragmentShader,blending:qt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Nt({uniforms:On.clone(co.uniforms),vertexShader:co.vertexShader,fragmentShader:co.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:tl,blendDst:so,blendEquation:Wn,blendSrcAlpha:el,blendDstAlpha:so,blendEquationAlpha:Wn}),this.blendMaterial=new Nt({uniforms:On.clone(pl.uniforms),vertexShader:pl.vertexShader,fragmentShader:pl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Wu,blendSrc:tl,blendDst:so,blendEquation:Wn,blendSrcAlpha:el,blendDstAlpha:so,blendEquationAlpha:Wn}),this.fsQuad=new Gs(null),this.originalClearColor=new Ve,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Zr,this.depthTexture.format=Ps,this.depthTexture.type=Cs,this.normalRenderTarget=new xn(this.width,this.height,{minFilter:Bt,magFilter:Bt,type:Kn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=od(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=qt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=qt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=qt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=qt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=qt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,s,r){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,n,s,r){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){let s=t.get(n);n.visible=s}),t.clear()}generateNoise(e=64){let t=new ml,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let c=o,l=a;s[(o*e+a)*4]=(t.noise(c,l)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let r=new Ds(s,e,e,gn,ui);return r.wrapS=$t,r.wrapT=$t,r.needsUpdate=!0,r}};ma.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var u0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var gl=class extends kn{constructor(){super();let e=u0;this.uniforms=On.clone(e.uniforms),this.material=new Xc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Gs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rt.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Yu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$u?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function hn(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function kt(i){let e=document.createElement("canvas");return e.width=e.height=i,e}function Mn(i,e,t=!0){let n=new fi(i);return n.wrapS=n.wrapT=$t,n.repeat.set(1/e,1/e),n.anisotropy=8,t&&(n.colorSpace=_t),n.userData.metres=e,n}function zn(i,e,t,n,s=.06){let r=hn(n);for(let o=0;o<t;o++){let a=Math.floor(r()*255);i.fillStyle=`rgba(${a},${a},${a},${s*r()})`;let c=1+r()*3;i.fillRect(r()*e,r()*e,c,c)}}function pi(i,e,t,n=.2,s=2.4){let o=kt(1024),a=o.getContext("2d"),c=hn(t),l=Math.round(1024*n/s);for(let h=0;h<1024;h+=l){let u=-Math.floor(c()*1024);for(;u<1024;){let f=Math.round(1024*(.9+c()*1.1)/s),d=c()*.16-.08;a.fillStyle=xi(i,d),a.fillRect(h,u,l,f);for(let g=0;g<18;g++){a.strokeStyle=`rgba(${e},${.05+c()*.12})`,a.lineWidth=.6+c()*1.6,a.beginPath();let x=h+c()*l;a.moveTo(x,u),a.bezierCurveTo(x+(c()-.5)*8,u+f*.3,x+(c()-.5)*8,u+f*.6,x+(c()-.5)*6,u+f),a.stroke()}a.fillStyle="rgba(0,0,0,0.35)",a.fillRect(h,u,l,1.5),a.fillRect(h,u,1.2,f),u+=f}}return zn(a,1024,6e3,t+1,.05),Mn(o,s)}function xi(i,e){let t=new Ve(i),n={};return t.getHSL(n),t.setHSL(n.h,n.s,Math.min(1,Math.max(0,n.l+e))),"#"+t.getHexString()}function gi(i,e,t,n,s=0,r="#00000030",o=2){let c=kt(1024),l=c.getContext("2d"),h=hn(n),u=Math.max(1,Math.round(t/e)),f=1024/u;for(let d=0;d<u;d++)for(let g=0;g<u;g++)l.fillStyle=xi(i,h()*.06-.03),l.fillRect(d*f,g*f,f,f);zn(l,1024,3e4,n,.05);for(let d=0;d<s;d++){l.strokeStyle=`rgba(120,100,80,${.05+h()*.12})`,l.lineWidth=.5+h()*2,l.beginPath();let g=h()*1024,x=h()*1024;l.moveTo(g,x);for(let p=0;p<6;p++)g+=(h()-.3)*90,x+=(h()-.5)*30,l.lineTo(g,x);l.stroke()}l.fillStyle=r;for(let d=0;d<=u;d++)l.fillRect(d*f-o/2,0,o,1024),l.fillRect(0,d*f-o/2,1024,o);return Mn(c,t)}function mi(i,e,t,n=25e3,s=.045){let o=kt(512),a=o.getContext("2d");return a.fillStyle=i,a.fillRect(0,0,512,512),zn(a,512,n,t,s),Mn(o,e)}function nS(){let e=kt(1024),t=e.getContext("2d"),n=hn(7);t.fillStyle="#66763f",t.fillRect(0,0,1024,1024);for(let s=0;s<9e4;s++){let r=66+n()*26,o=24+n()*18,a=22+n()*20;t.strokeStyle=`hsla(${r},${o}%,${a}%,0.6)`,t.lineWidth=1;let c=n()*1024,l=n()*1024;t.beginPath(),t.moveTo(c,l),t.lineTo(c+(n()-.5)*3,l-3-n()*5),t.stroke()}return Mn(e,4)}function f0(i,e,t,n,s){let o=kt(1024),a=o.getContext("2d"),c=hn(s),l=1024*e/n,h=1024*t/n;for(let u=0,f=0;u<1024;u+=h,f++)for(let d=-(f%2*l/2);d<1024;d+=l)a.fillStyle=xi(i,c()*.07-.035),a.fillRect(d,u,l,h),a.fillStyle="rgba(0,0,0,0.18)",a.fillRect(d,u,l,2),a.fillRect(d,u,2,h);return zn(a,1024,3e4,s,.05),Mn(o,n)}function d0(){let e=kt(512),t=e.getContext("2d"),n=hn(11);t.fillStyle="#2b2118",t.fillRect(0,0,512,512);let s=16,r=512/s;for(let o=0;o<s;o++)t.fillStyle=xi("#9a6a43",n()*.1-.05),t.fillRect(o*r+3,0,r*.62,512);return zn(t,512,8e3,3,.06),Mn(e,1.6)}function Vs(i,e){let n=kt(256),s=n.getContext("2d"),r=hn(e);s.fillStyle=i,s.fillRect(0,0,256,256);for(let o=0;o<9e3;o++)s.fillStyle=`rgba(${r()>.5?"255,255,255":"0,0,0"},${r()*.08})`,s.beginPath(),s.arc(r()*256,r()*256,1+r()*1.6,0,7),s.fill();return Mn(n,.25)}function ad(i,e,t){let s=kt(512),r=s.getContext("2d"),o=hn(t);r.fillStyle=i,r.fillRect(0,0,512,512),r.strokeStyle=e,r.lineWidth=10,r.strokeRect(24,24,464,464),r.lineWidth=3,r.strokeRect(44,44,424,424),zn(r,512,4e4,t,.06);let a=Mn(s,1);return a.repeat.set(1,1),a}function iS(){let e=kt(512),t=e.getContext("2d"),n=hn(101);t.fillStyle="#f2efe9",t.fillRect(0,0,512,512),t.strokeStyle="#141312",t.lineCap="round";for(let r=0;r<4;r++)t.lineWidth=10+n()*30,t.beginPath(),t.moveTo(120+n()*200,150+n()*200),t.lineTo(150+n()*220,200+n()*160),t.stroke();t.fillStyle="rgba(190,160,110,0.6)",t.fillRect(170,260,160,70),zn(t,512,15e3,102,.05);let s=new fi(e);return s.colorSpace=_t,s}function sS(){let e=kt(512),t=e.getContext("2d"),n=hn(5);t.fillStyle="#2f8fa3",t.fillRect(0,0,512,512);for(let s=0;s<400;s++){t.strokeStyle=`rgba(255,255,255,${n()*.12})`,t.lineWidth=1+n()*2,t.beginPath();let r=n()*512,o=n()*512;t.ellipse(r,o,10+n()*30,3+n()*6,0,0,Math.PI*2),t.stroke()}return Mn(e,2)}function p0(i){let t=kt(512),n=t.getContext("2d"),s=hn(i),r=[["#e9e1d3","#b08a5a","#5b6b4f","#2c2a28","#c9b18b"],["#efe8dc","#8c9a7c","#c2a27c","#3b3631","#d8cbb5"]][i%2];n.fillStyle=r[0],n.fillRect(0,0,512,512);for(let a=0;a<7;a++)n.fillStyle=r[1+Math.floor(s()*4)],n.globalAlpha=.55+s()*.4,n.beginPath(),n.ellipse(s()*512,s()*512,40+s()*160,30+s()*120,s()*3,0,7),n.fill();n.globalAlpha=1,zn(n,512,2e4,i,.05);let o=new fi(t);return o.colorSpace=_t,o}function rS(){let e=kt(256),t=e.getContext("2d");t.fillStyle="#e9e4da",t.fillRect(0,0,256,256),t.fillStyle="#3b3733";let n=16;for(let s=0;s<256;s+=n)for(let r=0;r<256;r+=n)(r+s)/n%2===0&&(t.beginPath(),t.moveTo(r,s),t.lineTo(r+n,s),t.lineTo(r+n,s+n*.5),t.lineTo(r+n*1.5,s+n),t.lineTo(r+n*.5,s+n),t.lineTo(r,s+n*.5),t.closePath(),t.fill());return Mn(e,.12)}function oS(){let e=kt(1024),t=e.getContext("2d"),n=hn(77);t.fillStyle="#f1ede6",t.fillRect(0,0,1024,1024);for(let s=0;s<26;s++){t.strokeStyle=`rgba(110,100,90,${.12+n()*.25})`,t.lineWidth=.6+n()*1.8,t.beginPath();let r=n()*1024,o=n()*1024;t.moveTo(r,o);for(let a=0;a<9;a++)r+=(n()-.45)*140,o+=(n()-.5)*120,t.lineTo(r,o);t.stroke()}return zn(t,1024,2e4,78,.03),Mn(e,3)}function ga(i,e,t,n,s,r="rgba(0,0,0,0.22)"){let a=kt(1024),c=a.getContext("2d"),l=hn(s),h=1024*e/n,u=1024*t/n;for(let f=0;f<1024;f+=u)for(let d=0;d<1024;d+=h)c.fillStyle=xi(i,l()*.04-.02),c.fillRect(d,f,h,u);zn(c,1024,3e4,s,.04),c.fillStyle=r;for(let f=0;f<=1024;f+=h)c.fillRect(f-1,0,2.5,1024);for(let f=0;f<=1024;f+=u)c.fillRect(0,f-1,1024,2.5);return Mn(a,n)}function aS(){let e=kt(1024),t=e.getContext("2d"),n=hn(91);t.fillStyle="#5a4331",t.fillRect(0,0,1024,1024);let s=24,r=1024/s;for(let o=0;o<s;o++){t.fillStyle=xi("#9b7656",n()*.08-.04),t.fillRect(o*r+4,0,r-8,1024);for(let a=0;a<6;a++)t.fillStyle=`rgba(60,35,20,${n()*.12})`,t.fillRect(o*r+4+n()*(r-10),0,1.5,1024)}return Mn(e,2.4)}function cS(){let e=kt(256),t=e.getContext("2d"),n=hn(93);t.fillStyle="#7b6650",t.fillRect(0,0,256,256);for(let s=0;s<256;s+=8+n()*6)t.fillStyle=`rgba(40,30,20,${.25+n()*.25})`,t.fillRect(0,s,256,2+n()*2);return zn(t,256,8e3,94,.12),Mn(e,1.2)}var xa={maps:!0,size:512};function lS(i,e){let t=kt(e),n=t.getContext("2d");n.drawImage(i.image,0,0,e,e);let s=n.getImageData(0,0,e,e).data,r=new Float32Array(e*e);for(let o=0;o<e*e;o++)r[o]=(s[o*4]*.3+s[o*4+1]*.59+s[o*4+2]*.11)/255;return r}function m0(i,e,t){let n=new fi(e);return n.wrapS=i.wrapS,n.wrapT=i.wrapT,n.repeat.copy(i.repeat),n.anisotropy=4,t&&(n.colorSpace=_t),n}function x0(i,e=2,t=0){if(!xa.maps||!i.map||!i.map.image)return i;let n=xa.size,s=lS(i.map,n),r=kt(n),o=r.getContext("2d"),a=o.createImageData(n,n),c=a.data;for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=s[l*n+(h+n-1)%n],f=s[l*n+(h+1)%n],d=s[(l+n-1)%n*n+h],g=s[(l+1)%n*n+h],x=(u-f)*e,p=(d-g)*e,m=1,v=1/Math.hypot(x,p,m),_=(l*n+h)*4;c[_]=(x*v*.5+.5)*255,c[_+1]=(-p*v*.5+.5)*255,c[_+2]=m*v*255,c[_+3]=255}if(o.putImageData(a,0,0),i.normalMap=m0(i.map,r,!1),i.normalScale=new re(1,1),t){let l=kt(n),h=l.getContext("2d"),u=h.createImageData(n,n),f=u.data;for(let d=0;d<n*n;d++){let g=Math.max(0,Math.min(255,(i.roughness+(.5-s[d])*t)*255));f[d*4]=0,f[d*4+1]=g,f[d*4+2]=0,f[d*4+3]=255}h.putImageData(u,0,0),i.roughnessMap=m0(i.map,l,!1),i.roughness=1}return i.needsUpdate=!0,i}function g0(i,e,t,n,s,r=900){let a=kt(1024),c=a.getContext("2d"),l=hn(s),h=1024*e/n,u=1024*t/n;for(let f=0,d=0;f<1024;f+=u,d++)for(let g=-(d%2*h/2);g<1024;g+=h)c.fillStyle=xi(i,l()*.05-.025),c.fillRect(g,f,h,u);for(let f=0;f<160;f++){c.strokeStyle=`rgba(${l()>.5?"255,250,240":"110,92,70"},${.015+l()*.03})`,c.lineWidth=1+l()*5;let d=l()*1024;c.beginPath(),c.moveTo(0,d),c.bezierCurveTo(1024*.3,d+(l()-.5)*26,1024*.6,d+(l()-.5)*26,1024,d+(l()-.5)*18),c.stroke()}for(let f=0;f<r;f++)c.fillStyle=`rgba(70,58,46,${.08+l()*.2})`,c.beginPath(),c.ellipse(l()*1024,l()*1024,1+l()*4,.6+l()*1.4,0,0,7),c.fill();zn(c,1024,3e4,s,.035),c.fillStyle="rgba(40,32,24,0.5)";for(let f=0,d=0;f<=1024;f+=u,d++){c.fillRect(0,f-1,1024,2);for(let g=-(d%2*h/2);g<=1024;g+=h)c.fillRect(g-1,f,2,u)}return Mn(a,n)}function hS(i,e,t,n){let r=kt(1024),o=r.getContext("2d"),a=hn(n),c=1024/t;for(let l=0;l<t;l++){let h=o.createLinearGradient(l*c,0,(l+1)*c,0),u=xi(i,a()*.05-.025);h.addColorStop(0,xi(u,-.1)),h.addColorStop(.18,xi(u,.03)),h.addColorStop(.75,u),h.addColorStop(1,xi(u,-.12)),o.fillStyle=h,o.fillRect(l*c,0,c+1,1024)}for(let l=0;l<500;l++)o.fillStyle=`rgba(50,32,18,${a()*.07})`,o.fillRect(a()*1024,0,1+a()*2,1024);return zn(o,1024,12e3,n,.03),Mn(r,e)}var ld={oak:{name:"Natural oak",make:()=>pi("#b08a62","70,45,25",1)},walnut:{name:"Walnut",make:()=>pi("#6e4b33","30,18,10",2)},travertine:{name:"Travertine",make:()=>gi("#d9cbb5",.9,3.6,3,70,"#00000022",2)},limestone:{name:"Limestone",make:()=>gi("#cfc7b8",1.2,4.8,4,10,"#00000026",2)},marble:{name:"Warm marble",make:()=>gi("#ece6dc",1.2,4.8,9,140,"#00000018",1.5)},porcelain:{name:"Stone porcelain",make:()=>gi("#bdb6ab",.6,2.4,5,0,"#00000030",2)},concrete:{name:"Micro-cement",make:()=>mi("#b7b1a8",2.5,6,4e4,.06)},carpet:{name:"Wool carpet",make:()=>mi("#cfc4b2",.6,8,6e4,.09)},rubber:{name:"Gym rubber",make:()=>mi("#5b5d5f",1,9,5e4,.12)},sauna:{name:"Sauna cedar",make:()=>pi("#b57a49","80,40,20",12,.1,1.2)}},cd={};function ls(i){if(!cd[i]){let e=ld[i];cd[i]=x0(new ln({map:e.make(),roughness:i==="marble"?.25:i==="porcelain"?.45:i==="carpet"?.95:.6,metalness:0,envMapIntensity:.8,name:"floor_"+i}),i==="oak"||i==="walnut"||i==="sauna"?1.2:2.2,i==="carpet"||i==="rubber"?0:.25)}return cd[i]}function y0(){let i={},e=t=>new ln(t);i.wallInt=e({map:mi("#ffffff",2,21,2e4,.025),color:"#eee8dd",roughness:.92,name:"wall_interior"}),i.wallExt=e({map:mi("#ffffff",2,22,3e4,.04),color:"#e7e1d6",roughness:.95,name:"facade_render"}),i.stoneExt=e({map:gi("#a9a59e",.6,2.4,23,8,"#00000033",2),roughness:.85,name:"facade_limestone"}),i.ceiling=e({color:"#f4f1ec",roughness:.95,name:"ceiling"}),i.slabEdge=e({color:"#1d1d1f",roughness:.5,metalness:.6,name:"metal_fascia"}),i.slab=e({color:"#d9d4cc",roughness:.9,name:"slab"}),i.roof=e({map:gi("#bdb7ad",.5,2,25,0,"#00000025",2),roughness:.9,name:"roof_pavers"}),i.glass=new rn({color:"#8f7a61",metalness:.1,roughness:.04,transparent:!0,opacity:.32,envMapIntensity:1.4,depthWrite:!1,name:"bronze_glass"}),i.glassClear=new rn({color:"#dfe9ea",roughness:.03,transparent:!0,opacity:.18,envMapIntensity:1.2,depthWrite:!1,name:"clear_glass"}),i.frame=e({color:"#1f1e1c",roughness:.45,metalness:.7,name:"black_metal"}),i.door=e({map:pi("#8a6446","40,25,15",31,.12,1.2),roughness:.55,name:"door_walnut"}),i.doorMain=e({map:pi("#5d4130","25,15,8",32,.08,1),roughness:.45,name:"entrance_door"}),i.handle=e({color:"#8c7350",roughness:.3,metalness:1,name:"bronze"}),i.treadWood=e({map:pi("#9c7550","60,38,20",33,.3,1.2),roughness:.5,name:"stair_oak"}),i.stairBody=e({color:"#e9e4db",roughness:.9,name:"stair_plaster"}),i.post=e({map:pi("#a57b52","70,40,20",34,.05,.6),roughness:.5,name:"timber_post"}),i.grass=e({map:nS(),roughness:1,name:"lawn"}),i.paving=e({map:f0("#d3c8b4",.9,.6,3.6,41),roughness:.85,name:"paving"}),i.drive=e({map:f0("#8f8a83",.3,.15,1.8,42),roughness:.9,name:"driveway"}),i.sand=e({map:mi("#d8c4a0",3,43,5e4,.08),roughness:1,name:"sand"}),i.gravel=e({map:mi("#b9b0a2",1,44,9e4,.18),roughness:1,name:"gravel"}),i.soil=e({map:mi("#5a4632",1,45,6e4,.12),roughness:1,name:"soil"}),i.coping=e({map:gi("#e3dccf",.6,2.4,46,0,"#00000020",2),roughness:.7,name:"coping_stone"}),i.water=new rn({map:sS(),color:"#7fc4cf",roughness:.05,metalness:.1,transparent:!0,opacity:.85,envMapIntensity:1.5,name:"water"}),i.poolTile=e({map:gi("#6fb6c4",.1,.8,47,0,"#ffffff40",2),roughness:.3,name:"pool_tile"}),i.boundary=e({map:mi("#ffffff",2,48,3e4,.05),color:"#d9d1c3",roughness:.95,name:"boundary_wall"}),i.battens=e({map:d0(),roughness:.7,name:"timber_battens"}),i.leaf=e({color:"#5d7046",roughness:.8,name:"foliage"}),i.leaf2=e({color:"#7d8a5a",roughness:.8,name:"foliage_olive"}),i.trunk=e({color:"#6b5744",roughness:.95,name:"trunk"}),i.emissiveLight=e({color:"#fff3dc",emissive:"#ffe2b0",emissiveIntensity:0,roughness:.5,name:"light_fixture"}),i.fabCream=e({map:Vs("#e8e0d2",51),roughness:.95,name:"boucle_cream"}),i.fabOat=e({map:Vs("#d3c5ad",52),roughness:.95,name:"linen_oatmeal"}),i.fabTaupe=e({map:Vs("#a6988a",53),roughness:.95,name:"fabric_taupe"}),i.fabOlive=e({map:Vs("#7e7f5b",54),roughness:.95,name:"velvet_olive"}),i.fabSage=e({map:Vs("#a5ae94",55),roughness:.95,name:"fabric_sage"}),i.leather=e({color:"#9a6a43",roughness:.55,name:"leather_camel"}),i.linen=e({map:Vs("#f3efe8",56),roughness:.95,name:"bed_linen"}),i.oak=e({map:pi("#b99268","80,50,28",57,.15,1.2),roughness:.55,name:"oak"}),i.walnut=e({map:pi("#6a4a35","30,18,10",58,.15,1.2),roughness:.5,name:"walnut"}),i.travertine=e({map:gi("#d8cab3",2,2,59,50,"#00000000",0),roughness:.6,name:"travertine"}),i.marble=e({map:gi("#efe9e0",2,2,60,120,"#00000000",0),roughness:.25,name:"marble"}),i.bronze=e({color:"#8a6d48",roughness:.32,metalness:1,name:"brushed_bronze"}),i.chrome=e({color:"#d9d9d9",roughness:.12,metalness:1,name:"chrome"}),i.black=e({color:"#1c1b1a",roughness:.5,metalness:.3,name:"matt_black"}),i.ceramic=e({color:"#f7f6f2",roughness:.15,name:"ceramic"}),i.lacquer=e({color:"#e5ddd0",roughness:.35,name:"lacquer_greige"}),i.charcoal=e({color:"#3a3836",roughness:.7,name:"charcoal"}),i.steel=e({color:"#a7a9ab",roughness:.3,metalness:.9,name:"steel"}),i.screen=e({color:"#0d0e10",roughness:.2,metalness:.4,name:"screen"}),i.rubberBlack=e({color:"#222324",roughness:.8,name:"rubber"}),i.cedar=e({map:pi("#b57a49","80,40,20",61,.1,1),roughness:.7,name:"cedar"}),i.pot=e({color:"#b9ad9c",roughness:.85,name:"stone_pot"}),i.rugA=e({map:ad("#d9cfbf","#a89276",71),roughness:1,name:"rug_wool"}),i.rugB=e({map:ad("#b9b39f","#7f7a5e",72),roughness:1,name:"rug_sage"}),i.rugMajlis=e({map:ad("#c9b79a","#8a5a3a",73),roughness:1,name:"rug_majlis"}),i.art1=e({map:p0(1),roughness:.8,name:"art_1"}),i.art2=e({map:p0(2),roughness:.8,name:"art_2"}),i.mirror=e({color:"#8f9697",roughness:.16,metalness:1,envMapIntensity:.55,name:"mirror"}),i.glassFrost=new ln({color:"#e6ecec",roughness:.85,metalness:0,transparent:!0,opacity:.9,envMapIntensity:.4,name:"frosted_glass"}),i.carBody=e({color:"#2f3336",roughness:.25,metalness:.6,name:"car_paint"}),i.carBody2=e({color:"#e8e6e1",roughness:.25,metalness:.5,name:"car_paint_white"}),i.tyre=e({color:"#151515",roughness:.9,name:"tyre"}),i.lampShade=e({color:"#f1e8d8",emissive:"#ffd8a0",emissiveIntensity:0,roughness:.9,side:Ct,name:"lamp_shade"}),i.poche=new sn({color:"#3b3732",name:"section_poche"}),i.facBeige=e({map:ga("#cbbfac",1.2,.6,3.6,81),roughness:.9,name:"beige_stone_paint"}),i.facBeigeFF=e({map:ga("#bcae9b",1.5,1.2,4.5,82),roughness:.85,name:"beige_stone_paint_FF"}),i.facWhite=e({map:ga("#ece8e0",1.2,3,3.6,83,"rgba(0,0,0,0.10)"),roughness:.8,name:"offwhite_epoxy"}),i.facWood=e({map:aS(),roughness:.6,metalness:.15,name:"wood_finish_alu_cladding"}),i.facBlack=e({color:"#1b1a19",roughness:.45,metalness:.2,name:"black_epoxy"}),i.granite=e({map:gi("#77736d",.6,2.4,84,0,"#00000040",2),roughness:.5,name:"granite_steps"}),i.castAlu=e({map:d0(),color:"#c7a77d",roughness:.35,metalness:.8,name:"cast_aluminium_door"}),i.palmTrunk=e({map:cS(),roughness:1,name:"palm_trunk"}),i.palmSkirt=e({color:"#6e5a40",roughness:1,side:Ct,name:"palm_skirt"}),i.palmPetiole=e({color:"#7c8a4a",roughness:.8,name:"palm_petiole"}),i.palmLeaf=e({color:"#5f7d3c",roughness:.7,side:Ct,name:"palm_frond"}),i.camelVelvet=e({map:Vs("#b5793c",95),roughness:.75,side:Ct,name:"camel_velvet"}),i.houndstooth=e({map:rS(),roughness:.9,name:"houndstooth"}),i.gold=e({color:"#b89a6a",roughness:.25,metalness:1,name:"champagne_brass"}),i.smokedGlass=new rn({color:"#2a2522",roughness:.05,metalness:.3,transparent:!0,opacity:.85,envMapIntensity:1.5,name:"smoked_glass"}),i.goldFlat=e({color:"#b89a6a",roughness:.25,metalness:1,flatShading:!0,name:"champagne_brass_faceted"}),i.houndstoothIn=i.houndstooth.clone(),i.houndstoothIn.side=nn,i.marbleSlab=e({map:oS(),roughness:.18,name:"white_marble_slab"}),i.panelGreige=e({color:"#ddd6cc",roughness:.85,name:"panel_greige"}),i.moulding=e({color:"#e6e0d7",roughness:.6,name:"moulding"}),i.brassLight=e({color:"#c9a978",emissive:"#ffd49a",emissiveIntensity:.6,roughness:.3,metalness:.8,name:"brass_light_strip"}),i.curtain=e({map:Vs("#e6ddcf",96),roughness:.95,side:Ct,name:"linen_curtain"}),i.artBW=e({map:iS(),roughness:.8,name:"art_monochrome"}),i.inlayBlack=e({color:"#1e1c1a",roughness:.3,name:"inlay_black"}),i.facBeige.map=g0("#bfb09a",1.6,.8,4.8,201,700),i.facBeige.roughness=.82,i.facBeige.name="facade_travertine",i.facBeigeFF.map=ga("#b3a793",1.6,3.2,6.4,202,"rgba(30,25,20,0.3)"),i.facBeigeFF.roughness=.7,i.facBeigeFF.name="facade_taupe_panel",i.facStone=i.facBeige,i.facTaupe=i.facBeigeFF,i.facWhite.map=ga("#ece8e1",2.6,3,5.2,203,"rgba(0,0,0,0.07)"),i.facWhite.roughness=.75,i.facWhiteDS=i.facWhite.clone(),i.facWhiteDS.side=Ct,i.facWood.map=hS("#a8927a",1.6,26,204),i.facWood.roughness=.55,i.facWood.metalness=.25,i.facBlack.color.set("#19191a"),i.facBlack.roughness=.55,i.facBlack.metalness=.55,i.terraceStone=e({map:g0("#d2c6b2",1.2,.6,3.6,205,400),roughness:.7,name:"terrace_travertine"}),i.asphalt=e({map:mi("#3d3d3f",2,206,9e4,.2),roughness:.95,name:"asphalt"}),i.kerb=e({map:mi("#b9b5ad",1,207,3e4,.08),roughness:.9,name:"kerb"}),i.extLight=e({color:"#fff1d6",emissive:"#ffd9a0",emissiveIntensity:0,roughness:.4,name:"exterior_lamp"}),i.glass.color.set("#6f6456"),i.glass.opacity=.38,i.glass.roughness=.03,i.glass.metalness=0,i.glass.envMapIntensity=2.2,i.glass.reflectivity=.9,i.glass.side=Ct,i.glassClear.envMapIntensity=1.8,i.glassClear.opacity=.16,i.frame.color.set("#161616"),i.frame.roughness=.5,i.frame.metalness=.6;for(let[t,n,s]of[["facBeige",2.5,.2],["facBeigeFF",1.2,.12],["facWhite",1,0],["facWood",3,.2],["terraceStone",2.5,.2],["paving",2.2,.15],["drive",2.5,.1],["grass",3,0],["sand",2,0],["asphalt",2.5,.15],["coping",1.6,.15],["granite",1.6,.2],["wallInt",.5,0],["fabCream",2.2,0],["fabOat",2,0],["fabTaupe",2,0],["fabOlive",2,0],["fabSage",2,0],["linen",1.6,0],["oak",1.2,.15],["walnut",1.2,.15],["door",1.2,.1],["treadWood",1.2,.15],["travertine",2,.2],["marble",.8,.1],["marbleSlab",.8,.12],["roof",2,0],["camelVelvet",2,0],["houndstooth",1.2,0],["curtain",2.5,0],["rugA",3,0],["rugB",3,0],["rugMajlis",3,0],["cedar",1.5,.1],["poolTile",1.5,.1],["castAlu",3,.2],["post",1.2,.1]])i[t]&&x0(i[t],n,s);return i.doorFrame=e({color:"#4a3526",roughness:.5,name:"door_frame_walnut"}),i.ceiling.color.set("#f7f4ef"),i.ceiling.envMapIntensity=.35,i.wallInt.envMapIntensity=.75,i.doorMain.map=pi("#9c7f62","60,40,25",32,.3,2.4),i.doorMain.roughness=.5,i.screen.metalness=0,i.screen.roughness=.3,i.screen.envMapIntensity=.3,i.measure=new qn({color:"#ff5a1f",depthTest:!1}),i}var _0=[["Warm white","#eee8dd"],["Chalk","#f3f0ea"],["Greige","#d9cfc2"],["Sand","#e0d2bb"],["Sage","#c3c8b4"],["Clay","#d5b9a2"],["Stone grey","#c9c5bd"],["Olive","#a3a383"],["Charcoal","#4a4846"]];var ya=new R;function Jn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ya.copy(e),ya[n]=0,ya.normalize();let l=.5*o/(o+a),h=1-ya.angleTo(i)/c;return Math.sign(ya[t])===1?h*l:a/(o+a)+l+l*(1-h)}var xl=class extends nt{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new R,c=new R,l=new R(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new R,x=.5/s;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[p+0]=l.x*Math.sign(a.x)+c.x*r,h[p+1]=l.y*Math.sign(a.y)+c.y*r,h[p+2]=l.z*Math.sign(a.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/d)){case 0:g.set(1,0,0),f[m+0]=Jn(g,c,"z","y",r,n),f[m+1]=1-Jn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[m+0]=1-Jn(g,c,"z","y",r,n),f[m+1]=1-Jn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[m+0]=1-Jn(g,c,"x","z",r,e),f[m+1]=Jn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[m+0]=1-Jn(g,c,"x","z",r,e),f[m+1]=1-Jn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[m+0]=1-Jn(g,c,"x","y",r,e),f[m+1]=1-Jn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[m+0]=Jn(g,c,"x","y",r,e),f[m+1]=1-Jn(g,c,"y","x",r,t);break}}};function hs(i){let e=(i*9301+49297)%233280;return()=>(e=(e*9301+49297)%233280)/233280}function _l(i){let e=document.createElement("canvas");return e.width=e.height=i,e}function vl(i){let e=new fi(i);return e.colorSpace=_t,e.anisotropy=4,e}function v0(i){let t=_l(512),n=t.getContext("2d"),s=hs(i?5:3),r=512/2,o=512*.96,a=512*.9,c=46;for(let l=0;l<c;l++){let h=-Math.PI/2+(l/(c-1)-.5)*Math.PI*1.12+(s()-.5)*.02,u=a*(.82+.18*Math.cos((l/(c-1)-.5)*2.2))*(.93+s()*.1),f=.036,d=i?34+s()*8:78+s()*22,g=i?30+s()*10:34+s()*14,x=i?38+s()*14:24+s()*16,p=n.createLinearGradient(r,o,r+Math.cos(h)*u,o+Math.sin(h)*u);p.addColorStop(0,`hsl(${d},${g}%,${x+6}%)`),p.addColorStop(1,`hsl(${d-6},${g-6}%,${x+(i?4:12)}%)`),n.fillStyle=p,n.beginPath(),n.moveTo(r,o),n.lineTo(r+Math.cos(h-f)*u*.66,o+Math.sin(h-f)*u*.66),n.lineTo(r+Math.cos(h+(s()-.5)*.04)*u,o+Math.sin(h+(s()-.5)*.04)*u),n.lineTo(r+Math.cos(h+f)*u*.66,o+Math.sin(h+f)*u*.66),n.closePath(),n.fill(),n.strokeStyle=i?"rgba(60,40,20,.35)":"rgba(20,40,10,.35)",n.lineWidth=1,n.beginPath(),n.moveTo(r,o),n.lineTo(r+Math.cos(h)*u*.97,o+Math.sin(h)*u*.97),n.stroke()}return vl(t)}function M0(i=95){let t=_l(256),n=t.getContext("2d"),s=hs(11+i);for(let r=0;r<150;r++){let o=256*(.12+s()*.76),a=256*(.12+s()*.76);Math.hypot(o-256/2,a-256/2)>256*.44||(n.save(),n.translate(o,a),n.rotate(s()*6.28),n.fillStyle=`hsl(${i+s()*22-8},${28+s()*16}%,${20+s()*24}%)`,n.beginPath(),n.ellipse(0,0,5+s()*5,13+s()*9,0,0,6.3),n.fill(),n.restore())}return vl(t)}function uS(){let e=_l(256),t=e.getContext("2d"),n=hs(21);for(let s=0;s<90;s++){let r=128+(n()-.5)*26,o=(n()-.5)*256*.95,a=256*(.55+n()*.42);t.strokeStyle=`hsl(${62+n()*30},${26+n()*18}%,${30+n()*26}%)`,t.lineWidth=1+n()*1.6,t.beginPath(),t.moveTo(r,256),t.quadraticCurveTo(r+o*.2,256-a*.6,r+o*.55,256-a),t.stroke(),n()>.72&&(t.strokeStyle="rgba(214,196,160,.9)",t.lineWidth=3,t.beginPath(),t.moveTo(r+o*.45,256-a*.9),t.lineTo(r+o*.55,256-a),t.stroke())}return vl(e)}function b0(i){let t=_l(256),n=t.getContext("2d"),s=hs(31);if(n.fillStyle=i?"#7d6d5b":"#6a5a4a",n.fillRect(0,0,256,256),i)for(let o=0;o<256;o+=9+s()*5)n.fillStyle=`rgba(45,36,28,${.25+s()*.3})`,n.fillRect(0,o,256,2+s()*2),n.fillStyle=`rgba(170,150,125,${.12+s()*.12})`,n.fillRect(0,o+3,256,2);for(let o=0;o<2600;o++)n.fillStyle=`rgba(${s()>.5?"30,22,15":"190,170,140"},${s()*.16})`,n.fillRect(s()*256,s()*256,1+s()*2,3+s()*10);let r=vl(t);return r.wrapS=r.wrapT=$t,r}var yl=null;function _a(){if(yl)return yl;let i=(n,s={})=>new ln({map:n,alphaTest:.42,side:Ct,roughness:.78,metalness:0,envMapIntensity:.55,...s}),e=b0(!0);e.repeat.set(2,9);let t=b0(!1);return t.repeat.set(1,4),yl={fan:i(v0(!1),{name:"washingtonia_frond"}),fanDead:i(v0(!0),{name:"washingtonia_dead_frond",roughness:.95}),petiole:new ln({color:"#8b8a55",roughness:.7,name:"palm_petiole"}),trunk:new ln({map:e,bumpMap:e,bumpScale:2.5,roughness:1,name:"palm_trunk"}),bark:new ln({map:t,bumpMap:t,bumpScale:2,roughness:1,name:"tree_bark"}),leaf:i(M0(92),{name:"foliage"}),leafOlive:i(M0(74),{name:"foliage_olive"}),grass:i(uS(),{name:"ornamental_grass",alphaTest:.3}),pot:new ln({color:"#b5aa9a",roughness:.9,name:"planter_stone"}),soil:new ln({color:"#4b3b2c",roughness:1,name:"soil"})},yl}function yi(i,e,t,n=!0){let s=new Te(e,t);return s.castShadow=n,s.receiveShadow=!0,i.add(s),s}function S0(i,e,t=.25,n=.12){let s=new _n(i,e,4,4);s.translate(0,e/2,0);let r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)/(i/2),c=r.getY(o)/e;r.setZ(o,-t*e*c*c+n*i*(Math.abs(a)-.5))}return s.computeVertexNormals(),s}function w0(i={}){let e=_a(),t=new lt,n=hs(i.seed||1),s=i.h||9,r=(n()-.5)*.5,o=.3,a=.17,c=[];for(let m=0;m<=10;m++){let v=m/10;c.push(new R(r*v*v*1.2,s*v,r*.4*Math.sin(v*2)))}let l=new ns(c),h=new is(l,24,1,12,!1),u=h.attributes.position,f=new R,d=new R;for(let m=0;m<u.count;m++){f.fromBufferAttribute(u,m);let v=Math.min(1,Math.max(0,f.y/s));l.getPoint(v,d);let _=a+(o-a)*Math.pow(1-v,1.6)+(v<.06?(.06-v)*1.6:0);f.sub(d).multiplyScalar(_).add(d),u.setXYZ(m,f.x,f.y,f.z)}h.computeVertexNormals(),yi(t,h,e.trunk);let g=l.getPoint(1),x=(m,v,_,y,T,S)=>{let A=new lt;A.position.copy(g),A.rotation.order="YXZ",A.rotation.y=_,A.rotation.x=y,yi(A,new Ut(.012,.03,m,5).translate(0,m/2,0),e.petiole,!1);let C=yi(A,S0(v,v,.3+y*.16,.14),T);C.position.y=m*.94,C.rotation.z=S,t.add(A)},p=i.fronds||38;for(let m=0;m<p;m++){let v=(m+.5)/p,_=.1+Math.pow(v,.9)*1.95+(n()-.5)*.22;x(1+v*.7+n()*.3,1.5+n()*.5,m*2.39996+n()*.5,_,e.fan,(n()-.5)*.7)}for(let m=0;m<26;m++)x(.35+n()*.35,1.2+n()*.5,m*2.39996+.7,2.6+n()*.42,e.fanDead,(n()-.5)*.5);return t}function hd(i={}){let e=_a(),t=new lt,n=hs(i.seed||4),s=i.h||6,r=i.r||.8;for(let a=0;a<3;a++){let c=a*2.1+n(),l=[new R(Math.cos(c)*.08,0,Math.sin(c)*.08),new R(Math.cos(c)*.18,s*.35,Math.sin(c)*.18),new R(Math.cos(c+.5)*r*.45,s*.72,Math.sin(c+.5)*r*.45),new R(Math.cos(c+.8)*r*.5,s*.93,Math.sin(c+.8)*r*.5)];yi(t,new is(new ns(l),12,.045,6,!1),e.bark)}let o=new _n(.75,.75);for(let a=0;a<(i.cards||110);a++){let c=s*(.42+n()*.58),l=Math.sin(Math.min(1,(c/s-.4)/.6)*Math.PI)*.75+.25,h=n()*6.28,u=Math.sqrt(n())*r*l,f=yi(t,o,a%3?e.leaf:e.leafOlive);f.position.set(Math.cos(h)*u,c,Math.sin(h)*u),f.rotation.set(n()*3,n()*3,n()*3)}return t}function ud(i={}){let e=_a(),t=new lt,n=hs(i.seed||6),s=i.w||.8,r=new _n(s*.6,s*.6);for(let o=0;o<26;o++){let a=n()*6.28,c=n()*1.3,l=s*.34*(.5+n()*.5),h=yi(t,r,o%2?e.leaf:e.leafOlive);h.position.set(Math.cos(a)*Math.sin(c)*l,s*.34+Math.cos(c)*l*.85,Math.sin(a)*Math.sin(c)*l),h.rotation.set(n()*3,n()*3,n()*3)}return t}function E0(i={}){let e=_a(),t=new lt,n=hs(i.seed||8),s=i.w||.8;for(let r=0;r<4;r++){let o=yi(t,S0(s*1.2,s*1.15,.05,0),e.grass,!1);o.rotation.y=r*Math.PI/4+n()*.3}return t}function Ml(i={}){let e=_a(),t=new lt,n=hs(i.seed||2),s=i.h||1.9,r=new Qr([[0,0],[.2,0],[.26,.05],[.29,.46],[.27,.5],[.24,.5],[.24,.44],[0,.44]].map(c=>new re(c[0],c[1])),32);yi(t,r,e.pot),yi(t,new Ut(.235,.235,.01,24).translate(0,.445,0),e.soil,!1);let o=[new R(0,.44,0),new R(.04,s*.5,.02),new R(-.03,s*.8,.04)];yi(t,new is(new ns(o),8,.022,6,!1),e.bark);let a=new _n(.5,.5);for(let c=0;c<46;c++){let l=s*(.5+n()*.5),h=n()*6.28,u=Math.sqrt(n())*.42*Math.sin((l/s-.45)/.55*Math.PI*.9+.2),f=yi(t,a,c%4?e.leaf:e.leafOlive);f.position.set(Math.cos(h)*u,l,Math.sin(h)*u),f.rotation.set(n()*3,n()*3,n()*3)}return t}var U=null;function L0(i){U=i}var fd=new Map;function dS(i,e,t,n){let s=`${i.toFixed(3)}|${e.toFixed(3)}|${t.toFixed(3)}|${n}`;return fd.has(s)||fd.set(s,n>0?new xl(i,e,t,2,Math.min(n,i/2,e/2,t/2)*.999):new nt(i,e,t)),fd.get(s)}function G(i,e,t,n,s,r=0,o=0,a=0,c=0){let l=new Te(dS(e,t,n,c),s);return l.position.set(r,o+t/2,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function Xt(i,e,t,n,s,r=0,o=0,a=0,c=28){let l=new Te(new Ut(e,t,n,c),s);return l.position.set(r,o+n/2,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function D0(i,e,t,n,s,r,o=1,a=1,c=1,l=1){let h=new Te(new Vc(e,l),t);return h.position.set(n,s,r),h.scale.set(o,a,c),h.castShadow=!0,i.add(h),h}function bn(i,e,t,n=0,s=0,r=0){let o=new Te(new Qr(e.map(a=>new re(a[0],a[1])),32),t);return o.position.set(n,s,r),o.castShadow=!0,o.receiveShadow=!0,i.add(o),o}var Ie=()=>new lt;function dd(i){let e=Ie(),t=i.w||2.6,n=i.d||.98,s=U[i.mat||"fabCream"];G(e,t-.16,.06,n-.16,U.black,0,0,0),G(e,t,.22,n,U.walnut,0,.06,0,.02),G(e,t-.04,.2,n-.1,s,0,.26,.04,.06);let r=Math.max(2,Math.round((t-.4)/.9)),o=(t-.36)/r;for(let a=0;a<r;a++){G(e,o-.02,.16,n-.32,s,-t/2+.18+o*(a+.5),.44,.1,.06);let c=G(e,o-.04,.42,.2,s,-t/2+.18+o*(a+.5),.48,-n/2+.24,.08);c.rotation.x=-.12}G(e,t,.3,.2,s,0,.3,-n/2+.1,.06),G(e,.18,.32,n,s,-t/2+.09,.3,0,.07),G(e,.18,.32,n,s,t/2-.09,.3,0,.07);for(let a of[-1,1])G(e,.42,.42,.14,U[i.accent||"fabOlive"],a*(t/2-.45),.52,-n/2+.38,.06).rotation.set(-.2,a*.25,0);return e}function T0(i){let e=Ie(),t=i.w||4,n=.85,s=U[i.mat||"fabOat"];G(e,t,.1,n,U.walnut,0,0,0,.01),G(e,t,.24,n-.05,s,0,.1,.02,.05);let r=Math.max(1,Math.round(t/.75));for(let o=0;o<r;o++){let a=G(e,t/r-.04,.5,.2,s,-t/2+(o+.5)*t/r,.32,-n/2+.14,.08);a.rotation.x=-.15}for(let o=0;o<Math.floor(r/2);o++)G(e,.4,.4,.13,U[i.accent||"fabOlive"],-t/2+(o*2+1)*t/r,.38,-n/2+.33,.06).rotation.x=-.25;return e}function pd(i){let e=Ie(),t=U[i.mat||"leather"],n=.82,s=.85;for(let[o,a]of[[-.34,.34],[.34,.34],[-.34,-.34],[.34,-.34]])Xt(e,.018,.014,.18,U.bronze,o,0,a,10);G(e,n,.18,s,t,0,.18,0,.07);let r=G(e,n,.48,.16,t,0,.32,-s/2+.1,.07);return r.rotation.x=-.15,G(e,.13,.26,s-.1,t,-n/2+.065,.3,0,.06),G(e,.13,.26,s-.1,t,n/2-.065,.3,0,.06),G(e,n-.28,.12,s-.25,t,0,.36,.06,.05),e}function pS(i){let e=Ie(),t=U[i.mat||"fabCream"],n=bn(e,[[0,0],[.28,0],[.3,.02],[.05,.05],[.04,.3],[0,.3]],U.bronze);G(e,.8,.2,.8,t,0,.3,0,.1);let s=G(e,.8,.5,.18,t,0,.45,-.32,.09);return s.rotation.x=-.2,e}function gd(i){let e=Ie(),t=U[i.mat||"fabOat"];for(let[s,r]of[[-.2,.2],[.2,.2],[-.2,-.2],[.2,-.2]])Xt(e,.016,.014,.45,U.walnut,s,0,r,10);G(e,.5,.08,.5,t,0,.45,0,.03);let n=G(e,.48,.48,.07,t,0,.52,-.22,.03);return n.rotation.x=-.1,e}function N0(i){let e=Ie();return Xt(e,.17,.17,.06,U[i.mat||"leather"],0,.7,0),Xt(e,.02,.02,.7,U.bronze),bn(e,[[0,0],[.2,0],[.2,.01],[0,.02]],U.bronze),e}function mS(i){let e=Ie(),t=i.w||1.6;G(e,t,.1,.42,U.oak,0,.36,0,.02),G(e,t-.1,.08,.36,U[i.mat||"fabOat"],0,.46,0,.03);for(let n of[-1,1])G(e,.06,.36,.38,U.walnut,n*(t/2-.1),0,0);return e}function gS(i){let e=Ie(),t=(i.w||1.1)/2;return bn(e,[[0,0],[t*.75,0],[t*.75,.3],[t,.3],[t,.38],[0,.38]],U[i.mat||"travertine"]),e}function A0(i){let e=Ie(),t=(i.w||.5)/2;return Xt(e,t,t,i.h||.45,U[i.mat||"bronze"]),e}function xS(i){let e=Ie(),t=i.w||1.4,n=i.d||.7;return G(e,t,.05,n,U.travertine,0,.33,0,.01),G(e,t*.7,.33,n*.55,U.walnut,0,0,0),e}function R0(i){let e=Ie(),t=i.w||3,n=i.d||1.15;G(e,t,.06,n,U[i.mat||"travertine"],0,.69,0,.015);for(let s of[-1,1])G(e,.32,.69,n*.55,U.travertine,s*t*.3,0,0,.01);return e}function yS(i){let e=Ie(),t=i.w||1.8,n=i.d||.4;G(e,t,.04,n,U.walnut,0,.78,0);for(let s of[-1,1])G(e,.04,.78,n,U.bronze,s*(t/2-.02),0,0);return G(e,t-.1,.03,n-.04,U.walnut,0,.2,0),e}function _S(i){let e=Ie(),t=i.w||2.2,n=i.d||.48;G(e,t,.68,n,U.walnut,0,.12,0,.01);for(let s=1;s<4;s++)G(e,.004,.6,.01,U.black,-t/2+s*t/4,.16,n/2);for(let s of[-1,1])G(e,.05,.12,n-.1,U.bronze,s*(t/2-.2),0,0);return e}function vS(i){let e=Ie(),t=i.w||1.4;G(e,t,.04,.65,U.oak,0,.72,0);for(let s of[-1,1])G(e,.04,.72,.6,U.oak,s*(t/2-.02),0,0);let n=gd({mat:"fabSage"});return n.position.set(0,0,.55),n.rotation.y=Math.PI,e.add(n),U0(e,t/2-.2,.76,-.15,.35),e}function MS(i){let e=Ie();return G(e,.47,.05,.34,U.black,0,0,0),G(e,.55,.5,.42,U.oak,0,.05,0,.01),G(e,.5,.01,.01,U.black,0,.32,.21),U0(e,0,.55,0,.42),e}function U0(i,e,t,n,s){bn(i,[[0,0],[.08,0],[.1,s*.35],[.06,s*.7],[.015,s*.72],[0,s*.72]],U.ceramic,e,t,n);let r=bn(i,[[.09,0],[.15,0],[.15,.01],[.11,s*.42],[.1,s*.42]],U.lampShade,e,t+s*.62,n);r.castShadow=!1,r.userData.lightSource=!0}function bS(i){let e=Ie();bn(e,[[0,0],[.16,0],[.16,.02],[0,.03]],U.bronze),Xt(e,.012,.012,1.45,U.bronze,0,.02,0,8);let t=bn(e,[[.2,0],[.24,0],[.24,.01],[.17,.3],[.16,.3]],U.lampShade,0,1.35,0);return t.userData.lightSource=!0,e}function md(i){let e=Ie(),t=new Te(new nt(i.w||3,.012,i.d||2),U[i.mat||"rugA"]);return t.position.y=.006,t.receiveShadow=!0,e.add(t),e}function C0(i){let e=Ie(),t=i.w||1.2,n=i.h||.9;return G(e,t+.06,n+.06,.04,U.black,0,i.y||1.3,0),G(e,t,n,.045,U[i.mat||"art1"],0,(i.y||1.3)+.03,.002),e}function SS(i){let e=Ie(),t=i.w||1,n=i.h||1.1;return G(e,t,n,.03,U.mirror,0,i.y||1,0),e}function wS(i){let e=Ie(),t=i.drop||1.2,n=i.r||.6;Xt(e,.004,.004,t,U.black,0,-t,0,4);let s=new Te(new fr(n,.03,12,64),U.bronze);s.rotation.x=Math.PI/2,s.position.y=-t,e.add(s);let r=new Te(new fr(n,.012,8,64),U.emissiveLight);return r.rotation.x=Math.PI/2,r.position.y=-t-.03,e.add(r),e}function ES(i){let e=Ie(),t=i.w||2,n=i.drop||1;for(let s of[-1,1])Xt(e,.003,.003,n,U.black,s*t*.4,-n,0,4);return G(e,t,.05,.08,U.bronze,0,-n-.05,0),G(e,t-.04,.01,.05,U.emissiveLight,0,-n-.06,0),e}function xd(i){let e=Ie(),t=i.w||1.9,n=2.15,s=U[i.mat||"fabOat"];G(e,t-.06,.06,n-.2,U.black,0,0,.03),G(e,t+.1,.32,n,s,0,.06,.03,.04),G(e,t,.24,n-.1,U.linen,0,.38,.05,.06),G(e,t+.06,.08,n*.62,U[i.throw||"fabTaupe"],0,.6,n*.17,.04);let r=G(e,t+.5,1.35,.12,s,0,0,-n/2-.03,.05);for(let o of[-1,1])G(e,.62,.16,.4,U.linen,o*t*.25,.6,-n/2+.3,.07).rotation.x=-.5,G(e,.5,.13,.32,U[i.accent||"fabSage"],o*t*.22,.62,-n/2+.52,.06).rotation.x=-.4;return e}function TS(i){return xd({...i,w:1.2})}function P0(i){let e=Ie(),t=i.w||2.4,n=i.h||2.7,s=.62;G(e,t,n,s,U[i.mat||"oak"],0,0,0);let r=Math.max(1,Math.round(t/.6));for(let o=1;o<r;o++)G(e,.006,n-.1,.01,U.black,-t/2+o*t/r,.05,s/2);for(let o=0;o<r;o++)G(e,.02,.6,.03,U.bronze,-t/2+(o+(o%2?.1:.9))*t/r,1,s/2+.01);return e}function AS(i){let e=Ie(),t=i.w||1.8,n=i.d||.9;return G(e,t,.86,n,U.walnut,0,0,0,.01),G(e,t+.04,.04,n+.04,U.travertine,0,.86,0),e}function RS(i){let e=Ie(),t=i.w||2,n=i.h||2.2,s=i.d||.45;for(let r=0;r<5;r++)G(e,t,.03,s,U.oak,0,r*n/4.5,0);for(let r of[-1,1])G(e,.03,n,s,U.oak,r*(t/2),0,0);for(let r=0;r<6;r++)G(e,.3,.28,.3,U.fabOat,-t/2+.3+r*(t-.5)/5,r%4*n/4.5+.03,0,.02);return e}function CS(i){let e=Ie(),t=i.w||2.4;return G(e,t,.42,.45,U.walnut,0,.12,0,.01),G(e,1.45,.84,.04,U.screen,0,1,-.12),e}function PS(i){let e=Ie();G(e,1.3,.05,.5,U.marble,0,.74,0);for(let n of[-1,1])G(e,.4,.74,.48,U.oak,n*.45,0,0);G(e,1,.8,.03,U.mirror,0,1,-.23);let t=N0({mat:"fabCream"});return t.scale.set(1,.68,1),t.position.z=.5,e.add(t),e}function IS(i){let e=Ie(),t=i.w||3,n=.62;G(e,t,.1,n-.05,U.black,0,0,-.02),G(e,t,.78,n,U[i.mat||"lacquer"],0,.1,0);let s=Math.round(t/.6);for(let r=1;r<s;r++)G(e,.004,.74,.01,U.black,-t/2+r*t/s,.12,n/2);return G(e,t,.04,n+.02,U.marble,0,.88,.01),i.sink&&(G(e,.8,.012,.45,U.steel,i.sink,.915,.02),Xt(e,.015,.015,.3,U.chrome,i.sink,.92,-.22,8)),i.hob&&(G(e,.9,.01,.52,U.screen,i.hob,.92,.02),G(e,1,.45,.5,U.steel,i.hob,1.7,-.06)),i.upper&&G(e,t,.75,.36,U[i.mat||"lacquer"],0,1.55,-.13),e}function FS(i){let e=Ie(),t=i.w||1.8;G(e,t,2.6,.64,U[i.mat||"walnut"],0,0,0);for(let n=1;n<Math.round(t/.6);n++)G(e,.004,2.5,.01,U.black,-t/2+n*.6,.05,.32);return e}function LS(i){let e=Ie(),t=i.w||2.6,n=i.d||1;G(e,t-.1,.86,n-.1,U.walnut,0,0,0),G(e,t,.06,n,U.marble,0,.86,0);let s=i.stools??3;for(let r=0;r<s;r++){let o=N0({});o.position.set(s>1?-t/2+.5+r*(t-1)/(s-1):0,0,n/2+.38),e.add(o)}return e}function DS(i){let e=Ie();return G(e,.9,2.05,.7,U.steel,0,0,0),G(e,.004,2,.01,U.black,0,.02,.35),e}function NS(i){let e=Ie(),t=i.w||1.6,n=i.n||(t>1.5?2:1);G(e,t,.42,.52,U.walnut,0,.42,0,.01),G(e,t,.05,.54,U.travertine,0,.84,0);for(let s=0;s<n;s++){let r=-t/2+(s+.5)*t/n;bn(e,[[0,0],[.17,0],[.2,.13],[.19,.14],[0,.03]],U.ceramic,r,.89,.02),Xt(e,.012,.012,.22,U.bronze,r,.89,-.2,8)}return G(e,t*.9,.9,.03,U.mirror,0,1.25,-.27),e}function US(i){let e=Ie();return bn(e,[[0,0],[.16,0],[.19,.38],[.2,.4],[0,.4]],U.ceramic,0,0,.08).scale.set(.95,1,1.25),G(e,.4,.4,.16,U.ceramic,0,.02,-.2,.04),e}function OS(i){let e=Ie(),t=i.w||1.2,n=i.d||.9,s=-n/2+.03;G(e,t,.035,n,U.travertine,0,0,0),G(e,t*.16,.004,.06,U.chrome,0,.036,0),i.noGlass||G(e,.01,2,n,U.glassClear,t/2,.04,0),Xt(e,.012,.012,1.25,U.chrome,0,.95,s,8);let r=Xt(e,.012,.012,.36,U.chrome,0,2.2,s+.18,8);return r.rotation.x=Math.PI/2,r.position.y=2.2,Xt(e,.13,.13,.012,U.chrome,0,2.17,s+.36,24),G(e,.16,.16,.03,U.chrome,0,1,s,.01),G(e,.03,.2,.03,U.chrome,.2,1.05,s+.02,.008),G(e,.5,.3,.012,U.charcoal,-Math.min(.45,t/2-.3),1.15,s-.02),G(e,.46,.02,.07,U.travertine,-Math.min(.45,t/2-.3),1.16,s+.02),e}function BS(i){let e=Ie();return bn(e,[[0,0],[.32,0],[.4,.55],[.38,.56],[.3,.12],[0,.12]],U.ceramic).scale.set(1,1,2.1),e}function kS(i){let e=Ie();G(e,.6,.85,.6,U.ceramic,0,0,0,.02);let t=new Te(new Ut(.2,.2,.03,32),U.screen);return t.rotation.x=Math.PI/2,t.position.set(0,.45,.3),e.add(t),e}function zS(){let i=Ie();G(i,.85,.2,2,U.black,0,0,0,.03),G(i,.5,.02,1.5,U.rubberBlack,0,.2,.15);for(let e of[-1,1])G(i,.06,1.1,.08,U.black,e*.38,.2,-.85);return G(i,.8,.3,.12,U.screen,0,1.3,-.85),i}function HS(){let i=Ie();G(i,.5,.06,1.1,U.black,0,0,0),Xt(i,.04,.04,.85,U.steel,0,.05,.25,8),G(i,.25,.06,.3,U.rubberBlack,0,.9,.25,.02),Xt(i,.04,.04,1,U.steel,0,.05,-.3,8),G(i,.45,.04,.12,U.black,0,1.05,-.32);let e=new Te(new Ut(.25,.25,.06,24),U.steel);return e.rotation.z=Math.PI/2,e.position.set(0,.35,-.35),i.add(e),i}function GS(){let i=Ie();G(i,.3,.08,1.3,U.rubberBlack,0,.42,0,.03);for(let e of[-.5,.5])G(i,.4,.42,.06,U.black,0,0,e);return i}function VS(){let i=Ie();G(i,1.6,.05,.5,U.black,0,.45,0),G(i,1.6,.05,.5,U.black,0,.8,-.05);for(let e of[-1,1])G(i,.05,.85,.5,U.black,e*.78,0,0);for(let e=0;e<8;e++)for(let t of[.5,.85]){let n=new Te(new Ut(.05,.05,.3,12),U.charcoal);n.rotation.z=Math.PI/2,n.position.set(-.68+e*.19,t+.05,0),i.add(n)}return i}function WS(){let i=Ie();for(let e of[-1,1])G(i,.1,2.2,.1,U.black,e*.6,0,0);G(i,1.3,.1,.12,U.black,0,2.2,0),G(i,1.3,.08,.9,U.black,0,0,.2);for(let e of[-1,1])G(i,.2,.6,.12,U.steel,e*.6,.1,.12);return i}function XS(i){let e=Ie(),t=i.w||2;return G(e,t,.05,.6,U.cedar,0,.45,0),G(e,t,.05,.5,U.cedar,0,.9,-.5),G(e,t,.45,.04,U.cedar,0,0,.28),G(e,t,.9,.04,U.cedar,0,0,-.22),e}function YS(){let i=Ie();G(i,.7,.3,1.95,U.oak,0,0,0,.02),G(i,.66,.08,1.3,U.fabCream,0,.3,.3,.03);let e=G(i,.66,.08,.6,U.fabCream,0,.42,-.55,.03);return e.rotation.x=.6,i}function qS(){let i=Ie();Xt(i,.25,.25,.08,U.charcoal),Xt(i,.025,.025,2.5,U.oak,0,0,0,8);let e=new Te(new Gc(1.4,.45,8,1,!0),U.fabOat);return e.material.side=Ct,e.position.y=2.4,e.castShadow=!0,i.add(e),i}function I0(i){let e=Ie(),t=U[i.mat||"carBody"];G(e,1.95,.7,4.95,t,0,.3,0,.12),G(e,1.7,.55,2.6,U.glass,0,.95,-.15,.18);for(let[n,s]of[[-.85,1.5],[.85,1.5],[-.85,-1.5],[.85,-1.5]]){let r=new Te(new Ut(.36,.36,.26,24),U.tyre);r.rotation.z=Math.PI/2,r.position.set(n,.36,s),r.castShadow=!0,e.add(r)}return e}function $S(i){let e=Ie(),t=i.w||6,n=i.d||6,s=i.h||2.8;for(let[r,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])G(e,.15,s,.15,U.frame,r*(t/2-.1),0,o*(n/2-.1));for(let r=0;r<Math.floor(t/.25);r++)G(e,.06,.2,n,U.oak,-t/2+.12+r*.25,s,0);return G(e,t,.2,.15,U.frame,0,s-.2,-n/2+.1),G(e,t,.2,.15,U.frame,0,s-.2,n/2-.1),e}function ZS(i){let e=Ie(),t=i.w||2.4,n=1;G(e,t-.1,.06,n-.12,U.bronze,0,0,0,.02),G(e,t,.36,n,U.fabCream,0,.06,0,.16),G(e,t-.5,.14,n-.36,U.fabCream,0,.4,.1,.07),G(e,t,.42,.3,U.fabCream,0,.38,-n/2+.15,.15);for(let r of[-1,1])G(e,.3,.28,n,U.fabCream,r*(t/2-.15),.38,0,.14);let s=t>2.2?3:2;for(let r=0;r<s;r++)D0(e,.11,U.fabCream,-t/2+.55+r*(t-1.1)/Math.max(1,s-1),.68,-n/2+.42,1,1,1,2);return e}function F0(i,e,t,n,s,r,o){let a=new Ci;a.absarc(0,0,e,t,n,!1),a.absarc(0,0,i,n,t,!0),a.closePath();let c=new Ns(a,{depth:s,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:2,curveSegments:28});c.rotateX(-Math.PI/2);let l=new Te(c,r);return l.position.y=o,l.castShadow=l.receiveShadow=!0,l}function KS(i){let e=Ie(),t=-Math.PI*.12,n=Math.PI*1.12,s=F0(.36,.42,t,n,.5,U.camelVelvet,.3);s.rotation.y=Math.PI,e.add(s);let r=F0(.29,.36,t+.25,n-.25,.36,U.houndstooth,.46);r.rotation.y=Math.PI,e.add(r),Xt(e,.345,.345,.16,U.houndstooth,0,.3,.03,32),bn(e,[[0,0],[.36,0],[.36,.025],[0,.025]],U.gold,0,.275,0);for(let[o,a]of[[-.25,.22],[.25,.22],[-.25,-.24],[.25,-.24]])Xt(e,.012,.01,.28,U.gold,o,0,a,8);return e}function jS(i){let e=Ie(),t=(i.w||.45)/2,n=i.h||.5,s=new Te(new Ut(t*.92,t,n,9,1),U.goldFlat);return s.position.y=n/2,s.rotation.y=.2,s.castShadow=!0,e.add(s),e}function JS(i){let e=Ie(),t=(i.w||1.3)/2,n=new Te(new Ut(t,t,.03,48),U.smokedGlass);return n.position.y=.4,e.add(n),bn(e,[[0,0],[t*.5,0],[t*.32,.12],[t*.38,.385],[0,.385]],U.gold),e}function QS(i){let e=Ie(),t=i.w||3,n=i.h||3.9;G(e,t,n,.06,U.marbleSlab,0,0,0);for(let s of[-1,1])G(e,.05,n-.4,.07,U.brassLight,s*(t/2-.25),.2,.01);return G(e,1.6,.92,.05,U.screen,0,1.35,.06),G(e,2,.28,.42,U.walnut,0,.35,.24,.01),e}function ew(i){let e=Ie(),t=i.w||4,n=i.h||3.9,s=Math.max(1,Math.round(t/1.5)),r=t/s;G(e,t,n,.03,U.panelGreige,0,0,0);for(let o=0;o<s;o++){let a=-t/2+(o+.5)*r,c=r-.36;for(let[l,h,u,f]of[[a,.35,c,.035],[a,n-.4,c,.035]])G(e,u,f,.035,U.moulding,l,h,.03);for(let l of[-1,1])G(e,.035,n-.75,.035,U.moulding,a+l*c/2,.35,.03);o<s-1&&G(e,.04,n*.55,.05,U.brassLight,-t/2+(o+1)*r,n*.22,.03)}if(i.art!==!1){let o=Math.floor(s/2),a=-t/2+(o+.5)*r;G(e,.95,1.25,.04,U.bronze,a,1.35,.05),G(e,.85,1.15,.045,U.artBW,a,1.4,.055)}return e}function tw(i){let e=Ie(),t=i.w||2,n=i.h||3.9,s=Math.max(8,Math.round(t*14)),r=new _n(t,n,s,1),o=r.attributes.position;for(let c=0;c<o.count;c++)o.setZ(c,Math.sin(o.getX(c)*22)*.05);r.computeVertexNormals();let a=new Te(r,U.curtain);return a.position.y=n/2,a.castShadow=!0,e.add(a),G(e,t+.2,.04,.04,U.bronze,0,n,.02),e}function nw(i){let e=Ie(),t=i.drop||1.1,n=i.a||2.4,s=i.b||1.2;for(let[r,o]of[[0,.32],[.5,-.3]]){let a=new lt,c=new Te(new fr(1,.012,8,96),U.gold);c.scale.set(n,s,1),a.add(c);let l=new Te(new fr(1,.006,6,96),U.emissiveLight);l.scale.set(n*.995,s*.995,1),a.add(l),a.rotation.set(Math.PI/2+o,r,0),a.position.y=-t-s*.5,e.add(a)}for(let r of[-1,1])Xt(e,.003,.003,t,U.black,r*n*.5,-t,0,4);return e}var O0={};function B0(i,e){O0[i]=e}function lo(i,e,t){let n=O0[i];if(!n)return Ii[t.fallback].fn(e);let s=n.clone(!0);s.rotation.y=t.yaw||0,s.updateMatrixWorld(!0);let r=new Rn().setFromObject(s,!0),o=e.scale||t.scale||1;s.scale.multiplyScalar(o),s.position.set(-(r.min.x+r.max.x)/2*o,-r.min.y*o,-(r.min.z+r.max.z)/2*o);let a=(t.tint||[]).concat(e.tint||[]);s.traverse(l=>{if(!l.isMesh)return;let h=l.material.name||"";if(t.hide&&t.hide.test(h)){l.visible=!1;return}for(let[u,f,d]of a)if(u.test(h)){l.material=l.material.clone(),l.material.color.set(f),d&&Object.assign(l.material,d),l.material.sheenColor&&d&&d.sheen&&l.material.sheenColor.set(d.sheen);break}});let c=Ie();return c.add(s),c.userData.noMerge=!0,c}var k0=/fabric/i;function iw(i){return lo("sofaVelvet",i,{fallback:"sofa",tint:[[k0,i.col||"#cfc5b3"]]})}function sw(i){return lo("sofaLeather",i,{fallback:"sofaOat",hide:/Paisley|Striped|Fringe/})}function rw(i){return lo("chairSheen",i,{fallback:"armchairBoucle",tint:[[k0,i.col||"#b9b39f"]]})}function ow(i){return lo("plantReal",i,{fallback:"plant",scale:i.scale||1.5})}function aw(i){let e=i.col||"#2b2d30";return lo("carConcept",i,{fallback:"carOld",yaw:0,tint:[[/^Paint 1/,e],[/^Paint 2/,"#111214"],[/^Interior/,"#2a2623"],[/^Brake/,"#3a3a3a"]]})}function cw(i){return lo("pouf",i,{fallback:"drumStone",scale:1.5,tint:[[/silk/i,i.col||"#8a8f6e"]]})}function lw(i){let e=Ie(),t=i.drop||.25,n=i.w||3.4,s=i.d||1.5,r=(o,a,c,l,h)=>{let u=[];for(let p=0;p<=40;p++){let m=Math.PI*p/40;u.push(new R(Math.cos(m)*c/2,-Math.sin(m)*l,0))}let f=new ns(u),d=new lt,g=new Te(new is(f,80,.014,8,!1),U.gold);g.castShadow=!0,d.add(g);let x=new Te(new is(f,80,.007,6,!1),U.emissiveLight);x.position.y=-.012,x.scale.set(.985,.985,1),d.add(x),d.rotation.set(a,o,0),d.position.y=h,e.add(d)};r(.42,.5,n,s,-t),r(-.42,-.5,n,s,-t),r(Math.PI/2+.2,.25,n*.72,s*.8,-t-.1);for(let[o,a,c]of[[.5,1.9,-t-s*.62],[-.55,1.6,-t-s*.78]]){let l=new Te(new nt(a,.012,.022),U.gold);l.rotation.y=o,l.position.y=c,e.add(l);let h=new Te(new nt(a-.04,.006,.014),U.emissiveLight);h.rotation.y=o,h.position.y=c-.009,e.add(h)}return e}function hw(i){let e=Ie(),t=i.w||.5,n=i.h||3,s=.16,r=i.y||.5;G(e,t,n,.02,U.marbleSlab,0,r,0);for(let a of[-1,1])G(e,.02,n,s,U.gold,a*(t/2),r,s/2),G(e,.012,n-.1,.012,U.brassLight,a*(t/2-.025),r+.05,.03);G(e,t,.02,s,U.gold,0,r+n,s/2),G(e,t,.02,s,U.gold,0,r,s/2);let o=Math.round(n/.6);for(let a=1;a<o;a++){let c=r+a*n/o;G(e,t-.03,.018,s-.02,U.smokedGlass,0,c,s/2),a%2?bn(e,[[0,0],[.04,0],[.06,.08],[.03,.2],[.02,.26],[0,.26]],a%4===1?U.gold:U.charcoal,.03,c+.02,s/2):G(e,.2,.05,.12,U.walnut,-.04,c+.02,s/2,.005)}return e}function uw(i){let e=Ie(),t=i.h||1.4;return G(e,.07,t,.035,U.gold,0,i.y||1.2,.02,.01),G(e,.035,t-.08,.02,U.brassLight,0,(i.y||1.2)+.04,.045),e}function fw(i){let e=Ie(),t=i.w||2.2;G(e,t,.28,.9,U.oak,0,.04,0,.02),G(e,t-.08,.16,.8,U.fabOat,0,.32,.04,.06);let n=G(e,t-.08,.4,.16,U.fabOat,0,.42,-.36,.07);n.rotation.x=-.12;for(let s of[-1,1])G(e,.1,.54,.9,U.oak,s*(t/2-.05),0,0,.02);return e}function dw(i){let e=Ie();for(let t=0;t<3;t++)G(e,.6,.03,.3,U.oak,0,.5+t*.45,0),G(e,.4,.12,.24,U.linen,0,.53+t*.45,0,.04);return e}function pw(i){let e=Ie();G(e,.62,.012,1.8,U.fabSage,0,0,0,.004);let t=new Te(new Ut(.07,.07,.62,20),U.fabOlive);return t.rotation.z=Math.PI/2,t.position.set(0,.07,1.1),t.castShadow=!0,e.add(t),e}function mw(i){let e=Ie();G(e,.08,.1,2.2,U.black,0,.12,0,.02),G(e,.4,.06,.36,U.rubberBlack,0,.26,.4,.03);let t=new Te(new Ut(.3,.3,.12,28),U.charcoal);return t.rotation.z=Math.PI/2,t.position.set(0,.36,-.95),t.castShadow=!0,e.add(t),G(e,.5,.05,.3,U.black,0,0,-.95),G(e,.5,.05,.2,U.black,0,0,1),G(e,.22,.14,.03,U.screen,0,.78,-.75),e}function gw(i){let e=Ie();G(e,.39,.1,.32,U.black,0,0,0),G(e,.45,.62,.38,U.steel,0,.1,0,.02);for(let t=0;t<14;t++)D0(e,.055,U.charcoal,(t*37%9-4)*.04,.74,(t*53%7-3)*.045,1,.8,1,1);return e}function xw(i){let e=Ie();return G(e,.3,.035,.22,U.fabTaupe,0,0,0,.004),G(e,.27,.03,.2,U.fabSage,.01,.035,0,.004).rotation.y=.2,bn(e,[[0,0],[.05,0],[.07,.1],[.035,.2],[.03,.24],[0,.24]],U.ceramic,.02,.065,0),e}function z0(i){let e=Ie(),t=i.w||2.4,n=i.h||3.6,s=U[i.mat||"oak"];G(e,t,n,.02,U.charcoal,0,0,.01);let r=Math.max(4,Math.round(t/.07)),o=t/r;for(let a=0;a<r;a++)G(e,o*.55,n-.02,.035,s,-t/2+(a+.5)*o,.01,.0375);return G(e,t,.02,.03,U.brassLight,0,n-.03,.045),e}function yw(i){let e=z0({w:i.w||3.2,h:i.h||3.6,mat:i.mat}),t=i.w||3.2,n=Math.min(t-.5,2.4);return G(e,n,1.5,.05,U[i.stone||"marbleSlab"],0,.72,.045),G(e,1.72,.98,.03,U.black,0,.98,.09),G(e,1.68,.94,.025,U.screen,0,1,.098),G(e,n,.26,.4,U.walnut,0,.3,.2,.01),G(e,n-.1,.012,.02,U.brassLight,0,.285,.36),e}function _w(i){let e=Ie(),t=i.w||3.2,n=i.h||2.5,s=U[i.mat||"fabTaupe"];G(e,t+.06,n+.03,.02,U.walnut,0,0,.01);let r=Math.max(3,Math.round(t/.32)),o=t/r;for(let a=0;a<r;a++)G(e,o-.012,n-.04,.05,s,-t/2+(a+.5)*o,.02,.045,.02);if(G(e,t+.06,.02,.06,U.gold,0,n,.03),i.lights!==!1)for(let a of[-1,1])G(e,.05,.55,.03,U.gold,a*(t/2-.42),1,.085,.008),G(e,.026,.48,.02,U.brassLight,a*(t/2-.42),1.035,.1);return e}function vw(i){let e=Ie(),t=i.w||3,n=i.d||2.4,s=i.drop||.2,r=new Te(new nt(t,.1,n),U.ceiling);r.position.y=-s+.05,r.receiveShadow=!0,e.add(r);let o=new Te(new nt(t-.5,s-.1,n-.5),U.ceiling);o.position.y=-(s-.1)/2,e.add(o);for(let a of[-1,1]){let c=new Te(new nt(t-.08,.02,.03),U.brassLight);c.position.set(0,-s+.11,a*(n/2-.2)),e.add(c);let l=new Te(new nt(.03,.02,n-.08),U.brassLight);l.position.set(a*(t/2-.2),-s+.11,0),e.add(l)}return e}function Mw(i){let e=Ie(),t=i.w||1.6,n=i.n||3,s=i.y||1;for(let r=0;r<n;r++){let o=s+r*.42;G(e,t,.035,.24,U.oak,0,o,.12,.004),r%2===0?(G(e,.24,.035,.17,U.fabTaupe,-t*.25,o+.035,.12,.004),bn(e,[[0,0],[.05,0],[.07,.1],[.03,.2],[0,.2]],U.ceramic,t*.22,o+.035,.12)):bn(e,[[0,0],[.06,0],[.08,.06],[.05,.16],[0,.16]],U.charcoal,0,o+.035,.12)}return e}var Ii={sofa:{cat:"Sofas",name:"Sofa (cream boucl\xE9)",fn:dd,h:.85},sofaOlive:{cat:"Sofas",name:"Sofa (olive velvet)",fn:i=>dd({...i,mat:"fabOlive",accent:"fabCream"}),h:.85},sofaOat:{cat:"Sofas",name:"Sofa (oatmeal linen)",fn:i=>dd({...i,mat:"fabOat",accent:"fabSage"}),h:.85},lowSofa:{cat:"Majlis seating",name:"Majlis low seating (oatmeal)",fn:T0,h:.8},lowSofaTaupe:{cat:"Majlis seating",name:"Majlis low seating (taupe)",fn:i=>T0({...i,mat:"fabTaupe",accent:"fabCream"}),h:.8},armchair:{cat:"Chairs",name:"Armchair (camel leather)",fn:pd,h:.8},armchairBoucle:{cat:"Chairs",name:"Armchair (boucl\xE9)",fn:i=>pd({mat:"fabCream"}),h:.8},armchairSage:{cat:"Chairs",name:"Armchair (sage)",fn:i=>pd({mat:"fabSage"}),h:.8},lounge:{cat:"Chairs",name:"Swivel lounge chair",fn:pS,h:.85},diningChair:{cat:"Dining chairs",name:"Dining chair (oatmeal)",fn:gd,h:1},diningChairLeather:{cat:"Dining chairs",name:"Dining chair (camel)",fn:i=>gd({mat:"leather"}),h:1},bench:{cat:"Benches",name:"Upholstered bench",fn:mS,h:.5},coffeeRound:{cat:"Tables",name:"Round travertine table",fn:gS,h:.38},coffeeRect:{cat:"Tables",name:"Rect. coffee table",fn:xS,h:.38},drum:{cat:"Side tables",name:"Bronze drum table",fn:A0,h:.45},drumStone:{cat:"Side tables",name:"Travertine drum",fn:i=>A0({...i,mat:"travertine"}),h:.45},diningTable:{cat:"Dining tables",name:"Travertine dining table",fn:R0,h:.75},diningTableWalnut:{cat:"Dining tables",name:"Walnut dining table",fn:i=>R0({...i,mat:"walnut"}),h:.75},console:{cat:"Consoles",name:"Walnut console",fn:yS,h:.82},sideboard:{cat:"Consoles",name:"Walnut sideboard",fn:_S,h:.8},tvUnit:{cat:"Media",name:"Media unit + TV",fn:CS,h:1.5},desk:{cat:"Desks",name:"Oak desk + chair",fn:vS,h:1},makeup:{cat:"Desks",name:"Make-up table",fn:PS,h:1.8},nightstand:{cat:"Bedside",name:"Nightstand + lamp",fn:MS,h:.9},bed:{cat:"Beds",name:"King bed (oatmeal)",fn:xd,h:1.35},bedSage:{cat:"Beds",name:"King bed (sage)",fn:i=>xd({...i,mat:"fabSage",accent:"fabOat"}),h:1.35},singleBed:{cat:"Beds",name:"Single bed",fn:TS,h:1.35},wardrobe:{cat:"Storage",name:"Full-height oak wardrobe",fn:P0,h:2.7},wardrobeWalnut:{cat:"Storage",name:"Full-height walnut wardrobe",fn:i=>P0({...i,mat:"walnut"}),h:2.7},dressIsland:{cat:"Storage",name:"Dressing island",fn:AS,h:.9},shelving:{cat:"Storage",name:"Open shelving",fn:RS,h:2.2},kitchenRun:{cat:"Kitchen",name:"Kitchen run",fn:IS,h:2},tallUnit:{cat:"Kitchen",name:"Tall units",fn:FS,h:2.6},island:{cat:"Kitchen",name:"Kitchen island + stools",fn:LS,h:.92},fridge:{cat:"Kitchen",name:"Fridge",fn:DS,h:2.05},vanity:{cat:"Bathroom",name:"Vanity + mirror",fn:NS,h:1.8},wc:{cat:"Bathroom",name:"WC",fn:US,h:.45},shower:{cat:"Bathroom",name:"Walk-in shower",fn:OS,h:.04},bathtub:{cat:"Bathroom",name:"Freestanding bath",fn:BS,h:.56},washer:{cat:"Laundry",name:"Washer / dryer",fn:kS,h:.85},treadmill:{cat:"Gym",name:"Treadmill",fn:zS,h:1.45},spinBike:{cat:"Gym",name:"Spin bike",fn:HS,h:1.1},weightBench:{cat:"Gym",name:"Weight bench",fn:GS,h:.5},dumbbellRack:{cat:"Gym",name:"Dumbbell rack",fn:VS,h:.9},cableMachine:{cat:"Gym",name:"Cable machine",fn:WS,h:2.3},saunaBench:{cat:"Sauna",name:"Sauna benches",fn:XS,h:.95},slatWall:{cat:"Feature walls",name:"Timber slat wall",fn:z0,h:0},tvWall:{cat:"Feature walls",name:"Slatted TV wall",fn:yw,h:0},headPanel:{cat:"Feature walls",name:"Upholstered bed wall",fn:_w,h:0},wallShelf:{cat:"Feature walls",name:"Floating shelves",fn:Mw,h:0},ceilingRaft:{cat:"Ceilings",name:"Ceiling raft with cove light",fn:vw,h:0,hang:!0},rug:{cat:"Rugs",name:"Wool rug (ivory)",fn:md,h:.01},rugSage:{cat:"Rugs",name:"Wool rug (sage)",fn:i=>md({...i,mat:"rugB"}),h:.01},rugMajlis:{cat:"Rugs",name:"Majlis carpet",fn:i=>md({...i,mat:"rugMajlis"}),h:.01},plant:{cat:"Plants",name:"Potted olive",fn:i=>Ml({...i,h:1.7}),h:1.8,noCollide:.3},plantTall:{cat:"Plants",name:"Tall potted fig",fn:i=>Ml({...i,h:2.5}),h:2.6,noCollide:.3},tree:{cat:"Trees",name:"Court tree (large)",fn:i=>hd({...i,r:1.4}),h:4.5,noCollide:.3},shrub:{cat:"Planting",name:"Shrub (dense)",fn:i=>ud(i),h:.2},art:{cat:"Art",name:"Artwork (warm)",fn:C0,h:0},art2:{cat:"Art",name:"Artwork (sage)",fn:i=>C0({...i,mat:"art2"}),h:0},mirror:{cat:"Art",name:"Mirror panel",fn:SS,h:0},floorLamp:{cat:"Lighting",name:"Floor lamp",fn:bS,h:1.7},pendant:{cat:"Pendants",name:"Ring pendant",fn:wS,h:0,hang:!0},linearPendant:{cat:"Pendants",name:"Linear pendant",fn:ES,h:0,hang:!0},lounger:{cat:"Outdoor",name:"Sun lounger",fn:YS,h:.5},parasol:{cat:"Outdoor",name:"Parasol",fn:qS,h:2.6},washingtonia:{cat:"Palms",name:"Washingtonia palm",fn:i=>w0(i),h:9,noCollide:.35},courtTree:{cat:"Trees",name:"Slender court tree",fn:i=>hd(i),h:6,noCollide:.3},grass:{cat:"Planting",name:"Ornamental grass",fn:i=>E0(i),h:.2},shrubCard:{cat:"Planting",name:"Shrub",fn:i=>ud(i),h:.2},pottedFig:{cat:"Plants",name:"Potted fig tree",fn:i=>Ml(i),h:1.9,noCollide:.3},plantReal:{cat:"Plants",name:"Potted plant (scanned asset)",fn:ow,h:1.2,noCollide:.3},sofaVelvet:{cat:"Sofas",name:"Velvet sofa (asset)",fn:iw,h:.8},sofaLeather:{cat:"Sofas",name:"Leather & wood sofa (asset)",fn:sw,h:1.1},chairSheen:{cat:"Chairs",name:"Upholstered chair (asset)",fn:rw,h:.7},pouf:{cat:"Side tables",name:"Silk pouf (asset)",fn:cw,h:.3},carConcept:{cat:"Cars",name:"Car (asset)",fn:aw,h:1.2},arcPendant:{cat:"Pendants",name:"Sculptural brass arcs",fn:lw,h:0,hang:!0},displayNiche:{cat:"Feature walls",name:"Illuminated display niche",fn:hw,h:0},wallSconce:{cat:"Feature walls",name:"Vertical brass wall light",fn:uw,h:0},outdoorSofa:{cat:"Outdoor",name:"Outdoor sofa",fn:fw,h:.8},towelShelf:{cat:"Bathroom",name:"Towel shelf",fn:dw,h:1.5},yogaMat:{cat:"Gym",name:"Yoga mat",fn:pw,h:.02},rowingMachine:{cat:"Gym",name:"Rowing machine",fn:mw,h:.8},saunaHeater:{cat:"Sauna",name:"Sauna heater",fn:gw,h:.8},bookStack:{cat:"Accessories",name:"Books & vase",fn:xw,h:.1},curvedSofa:{cat:"Sofas",name:"Curved boucl\xE9 sofa",fn:ZS,h:.82},tubChair:{cat:"Chairs",name:"Tub chair (camel / houndstooth)",fn:KS,h:.85},facetDrum:{cat:"Side tables",name:"Faceted brass drum",fn:jS,h:.5},smokedTable:{cat:"Tables",name:"Smoked-glass round table",fn:JS,h:.42},marbleWall:{cat:"Feature walls",name:"Marble TV wall",fn:QS,h:0},panelWall:{cat:"Feature walls",name:"Panelled wall + brass strips",fn:ew,h:0},curtain:{cat:"Curtains",name:"Linen curtain",fn:tw,h:0},ellipsePendant:{cat:"Pendants",name:"Sculptural ellipse pendant",fn:nw,h:0,hang:!0},pergola:{cat:"Outdoor",name:"Car-port pergola",fn:$S,h:3},carOld:{cat:"Cars",name:"SUV (simple)",fn:I0,h:1.6},carWhite:{cat:"Cars",name:"SUV (white)",fn:i=>I0({mat:"carBody2"}),h:1.6}};function yd(i,e={}){let n=Ii[i].fn(e||{});return n.userData.type=i,n}var Li=i=>Math.floor((i- -1.5)/.05),Qn=i=>Math.floor((i- -1.5)/.05),Ma=i=>-1.5+(i+.5)*.05,fo=i=>-1.5+(i+.5)*.05,ho={primary:1.2,secondary:.9,walker:.5,kitchenAisle:1,dining:.9,bedSide:.75,wardrobe:.9},bw=[[/^wardrobe/,{front:.9,rooms:/dress|bed|maid|closet|guest/i}],[/^kitchenRun$/,{front:1,rooms:/kitchen|pantry|laundry/i}],[/^tallUnit$/,{front:1,rooms:/kitchen|pantry|laundry|store/i}],[/^fridge$/,{front:1,rooms:/kitchen|pantry/i}],[/^island$/,{sides:1,rooms:/kitchen|pantry/i}],[/^vanity$/,{front:.7,rooms:/bath|toilet|wash|powder|wc/i}],[/^wc$/,{front:.55,rooms:/bath|toilet|powder|wc/i}],[/^shower$/,{rooms:/bath|shower/i}],[/^bathtub$/,{rooms:/bath/i}],[/^washer$/,{front:.8,rooms:/laundry/i}],[/^shelving$/,{front:.75}],[/^makeup$/,{front:.7}],[/^(bed|bedSage|singleBed)$/,{bed:.75,rooms:/bed|maid|guest/i}],[/^diningTable/,{ring:.9,rooms:/dining|kitchen|living|pantry/i}],[/^(treadmill|spinBike|weightBench|dumbbellRack|cableMachine|rowingMachine|yogaMat)$/,{rooms:/gym/i}],[/^(saunaBench|saunaHeater)$/,{rooms:/sauna/i}],[/^(sideboard|console|tvUnit|desk)$/,{front:.6}]],H0=i=>{for(let[e,t]of bw)if(e.test(i))return t;return{}},Sw=/^(art|art2|mirror|panelWall|marbleWall|displayNiche|wallSconce|curtain|slatWall|tvWall|headPanel|wallShelf)$/,ww=/^(vanity|towelShelf|tvUnit)$/,Ew=/^(rug|rugSage|rugMajlis|yogaMat|shower)$/,Tw=[[/^diningChair/,/^diningTable/,.45],[/^stool$/,/^(island|pantryIsland)$/,.45],[/^nightstand$/,/^(bed|bedSage|singleBed)$/,.08],[/^deskChair$/,/^desk$/,.5],[/^(bench|pouf)$/,/^(bed|bedSage|singleBed)$/,.05]];function uo(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let o=t[s],a=t[r];o[1]>e!=a[1]>e&&i<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n}function zt(i,e,t){let n=1e9,s=-1e9;for(let c of e)n=Math.min(n,c[1]),s=Math.max(s,c[1]);let r=Math.max(0,Qn(n)),o=Math.min(629,Qn(s)),a=0;for(let c=r;c<=o;c++){let l=fo(c),h=[];for(let u=0,f=e.length-1;u<e.length;f=u++){let d=e[u],g=e[f];d[1]>l!=g[1]>l&&h.push((g[0]-d[0])*(l-d[1])/(g[1]-d[1])+d[0])}h.sort((u,f)=>u-f);for(let u=0;u+1<h.length;u+=2){let f=Math.max(0,Math.ceil((h[u]- -1.5)/.05-.5)),d=Math.min(589,Math.floor((h[u+1]- -1.5)/.05-.5));for(let g=f;g<=d;g++)i[c*590+g]=t,a++}}return a}function Ws(i){let e=[],t={set(s){e.push(s)}},n=new Proxy({},{set(s,r){return e.push(+r),!0}});return zt(n,i,1),e}var Fi=(i,e,t,n)=>{let s=Math.hypot(e[0]-i[0],e[1]-i[1])||1,r=(e[0]-i[0])/s,o=(e[1]-i[1])/s,a=-o,c=r;return[[i[0]+a*t,i[1]+c*t],[e[0]+a*t,e[1]+c*t],[e[0]+a*n,e[1]+c*n],[i[0]+a*n,i[1]+c*n]]};function W0(i,e){let t=[i[1][0]-i[0][0],i[1][1]-i[0][1]],n=[i[3][0]-i[0][0],i[3][1]-i[0][1]],s=Math.hypot(t[0],t[1])||1e-6,r=Math.hypot(n[0],n[1])||1e-6,o=Math.max(e,-s/2+.005),a=Math.max(e,-r/2+.005),c=[t[0]/s*o,t[1]/s*o],l=[n[0]/r*a,n[1]/r*a];return[[i[0][0]-c[0]-l[0],i[0][1]-c[1]-l[1]],[i[1][0]+c[0]-l[0],i[1][1]+c[1]-l[1]],[i[2][0]+c[0]+l[0],i[2][1]+c[1]+l[1]],[i[3][0]-c[0]+l[0],i[3][1]-c[1]+l[1]]]}var va=(i,e)=>W0(i,-e);function gr(i,e){let t=1e9;for(let n of[i,e])for(let s=0;s<n.length;s++){let r=n[s],o=n[(s+1)%n.length],a=-(o[1]-r[1]),c=o[0]-r[0],l=Math.hypot(a,c)||1,h=1e9,u=-1e9,f=1e9,d=-1e9;for(let x of i){let p=(x[0]*a+x[1]*c)/l;h=Math.min(h,p),u=Math.max(u,p)}for(let x of e){let p=(x[0]*a+x[1]*c)/l;f=Math.min(f,p),d=Math.max(d,p)}let g=Math.min(u,d)-Math.max(h,f);if(g<=0)return 0;t=Math.min(t,g)}return t}function G0(i){let e=new Float32Array(371700),t=1e6;for(let r=0;r<e.length;r++)e[r]=i[r]?0:t;let n=.05,s=.05*1.4142;for(let r=1;r<629;r++)for(let o=1;o<589;o++){let a=r*590+o,c=e[a];c&&(c=Math.min(c,e[a-1]+n,e[a-590]+n,e[a-590-1]+s,e[a-590+1]+s),e[a]=c)}for(let r=628;r>0;r--)for(let o=588;o>0;o--){let a=r*590+o,c=e[a];c&&(c=Math.min(c,e[a+1]+n,e[a+590]+n,e[a+590+1]+s,e[a+590-1]+s),e[a]=c)}return e}function V0(i,e,t,n){let s=new Uint8Array(371700),r=new Int32Array(590*630),o=0,a=0,c=l=>!s[l]&&(i[l]>=e||n&&n[l]&&i[l]>.2);for(let l of t)c(l)&&(s[l]=1,r[a++]=l);for(;o<a;){let l=r[o++];for(let h of[l-1,l+1,l-590,l+590])h>0&&h<s.length&&c(h)&&(s[h]=1,r[a++]=h)}return s}function X0(i){let{MODEL:e,items:t,zones:n,register:s,baseFor:r,ceilFor:o,seeds:a}=i,c=[],l=(p,m,v,_={})=>c.push({sev:p,kind:m,msg:v,..._}),h=(p,m,v)=>{for(let _ of n[p]||[])if(m>=_.r[0]&&m<=_.r[2]&&v>=_.r[1]&&v<=_.r[3])return _;return null},u=(p,m,v)=>{let _=h(p,m,v);if(_)return _.name;let y=(e[p]?.rooms||[]).find(T=>uo(m,v,T.poly));return y?y.name:null},f={levels:{},rooms:[],inventory:[]},d={};Object.defineProperty(f,"nav",{value:d,enumerable:!1});for(let p of s){if(p.external||p.level==="roof")continue;let[m,v]=p.pt,_=e[p.level].walls.some(T=>uo(m,v,T.outer)&&!(T.holes||[]).some(S=>uo(m,v,S))),y=(e[p.level].rooms||[]).some(T=>uo(m,v,T.poly));(_||!y)&&l("critical","missing-space",`${p.name} (${p.level}) from the drawings has no room in the model at its drawn position`,{level:p.level,at:p.pt})}for(let p of["GF","FF"]){let m=e[p],v=590*630,_=new Uint8Array(v),y=new Uint8Array(v),T=new Uint8Array(v),S=new Uint8Array(v),A=new Uint8Array(v);for(let N of m.walls){zt(_,N.outer,1);for(let D of N.holes||[])zt(_,D,0)}for(let N of m.windows){let D=Fi(N.a,N.b,Math.min(N.t0,-.06),Math.max(N.t1,.06));zt(_,D,1),N.screen&&zt(y,D,1),zt(T,Fi(N.a,N.b,Math.min(N.t0,-.1),Math.max(N.t1,.1)),1)}for(let N of i.extraWalls?.[p]||[])zt(_,Fi(N[0],N[1],-.04,.04),1);for(let N of i.posts?.[p]||[])zt(_,[[N[0]-.13,N[1]-.13],[N[0]+.13,N[1]-.13],[N[0]+.13,N[1]+.13],[N[0]-.13,N[1]+.13]],1);for(let N of m.rooms)zt(S,N.poly,1);for(let N of i.floors?.[p]||[]){let D=new Uint8Array(v);zt(D,N.outer,1);for(let $ of N.holes||[])zt(D,$,0);for(let $=0;$<v;$++)D[$]&&(S[$]=1)}for(let N=0;N<3;N++){let D=S.slice();for(let $=590;$<v-590;$++)!D[$]&&(D[$-1]||D[$+1]||D[$-590]||D[$+590])&&(S[$]=1)}let C=p==="FF"?e.voids.map(N=>N.poly):[],b=new Uint8Array(v);for(let N of C)zt(b,N,1);for(let N of i.stairHoles?.[p]||[])zt(b,N,1);let M=m.doors.map((N,D)=>{let $=[(N.c[0]-N.h[0])/N.w,(N.c[1]-N.h[1])/N.w],ge=[-$[1],$[0]],_e=N.side,Ue=Fi(N.h,N.c,N.t0-.03,N.t1+.03);zt(_,Ue,0),zt(S,Ue,1),zt(A,Fi(N.h,N.c,N.t0-.45,N.t1+.45),1);let j=[N.h.slice()];for(let se=0;se<=10;se++){let ne=se/10*Math.PI/2;j.push([N.h[0]+($[0]*Math.cos(ne)+_e*ge[0]*Math.sin(ne))*N.w,N.h[1]+($[1]*Math.cos(ne)+_e*ge[1]*Math.sin(ne))*N.w])}let ee=N.w<.62,F=ee?.45:ho.secondary,Me=[Fi(N.h,N.c,N.t1,N.t1+F),Fi(N.h,N.c,N.t0-F,N.t0)];return{i:D,d:N,u:$,n:ge,opening:Ue,sector:j,sides:Me,small:ee,mid:[(N.h[0]+N.c[0])/2,(N.h[1]+N.c[1])/2]}}),P=t.filter(N=>N.level===p||p==="GF"&&(N.level==="court"||N.level==="planter")),L=(N,D,$)=>r($||p,N,D);for(let N of P){let D=L(N.x,N.y,N.level);N.floor=D,N.indoor=N.level===p,N.flat=Ew.test(N.type)||N.z1-N.z0<.06,N.mounted=Sw.test(N.type),N.blocking=!N.hang&&!N.flat&&!N.mounted&&N.z0-D<.45&&N.z1-D>.12,N.room=u(p,N.x,N.y)}let O=new Int16Array(v);P.forEach((N,D)=>{N.blocking&&zt(O,N.poly,D+1)});for(let[N,D]of P.entries()){let $={level:p,id:D.id,type:D.type,at:[+D.x.toFixed(2),+D.y.toFixed(2)],room:D.room},ge=H0(D.type);f.inventory.push({id:D.id,type:D.type,level:p,room:D.room,x:+D.x.toFixed(2),y:+D.y.toFixed(2)}),!S[Qn(D.y)*590+Li(D.x)]&&!D.mounted&&D.indoor&&l("critical","outside-room",`${D.type} sits outside every room`,$),ge.rooms&&D.room&&!ge.rooms.test(D.room)&&l("warn","wrong-room",`${D.type} is in "${D.room}", where it does not belong`,$),b[Qn(D.y)*590+Li(D.x)]&&!D.hang&&!D.mounted&&l("critical","no-floor",`${D.type} stands over a void / stair opening (no floor under it)`,$);let Ue=D.indoor?o(p,D.x,D.y):99;if(D.z1>Ue+.03&&l("critical","ceiling",`${D.type} passes through the ceiling by ${Math.round((D.z1-Ue)*100)} cm`,$),!D.hang&&!D.mounted){let ne=D.z0-D.floor;if(ne>.04&&ww.test(D.type)){let le=!1;for(let Ae of Ws(bl(D.poly,.08)))if(_[Ae]){le=!0;break}le||l("critical","floating",`${D.type} is wall-hung but not against a wall`,$)}else ne>.04&&(P.find(Ae=>Ae!==D&&Ae.blocking&&uo(D.x,D.y,Ae.poly)&&Math.abs(Ae.z1-D.z0)<.06)||l("critical","floating",`${D.type} floats ${Math.round(ne*100)} cm above the floor`,$));ne<-.04&&l("critical","buried",`${D.type} is sunk ${Math.round(-ne*100)} cm into the floor`,$)}if(D.hang){Math.abs(D.z1-Ue)>.08&&l("warn","hang",`${D.type} does not meet the ceiling (${Math.round((Ue-D.z1)*100)} cm gap)`,$);let ne=D.z0-D.floor,le=P.some(Ae=>Ae.blocking&&(uo(D.x,D.y,Ae.poly)||gr(D.poly,Ae.poly)>.25))||b[Qn(D.y)*590+Li(D.x)];ne<2.05&&!le&&l("critical","head-height",`${D.type} hangs ${ne.toFixed(2)} m above a walking area`,$)}let j=Ws(va(D.poly,.03)),ee=0,F=0;for(let ne of j)_[ne]&&ee++,T[ne]&&F++;let Me=Math.max(Math.hypot(D.poly[1][0]-D.poly[0][0],D.poly[1][1]-D.poly[0][1]),Math.hypot(D.poly[2][0]-D.poly[1][0],D.poly[2][1]-D.poly[1][1])),se=ee*.05*.05/Math.max(.2,Me);if(!D.flat&&se>(D.mounted?.07:.025)&&!D.hang&&l(se>.08?"critical":"warn",F>ee*.5?"window-intersect":"wall-intersect",`${D.type} cuts ${Math.round(se*100)} cm into ${F>ee*.5?"glazing":"a wall"}`,$),D.flat&&ee*.05*.05>(D.type==="shower"?.16:.06)&&l("warn","wall-intersect",`${D.type} runs under a wall (${(ee*.05*.05).toFixed(2)} m\xB2)`,$),D.mounted&&D.type!=="curtain"){let ne=1e9;for(let le of Ws(D.poly.length?bl(D.poly,.12):D.poly))if(_[le]){ne=0;break}if(ne)l("warn","unmounted",`${D.type} is not on a wall`,$);else if(/Wall|Panel/.test(D.type)){let le=0,Ae=bl(D.poly,.1);for(let ve of Ws(Ae))_[ve]&&le++;le*.05*.05<Me*.045&&l("warn","overhang",`${D.type} is wider than the wall behind it`,$)}if(/^(art|art2|mirror|wallSconce|displayNiche)$/.test(D.type)){let le=0;for(let Ae of Ws(bl(D.poly,.1)))T[Ae]&&le++;le>6&&l("critical","window-intersect",`${D.type} hangs across a window`,$)}}if(D.blocking||D.type==="curtain"||D.mounted)for(let ne of M){let le=va(D.poly,.02);if(gr(le,ne.opening)>.03){l("critical","door-blocked",`${D.type} stands in doorway D${ne.i} (${u(p,ne.mid[0]+ne.n[0]*.5,ne.mid[1]+ne.n[1]*.5)||"?"} / ${u(p,ne.mid[0]-ne.n[0]*.5,ne.mid[1]-ne.n[1]*.5)||"?"})`,{...$,door:ne.i});continue}if(D.blocking){if(!ne.d.slide&&Rw(le,ne)){l("critical","door-swing",`${D.type} is inside the swing of door D${ne.i}`,{...$,door:ne.i});continue}for(let Ae of ne.sides){let ve=gr(le,Ae);if(ve>.06&&Cw(_,D,ne)){l(ne.small?"warn":"critical","door-approach",`${D.type} stands in the approach to door D${ne.i} (${Math.round(ve*100)} cm into the ${ne.small?45:90} cm clear zone)`,{...$,door:ne.i});break}}}}if(!D.hang&&!D.mounted)for(let ne of i.stairZones?.[p]||[])gr(va(D.poly,.02),ne.poly)>.03&&l("critical","stair-blocked",`${D.type} obstructs ${ne.name}`,$)}for(let N=0;N<P.length;N++)for(let D=N+1;D<P.length;D++){let $=P[N],ge=P[D];if($.flat||ge.flat||$.mounted&&ge.mounted||$.hang&&ge.hang||Math.min($.z1,ge.z1)-Math.max($.z0,ge.z0)<.04||Math.hypot($.x-ge.x,$.y-ge.y)>6)continue;let _e=gr(va($.poly,.01),va(ge.poly,.01));if(!_e)continue;let Ue=$.mounted||ge.mounted?.09:.03;($.type==="curtain"||ge.type==="curtain")&&(Ue=.12);for(let[j,ee,F]of Tw)(j.test($.type)&&ee.test(ge.type)||j.test(ge.type)&&ee.test($.type))&&(Ue=F);if($.hang||ge.hang){let j=$.hang?$:ge,ee=$.hang?ge:$;if(j.z0>=ee.z1-.02)continue;Ue=.02}_e>Ue&&l(_e>.12?"critical":"warn","item-overlap",`${$.type} and ${ge.type} overlap by ${Math.round(_e*100)} cm`,{level:p,id:$.id,id2:ge.id,type:$.type,at:[+(($.x+ge.x)/2).toFixed(2),+(($.y+ge.y)/2).toFixed(2)],room:$.room})}let B=new Uint8Array(v),W=new Uint8Array(v),z=new Uint8Array(v),J=i.exterior?.[p];for(let N=0;N<v;N++){let D=(S[N]||J&&J(Ma(N%590),fo(N/590|0)))&&(!_[N]||y[N])&&!b[N];B[N]=D?1:0,W[N]=D?0:1,z[N]=D&&!O[N]?0:1}for(let N of i.stairZones?.[p]||[])N.walk&&(zt(B,N.poly,1),Ws(N.poly).forEach(D=>{_[D]||(W[D]=0,O[D]||(z[D]=0))}));let X=G0(W),ie=G0(z),pe=(a[p]||[]).map(([N,D])=>Qn(D)*590+Li(N)),me=[ho.walker,.6,.75,ho.secondary,1,ho.primary],Ne=me.map(N=>V0(ie,N/2-.026,pe,A)),Ye=me.map(N=>V0(X,N/2-.026,pe,A)),te=(n[p]||[]).filter(N=>!N.external);for(let N of te){let D=0,$=0,ge=0,_e=me.map(()=>0),Ue=me.map(()=>0);for(let se=Qn(N.r[1]);se<=Qn(N.r[3]);se++)for(let ne=Li(N.r[0]);ne<=Li(N.r[2]);ne++){let le=se*590+ne;B[le]&&h(p,Ma(ne),fo(se))===N&&(D++,z[le]||$++,ie[le]>=.22&&ge++,me.forEach((Ae,ve)=>{Ne[ve][le]&&_e[ve]++,Ye[ve][le]&&Ue[ve]++}))}let j=me.filter((se,ne)=>_e[ne]>8).pop()||0,ee=me.filter((se,ne)=>Ue[ne]>8).pop()||0,F={level:p,name:N.name,area:+(D*.05*.05).toFixed(1),furnished:+((D-$)*.05*.05).toFixed(1),route:j,routeArch:ee,usable:D?Math.round(100*_e[0]/Math.max(1,ge)):0,items:P.filter(se=>h(p,se.x,se.y)===N).length};f.rooms.push(F);let Me=[(N.r[0]+N.r[2])/2,(N.r[1]+N.r[3])/2];if(!D){l("critical","missing-space",`${N.name} has no floor area in the model`,{level:p,at:Me});continue}if(!j)l("critical","inaccessible",`${N.name} cannot be reached on foot`,{level:p,at:Me,room:N.name});else{let se=N.primary?ho.primary:ho.secondary;j<se&&ee>j?l(j<.75?"critical":"warn","circulation",`route into ${N.name} narrows to ${j*1e3|0} mm because of furniture (the walls allow ${ee*1e3|0} mm; target ${se*1e3|0})`,{level:p,at:Me,room:N.name}):j<se&&l("info","arch-limit",`${N.name}: the architecture itself gives a ${ee*1e3|0} mm route (target ${se*1e3|0} mm)`,{level:p,at:Me,room:N.name}),F.usable<80&&l("warn","trapped-floor",`${N.name}: only ${F.usable}% of the open floor can be walked to \u2014 furniture cuts part of it off`,{level:p,at:Me,room:N.name})}}let ue=(N,D,$)=>{let ge=0,_e=0,Ue=0,j=0,ee=new Set;for(let F of Ws(N)){if(ge++,_[F]||!B[F]){Ue++;continue}O[F]&&P[O[F]-1]!==D&&!($&&$.test(P[O[F]-1].type))?(_e++,ee.add(P[O[F]-1].type)):Ne[0][F]&&j++}return{n:ge,bad:_e,w:Ue,reach:j,who:[...ee]}};for(let N of P){let D=H0(N.type);if(!D.front&&!D.bed&&!D.ring&&!D.sides)continue;let $={level:p,id:N.id,type:N.type,at:[+N.x.toFixed(2),+N.y.toFixed(2)],room:N.room},ge=N.poly,_e=(ee,F)=>Fi(ge[ee],ge[(ee+1)%4],-F,0),Ue=Aw(N),j=(ee,F,Me,se,ne="critical")=>{let le=ue(ee,N,se);return le.n?le.bad/le.n>.12?(l(ne,"clearance",`${Me} of ${N.type} is obstructed by ${le.who.join(", ")} (needs ${F*1e3|0} mm)`,$),!1):le.w/le.n>.3?(l("info","arch-limit",`${Me} of ${N.type}: walls leave less than ${F*1e3|0} mm here`,$),!1):le.reach?!0:(l("critical","clearance",`${Me} of ${N.type} cannot be reached`,$),!1):!0};if(D.front&&j(_e(Ue,D.front),D.front,"the front",/^(kitchenRun|tallUnit|fridge)$/.test(N.type)?/^(rug|stool|kitchenRun|tallUnit|fridge)/:/^(rug|stool|pouf)/),D.sides&&(j(_e((Ue+0)%4,D.sides),D.sides,"the working side",/^stool/),j(_e((Ue+2)%4,D.sides),D.sides,"the far side",/^stool/)),D.bed){let ee=ue(_e((Ue+1)%4,D.bed),N,/^(nightstand|rug)/),F=ue(_e((Ue+3)%4,D.bed),N,/^(nightstand|rug)/),Me=ee.n&&(ee.bad+ee.w)/ee.n<.2,se=F.n&&(F.bad+F.w)/F.n<.2,ne=N.type==="singleBed";(ne?Me||se:Me&&se)||l(ee.bad+F.bad?"critical":"info",ee.bad+F.bad?"clearance":"arch-limit",`${N.type}: ${ne?"no side":"one side"} has the ${D.bed*1e3|0} mm access strip${ee.bad+F.bad?" (blocked by "+[...ee.who,...F.who].join(", ")+")":" (wall)"}`,$),j(_e(Ue,.6),.6,"the foot",/^(rug|bench|pouf)/,"warn")}if(D.ring)for(let ee=0;ee<4;ee++)j(_e(ee,D.ring),D.ring,"the space around",/^(diningChair|rug)/,"warn")}f.levels[p]={items:P.length,blocking:P.filter(N=>N.blocking).length,doors:M.length},d[p]={dF:ie,wall:_,screen:y,doorMask:A,walk:B,doors:M}}let g=new Uint8Array(590*630);for(let p of e.GF.walls)zt(g,p.outer,1);for(let p of e.GF.rooms)zt(g,p.poly,1);for(let p of t.filter(m=>!["GF","FF"].includes(m.level))){if(["court","planter"].includes(p.level)||f.inventory.push({id:p.id,type:p.type,level:p.level,room:p.level,x:+p.x.toFixed(2),y:+p.y.toFixed(2)}),p.level==="roof")continue;let m={level:"GF",id:p.id,type:p.type,at:[+p.x.toFixed(2),+p.y.toFixed(2)],room:p.level},v=0;for(let _ of Ws(p.poly))g[_]&&v++;v>3&&l("critical","tree-building",`${p.type} (${p.level}) intersects the building footprint`,m);for(let _ of e.GF.doors){let y=[(_.c[0]-_.h[0])/_.w,(_.c[1]-_.h[1])/_.w];for(let T of[Fi(_.h,_.c,_.t1,_.t1+1.2),Fi(_.h,_.c,_.t0-1.2,_.t0)])gr(p.trunk||p.poly,T)>.05&&l("critical","door-approach",`${p.type} (${p.level}) stands in front of an external door`,m)}}let x=p=>c.filter(m=>m.sev===p).length;return f.summary={items:t.length,critical:x("critical"),warn:x("warn"),info:x("info"),register:s.length},f.issues=c,f}var bl=W0;function Aw(i){return 2}function Rw(i,e){if(gr(i,e.sector)<=.04)return!1;let t=e.d.h,n=e.d.w,s=e.d.side,r=e.u,o=e.n;for(let u=0;u<i.length;u++)for(let f=0;f<=1;f+=.1){let d=i[u][0]+(i[(u+1)%i.length][0]-i[u][0])*f-t[0],g=i[u][1]+(i[(u+1)%i.length][1]-i[u][1])*f-t[1],x=d*r[0]+g*r[1],p=(d*o[0]+g*o[1])*s;if(x>.03&&p>.03&&Math.hypot(x,p)<n-.03)return!0}let a=(i[0][0]+i[2][0])/2-t[0],c=(i[0][1]+i[2][1])/2-t[1],l=a*r[0]+c*r[1],h=(a*o[0]+c*o[1])*s;return l>0&&h>0&&Math.hypot(l,h)<n}function Cw(i,e,t){for(let s=1;s<24;s++){let r=e.x+(t.mid[0]-e.x)*s/24,o=e.y+(t.mid[1]-e.y)*s/24;if(Math.hypot(r-t.mid[0],o-t.mid[1])<.3)break;if(i[Qn(o)*590+Li(r)])return!1}return!0}var ba={RES:.05,X0:-1.5,Y0:-1.5,GW:590,GH:630,ix:Li,iy:Qn,cx:Ma,cy:fo};function Sl(i,e,t,n=.24){let r=p=>i.dF[p]>=n||i.doorMask[p]&&i.dF[p]>.2,o=p=>{let m=-1,v=1e9,_=Li(p[0]),y=Qn(p[1]);for(let T=y-14;T<=y+14;T++)for(let S=_-14;S<=_+14;S++){let A=T*590+S;if(A<0||A>=371700||!r(A))continue;let C=Math.hypot(S-_,T-y);C<v&&(v=C,m=A)}return m},a=o(e),c=o(t);if(a<0||c<0)return null;let l=new Int32Array(371700).fill(-1),h=new Float32Array(371700).fill(1e9),u=[a];h[a]=0,l[a]=a;let f=0,d=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.42],[1,-1,1.42],[-1,1,1.42],[-1,-1,1.42]];for(;f<u.length;){let p=u[f++],m=p%590,v=p/590|0;for(let[_,y,T]of d){let S=(v+y)*590+m+_;if(S<0||S>=371700||!r(S)||_&&y&&(!r(v*590+m+_)||!r((v+y)*590+m)))continue;let A=h[p]+T*(1+.6/Math.max(.2,i.dF[S]));A<h[S]-1e-4&&(h[S]=A,l[S]=p,u.push(S))}}if(l[c]<0)return null;let g=[];for(let p=c;p!==a;p=l[p])g.push([Ma(p%590),fo(p/590|0)]);g.push([Ma(a%590),fo(a/590|0)]),g.reverse();let x=[g[0]];for(let p=5;p<g.length-1;p+=5)x.push(g[p]);return x.push(g[g.length-1]),x.push(t),x}function Y0(i,e){let n=new Uint8Array(371700),s=new Uint8Array(371700);for(let l of i.doors)zt(s,l.opening,1);let r=l=>i.walk[l]&&!s[l]&&!i.wall[l],o=[Qn(e[1])*590+Li(e[0])];if(!r(o[0]))return null;n[o[0]]=1;let a=0;for(;a<o.length;){let l=o[a++];for(let h of[l-1,l+1,l-590,l+590])h>0&&h<371700&&!n[h]&&r(h)&&(n[h]=1,o.push(h))}let c=n.slice();for(let l=0;l<4;l++){let h=c.slice();for(let u=590;u<371110;u++)!h[u]&&(h[u-1]||h[u+1]||h[u-590]||h[u+590])&&(c[u]=1)}return c}var _d="#d9d0c1",Pw="#c9bda8";var Iw="#7d8062",Fw="#a3978a";var q0=[["kitchenRun",6.2,7.385,0,{w:4.9,sink:1.05,upper:!0,mat:"walnut"},"GF"],["island",6.25,9.17,0,{w:2.8,d:.62,stools:4},"GF"],["linearPendant",6.25,9.17,0,{w:2.2,drop:2.2},"GF"],["tvWall",6.26,18.585,180,{w:2.38,h:4.15},"GF"],["rug",6.1,15.95,0,{w:4.4,d:3.6},"GF"],["sofaVelvet",6.26,14.25,0,{col:_d},"GF"],["sofaVelvet",4.25,16,90,{col:_d},"GF"],["coffeeRound",6.26,16,0,{w:1.2},"GF"],["drum",4.3,14.35,0,{w:.45},"GF"],["floorLamp",4.75,13.75,0,{},"GF"],["console",6.26,13.5,180,{w:1.9},"GF"],["pouf",7.05,17.2,0,{col:Iw},"GF"],["pendant",6.1,15.9,0,{drop:3.4,r:1.1},"GF"],["art2",6.26,18.925,0,{w:1.6,h:1,y:1.35},"GF"],["lounge",1.4,9.15,70,{},"GF"],["drumStone",1.2,8.15,0,{w:.45,h:.5},"GF"],["plantReal",1.25,10.3,0,{scale:1.1},"GF"],...[[8.62,9.9],[8.62,17.75]].map(([i,e])=>["curtain",i,e,-90,{w:.5,h:4.1},"GF"]),["art",7.6,20.325,180,{w:1.3,h:.95,y:1.35},"GF"],["art",13.9,18.895,0,{w:1.5,h:1.1,y:1.3},"GF"],["console",8.37,21.75,90,{w:1.6},"GF"],["mirror",8.18,21.75,90,{w:1.1,h:1.5,y:1.05},"GF"],["bench",12.36,22,-90,{w:1.6},"GF"],["rug",10.35,21.75,0,{w:2.4,d:1.7},"GF"],["pendant",10.3,22.4,0,{drop:3.3,r:.75},"GF"],["rug",17.45,22,0,{w:3.3,d:4.4},"GF"],["diningTable",17.45,22,90,{w:2.6,d:1.1},"GF"],...[-.8,0,.8].flatMap(i=>[["diningChair",16.62,22+i,90,{},"GF"],["diningChair",18.28,22+i,-90,{},"GF"]]),["diningChairLeather",17.45,20.42,0,{},"GF"],["diningChairLeather",17.45,23.58,180,{},"GF"],["sideboard",16.75,25.01,180,{w:2.2},"GF"],["art",16.75,25.235,180,{w:1.6,h:1.1,y:1.25},"GF"],["linearPendant",17.45,22,90,{w:2,drop:2.45},"GF"],["ceilingRaft",17.45,22,0,{w:3,d:4.6},"GF"],["rugMajlis",22.85,21.7,0,{w:3,d:5.2},"GF"],["marbleWall",23.68,25.26,180,{w:2.6,h:4.15},"GF"],["displayNiche",22.05,25.27,180,{w:.5,h:3,y:.5},"GF"],["displayNiche",25.3,25.27,180,{w:.5,h:3,y:.5},"GF"],["panelWall",19.79,22,90,{w:3.1,h:4.15},"GF"],["wallSconce",19.82,20.75,90,{h:1.6,y:1.3},"GF"],["wallSconce",19.82,23.25,90,{h:1.6,y:1.3},"GF"],["panelWall",25.73,18.36,-90,{w:2.1,h:4.15,art:!1},"GF"],["panelWall",25.73,22.05,-90,{w:1.1,h:4.15,art:!1},"GF"],["wallSconce",25.7,22.05,-90,{h:1.6,y:1.3},"GF"],...[19.62,21.3,22.8,24.5].map(i=>["curtain",25.6,i,-90,{w:.55,h:4.1},"GF"]),["curtain",22.2,17.42,0,{w:.5,h:4.1},"GF"],["curtain",25.2,17.42,0,{w:.5,h:4.1},"GF"],["curvedSofa",20.6,22,90,{w:2.4},"GF"],["curvedSofa",24.95,20.45,-90,{w:2.2},"GF"],["curvedSofa",24.95,23.65,-90,{w:2.2},"GF"],["facetDrum",25,22.05,0,{w:.45,h:.52},"GF"],["tubChair",22.75,18.25,0,{},"GF"],["tubChair",24.55,18.25,0,{},"GF"],["facetDrum",23.65,18.1,0,{w:.42,h:.5},"GF"],["smokedTable",22.8,20.6,0,{w:1.3},"GF"],["smokedTable",22.8,22.9,0,{w:1.1},"GF"],["arcPendant",22.85,21.7,90,{drop:.3,w:3.3,d:1.35},"GF"],["art",19.795,26.3,90,{w:.9,h:1.1,y:1.3},"GF"],["vanity",22.8,27.08,180,{w:1.9,n:2},"GF"],["wc",24.41,27.04,180,{},"GF"],["vanity",25.3,26.57,180,{w:.6,n:1},"GF"],["headPanel",.735,25.45,90,{w:3.5,h:2.6},"GF"],["bed",1.94,25.45,90,{w:1.8},"GF"],["nightstand",1,23.98,90,{},"GF"],["nightstand",1,26.92,90,{},"GF"],["rug",2.7,25.45,0,{w:2.6,d:3.3},"GF"],["bench",3.32,25.45,90,{w:1.4},"GF"],["tvUnit",5.19,25.3,-90,{w:1.8},"GF"],["curtain",1.75,27.22,180,{w:.5,h:4.1},"GF"],["curtain",4.4,27.22,180,{w:.5,h:4.1},"GF"],["wardrobe",4.38,20.9,0,{w:2.2},"GF"],["wardrobe",6.83,22.52,180,{w:2.2},"GF"],["vanity",2.37,20.845,0,{w:1.2,n:1},"GF"],["wc",2.38,22.545,180,{},"GF"],["shower",1.1,21.72,0,{w:.8,d:2,noGlass:!0},"GF"],["kitchenRun",12.56,1.225,0,{w:4.3,hob:0,upper:!0},"GF"],["kitchenRun",14.435,3.72,-90,{w:4.3,upper:!0},"GF"],["kitchenRun",12.8,6.475,180,{w:3.3,sink:.2},"GF"],["tallUnit",10.69,3,90,{w:1.8},"GF"],["fridge",10.72,4.37,90,{},"GF"],["island",12.56,3.95,90,{w:2.2,d:.7,stools:0},"GF"],["linearPendant",12.56,3.95,90,{w:1.6,drop:2.3},"GF"],["shelving",6.47,6.63,180,{w:2.1},"GF"],["shelving",9,6.63,180,{w:2.1},"GF"],["singleBed",9.28,3.49,180,{},"GF"],["nightstand",8.1,4.43,180,{},"GF"],["wardrobe",9.83,1.43,-90,{w:1,h:2.4},"GF"],["wardrobe",6.02,1.23,0,{w:1.4,h:2.4},"GF"],["wc",5.72,4.345,180,{},"GF"],["vanity",6.675,3.3,-90,{w:.6,n:1},"GF"],["shower",6.56,4.24,0,{w:.75,d:.75},"GF"],["washer",1.4,3.04,180,{},"GF"],["washer",2.05,3.04,180,{},"GF"],["kitchenRun",2.97,3.04,180,{w:1.1,sink:0},"GF"],["shelving",.9,1.75,90,{w:1.5},"GF"],["shelving",1.33,4.93,180,{w:1.2},"GF"],["shelving",2.9,3.81,0,{w:1.2},"GF"],["wc",1.45,5.675,0,{},"GF"],["vanity",1.2,7.075,180,{w:.7,n:1},"GF"],["shelving",19.5,1.09,0,{w:1.6},"GF"],["shelving",22,1.09,0,{w:1.4},"GF"],["mirror",24.3,3.02,0,{w:2.2,h:1.5,y:1.05},"GF"],["treadmill",18.55,4.3,0,{},"GF"],["treadmill",19.75,4.3,0,{},"GF"],["spinBike",21.95,4.5,0,{},"GF"],["weightBench",20.3,2.75,90,{},"GF"],["dumbbellRack",23.92,3.31,0,{},"GF"],["cableMachine",18.03,2.5,90,{},"GF"],["rowingMachine",24.45,4.55,90,{},"GF"],["saunaBench",25,1.86,-90,{w:1.9},"GF"],["saunaHeater",23.38,2.6,0,{},"GF"],["headPanel",.675,3.3,90,{w:3.5,h:2.5},"FF"],["bed",1.87,3.3,90,{w:1.8},"FF"],["nightstand",.95,1.83,90,{},"FF"],["nightstand",.95,4.77,90,{},"FF"],["rug",2.65,3.3,0,{w:2.6,d:3.3},"FF"],["tvUnit",4.47,2.2,-90,{w:1.8},"FF"],["chairSheen",1.5,6.15,160,{col:Pw},"FF"],["drum",2.35,6.3,0,{w:.42},"FF"],["curtain",2.15,1,0,{w:.45,h:3.6},"FF"],["curtain",4,1,0,{w:.45,h:3.6},"FF"],["shower",5.8,1.33,0,{w:1.7,d:.85,noGlass:!0},"FF"],["vanity",5.145,2.2,90,{w:.6,n:1},"FF"],["wc",6.545,2.2,-90,{},"FF"],["wardrobe",5.88,4.93,180,{w:1.9},"FF"],["shower",8.14,1.33,0,{w:1.7,d:.85,noGlass:!0},"FF"],["wc",7.375,2.2,90,{},"FF"],["vanity",8.775,2.1,-90,{w:.6,n:1},"FF"],["wardrobe",8.06,4.93,180,{w:1.9},"FF"],["headPanel",14.745,2.9,-90,{w:3.5,h:2.5,mat:"fabSage"},"FF"],["bedSage",13.56,2.9,-90,{w:1.8},"FF"],["nightstand",14.47,1.43,-90,{},"FF"],["nightstand",14.47,4.37,-90,{},"FF"],["rugSage",12.75,2.9,0,{w:2.6,d:3.3},"FF"],["tvUnit",9.49,2.2,90,{w:1.8},"FF"],["desk",11.6,4.93,180,{w:1.3},"FF"],["curtain",10.65,1,0,{w:.5,h:3.6},"FF"],["curtain",13.3,1,0,{w:.5,h:3.6},"FF"],["headPanel",19.12,2.875,0,{w:3,h:2.5},"FF"],["bed",19.12,4.07,0,{w:1.6},"FF"],["nightstand",17.87,3.1,0,{},"FF"],["nightstand",20.44,3.1,0,{},"FF"],["rug",19.12,4.85,0,{w:3.1,d:2.6},"FF"],["tvUnit",18.9,6.63,180,{w:1.8},"FF"],["wardrobe",15.29,4.1,90,{w:2.3},"FF"],["wardrobe",16.3,1.19,0,{w:2.4},"FF"],["chairSheen",20.38,6.25,-150,{col:Fw},"FF"],["curtain",20.8,3.2,-90,{w:.4,h:3.6},"FF"],["curtain",20.8,5.2,-90,{w:.4,h:3.6},"FF"],["vanity",18.4,1.145,0,{w:.8,n:1},"FF"],["wc",19.35,1.17,0,{},"FF"],["shower",20.42,1.97,0,{w:.9,d:1.3,noGlass:!0},"FF"],["kitchenRun",7.3,8.935,180,{w:2.8,sink:-.5,upper:!0,mat:"walnut"},"FF"],["tallUnit",6.15,7.85,90,{w:1.4},"FF"],["console",1.85,7.27,0,{w:1.6},"FF"],["art",1.85,7.075,0,{w:1.3,h:.9,y:1.3},"FF"],["art",6.6,20.325,180,{w:1.5,h:1,y:1.25},"FF"],["headPanel",.675,25.45,90,{w:3.5,h:2.5,mat:"fabSage"},"FF"],["bedSage",1.87,25.45,90,{w:1.8},"FF"],["nightstand",.95,23.98,90,{},"FF"],["nightstand",.95,26.92,90,{},"FF"],["rugSage",2.65,25.45,0,{w:2.6,d:3.3},"FF"],["bench",3.28,25.45,90,{w:1.4},"FF"],["tvUnit",5.23,25.3,-90,{w:1.8},"FF"],["curtain",1.75,27.17,180,{w:.5,h:3.6},"FF"],["curtain",4.4,27.17,180,{w:.5,h:3.6},"FF"],["wardrobe",6.98,20.89,0,{w:1.9},"FF"],["wardrobe",6.98,22.53,180,{w:1.9},"FF"],["vanity",2.37,20.845,0,{w:1.2,n:1},"FF"],["wc",2.38,22.545,180,{},"FF"],["shower",1.1,21.72,0,{w:.8,d:2,noGlass:!0},"FF"],["headPanel",22.345,23.1,-90,{w:3.8,h:2.6},"FF"],["bed",21.15,23.1,-90,{w:2},"FF"],["nightstand",22.06,21.53,-90,{},"FF"],["nightstand",22.06,24.67,-90,{},"FF"],["rug",20,23.1,0,{w:3.2,d:3.8},"FF"],["bench",19.72,23.1,-90,{w:1.6},"FF"],["tvWall",15.375,23.1,90,{w:2.8,h:3.6},"FF"],["chairSheen",16.5,21,60,{col:_d},"FF"],["drum",16.2,21.85,0,{w:.42},"FF"],["ceilingRaft",19.2,22.6,0,{w:5.2,d:4.2},"FF"],["curtain",16.15,25.1,180,{w:.45,h:3.6},"FF"],["curtain",18.8,25.1,180,{w:.45,h:3.6},"FF"],["wardrobeWalnut",20.09,17.85,90,{w:3.2},"FF"],["wardrobeWalnut",25.43,17.85,-90,{w:3.2},"FF"],["dressIsland",22.76,17.6,0,{w:2.2,d:.9},"FF"],["mirror",21.6,19.64,180,{w:1,h:2,y:.25},"FF"],["makeup",25.5,20.9,-90,{},"FF"],["vanity",22.845,23.95,90,{w:1.8,n:2},"FF"],["bathtub",25.3,23.6,0,{},"FF"],["wc",23.35,27.04,180,{},"FF"],["shower",24.98,26.19,0,{w:1.4,d:1.26,noGlass:!0},"FF"],["wardrobe",21.06,27.03,180,{w:2.4},"FF"],["outdoorSofa",22.2,26.75,180,{w:2.4},"roof"],["coffeeRect",22.2,25.5,0,{},"roof"],["lounger",20.6,21.2,180,{},"roof"],["lounger",21.7,21.2,180,{},"roof"],["grass",20.3,26.9,0,{w:.9,seed:3},"roof"],["outdoorSofa",11.6,8.3,0,{w:2.4},"court"],["lounge",10.2,10,60,{},"court"],["lounge",13,10,-60,{},"court"],["coffeeRect",11.6,9.8,0,{},"court"],["lounger",15.4,14.62,90,{},"court"],["lounger",17.9,14.62,90,{},"court"],["drumStone",16.65,14.3,0,{w:.45,h:.4},"court"],["courtTree",14,22.6,0,{h:6.4,r:.72,seed:5},"planter"],...[[13.4,21.2],[14.5,21.5],[13.5,24],[14.5,23.8]].map(([i,e],t)=>["grass",i,e,0,{w:.7,seed:40+t},"planter"]),["courtTree",6.55,24.9,0,{h:4.2,r:.5,seed:9,cards:70},"planter"],...[[6.3,23.7],[6.8,26]].map(([i,e],t)=>["grass",i,e,0,{w:.7,seed:50+t},"planter"]),...[[22.5,14.5],[23.7,14.4],[24.9,14.6],[22.9,15.9],[24.4,16]].map(([i,e],t)=>[t%2?"shrubCard":"grass",i,e,0,{w:.95,seed:60+t},"planter"]),...[16.3,17.1,17.9,18.7].map((i,e)=>["grass",i,25.9,0,{w:.6,seed:30+e},"planter"]),...[22.9,23.8,24.7,25.5].map((i,e)=>["grass",i,27.85,0,{w:.45,seed:35+e},"planter"])],$0=[["carConcept",1.75,31.9,180,{col:"#2b2d30",scale:.92},"site"],["carConcept",4.55,31.9,180,{col:"#cfcdc7",scale:.92},"site"],["washingtonia",8.6,33.8,0,{h:9,seed:11},"site"],["washingtonia",15.6,33,0,{h:10.5,seed:12},"site"],["washingtonia",23.3,32.8,0,{h:11.2,seed:14},"site"],...[[7.2,31.6],[9.2,32.4],[13.4,32.4],[14.6,31.2],[17.3,31.3],[21.2,31.4],[25.4,31.3],[25.6,34.2],[12.6,34.3],[17.6,34.4],[21.5,34.3]].map(([i,e],t)=>[t%3===0?"shrubCard":"grass",i,e,0,{w:.9+t%2*.2,seed:80+t},"site"]),["washingtonia",17.9,10.7,0,{h:12.2,seed:15},"site"],["washingtonia",21.7,11,0,{h:13.2,seed:16},"site"],["washingtonia",24.7,10.3,0,{h:11.6,seed:17},"site"],...[[16.6,9.6],[19.6,12],[23.2,9.4],[25.2,12.2]].map(([i,e],t)=>["grass",i,e,0,{w:.9,seed:95+t},"site"]),["washingtonia",27.95,19.2,0,{h:14.4,seed:18},"site"],["washingtonia",27.95,25.2,0,{h:15,seed:19},"site"]];var vt={fp0:4.8,fp1:5.2,rp0:8.89,rp1:9.41,up:9.75,bal:10.61};function Z0(i){let{M:e,G:t,MODEL:n,b3:s,orientedBox:r,mesh:o,extrude:a,addSeg:c,walkables:l}=i,h=e.facBlack,u=(L,O,B,W,z)=>s(Math.min(L,B),Math.min(O,W),Math.max(L,B),Math.max(O,W),z?vt.rp0:vt.fp0,z?vt.rp1:vt.fp1,h,z?t.ROOF:t.FF),f=(L,O,B,W,z=0,J=[0,0])=>{u(L,O,B,W,!1),u(L+Math.min(0,J[0]*z),O+Math.min(0,J[1]*z),B+Math.max(0,J[0]*z),W+Math.max(0,J[1]*z),!0)};f(2.1,-.15,21.16,.66,.15,[0,-1]),s(2.1,-.15,2.36,.66,vt.fp1,vt.rp0,h,t.FF,!0);let d=n.FF.windows.filter(L=>!L.screen&&Math.abs(L.a[1]-.755)<.2&&Math.abs(L.b[1]-.755)<.2).map(L=>[Math.min(L.a[0],L.b[0])-.12,Math.max(L.a[0],L.b[0])+.12]),g=[];for(let L=2.66;L<17.5;L+=.4)d.some(([O,B])=>L>O-.06&&L<B+.06)||g.push(new nt(.2,vt.rp0-vt.fp1,.42).translate(L,(vt.rp0+vt.fp1)/2,.2));o(Wt(g),e.facWood,t.FF,{name:"north_vertical_fins"});let x=21.16,p=22.9,m=-.15,v=8.3,_=s(x,m,p,v,vt.fp0,vt.fp1,h,t.FF,!1,!0);_.name="balcony_deck";for(let[L,O,B,W]of[[x,m,p,m+.2],[x,v-.2,p,v],[p-.2,m,p,v]])s(L,O,B,W,vt.rp0,vt.rp1,h,t.ROOF);let y=[];for(let L=m+.32;L<v-.25;L+=.16)y.push(new nt(p-x-.2,.2,.04).translate((x+p)/2-.1,vt.rp1-.14,L));o(Wt(y),h,t.ROOF,{name:"balcony_louvres"});for(let[L,O]of[[[p-.06,m+.06],[p-.06,v-.06]],[[x,m+.06],[p,m+.06]],[[x,v-.06],[p,v-.06]]])r(L,O,-.01,.01,vt.fp1,vt.fp1+1.1,e.glassClear,t.FF,"balcony_balustrade").castShadow=!1,c(L,O,vt.fp1,vt.fp1+1.1);f(8.99,7,21.16,8.25,.35,[0,1]),f(8.9,8.25,9.3,18.1),f(9.3,18.1,19.45,18.6),f(5.71,23.1,7.36,23.5),f(15.7,25.3,19.45,25.75),f(12.78,20.35,15.15,20.6),s(4.3,9.7,5.6,13.2,11.9,12.06,h,t.ROOF);let T=i.isExteriorFn("FF");o(i.splitFaces(a(n.parapets.FF,vt.rp1,vt.up),(L,O,B,W,z)=>T(L,O)?i.facadeZone("FF",L,O,W,z):3,5),i.facadeMats(),t.ROOF,{name:"roof_upstand"});let S=[],A=[];for(let L of n.parapets.FF){i.polyEdges(L,vt.rp1,vt.bal);let O=L.outer,B=O.length,W=0;for(let J=0;J<B;J++){let X=O[J],ie=O[(J+1)%B];W+=X[0]*ie[1]-ie[0]*X[1]}let z=W>0?1:-1;for(let J=0;J<B;J++){let X=O[J],ie=O[(J+1)%B],pe=Math.hypot(ie[0]-X[0],ie[1]-X[1]);if(pe<.5)continue;let me=(X[0]+ie[0])/2,Ne=(X[1]+ie[1])/2;if(me<4.4&&Ne>9.3&&Ne<21.2||me>7.2&&me<12.9&&Ne>24.3)continue;let Ye=(ie[0]-X[0])/pe,te=(ie[1]-X[1])/pe,ue=-te*z,N=Ye*z,D=new nt(pe-.04,vt.bal-vt.up,.02);D.rotateY(Math.atan2(-te,Ye)),D.translate(me+ue*.1,(vt.up+vt.bal)/2,Ne+N*.1),S.push(D);let $=new nt(pe-.04,.03,.05);$.rotateY(Math.atan2(-te,Ye)),$.translate(me+ue*.1,vt.up+.015,Ne+N*.1),A.push($)}}let C=o(Wt(S),e.glassClear,t.ROOF,{name:"roof_glass_balustrade",cast:!1});C.userData.keep=!0,o(Wt(A),e.frame,t.ROOF,{name:"balustrade_shoe"}),o(a(n.portal.concat(n.fin),vt.rp1,11.21),[e.facWhite,e.facWhite],t.ROOF,{name:"portal_piers_upper"}),s(7.36,24.4,12.76,26.76,10.76,11.21,e.facWhite,t.ROOF);let b=new Ci([new re(26.76,10.76),new re(24.56,10.76),new re(24.56,9.3)]),M=new Ns(b,{depth:12.36-7.56,bevelEnabled:!1});M.applyMatrix4(new Be().set(0,0,1,7.56,0,1,0,0,1,0,0,0,0,0,0,1)),M.computeVertexNormals();let P=new Te(M,e.facWhiteDS);P.castShadow=P.receiveShadow=!0,P.name="portal_soffit",t.ROOF.add(P),s(7.56,24.4,12.36,24.6,vt.rp0,10.76,e.facWhite,t.ROOF),s(8.6,24.66,12.34,26.5,0,.6,e.granite,t.GF,!1,!0),s(8.3,26.5,12.34,26.85,0,.45,e.granite,t.GF,!1,!0),s(8,26.85,12.34,27.2,0,.3,e.granite,t.GF,!1,!0)}function K0(i){let{M:e,G:t,MODEL:n,b3:s,mesh:r,extrude:o,flat:a,polyEdges:c,walkables:l}=i,h=n.site,[u,f,d,g]=h.plot,x=new Te(new _n(600,600),e.sand);x.rotation.x=-Math.PI/2,x.position.set(13,-.02,15),x.receiveShadow=!0,x.name="surroundings",t.site.add(x),l.push(x),s(u-30,g+.6,d+30,g+8.6,-.03,.02,e.asphalt,t.site,!1,!0),s(u-30,g,d+30,g+.6,-.03,.12,e.kerb,t.site,!1,!0),r(o(h.paving,0,.15),[e.paving,e.paving],t.site,{walk:!0,name:"plot_paving"});let[p,m,v,_]=h.parking;s(p,m,v,_,0,.15,e.drive,t.site,!1,!0).name="parking_two_cars";for(let B of h.beds)r(o([{outer:B,holes:[]}],0,.1),[e.grass,e.soil],t.site,{walk:!0,name:"planting_bed"});let[y,T,S,A]=h.elec;s(y,T,S,A,0,2.9,e.facTaupe,t.site,!0).name="electrical_room",r(o(n.terrace,0,.6),[e.terraceStone,e.terraceStone],t.site,{walk:!0,name:"courtyard_terrace"}),s(14.55,7,14.85,13.7,0,.45,e.terraceStone,t.site,!1,!0),s(14.85,7,15.15,13.4,0,.3,e.terraceStone,t.site,!1,!0),s(14.55,13.4,21.7,13.7,0,.45,e.terraceStone,t.site,!1,!0),s(14.85,13.1,21.7,13.4,0,.3,e.terraceStone,t.site,!1,!0);let C=n.fountain;r(o([{outer:C.outer,holes:[C.inner.slice().reverse()]}],0,.6),[e.coping,e.coping],t.site,{name:"pool_coping"}),r(o([{outer:C.inner,holes:[]}],-.9,-.8),[e.poolTile,e.poolTile],t.site,{name:"pool_floor"});let b=C.inner;for(let B=0;B<b.length;B++){let W=b[B],z=b[(B+1)%b.length];i.orientedBox(W,z,-.02,0,-.9,.5,e.poolTile,t.site)}let M=r(a([{outer:C.inner,holes:[]}],.5),e.water,t.site,{cast:!1,name:"pool_water"});M.userData.keep=!0,c({outer:C.outer,holes:[]},0,1.6);for(let[B,W,z,J]of n.planters){let X=[[B,W],[z,W],[z,J],[B,J]],ie=[[B+.1,W+.1],[B+.1,J-.1],[z-.1,J-.1],[z-.1,W+.1]];r(o([{outer:X,holes:[ie]}],0,.72),[e.coping,e.coping],t.site,{name:"planter"}),r(a([{outer:ie.slice().reverse(),holes:[]}],.64),e.soil,t.site,{cast:!1,walk:!0}),c({outer:X,holes:[]},0,.72)}let P=[[9.6,28.6],[12.6,28.6],[9.6,31.4],[12.6,31.4],[9.6,34],[12.6,34],[9.4,7.6],[14.2,9.5],[14.2,12.6],[16.5,14.1],[20.5,14.1],[15.6,8.4],[25.3,8.4],[25.3,12.8]],L=[],O=[];for(let[B,W]of P){let z=i.groundLevel(B,W);L.push(new Ut(.035,.035,.55,10).translate(B,z+.275,W)),O.push(new Ut(.045,.045,.09,12).translate(B,z+.6,W)),i.extLights.push([B,z+.75,W])}r(Wt(L),e.frame,t.site,{name:"bollards"}),r(Wt(O),e.extLight,t.site,{name:"bollard_lamps",cast:!1})}var ye=i=>document.querySelector(i),yr=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,Fd="villa76-design-v4",Lw=1.62,j0=.22,vd=.5,zi={GF:4.795,FF:8.885,VOID:8.885,GYM:3.495},Nl="balanced";try{Nl=localStorage.getItem("villa76-quality")||"balanced";if(localStorage.getItem("villa76-boot")==="1"&&Nl!=="perf"){Nl="perf";localStorage.setItem("villa76-quality","perf");window.__v76safe=1}if(yr&&Nl==="ultra"){Nl="balanced";localStorage.setItem("villa76-quality","balanced")}localStorage.setItem("villa76-boot","1");setTimeout(()=>{try{localStorage.removeItem("villa76-boot")}catch{}},12e3)}catch{}var Oi={perf:{pr:1.25,shadow:1024,ao:!1,msaa:0,maps:!1,mapSize:256,aoSamples:0},balanced:{pr:1.5,shadow:2048,ao:!yr,msaa:4,maps:!0,mapSize:512,aoSamples:8},ultra:{pr:2,shadow:4096,ao:!0,msaa:4,maps:!0,mapSize:1024,aoSamples:16}}[Nl]||{};xa.maps=Oi.maps;xa.size=Oi.mapSize;var it=new Rc({antialias:!0,powerPreference:"high-performance"});it.setPixelRatio(Math.min(devicePixelRatio,Oi.pr));it.setSize(innerWidth,innerHeight);it.outputColorSpace=_t;it.toneMapping=sa;it.toneMappingExposure=.6;it.shadowMap.enabled=!0;it.shadowMap.type=Vu;it.shadowMap.autoUpdate=!1;it.localClippingEnabled=!0;ye("#view").appendChild(it.domElement);var Ot=new Ls,Dw=new $r(it),It=new Yt(60,innerWidth/innerHeight,.06,1500),Bi=new Ai(-20,20,20,-20,.1,400),cn=It,oe=y0();L0(oe);var Na=new ao;Na.scale.setScalar(5e3);Na.name="sky";Ot.add(Na);var Ld=new Ls,Dd=new ao;Dd.scale.setScalar(5e3);Ld.add(Dd);var Ul=new Te(new Hc(4e3,32),new sn({color:"#8c7f6c"}));Ul.rotation.x=-Math.PI/2;Ul.position.y=-2;Ld.add(Ul);var Md=null,Nd=new Zc("#f6f2ea","#f1ece3",.2);Ot.add(Nd);var Hn=new no("#fff2df",4);Hn.castShadow=!0;Hn.shadow.mapSize.set(Oi.shadow,Oi.shadow);var Mo=Hn.shadow.camera;Mo.left=-27;Mo.right=27;Mo.top=27;Mo.bottom=-27;Mo.near=1;Mo.far=220;Hn.shadow.bias=-3e-4;Hn.shadow.normalBias=.035;Hn.shadow.radius=2.5;Ot.add(Hn,Hn.target);Hn.target.position.set(14,0,17);var Al=[];for(let i=0;i<10;i++){let e=new dr("#ffd7a3",0,9,1.6);e.visible=!1,Ot.add(e),Al.push(e)}var Rl=[];for(let i=0;i<4;i++){let e=new dr("#ffcf94",0,7,1.8);e.visible=!1,Ot.add(e),Rl.push(e)}var cg=[],Nw={day:{el:46,az:205,turb:5,ray:.75,mie:.006,sun:5.2,col:"#ffefd6",hemi:.3,env:.62,exp:.5,envGround:"#d6ccbb"},sunset:{el:7,az:236,turb:7,ray:3,mie:.02,sun:4.2,col:"#ff9a55",hemi:.12,env:.9,exp:.78,envGround:"#8a6f55"},night:{el:-6,az:258,turb:8,ray:1.2,mie:.004,sun:.12,col:"#8ea6dc",hemi:.03,env:.5,exp:.95,envGround:"#15171c"}};function lg(i){let e=i.el*Math.PI/180,t=i.az*Math.PI/180;return new R(Math.sin(t)*Math.cos(e),Math.sin(e),-Math.cos(t)*Math.cos(e))}var fs=null,_i=null,Td=null;function Uw(){if(!(!Oi.ao&&!Oi.msaa))try{if(!it.capabilities.isWebGL2)return;let i=it.getContext();if(!i.getExtension("EXT_color_buffer_float")&&!i.getExtension("EXT_color_buffer_half_float"))return;let e=it.getDrawingBufferSize(new re),t=new xn(e.x,e.y,{type:Kn,samples:Oi.msaa});if(fs=new fl(it,t),Td=new dl(Ot,cn),fs.addPass(Td),Oi.ao){_i=new ma(Ot,cn,e.x,e.y),_i.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.4,scale:1.15,samples:Oi.aoSamples,screenSpaceRadius:!1}),_i.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:8}),_i.blendIntensity=.95;let n=[];_i.overrideVisibility=function(){n.length=0,Ot.traverse(s=>{if(!s.visible)return;let r=s.material;(s.isPoints||s.isLine||s.isLineSegments||s===Na||s.isMesh&&r&&!Array.isArray(r)&&(r.transparent||r.alphaTest>0||r.isShaderMaterial||r.isMeshBasicMaterial))&&(n.push(s),s.visible=!1)})},_i.restoreVisibility=function(){for(let s of n)s.visible=!0},fs.addPass(_i)}fs.addPass(new gl)}catch(i){console.warn("post-processing unavailable",i),fs=null,_i=null}}var Ys=new lt;Ys.name="Villa_76_SH32";Ot.add(Ys);var je={};for(let i of["site","siteExtra","GF","GFceil","FF","FFceil","ROOF"])je[i]=new lt,je[i].name=i,Ys.add(je[i]);var ki={GF:new lt,FF:new lt,site:new lt,siteExtra:new lt,roof:new lt};je.GF.add(ki.GF);je.FF.add(ki.FF);je.ROOF.add(ki.roof);je.site.add(ki.site);je.siteExtra.add(ki.siteExtra);var Ua=[],Ra=[],Hi=[],ds=[],Ud=new Set,$s=[],hg=[],ke=null;function ug(i,e=[]){let t=new Ci(i.map(n=>new re(n[0],n[1])));for(let n of e)t.holes.push(new Jr(n.map(s=>new re(s[0],s[1]))));return t}function fg(i,e){i=i.index?i.toNonIndexed():i;let t=i.attributes.position,n=t.count;for(let r=0;r<n;r++){let o=t.getX(r),a=t.getY(r),c=t.getZ(r);t.setXYZ(r,o,e+c,a)}let s=Object.values(i.attributes);for(let r=0;r<n;r+=3)for(let o of s)for(let a=0;a<o.itemSize;a++){let c=o.array[(r+1)*o.itemSize+a];o.array[(r+1)*o.itemSize+a]=o.array[(r+2)*o.itemSize+a],o.array[(r+2)*o.itemSize+a]=c}return i.computeVertexNormals(),i}function us(i,e,t){let n=[];for(let s of i){let r=new Ns(ug(s.outer,s.holes),{depth:t-e,bevelEnabled:!1,curveSegments:1});n.push(fg(r,e))}return n.length?Ow(n):null}function Ow(i){let e=[[],[]];for(let r of i)for(let o of r.groups){let a=new ut;for(let[c,l]of Object.entries(r.attributes))a.setAttribute(c,new ht(l.array.slice(o.start*l.itemSize,(o.start+o.count)*l.itemSize),l.itemSize));e[Math.min(1,o.materialIndex)].push(a)}let t=e[0].length?Wt(e[0]):null,n=e[1].length?Wt(e[1]):null,s=Wt([t,n].filter(Boolean),!0);return t||(s.groups[0].materialIndex=1),s}function xr(i,e,t=!0){let n=i.map(r=>{let o=new Wc(ug(r.outer,r.holes)),a=fg(o,0),c=a.attributes.position;for(let l=0;l<c.count;l++)c.setY(l,e);return t||Bw(a),a}),s=Wt(n);return s.computeVertexNormals(),s}function Bw(i){let e=i.attributes.position;for(let t=0;t<e.count;t+=3)for(let n of Object.values(i.attributes))for(let s=0;s<n.itemSize;s++){let r=n.array[(t+1)*n.itemSize+s];n.array[(t+1)*n.itemSize+s]=n.array[(t+2)*n.itemSize+s],n.array[(t+2)*n.itemSize+s]=r}i.computeVertexNormals()}function ms(i,e){let t=!1;for(let n=0,s=e.length-1;n<e.length;s=n++){let r=e[n],o=e[s];r[1]>i[1]!=o[1]>i[1]&&i[0]<(o[0]-r[0])*(i[1]-r[1])/(o[1]-r[1])+r[0]&&(t=!t)}return t}function Ol(i,e){return e.some(t=>ms(i,t.outer)&&!(t.holes||[]).some(n=>ms(i,n)))}function Od(i,e,t=2){let n=i.attributes.position,s=i.attributes.normal,r=n.count/3,o=Array.from({length:t},()=>[]),a=new R,c=new R;for(let u=0;u<r;u++){a.set(0,0,0),c.set(0,0,0);for(let d=0;d<3;d++)a.x+=n.getX(u*3+d)/3,a.y+=n.getY(u*3+d)/3,a.z+=n.getZ(u*3+d)/3,c.x+=s.getX(u*3+d),c.y+=s.getY(u*3+d),c.z+=s.getZ(u*3+d);c.normalize();let f=0;if(Math.abs(c.y)<.5){let d=e(a.x+c.x*.14,a.z+c.z*.14,a.y,c.x,c.z,a.x,a.z);f=d===!0?1:d===!1?0:d}o[f].push(u)}let l=new ut;for(let[u,f]of Object.entries(i.attributes)){let d=new Float32Array(f.array.length),g=0;for(let x of o)for(let p of x)d.set(f.array.subarray(p*3*f.itemSize,(p+1)*3*f.itemSize),g),g+=3*f.itemSize;l.setAttribute(u,new ht(d,f.itemSize))}let h=0;return o.forEach((u,f)=>{l.addGroup(h,u.length*3,f),h+=u.length*3}),l}function go(i,e,t,n,s){return e>7.15&&e<12.95&&t>24.3||e>14.95&&e<15.95&&t>25.15?3:e<1.3&&n<-.5||e<2.3&&t<1.2||e<5.95&&t>22.9||e<4.6&&t>9.2&&t<21.3&&i!=="GF"?2:i==="GF"?e>17.3&&t<6.3?4:1:e>19.3&&t>15.5?4:1}function Pa(){return[oe.wallInt,oe.facStone,oe.facTaupe,oe.facWhite,oe.facWood]}function dg(i,e,t){let n=new nt(i,e,t),s=n.attributes.uv,r=[[t,e],[t,e],[i,t],[i,t],[i,e],[i,e]];for(let o=0;o<6;o++)for(let a=0;a<4;a++){let c=o*4+a;s.setXY(c,s.getX(c)*r[o][0],s.getY(c)*r[o][1])}return n}function Ht(i,e,t,n={}){let s=new Te(i,e);return s.castShadow=n.cast!==!1,s.receiveShadow=!0,n.name&&(s.name=n.name),t.add(s),n.walk&&Ua.push(s),s}function en(i,e,t,n,s,r,o,a,c){let l=e[0]-i[0],h=e[1]-i[1],u=Math.hypot(l,h);if(u<.01||r-s<.01)return null;let f=[l/u,h/u],d=[-f[1],f[0]],g=(t+n)/2,x=Math.max(.02,n-t),p=dg(u,r-s,x),m=new Te(p,o);return m.castShadow=!0,m.receiveShadow=!0,m.position.set((i[0]+e[0])/2+d[0]*g,(s+r)/2,(i[1]+e[1])/2+d[1]*g),m.rotation.y=Math.atan2(-f[1],f[0]),c&&(m.name=c),a.add(m),m}function Ni(i,e,t,n,s={}){ds.push({a:[i[0],i[1]],b:[e[0],e[1]],z0:t,z1:n,...s})}function Oa(i,e,t){for(let n of[i.outer,...i.holes||[]])for(let s=0;s<n.length;s++)Ni(n[s],n[(s+1)%n.length],e,t)}function _r(i,e,t){return(ke[i]?.rooms||[]).find(n=>ms([e,t],n.poly))}function Mi(i,e,t){for(let n of ke.zones?.[i]||[])if(e>=n.r[0]&&e<=n.r[2]&&t>=n.r[1]&&t<=n.r[3])return n;return null}function J0(i){return i&&/laundry|store|shaft|service|maid/i.test(i.name)}function bd(i,e){let t=i.name;return/master (bath|wc|shower)|majlis$/i.test(t)?"marble":/bath|toilet|powder|shower|wash|wc|laundry|store|service|shaft/i.test(t)?"porcelain":/gym/i.test(t)?"rubber":/sauna/i.test(t)?"sauna":/kitchen|pantry/i.test(t)?"limestone":/bed|dress|make-?up|maid|closet/i.test(t)?"oak":"travertine"}function Zs(i,e,t){return i==="GF"?e>17.6&&t<6&&e<26?.3:.6:i==="FF"?5.2:i==="roof"?9.41:pg(e,t)}function pg(i,e){if((ke.planters||[]).some(([o,a,c,l])=>i>o&&i<c&&e>a&&e<l))return .64;if(Ol([i,e],ke.terrace||[]))return .6;if((ke.site.beds||[]).some(o=>ms([i,e],o)))return .1;let[t,n,s,r]=ke.site.plot;return i>t&&i<s&&e>n&&e<r?.15:e>r+.6?.02:0}function Cl(i,e,t){return ke.voids.some(n=>ms([e,t],n.poly))?zi.VOID:i==="GF"?e>17.6&&t<6?zi.GYM:zi.GF:zi.FF}function mg(i){let e=i==="GF"?ke.slabs.GF_floor:ke.slabs.FF_footprint,t=ke.voids.map(n=>n.poly);return(n,s)=>!Ol([n,s],e)&&!t.some(r=>ms([n,s],r))}function Q0(i){let e=ke[i],t=je[i],n=i==="GF"?0:5.2,s=i==="GF"?5.2:9.41,r=i==="GF"?.6:5.2,o=i==="GF"?oe.stoneExt:oe.wallExt,a=mg(i),c=us(e.walls,n,s),l=(d,g)=>{let x=Mi(i,d,g),p=x?x.name:"";return/^master (bath|wc|shower)/i.test(p)?6:/bath|toilet|powder|wash|laundry/i.test(p)?5:/sauna/i.test(p)?7:0},h=Od(c,(d,g,x,p,m)=>a(d,g)?go(i,d,g,p,m):l(d,g),8);{let d=h.attributes.position,g=h.attributes.normal,x=h.attributes.uv;for(let p of h.groups)if(!(p.materialIndex<5))for(let m=p.start;m<p.start+p.count;m++)x.setXY(m,Math.abs(g.getX(m))>Math.abs(g.getZ(m))?d.getZ(m):d.getX(m),d.getY(m));x.needsUpdate=!0}oe.wallTile||(oe.wallTile=ls("porcelain").clone(),oe.wallTile.color.set("#f1f0ec"),oe.wallTile.roughness=.38,oe.wallTile.name="wall_tile",oe.wallMarble=ls("marble").clone(),oe.wallMarble.name="wall_marble");let u=Ht(h,[...Pa(),oe.wallTile,oe.wallMarble,oe.cedar],t,{name:i+"_walls"});for(let d of Pa())Ud.add(d);for(let d of e.walls)Oa(d,n,s);let f=Ht(xr(e.walls,0),oe.poche,t,{cast:!1,name:i+"_section_poche"});f.visible=!1,f.userData.cap=i,hg.push(f);for(let d of e.windows)kw(i,d,r,s,a,t);for(let d of e.doors)zw(i,d,r,s,a,t);for(let d of e.rooms){let g=i==="GF"&&d.bbox[0]>17.6&&d.bbox[3]<6.5?.3:r,x=bd(d,i),p=xr([{outer:d.poly,holes:[]}],g+.004),m=Ht(p,ls(x),t,{cast:!1,walk:!0,name:`floor_${i}_${d.name}`});m.userData.room=d,m.userData.level=i,m.userData.floorKey=x,m.userData.defaultKey=x,$s.push(m)}for(let d of ke.zones[i]||[]){let g=bd(d,i),x=_r(i,d.label[0],d.label[1]);if(x&&bd(x,i)===g)continue;let[p,m,v,_]=d.r,y=[[p,m],[v,m],[v,_],[p,_]],T=Ht(xr([{outer:y,holes:[]}],(d.level??r)+.008),ls(g),t,{cast:!1,walk:!0,name:`floor_${i}_${d.name}`});T.userData.room={name:d.name,poly:y,bbox:d.r,label:d.label,area:d.area||0},T.userData.level=i,T.userData.floorKey=g,T.userData.defaultKey=g,$s.push(T)}}function kw(i,e,t,n,s,r){let o=e.a,a=e.b,c=e.len,l=(a[0]-o[0])/c,h=(a[1]-o[1])/c,u=[-h,l],f=[(o[0]+a[0])/2,(o[1]+a[1])/2],d=Zs(i,f[0],f[1]);if(e.screen){en(o,a,-.006,.006,d,d+2.1,oe.glassClear,r,"glass_screen").castShadow=!1,Ni(o,a,d,d+2.1);return}let g=_r(i,f[0]+u[0]*.5,f[1]+u[1]*.5),x=_r(i,f[0]-u[0]*.5,f[1]-u[1]*.5),p=i==="GF"&&f[0]>17.4&&f[1]<6.3,m=d,v=i==="GF"?p?3.5:4.8:8.89;(J0(g)||J0(x))&&(m=d+1.2,v=d+3),e.feature==="master_box"&&(m=d+.5,v=8.7);let _=i==="GF"?0:5.2,y=s(f[0]+u[0]*(e.t1+.15),f[1]+u[1]*(e.t1+.15)),T=Pa(),S=T[go(i,f[0],f[1],u[0],u[1])],A=T[go(i,f[0],f[1],-u[0],-u[1])],C=[oe.wallInt,oe.wallInt,oe.wallInt,oe.wallInt,y?S:oe.wallInt,y?oe.wallInt:A],b=[oe.facBlack,oe.facBlack,oe.wallInt,oe.wallInt,y?oe.facBlack:oe.wallInt,y?oe.wallInt:oe.facBlack];m>d+.01&&en(o,a,e.t0,e.t1,_,m,C,r,"window_sill_wall"),v<n-.01&&en(o,a,e.t0,e.t1,v,n,i==="GF"&&v>4.7?b:C,r,"window_head");let M=e.t1-e.t0>.4,P=M?Math.abs(e.t0)<Math.abs(e.t1):y,L=P?e.t0:e.t1,O=P?1:-1,B=L+O*.08,W=Mi(i,f[0]+u[0]*.5,f[1]+u[1]*.5),z=Mi(i,f[0]-u[0]*.5,f[1]-u[1]*.5),J=[W,z].some(ue=>ue&&/bath|toilet|powder|wc|shower/i.test(ue.name)),X=en(o,a,B-.012,B+.012,m,v,J?oe.glassFrost:oe.glass,r,"glazing");X.castShadow=!1;let ie=.05,pe=Math.min(e.t0,e.t1)-.012,me=Math.max(e.t0,e.t1)+.012;en(o,a,pe,me,m,m+ie,oe.frame,r),en(o,a,pe,me,v-ie,v,oe.frame,r);let Ne=[o[0]+l*ie,o[1]+h*ie],Ye=[a[0]-l*ie,a[1]-h*ie];en(o,Ne,pe,me,m,v,oe.frame,r),en(Ye,a,pe,me,m,v,oe.frame,r);let te=Math.max(1,Math.round(c/1.55));for(let ue=1;ue<te;ue++){let N=[o[0]+l*c*ue/te,o[1]+h*c*ue/te];en([N[0]-l*.022,N[1]-h*.022],[N[0]+l*.022,N[1]+h*.022],B-.05,B+.05,m+ie,v-ie,oe.frame,r)}Ni([o[0]+u[0]*B,o[1]+u[1]*B],[a[0]+u[0]*B,a[1]+u[1]*B],_,n)}function zw(i,e,t,n,s,r){let o=e.h,a=e.c,c=e.w,l=(a[0]-o[0])/c,h=(a[1]-o[1])/c,u=[-h,l],f=Zs(i,(o[0]+a[0])/2,(o[1]+a[1])/2);if(e.slide){let L=n-f-.06,O=.05,B=new lt;B.position.set(o[0]+u[0]*O,f,o[1]+u[1]*O),B.rotation.y=Math.atan2(-h,l);let W=new Te(new nt(c-.1,L-.1,.012),oe.glassClear);W.position.set(c/2,L/2,0),W.castShadow=!1,B.add(W);let z=[];for(let[ie,pe,me,Ne]of[[.025,.05,L/2,L],[c-.025,.05,L/2,L],[c/2,c,.03,.06],[c/2,c,L-.03,.06]]){let Ye=new Te(new nt(pe,Ne,.045),oe.frame);Ye.position.set(ie,me,0),B.add(Ye),z.push(Ye)}let J=new Te(new nt(.03,.9,.07),oe.frame);J.position.set(c-.09,1.1,0),B.add(J),r.add(B);let X={pivot:B,t:0,target:0,w:c,hinge:o,bz:f,H:L,level:i,slide:!0,u:[l,h],base:B.position.clone()};for(let ie of[W,J,...z])ie.userData.door=X,Ra.push(ie);Hi.push(X),X.seg={a:o.slice(),b:a.slice(),z0:f,z1:f+L,dyn:X},ds.push(X.seg);return}let d=c>1.5,g=d?3.9:2.4,x=[(o[0]+a[0])/2,(o[1]+a[1])/2],p=s(x[0]+u[0]*(e.t1+.15),x[1]+u[1]*(e.t1+.15)),m=s(x[0]+u[0]*(e.t0-.15),x[1]+u[1]*(e.t0-.15)),v=Pa(),_=[oe.wallInt,oe.wallInt,oe.wallInt,oe.wallInt,p?v[go(i,x[0],x[1],u[0],u[1])]:oe.wallInt,m?v[go(i,x[0],x[1],-u[0],-u[1])]:oe.wallInt];if(en(o,a,e.t0,e.t1,f+g,n,d||e.glass?oe.facBlack:_,r,"door_head"),!d){let L=e.t0-.015,O=e.t1+.015;en(o,[o[0]+l*.05,o[1]+h*.05],L,O,f,f+g+.05,oe.doorFrame,r),en([a[0]-l*.05,a[1]-h*.05],a,L,O,f,f+g+.05,oe.doorFrame,r),en(o,a,L,O,f+g,f+g+.05,oe.doorFrame,r)}let y=new lt;y.position.set(o[0],f,o[1]);let T=Math.atan2(-h,l),S=T-e.side*Math.PI/2*.95,A=d?oe.doorMain:oe.door,C=new Te(new nt(e.glass?c-.12:c-.02,e.glass?g-.12:g-.01,e.glass?.014:d?.07:.045),e.glass?oe.glass:A);if(C.position.set(c/2,g/2,e.side*.03),C.castShadow=!0,C.receiveShadow=!0,y.add(C),e.glass){C.castShadow=!1;for(let[L,O,B,W]of[[.03,.06,g/2,g],[c-.03,.06,g/2,g],[c/2,c,.03,.06],[c/2,c,g-.03,.06]]){let z=new Te(new nt(O,W,.05),oe.frame);z.position.set(L,B,e.side*.03),z.castShadow=!0,y.add(z),z.userData.doorPart=!0}}let b=new Te(new nt(.03,d?2.2:.32,.035),d?oe.frame:oe.handle);b.position.set(c-.12,d?1.5:1.05,e.side*.03+.06),y.add(b);let M=b.clone();M.position.z=e.side*.03-.06,y.add(M),y.rotation.y=T,r.add(y);let P={pivot:y,closedA:T,openA:S,t:0,target:0,w:c,hinge:o,bz:f,H:g,level:i,main:d};C.userData.door=P,b.userData.door=P,M.userData.door=P,Hi.push(P),Ra.push(C,b,M),y.traverse(L=>{L.userData.doorPart&&(L.userData.door=P,Ra.push(L))}),P.seg={a:o,b:a,z0:f,z1:f+g,dyn:P},ds.push(P.seg)}function Ad(i){if(i.slide){let n=i.w*.94*i.e;i.seg.a=[i.hinge[0]+i.u[0]*n,i.hinge[1]+i.u[1]*n],i.seg.b=[i.hinge[0]+i.u[0]*(n+i.w),i.hinge[1]+i.u[1]*(n+i.w)];return}let e=i.pivot.rotation.y,t=[Math.cos(e),-Math.sin(e)];i.seg.b=[i.hinge[0]+t[0]*i.w,i.hinge[1]+t[1]*i.w]}function Hw(){let i=ke.slabs;for(let s of i.GF_floor){let r=s.outer.every(o=>o[0]>17);Ht(us([s],0,r?.3:.6),[ls("travertine"),oe.facStone],je.GF,{walk:!0,name:"GF_slab"})}Ht(us(i.FF_floor,4.8,5.2),[ls("travertine"),oe.facBlack],je.FF,{walk:!0,name:"FF_slab"}),Ht(us(i.roof_FF,8.89,9.41),[oe.roof,oe.facBlack],je.ROOF,{walk:!0,name:"roof_slab"}),i.roof_store&&Ht(us(i.roof_store,8.89,9.29),[ls("porcelain"),oe.facBlack],je.ROOF,{walk:!0,name:"roof_store_slab"});let e=i.roof_GF.filter(s=>Math.abs(gg(s.outer))>1);if(e.length){Ht(us(e,3.5,4.02),[oe.roof,oe.facWood],je.ROOF,{walk:!0,name:"gym_roof"});for(let s of e){let r=s.outer;for(let o=0;o<r.length;o++){let a=r[o],c=r[(o+1)%r.length];Math.hypot(a[0]-c[0],a[1]-c[1])>.5&&en(a,c,-.02,.18,4.02,4.22,oe.facWood,je.ROOF)}}}let t=i.GF_ceiling.map(s=>({...s,gym:s.outer.every(r=>r[0]>17)}));for(let s of t)Ht(xr([s],s.gym?zi.GYM:zi.GF,!1),oe.ceiling,je.GFceil,{cast:!1,name:"GF_ceiling"});Ht(xr(i.FF_ceiling,zi.FF,!1),oe.ceiling,je.FFceil,{cast:!1,name:"FF_ceiling"}),Ht(xr(ke.voids.map(s=>({outer:s.poly,holes:[]})),zi.VOID,!1),oe.ceiling,je.FFceil,{cast:!1,name:"void_ceiling"});let n=ke.enclosure;Ht(Od(us(n.walls,9.29,14.13),()=>1),[oe.wallInt,oe.facTaupe],je.ROOF,{name:"stair_tower"});for(let s of n.walls)Oa(s,9.29,14.13);Ht(us(n.roof,12.41,12.93),[oe.roof,oe.facTaupe],je.ROOF,{name:"tower_roof"});for(let[s,r,o,a]of n.doors)en([s,r],[o,a],-.1,.1,9.41+2.4,14.13,oe.facTaupe,je.ROOF)}function Gw(i){let e=new Map,t=[];for(let n of i.children){if(!n.isMesh||Array.isArray(n.material)||Ua.includes(n)||$s.includes(n)||n.userData.cap||n.isInstancedMesh)continue;n.updateMatrix();let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(n.matrix);for(let o of Object.keys(s.attributes))["position","normal","uv"].includes(o)||s.deleteAttribute(o);s.attributes.uv||s.setAttribute("uv",new Ze(new Float32Array(s.attributes.position.count*2),2));let r=n.material.uuid+(n.castShadow?"c":"n");e.has(r)||e.set(r,{mat:n.material,cast:n.castShadow,list:[]}),e.get(r).list.push(s),t.push(n)}for(let n of t)i.remove(n);for(let{mat:n,cast:s,list:r}of e.values()){let o=new Te(Wt(r),n);o.castShadow=s,o.receiveShadow=!0,o.name="merged_"+(n.name||"mat"),i.add(o)}}function Vw(){let r=(a,c,l,h=.004)=>{let u=19.76+a,f=25.76-a,d=17.28+a,g=25.42-a;for(let[x,p,m,v]of[[u,d,f,d+c],[u,g-c,f,g],[u,d,u+c,g],[f-c,d,f,g]])Sa(x,p,m,v,.606-h,.606,l,je.GF)};r(.5,.06,oe.inlayBlack),r(.62,.02,oe.gold),r(1.05,.04,oe.inlayBlack);let o=4.795;for(let[a,c,l,h]of[[19.76,17.28,25.76,17.28+.75],[19.76,25.42-.75,25.76,25.42],[19.76,17.28,19.76+.75,25.42],[25.76-.75,17.28,25.76,25.42]])Sa(a,c,l,h,o-.3,o,oe.ceiling,je.GFceil);for(let[a,c,l,h]of[[19.76+.75,17.28+.75,25.76-.75,17.28+.79],[19.76+.75,25.42-.79,25.76-.75,25.42-.75],[19.76+.75,17.28+.75,19.76+.79,25.42-.75],[25.76-.79,17.28+.75,25.76-.75,25.42-.75]])Sa(a,c,l,h,o-.31,o-.27,oe.emissiveLight,je.GFceil);for(let[a,c,l,h]of[[19.76+1.4,17.28+1.4,25.76-1.4,17.28+1.47],[19.76+1.4,25.42-1.47,25.76-1.4,25.42-1.4],[19.76+1.4,17.28+1.4,19.76+1.47,25.42-1.4],[25.76-1.47,17.28+1.4,25.76-1.4,25.42-1.4]])Sa(a,c,l,h,o-.06,o,oe.moulding,je.GFceil)}function Sa(i,e,t,n,s,r,o,a,c,l){let h=new Te(dg(t-i,r-s,n-e),o);return h.position.set((i+t)/2,(s+r)/2,(e+n)/2),h.castShadow=h.receiveShadow=!0,a.add(h),c&&Oa({outer:[[i,e],[t,e],[t,n],[i,n]]},s,r),l&&Ua.push(h),h}function gg(i){let e=0;for(let t=0;t<i.length;t++){let n=i[t],s=i[(t+1)%i.length];e+=n[0]*s[1]-s[0]*n[1]}return e/2}function Ww(){let i={GF:{tread:[],body:[],glass:[],rail:[]},FF:{tread:[],body:[],glass:[],rail:[]}},e=2;for(let l of ke.stairs){let h=i[l.lvl],u=l.x1-l.x0,f=(l.x0+l.x1)/2;for(let _=1;_<=l.risers;_++){let y=l.z0+_*l.r,T=l.yStart-(_-1)*l.going,S=T-l.going;if(_<l.risers){let A=new nt(u,.05,l.going+.03);A.translate(f,y-.025,(S+T)/2-.015),h.tread.push(A);let C=new nt(u-.02,.3,l.going);C.translate(f,y-.2,(S+T)/2),h.body.push(C);let b=new nt(u-.02,l.r,.02);b.translate(f,y-l.r/2,T-.01),h.body.push(b);let M=y-.35-(l.lvl==="GF"?.6:5.2);l.lvl==="GF"&&M<2&&Ni([e,S],[e,T],.6,y-.3),Ni([e,S],[e,T],y-.1,y+1)}}let d=(l.risers-1)*l.going,g=(l.risers-1)*l.r,x=l.yStart,p=l.z0+l.r,m=(_,y)=>{let T=_.attributes.position;for(let S=0;S<T.count;S++){let A=(x-T.getZ(S))/d;T.setY(S,T.getY(S)+y+A*g)}return T.needsUpdate=!0,_.computeVertexNormals(),_},v=new nt(.045,.045,d+.1,1,1,12);v.translate(l.x0+.06,.95,x-d/2),h.rail.push(m(v,p+.02))}for(let[l,h,u,f,d,g,x]of ke.platforms){let p=new nt(u-l,.05,f-h);p.translate((l+u)/2,d-.025,(h+f)/2),i[x].tread.push(p);let m=new nt(u-l-.01,d-.05-g,f-h-.01);m.translate((l+u)/2,(d-.05+g)/2,(h+f)/2),i[x].body.push(m)}let t=(l,h,u,f)=>{let d=i[f],g=h[0]-l[0],x=h[1]-l[1],p=Math.hypot(g,x),m=new nt(Math.abs(g)>Math.abs(x)?p:.014,.95,Math.abs(g)>Math.abs(x)?.014:p);m.translate((l[0]+h[0])/2,u+.475,(l[1]+h[1])/2),d.glass.push(m);let v=new nt(Math.abs(g)>Math.abs(x)?p:.05,.04,Math.abs(g)>Math.abs(x)?.05:p);v.translate((l[0]+h[0])/2,u+.99,(l[1]+h[1])/2),d.rail.push(v),Ni(l,h,u-.2,u+1)},n=ke.levels.stair_mid_landing,s=ke.levels.roof_landing;t([e,14.26],[e,15.46],n,"GF"),t([e,14.26],[e,15.46],s,"FF"),Ni([.67,15.76],[e,15.76],.6,2.7);for(let l of["GF","FF"]){if(Ht(Wt(i[l].tread),oe.treadWood,je[l],{walk:!0,name:"stair_treads_"+l}),Ht(Wt(i[l].body),oe.stairBody,je[l],{name:"stair_structure_"+l}),i[l].glass.length){let h=Ht(Wt(i[l].glass),oe.glassClear,je[l],{name:"stair_balustrade_"+l,cast:!1});h.castShadow=!1}Ht(Wt(i[l].rail),oe.frame,je[l],{name:"stair_handrail_"+l})}let r=l=>l.map(h=>h.toFixed(1)).join(","),o=new Set(ke.FF.posts.map(r)),a={GF:[],FF:[]};for(let l of ke.GF.posts){let h=o.has(r(l)),u=h?[["GF",.6,5.2],["FF",5.2,zi.VOID]]:[["GF",.6,4.8]];for(let[d,g,x]of u){let p=new Ut(.075,.075,x-g,16);p.translate(l[0],(g+x)/2,l[1]),a[d].push(p)}let f=h?zi.VOID:4.8;for(let d=0;d<8;d++){let g=d/8*Math.PI*2,x=(d+1)/8*Math.PI*2;Ni([l[0]+Math.cos(g)*.075,l[1]+Math.sin(g)*.075],[l[0]+Math.cos(x)*.075,l[1]+Math.sin(x)*.075],.6,f)}}for(let l of["GF","FF"])Ht(Wt(a[l]),oe.post,je[l],{name:"stair_posts_"+l});let c=[[[2,10.96],[2,18.76],5.2,6.3],[[3.65,9.5],[3.65,18.95],5.2,6.3],[[3.65,18.95],[8.78,18.95],5.2,6.3],[[12.9,20.6],[15.1,20.6],5.2,6.3],[[15.1,20.6],[15.1,24.6],5.2,6.3],[[15.1,24.6],[12.9,24.6],5.2,6.3],[[12.9,24.6],[12.9,20.6],5.2,6.3]];for(let[l,h,u,f]of c)en(l,h,-.01,.01,u,f,oe.glassClear,je.FF,"glass_guard").castShadow=!1,en(l,h,-.025,.025,f-.04,f,oe.frame,je.FF),Ni(l,h,u,f)}function Xw(){let i=je.ROOF,e=(n,s,r,o,a,c,l)=>{let h=new nt(r-n,c-a,o-s),u=new Te(h,l);return u.position.set((n+r)/2,(a+c)/2,(s+o)/2),u.castShadow=u.receiveShadow=!0,i.add(u),Oa({outer:[[n,s],[r,s],[r,o],[n,o]]},a,c),u};e(13.25,2.4,17.85,4.4,9.41,10.9,oe.steel);for(let n of[4.85,5.95,7.55,8.6,9.65])e(n,2.5,n+.9,3,9.41,10.2,oe.ceramic);e(11,3.4,13.2,4.4,9.41,10.2,oe.ceramic),e(5.25,4.95,7.45,7.5,9.41,9.75,oe.coping),e(1.1,1.2,3.5,2.4,9.41,10.9,oe.steel);let t=[];for(let n=12.9;n<15.12;n+=.14){let s=new nt(.04,.2,4.1);s.translate(n,9.28,22.55),t.push(s)}Ht(Wt(t),oe.facBlack,i,{name:"lightwell_louvres"});for(let[n,s,r,o]of[[21,16.95,24.2,18.6],[24.25,22.2,25.55,24.95]]){e(n-.1,s-.1,r+.1,o+.1,9.41,9.7,oe.facBlack);let a=en([n,(s+o)/2],[r,(s+o)/2],-(o-s)/2,(o-s)/2,9.7,9.73,oe.glass,i)}}var En=[],Yw=0;function Bd(i,e,t){let[n,s,r,o,a,c]=i,l=yd(n,a),h=Ii[n];return l.userData.item={id:i.id,type:n,opts:a,level:c,hang:!!h.hang,h:h.h},l.position.set(s,0,r),l.rotation.y=(o||0)*Math.PI/180,Zw(l),l.userData.noMerge||$w(l),qw(l),l.traverse(u=>{u.isMesh&&(u.userData.itemRoot=l)}),e.add(l),En.push(l),l}var Sd=null;function qw(i){let e=i.userData.item;if(e.hang||e.h<.25||["site","planter"].includes(e.level)||/Wall|Panel|curtain|art|mirror|Sconce|Niche|Shelf|rug|car|pergola|parasol/i.test(e.type))return;let t=Ia(i);if(t.z0-i.position.y>.3||t.w*t.d<.03)return;if(!Sd){let a=document.createElement("canvas");a.width=a.height=64;let c=a.getContext("2d"),l=c.createRadialGradient(32,32,4,32,32,32);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.55,"rgba(255,255,255,0.62)"),l.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=l,c.fillRect(0,0,64,64);let h=new fi(a);Sd=new sn({color:"#1a1410",alphaMap:h,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,name:"contact_shadow"})}let n=new Be().makeRotationY(-i.rotation.y),s=[(t.poly[0][0]+t.poly[2][0])/2,(t.poly[0][1]+t.poly[2][1])/2],r=new R(s[0]-i.position.x,0,s[1]-i.position.z).applyMatrix4(n),o=new Te(new _n(t.w+.34,t.d+.34),Sd);o.rotation.x=-Math.PI/2,o.position.set(r.x,.017,r.z),o.userData.noBounds=!0,o.userData.noExport=!0,o.renderOrder=2,o.raycast=()=>{},i.add(o)}function $w(i){i.updateMatrixWorld(!0);let e=new Be().copy(i.matrixWorld).invert(),t=new Map,n=[];i.traverse(r=>{if(!r.isMesh||r===i)return;if(r.userData.lightSource||Array.isArray(r.material)||r.material.transparent){n.push(r);return}r.geometry.attributes.normal||r.geometry.computeVertexNormals();let o=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();for(let a of Object.keys(o.attributes))["position","normal","uv"].includes(a)||o.deleteAttribute(a);o.attributes.uv||o.setAttribute("uv",new Ze(new Float32Array(o.attributes.position.count*2),2)),o.applyMatrix4(new Be().multiplyMatrices(e,r.matrixWorld)),t.has(r.material)||t.set(r.material,[]),t.get(r.material).push(o)});let s=n.map(r=>{let o=new Be().multiplyMatrices(e,r.matrixWorld);return[r,o]});for(;i.children.length;)i.remove(i.children[0]);for(let[r,o]of t){let a=new Te(Wt(o),r);a.castShadow=!0,a.receiveShadow=!0,i.add(a)}for(let[r,o]of s)r.matrix.copy(o),r.matrix.decompose(r.position,r.quaternion,r.scale),i.add(r)}function Zw(i){let e=i.userData.item,t=i.position.x,n=i.position.z;e.hang?i.position.y=Cl(e.level,t,n):i.position.y=Zs(e.level,t,n)+(e.level==="site"&&ke.site.drive?.03:0)+(e.opts?.lift||0),(e.type==="art"||e.type==="art2"||e.type==="mirror")&&(i.position.y=Zs(e.level,t,n))}function Ia(i){i.updateMatrixWorld(!0);let e=new Be().makeRotationY(-i.rotation.y),t=i.position.clone(),n=1e9,s=-1e9,r=1e9,o=-1e9,a=1e9,c=-1e9;i.traverse(u=>{if(!u.isMesh||!u.geometry||u.userData.noBounds)return;u.geometry.boundingBox||u.geometry.computeBoundingBox();let f=u.geometry.boundingBox;for(let d of[f.min.x,f.max.x])for(let g of[f.min.y,f.max.y])for(let x of[f.min.z,f.max.z]){let p=new R(d,g,x).applyMatrix4(u.matrixWorld);a=Math.min(a,p.y),c=Math.max(c,p.y),p.sub(t).applyMatrix4(e),n=Math.min(n,p.x),s=Math.max(s,p.x),r=Math.min(r,p.z),o=Math.max(o,p.z)}});let l=new Be().makeRotationY(i.rotation.y);return{poly:[[n,r],[s,r],[s,o],[n,o]].map(([u,f])=>{let d=new R(u,0,f).applyMatrix4(l).add(t);return[d.x,d.z]}),z0:a,z1:c,w:s-n,d:o-r}}function Bl(){let i=En.map(c=>{let l=c.userData.item,h=Ia(c),u=.22,f=c.position;return{id:l.id,type:l.type,level:l.level,hang:!!l.hang,x:f.x,y:f.z,rot:c.rotation.y,...h,trunk:Ii[l.type]?.noCollide?[[f.x-u,f.z-u],[f.x+u,f.z-u],[f.x+u,f.z+u],[f.x-u,f.z+u]]:null}});for(let c of i)c.trunk&&!["GF","FF"].includes(c.level)&&(c.poly=c.trunk);let[e,t,n,s]=ke.site.plot,r=ke.stairOpening,o=(c,l,h,u)=>[[c,l],[h,l],[h,u],[c,u]],a=X0({MODEL:ke,items:i,zones:ke.zones,register:ke.register,baseFor:Zs,ceilFor:Cl,seeds:{GF:[[10.2,23.4]],FF:[[2.8,10.3]]},floors:{GF:ke.slabs.GF_floor,FF:ke.slabs.FF_floor},stairHoles:{FF:[o(r[0],r[1],r[2],r[3])]},stairZones:{GF:[{name:"the staircase",poly:o(.67,10.96,2.02,18.76)},{name:"the foot of the staircase",poly:o(.67,17.9,4.65,20.36),walk:!0},{name:"the stair mid-landing",poly:o(.67,14.26,2,15.46)}],FF:[{name:"the head of the staircase",poly:o(.67,9.55,3.6,12.2),walk:!0},{name:"the foot of the roof stair",poly:o(.67,18.76,3.6,20.36),walk:!0}]},posts:{GF:ke.GF.posts,FF:ke.FF.posts},extraWalls:{GF:[[[2,15.76],[2,18.76]],[[.67,15.76],[2,15.76]]],FF:[[[2,10.96],[2,18.76]],[[3.65,9.5],[3.65,18.95]],[[3.65,18.95],[8.78,18.95]],[[12.9,20.6],[15.1,20.6]],[[8.8,20.42],[12.74,20.42]]]},exterior:{GF:(c,l)=>c>e&&c<n&&l>t&&l<s&&!ms([c,l],ke.fountain.inner)&&!(ke.planters||[]).some(([h,u,f,d])=>c>h&&c<f&&l>u&&l<d)}});return xg=a,a}var xg=null;function eg(i,e,t){let{ix:n,iy:s,cx:r,cy:o,GW:a}=ba,c=(t.r[0]+t.r[2])/2,l=(t.r[1]+t.r[3])/2,h=null,u=1e9;for(let f of[.4,.3,.25]){for(let d=s(t.r[1]);d<=s(t.r[3]);d++)for(let g=n(t.r[0]);g<=n(t.r[2]);g++){let x=d*a+g;if(i.dF[x]<f||Mi(e,r(g),o(d))!==t)continue;let p=Math.hypot(r(g)-c,o(d)-l);p<u&&(u=p,h=[r(g),o(d)])}if(h)break}return h}function yg(i,e,t={}){let n=i-q.x,s=e-q.y;if(q.yaw=Math.atan2(-n,-s),Sn.KeyW=!0,zd(1/30),Sn.KeyW=!1,t.doors!==!1)for(let r of Hi){if(r.target>.5)continue;let o=r.seg.a[0]*.5+r.seg.b[0]*.5,a=r.seg.a[1]*.5+r.seg.b[1]*.5;Math.abs(r.bz-q.feet)<1.2&&Math.hypot(o-q.x,a-q.y)<1.5&&(Da(r),t.opened&&t.opened.add(Hi.indexOf(r)))}Hd(1/30)}function ei(i,e={}){let t=0;for(let[n,s]of i){let r=1e9,o=0;for(let a=0;a<2400;a++){let c=Math.hypot(n-q.x,s-q.y);if(c<(e.tol||.22))break;if(c<r-.004)r=c,o=0;else if(++o>90)return{ok:!1,at:[+q.x.toFixed(2),+q.y.toFixed(2)],want:[n,s],dist:t};let l=q.x,h=q.y;yg(n,s,e),t+=Math.hypot(q.x-l,q.y-h)}}return{ok:!0,dist:t}}function Kw(){let i=Bl(),e=i.nav,t={rooms:[],doors:0,stairs:[],walls:[],falls:[]},n=new Set;for(let x of Hi)x.t=0,x.target=0,x.e=0,x.slide?x.pivot.position.copy(x.base):x.pivot.rotation.y=x.closedA,Ad(x);xo("walk");let s=(x,p,m)=>{q.x=x,q.y=p,q.feet=m,q.vz=0};s(10.3,27.2,.6);let r=ei([[10.3,25.6],[10.2,23.4]],{opened:n});t.entrance={...r,feet:+q.feet.toFixed(2)};let o=(x,p)=>{for(let m of ke.zones[x]){let v=m.level??p,_=eg(e[x],x,m);if(!_){t.rooms.push({level:x,name:m.name,reached:!1,why:"no free standing space"});continue}let y=Sl(e[x],[q.x,q.y],_),T=y?ei(y,{opened:n}):{ok:!1,why:"no route found"},S=Mi(x,q.x,q.y)===m||Math.hypot(q.x-_[0],q.y-_[1])<.3;t.rooms.push({level:x,name:m.name,reached:!!T.ok&&S,walked:+(T.dist||0).toFixed(1),feet:+q.feet.toFixed(2),floorOK:Math.abs(q.feet-v)<.08,at:T.at,why:T.why}),T.ok&&S||s(_[0],_[1],v)}};o("GF",.6);let a=Sl(e.GF,[q.x,q.y],[3.9,19.6]);r=a?ei(a,{opened:n}):{ok:!1};let c=ei([[2.6,19.6],[1.32,19.6],[1.32,18.9],[1.32,14.9],[1.32,10.7],[2.8,10.3]],{opened:n});t.stairs.push({name:"Ground to first floor (27 risers)",ok:r.ok&&c.ok&&Math.abs(q.feet-5.2)<.06,feet:+q.feet.toFixed(2),at:c.at}),Math.abs(q.feet-5.2)>.06&&s(2.8,10.3,5.2),o("FF",5.2),a=Sl(e.FF,[q.x,q.y],[2.8,19.6]),r=a?ei(a,{opened:n}):{ok:!1};let l=ei([[1.32,19.6],[1.32,18.9],[1.32,14.9],[1.32,11.2],[1.32,10.3]],{opened:n});t.stairs.push({name:"First floor to roof stair head (24 risers)",ok:r.ok&&l.ok&&Math.abs(q.feet-9.29)<.08,feet:+q.feet.toFixed(2),at:l.at});let h=ei([[3.2,10.45],[5.6,10.45],[9,5]],{opened:n,tol:.3});t.stairs.push({name:"Roof door to roof terrace (+9.41)",ok:h.ok&&Math.abs(q.feet-9.41)<.08,feet:+q.feet.toFixed(2),at:h.at});for(let[x,p]of[["Roof store 1",13.9],["Roof store 2",18]]){let m=ei([[5.4,p],[3.1,p]],{opened:n,tol:.3});t.stairs.push({name:x+" (through its door from the roof)",ok:m.ok&&q.x<3.6&&Math.abs(q.feet-9.29)<.08,feet:+q.feet.toFixed(2),at:m.at}),ei([[5.4,p]],{opened:n,tol:.3})}let u=ei([[5.6,10.45],[3.2,10.45],[1.32,10.4],[1.32,14.9],[1.32,18.9],[1.32,19.7],[2.9,19.7]],{opened:n,tol:.3});t.stairs.push({name:"Roof back down to first floor",ok:u.ok&&Math.abs(q.feet-5.2)<.08,feet:+q.feet.toFixed(2),at:u.at});let f=ei([[2.8,12],[2.8,10.3],[1.32,10.3],[1.32,14.9],[1.32,18.9],[1.32,19.7],[2.6,19.6],[4.2,19.6]],{opened:n,tol:.3});t.stairs.push({name:"First floor back down to ground",ok:f.ok&&Math.abs(q.feet-.6)<.08,feet:+q.feet.toFixed(2),at:f.at}),t.extraDoors=[];for(let[x,p]of Hi.entries()){let m=p.level,v=m==="GF"?.6:5.2,_=i.nav[m].doors.find(C=>Math.hypot(C.d.h[0]-p.hinge[0],C.d.h[1]-p.hinge[1])<.01);if(!_)continue;let y=[_.mid[0]+_.n[0]*.9,_.mid[1]+_.n[1]*.9],T=[_.mid[0]-_.n[0]*.9,_.mid[1]-_.n[1]*.9],S=Mi(m,y[0],y[1])?[y,T]:[T,y];s(S[0][0],S[0][1],Zs(m,S[0][0],S[0][1]));let A=ei([S[1]],{opened:n,tol:.3});t.extraDoors.push({level:m,door:x,at:_.mid.map(C=>+C.toFixed(2)),ok:A.ok})}t.doors=n.size,t.doorsTotal=Hi.length;for(let x of Hi)x.t=0,x.target=0,x.e=0,x.slide?x.pivot.position.copy(x.base):x.pivot.rotation.y=x.closedA,Ad(x);let d=0,g=0;for(let x of["GF","FF"])for(let p of ke.zones[x]){let m=p.level??(x==="GF"?.6:5.2),v=eg(e[x],x,p);if(!v)continue;let _={x:v[0],y:v[1]},y=Y0(e[x],[_.x,_.y]);if(y)for(let T=0;T<12;T++){s(_.x,_.y,m);let S=T/12*Math.PI*2,A=_.x+Math.cos(S)*40,C=_.y+Math.sin(S)*40;for(let O=0;O<260;O++)yg(A,C,{doors:!1});d++;let b=ba.iy(q.y)*ba.GW+ba.ix(q.x),M=q.x<3.5&&q.y>10.5&&q.y<20.4,P=ke.stairOpening,L=q.x>P[0]-.1&&q.x<P[2]+.1&&q.y>P[1]-.1&&q.y<P[3]+.1;!y[b]&&!L&&(g++,t.walls.push({level:x,room:p.name,dir:Math.round(S*180/Math.PI),end:[+q.x.toFixed(2),+q.y.toFixed(2)]})),q.feet<m-.25&&!M&&t.falls.push({level:x,room:p.name,dir:Math.round(S*180/Math.PI),end:[+q.x.toFixed(2),+q.y.toFixed(2)],feet:+q.feet.toFixed(2)})}}return t.pushes=d,t.leaks=g,s(10.2,23.4,.6),q.yaw=0,St=!0,t}function _g(i){let e=i.userData.item;if(e.hang||e.h<.3)return[];let t=Ii[e.type]&&Ii[e.type].noCollide;if(t){let r=[],o=i.position;for(let a=0;a<6;a++){let c=a/6*6.283,l=(a+1)/6*6.283;r.push({a:[o.x+Math.cos(c)*t,o.z+Math.sin(c)*t],b:[o.x+Math.cos(l)*t,o.z+Math.sin(l)*t],z0:o.y,z1:o.y+2,item:i})}return r}let n=Ia(i);if(n.w*n.d<.02)return[];let s=[];for(let r=0;r<4;r++)s.push({a:n.poly[r],b:n.poly[(r+1)%4],z0:n.z0+.05,z1:n.z1,item:i});return s}function bo(){for(let i=ds.length-1;i>=0;i--)ds[i].item&&ds.splice(i,1);for(let i of En)for(let e of _g(i))ds.push(e);bg(),jw()}var tg=0,vg=!1;function jw(i=500){let e=document.querySelector("#checkBtn");if(!vg){e&&(e.dataset.state="wait",e.textContent="Layout check");return}clearTimeout(tg),e&&(e.dataset.state="wait",e.textContent="Layout check\u2026"),tg=setTimeout(()=>{let t;try{t=Bl()}catch(n){console.warn("layout check failed",n);return}Mg(t)},i)}function Mg(i){let e=document.querySelector("#checkBtn");if(!e)return;let t=i.summary.critical,n=i.summary.warn;e.dataset.state=t?"bad":"ok",e.textContent=t?`Layout check: ${t} to fix`:n?`Layout check: clear \xB7 ${n} note${n>1?"s":""}`:"Layout check: all clear",document.querySelector("#checkSum").textContent=`${i.summary.items} pieces and ${i.rooms.length} rooms checked \u2014 ${t} conflict${t===1?"":"s"}, ${n} advisory note${n===1?"":"s"}.`;let s=document.querySelector("#checkList");s.innerHTML="";for(let r of i.issues.filter(o=>o.sev!=="info")){let o=document.createElement("li");r.sev==="warn"&&(o.className="w");let a=document.createElement("b");a.textContent=r.sev==="critical"?"Fix: ":"Note: ",o.appendChild(a),o.appendChild(document.createTextNode(`${r.msg}${r.room?" \u2014 "+r.room:""} (${r.level==="GF"?"ground":"first"} floor)`)),o.onclick=()=>{let c=En.find(l=>l.userData.item.id===r.id);document.querySelector("#check").hidden=!0,c&&(kd("select"),ni(c))},s.appendChild(o)}if(!s.children.length){let r=document.createElement("li");r.textContent="Nothing blocks a door, a route, a stair or a fixture, and nothing cuts into a wall, a window or another piece.",r.style.cursor="default",s.appendChild(r)}}function Jw(i){for(let n of En)n.parent.remove(n);En=[];let e=[...q0.map((n,s)=>Object.assign(n.slice(),{id:"p"+s})),...$0.map((n,s)=>Object.assign(n.slice(),{id:"s"+s}))],t=i?.added||[];for(let n of e.concat(t.map(s=>Object.assign([s.type,s.x,s.y,s.rot,s.opts||{},s.level],{id:s.id})))){let s=i?.items?.[n.id];if(s?.deleted)continue;let r=n.slice();r.id=n.id,s&&(r[0]=s.type||r[0],r[1]=s.x,r[2]=s.y,r[3]=s.rot);let o=r[5],a=o==="FF"?ki.FF:o==="site"?ki.siteExtra:o==="planter"||o==="court"?ki.site:o==="roof"?ki.roof:ki.GF;Bd(r,a)}bo()}var Pl={GF:[],FF:[]};function Qw(){let i=new Ut(.045,.045,.012,14);for(let e of["GF","FF"]){let t=[];for(let r of ke[e].rooms){let[o,a,c,l]=r.bbox,h=Math.max(1,Math.round((c-o)/1.8)),u=Math.max(1,Math.round((l-a)/1.8));for(let g=0;g<h;g++)for(let x=0;x<u;x++){let p=o+(g+.5)*(c-o)/h,m=a+(x+.5)*(l-a)/u;if(!ms([p,m],r.poly))continue;let v=Cl(e,p,m);v>9||t.push([p,v-.007,m])}let f=(o+c)/2,d=(a+l)/2;Pl[e].push([f,Cl(e,f,d)-.5,d,Math.max(c-o,l-a)])}let n=new Kr(i,oe.emissiveLight,t.length),s=new Be;t.forEach((r,o)=>{s.makeTranslation(r[0],r[1],r[2]),n.setMatrixAt(o,s)}),n.castShadow=!1,je[e==="GF"?"GFceil":"FFceil"].add(n)}Pl.GF.push([6.2,6.5,14.2,8],[10.3,6.5,22.6,5])}var wa=new Map,Di=2;function bg(){wa=new Map,ds.forEach((e,t)=>{let n=Math.floor(Math.min(e.a[0],e.b[0])/Di),s=Math.floor(Math.max(e.a[0],e.b[0])/Di),r=Math.floor(Math.min(e.a[1],e.b[1])/Di),o=Math.floor(Math.max(e.a[1],e.b[1])/Di);if(e.dyn){for(let a=Math.floor((e.a[0]-e.dyn.w)/Di);a<=Math.floor((e.a[0]+e.dyn.w)/Di);a++)for(let c=Math.floor((e.a[1]-e.dyn.w)/Di);c<=Math.floor((e.a[1]+e.dyn.w)/Di);c++)i(a,c,e);return}for(let a=n;a<=s;a++)for(let c=r;c<=o;c++)i(a,c,e)});function i(e,t,n){let s=e+","+t;wa.has(s)||wa.set(s,[]),wa.get(s).push(n)}}function eE(i,e){let t=new Set,n=Math.floor(i/Di),s=Math.floor(e/Di);for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){let a=wa.get(n+r+","+(s+o));if(a)for(let c of a)t.add(c)}return t}function kl(i,e){let t=e+.32,n=e+1.75;for(let s=0;s<3;s++)for(let r of eE(i.x,i.y)){if(r.z1<t||r.z0>n||r.pool&&!Fe.siteExtras||(r.gate||r.pool)&&!Fe.siteExtras)continue;let o=r.a[0],a=r.a[1],c=r.b[0],l=r.b[1],h=c-o,u=l-a,f=h*h+u*u,d=f>0?((i.x-o)*h+(i.y-a)*u)/f:0;d=Math.max(0,Math.min(1,d));let g=o+h*d,x=a+u*d,p=i.x-g,m=i.y-x,v=Math.hypot(p,m);if(v<j0){v<1e-6&&(p=-u,m=h);let _=(j0-v)/(Math.hypot(p,m)||1);i.x+=p*_,i.y+=m*_}}}var wd=new ta,tE=new R(0,-1,0);function Fa(i,e,t){wd.set(new R(i,t,e),tE),wd.far=40;let n=Ua.filter(r=>Sg(r)),s=wd.intersectObjects(n,!1)[0];return s?s.point.y:null}function Sg(i){for(;i;){if(!i.visible)return!1;i=i.parent}return!0}var Fe={overlay:!1,mode:"aerial",floor:"all",roof:!0,cut:!1,labels:!1,dims:!1,tod:"day",intLights:!1,extLights:!1,siteExtras:!0,tool:"walk",speed:1},q={x:10.9,y:33.2,feet:.15,yaw:0,pitch:.04,vz:0},Sn={},un;function nE(){un=new ca(It,it.domElement),un.target.set(13,3,14),un.enableDamping=!0,un.dampingFactor=.08,un.maxPolarAngle=Math.PI*.495,un.minDistance=2,un.maxDistance=180,un.addEventListener("change",()=>{Fe.mode!=="walk"&&(St=!0)})}var Ui;function iE(){Ui=new ca(Bi,it.domElement),Ui.enableRotate=!1,Ui.screenSpacePanning=!0,Ui.enabled=!1,Ui.mouseButtons={LEFT:di.PAN,MIDDLE:di.DOLLY,RIGHT:di.PAN},Ui.touches={ONE:Pi.PAN,TWO:Pi.DOLLY_PAN}}var St=!0;function xo(i){Fe.mode=i,document.body.dataset.mode=i;for(let t of document.querySelectorAll("[data-view]"))t.setAttribute("aria-pressed",t.dataset.view===i);if(un.enabled=i==="orbit"||i==="aerial",Ui.enabled=i==="plan",un.autoRotate=!1,i==="walk"){cn=It,It.fov=70,It.updateProjectionMatrix(),q.placed||(q.placed=!0);let t=Fa(q.x,q.y,q.feet+1);t!==null&&(q.feet=t),yr?Gi("Left thumb: move \xB7 right thumb: look \xB7 tap doors"):ye("#lockHint").hidden=!1}else ye("#lockHint").hidden=!0,document.pointerLockElement&&document.exitPointerLock();let e=Math.max(1,Math.pow(1.3/(innerWidth/innerHeight),.75));i==="orbit"&&(cn=It,It.fov=42,It.updateProjectionMatrix(),Il(new R(14-8*e,3.2,17+38*e),new R(13,4.6,17))),i==="aerial"&&(cn=It,It.fov=40,It.updateProjectionMatrix(),Il(new R(14-30*e,36*e,17+44*e),new R(13.5,2,16))),i==="plan"&&(cn=Bi,Bi.position.set(13,120,14.5),Bi.up.set(0,0,-1),Bi.lookAt(13,0,14.5),Ui.target.set(13,0,14.5),wg()),i==="plan"&&Fe.floor==="all"&&Fl("GF"),un.update(),zl(),St=!0}var on=null;function Il(i,e,t=900){on={p0:It.position.clone(),t0:un.target.clone(),p1:i,t1:e,t:0,ms:t},Il.used||(Il.used=!0,on.t=1,It.position.copy(i),un.target.copy(e))}function sE(){if(!on)return;let i=performance.now();on.start||(on.start=i),on.t=Math.max(on.t,Math.min(1,(i-on.start)/on.ms));let e=on.t*on.t*(3-2*on.t);It.position.lerpVectors(on.p0,on.p1,e),un.target.lerpVectors(on.t0,on.t1,e),on.t>=1&&(on=null),St=!0}function rE(i){let e=ye("#fade");e.style.opacity=1,setTimeout(()=>{i(),St=!0,setTimeout(()=>{e.style.opacity=0},120)},180)}function Xs(i,e,t,n){rE(()=>{q.x=i,q.y=e,q.feet=t,q.yaw=n,q.pitch=0,q.vz=0,Fe.mode!=="walk"&&xo("walk"),document.body.classList.remove("panel-open")})}function oE(i,e){let[t,n,s,r]=e.bbox,o=i==="GF"?Zs("GF",e.label[0],e.label[1]):5.2,a=null;for(let[l,h]of[[.5,.82],[.5,.18],[.18,.5],[.82,.5],[.5,.5]]){let u=[t+(s-t)*l,n+(r-n)*h];if(!ms(u,e.poly))continue;let f={x:u[0],y:u[1]};kl(f,o);let d=Math.hypot(f.x-(t+s)/2,f.y-(n+r)/2);(!a||d>a.d)&&(a={x:f.x,y:f.y,d})}a||(a={x:e.label[0],y:e.label[1]});let c=Math.atan2(-((t+s)/2-a.x),-((n+r)/2-a.y));Xs(a.x,a.y,o,c)}function wg(){let i=innerWidth/innerHeight,e=36;Bi.left=-e*i/2,Bi.right=e*i/2,Bi.top=e/2,Bi.bottom=-e/2,Bi.updateProjectionMatrix()}function Fl(i){Fe.floor=i;for(let e of document.querySelectorAll("[data-floor]"))e.setAttribute("aria-pressed",e.dataset.floor===i);zl()}var Ea=new Pn(new R(0,-1,0),1.8);function zl(){let i=Fe.mode==="walk",e=i?"all":Fe.floor,t=i||Fe.roof||e==="roof";if(je.FF.visible=e!=="GF",je.ROOF.visible=(e==="all"||e==="roof")&&t,je.FFceil.visible=(e==="all"||e==="roof")&&t,je.GFceil.visible=e!=="GF"||i,je.siteExtra.visible=Fe.siteExtras,wl.GF){let o=Fe.overlay&&!i;wl.GF.visible=o&&(e==="GF"||e==="all"),wl.FF.visible=o&&e==="FF"}let n=e==="FF"?5.2:e==="roof"?9.41:e==="all"?5.2:.6;Ea.constant=n+1.35;let s=Fe.cut&&!i?[Ea]:[],r=e==="GF"?"GF":"FF";for(let o of hg)o.visible=s.length>0&&o.userData.cap===r,o.position.y=Ea.constant-.01;for(let o of Ud)o.clippingPlanes=s,o.clipShadows=!0,o.needsUpdate=!0;for(let o of[oe.glass,oe.frame,oe.door,oe.doorMain,oe.handle,oe.post,oe.glassClear,oe.slabEdge,oe.facBlack,oe.castAlu,oe.doorFrame])o.clippingPlanes=s,o.needsUpdate=!0;for(let o of En)o.userData.item.hang&&(o.visible=!(s.length&&o.position.y-.5>Ea.constant));for(let o of document.querySelectorAll("[data-toggle]"))o.setAttribute("aria-pressed",!!Fe[o.dataset.toggle]);it.shadowMap.needsUpdate=!0,St=!0,Rg(!0)}function aE(i,e=1){let t=Dd.material.uniforms;t.turbidity.value=i.turb,t.rayleigh.value=i.ray,t.mieCoefficient.value=i.mie,t.mieDirectionalG.value=.8,t.sunPosition.value.copy(lg(i)),Ul.material.color.set(i.envGround);let n=Md;Md=Dw.fromScene(Ld,.02),Ot.environment=Md.texture,n&&n.dispose()}var Pt={env:1,exp:.6,envNow:1,expNow:.6,hemi:.2,hemiNow:.2};function Ll(){let i=Nw[Fe.tod],e=Fe.tod==="night",t=lg(i),n=Na.material.uniforms;n.turbidity.value=i.turb,n.rayleigh.value=i.ray,n.mieCoefficient.value=i.mie,n.mieDirectionalG.value=.8,n.sunPosition.value.copy(t),aE(i),Hn.position.copy(t.clone().setY(Math.max(t.y,.12)).normalize().multiplyScalar(90)).add(Hn.target.position),Hn.intensity=i.sun,Hn.color.set(i.col),Pt.env=i.env,Pt.exp=i.exp,Pt.hemi=i.hemi;let s=Fe.intLights||e;oe.emissiveLight.emissiveIntensity=s?e?3.2:1.6:0,oe.lampShade.emissiveIntensity=s?1.6:0,oe.brassLight&&(oe.brassLight.emissiveIntensity=s?1.6:.25);let r=Fe.extLights||e;oe.extLight.emissiveIntensity=r?4:0,oe.water.emissive=new Ve(r&&Fe.tod!=="day"?"#0f6f80":"#000000"),oe.water.emissiveIntensity=.7;for(let o of Al)o.visible=s,o.intensity=s?e?26:Fe.tod==="sunset"?16:9:0;for(let o of Rl)o.visible=r&&Fe.tod!=="day",o.intensity=9;document.body.dataset.time=Fe.tod;for(let o of document.querySelectorAll("[data-tod]"))o.setAttribute("aria-pressed",o.dataset.tod===Fe.tod);it.shadowMap.needsUpdate=!0,St=!0,Rd=0,Eg(!0)}function cE(i){let e=!1;if(Fe.mode==="walk"){let o=q.feet>4.5?"FF":"GF";e=q.feet<9&&!!_r(o,q.x,q.y)}let t=Fe.tod==="night",n=Pt.env*(e?.5:1)*(t?.22:1),s=Pt.exp*(e?t?1.15:1.45:1),r=Pt.hemi*(e&&!t?3.4:1);if(Math.abs(n-Pt.envNow)>.002||Math.abs(s-Pt.expNow)>.002||Math.abs(r-Pt.hemiNow)>.002){let o=Math.min(1,i*3.5);Pt.envNow+=(n-Pt.envNow)*o,Pt.expNow+=(s-Pt.expNow)*o,Pt.hemiNow+=(r-Pt.hemiNow)*o,Ot.environmentIntensity=Pt.envNow,it.toneMappingExposure=Pt.expNow,Nd.intensity=Pt.hemiNow,St=!0}}var Rd=0;function Eg(i){let e=Al[0].visible,t=Rl[0].visible;if(!e&&!t)return;let n=performance.now();if(!i&&n-Rd<400)return;Rd=n;let s=cn.position,r=o=>(o[0]-s.x)**2+(o[1]-s.y)**2+(o[2]-s.z)**2;if(e){let o=[...je.GF.visible?Pl.GF:[],...je.FF.visible?Pl.FF:[]].sort((a,c)=>r(a)-r(c));Al.forEach((a,c)=>{let l=o[c];if(!l){a.intensity=0;return}a.position.set(l[0],l[1],l[2]),a.distance=Math.max(7,l[3]*1.5)})}if(t){let o=cg.slice().sort((a,c)=>r(a)-r(c));Rl.forEach((a,c)=>{let l=o[c];l&&a.position.set(l[0],l[1],l[2])})}St=!0}var Tg=ye("#labels"),Ag=[];function lE(){for(let i of["GF","FF"])for(let e of ke.zones[i]){let t=document.createElement("div");t.className="lbl",t.innerHTML='<b></b><span class="a"></span><span class="d"></span>',t.querySelector("b").textContent=e.name,t.querySelector(".a").textContent=`${(e.area||0).toFixed(1)} m\xB2`,t.querySelector(".d").textContent=e.dim?`${e.dim[0].toFixed(2)} \xD7 ${e.dim[1].toFixed(2)} m`:"",Tg.appendChild(t);let n=e.level??(i==="GF"?.6:5.2);Ag.push({el:t,level:i,p:new R(e.label[0],n+1.2,e.label[1]),r:e})}}var La=new lt;Ot.add(La);var wl={};function hE(){let i=new eo;for(let e of["GF","FF"]){let t=i.load(`./overlay_${e}.png`,()=>{St=!0});t.colorSpace=_t,t.anisotropy=8;let n=26.8111,s=28.2222,r=new Te(new _n(n,s),new sn({map:t,transparent:!0,depthTest:!1,depthWrite:!1,opacity:.95}));r.rotation.x=-Math.PI/2,r.position.set(n/2,e==="GF"?.62:5.22,s/2),r.renderOrder=20,r.visible=!1,Ot.add(r),wl[e]=r}}function uE(){let i=new qn({color:"#c2410c",depthTest:!1,transparent:!0});for(let e of["GF","FF"]){let t=new lt;t.userData.level=e,La.add(t);for(let n of ke[e].rooms){let[s,r,o,a]=n.bbox,c=(e==="GF"?s>17.6&&a<6.5?.3:.6:5.2)+.03,l=.25,h=[[s+l,r+l,o-l,r+l],[s+l,r+l,s+l,a-l]],u=[];for(let[g,x,p,m]of h){u.push(g,c,x,p,c,m);let v=p-g?0:.12,_=p-g?.12:0;for(let[y,T]of[[g,x],[p,m]])u.push(y-v,c,T-_,y+v,c,T+_)}let f=new ut;f.setAttribute("position",new Ze(u,3));let d=new hr(f,i);d.renderOrder=10,t.add(d)}}La.visible=!1}var ti=new R,ng=0;function Rg(i){let e=Fe.labels;Tg.hidden=!e,La.visible=Fe.dims;for(let r of La.children)r.visible=ig(r.userData.level);if(!e)return;let t=performance.now();if(!i&&t-ng<60)return;ng=t;let n=innerWidth,s=innerHeight;for(let r of Ag){if(!(ig(r.level)&&!(Fe.mode==="walk"&&Math.abs(r.p.y-1.2-q.feet)>1.5))){r.el.style.display="none";continue}if(ti.copy(r.p).project(cn),ti.z>1||ti.x<-1.1||ti.x>1.1||ti.y<-1.1||ti.y>1.1){r.el.style.display="none";continue}if(Fe.mode==="walk"&&cn.position.distanceTo(r.p)>14){r.el.style.display="none";continue}r.el.style.display="",r.el.classList.toggle("nodim",!Fe.dims),r.el.style.transform=`translate(-50%,-50%) translate(${(ti.x*.5+.5)*n}px,${(-ti.y*.5+.5)*s}px)`}}function ig(i){return Fe.floor==="GF"?i==="GF":Fe.floor==="FF"?i==="FF":!0}var ps=new ta,yo=new re;function El(i,e,t){yo.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),ps.setFromCamera(yo,cn);let n=t.filter(Sg),s=ps.intersectObjects(n,!0);for(let r of s)if(!(Fe.cut&&r.point.y>Ea.constant+.01&&fE(r.object)))return r;return null}function fE(i){let e=Array.isArray(i.material)?i.material[0]:i.material;return Ud.has(e)||/glaz|wall|frame/.test(i.name)}function Da(i){i.target=i.target>.5?0:1}function Cg(){yo.set(0,0),ps.setFromCamera(yo,cn),ps.far=3.2;let i=ps.intersectObjects(Ra,!1)[0];return ps.far=1/0,i?.object.userData.door}var Et=null,_o=new Jc(void 0,"#ff7a1a");_o.visible=!1;Ot.add(_o);var Ta=null,mo=new Ri(new ut,new qn({color:"#ff7a1a",depthTest:!1}));mo.renderOrder=11;Ot.add(mo);mo.visible=!1;function ni(i){Et=i,_o.visible=!!i,i&&_o.setFromObject(i);let e=ye("#itemPanel");if(e.hidden=!i,i){let t=i.userData.item.type,n=Ii[t];ye("#itemName").textContent=n.name;let s=ye("#replaceSel");s.innerHTML="";for(let[r,o]of Object.entries(Ii))if(o.cat===n.cat){let a=document.createElement("option");a.value=r,a.textContent=o.name,r===t&&(a.selected=!0),s.appendChild(a)}s.disabled=s.options.length<2}St=!0}function qs(i){Ta=i;let e=ye("#roomPanel");if(e.hidden=!i,!i){mo.visible=!1;return}let t=i.userData.room,[n,s,r,o]=t.bbox;ye("#roomName").textContent=t.name+(i.userData.level==="GF"?" \xB7 Ground floor":" \xB7 First floor"),ye("#roomInfo").textContent=`${t.area.toFixed(2)} m\xB2  \xB7  ${(r-n).toFixed(2)} \xD7 ${(o-s).toFixed(2)} m (overall)`;let a=ye("#floorSel");a.value=i.userData.floorKey;let c=i.geometry.attributes.position.getY(0)+.02;mo.geometry.setFromPoints([...t.poly,t.poly[0]].map(l=>new R(l[0],c,l[1]))),mo.visible=!0,St=!0}function Cd(i,e){i.material=ls(e),i.userData.floorKey=e,St=!0}var wn={pts:[],group:new lt};Ot.add(wn.group);var Qt={pts:[],group:new lt};Ot.add(Qt.group);function dE(i){let e=new Te(new Jo(.06,12,8),new sn({color:"#ff5a1f",depthTest:!1}));if(e.renderOrder=12,e.position.copy(i),wn.group.add(e),wn.pts.push(i.clone()),wn.pts.length%2===0){let t=wn.pts[wn.pts.length-2],n=wn.pts[wn.pts.length-1],s=new Ri(new ut().setFromPoints([t,n]),oe.measure);s.renderOrder=12,wn.group.add(s);let r=t.distanceTo(n),o=Math.hypot(t.x-n.x,t.z-n.z),a=Math.abs(t.y-n.y),c=document.createElement("div");c.className="mtag",c.textContent=`${r.toFixed(2)} m`+(a>.05&&o>.05?` (plan ${o.toFixed(2)}, ht ${a.toFixed(2)})`:""),pE.appendChild(c),wn.tags.push({el:c,p:t.clone().add(n).multiplyScalar(.5)}),ye("#toolMsg").textContent=`Distance ${r.toFixed(2)} m. Tap two more points to measure again.`}else ye("#toolMsg").textContent="Now tap the second point.";St=!0}wn.tags=[];var pE=ye("#tags");function mE(i){Qt.pts.push(i.clone());let e=new Te(new Jo(.06,12,8),new sn({color:"#1f7aff",depthTest:!1}));e.renderOrder=12,e.position.copy(i),Qt.group.add(e),Qt.line&&Qt.group.remove(Qt.line);let t=[...Qt.pts,Qt.pts[0]].map(s=>s.clone().setY(Qt.pts[0].y+.02));Qt.line=new Ri(new ut().setFromPoints(t),new qn({color:"#1f7aff",depthTest:!1})),Qt.line.renderOrder=12,Qt.group.add(Qt.line);let n=Math.abs(gg(Qt.pts.map(s=>[s.x,s.z])));ye("#toolMsg").textContent=Qt.pts.length<3?"Keep tapping corners on the floor\u2026":`Area ${n.toFixed(2)} m\xB2 \xB7 perimeter ${gE(Qt.pts).toFixed(2)} m`,St=!0}function gE(i){let e=0;for(let t=0;t<i.length;t++)e+=Math.hypot(i[t].x-i[(t+1)%i.length].x,i[t].z-i[(t+1)%i.length].z);return e}function xE(){wn.pts=[],wn.group.clear();for(let i of wn.tags)i.el.remove();wn.tags=[],Qt.pts=[],Qt.group.clear(),Qt.line=null,St=!0}function kd(i){Fe.tool=i;for(let t of document.querySelectorAll("[data-tool]"))t.setAttribute("aria-pressed",t.dataset.tool===i);let e={walk:"",select:"Tap furniture to move, rotate or replace it. Tap a floor to change its finish or see its area.",measure:"Tap two points to measure the distance between them.",area:"Tap the corners of any floor area; the area updates as you go."}[i];ye("#toolMsg").textContent=e,ye("#toolMsg").hidden=!e,i!=="select"&&(ni(null),qs(null))}var vo=null,Pd=new Pn(new R(0,1,0),0);it.domElement.addEventListener("pointerdown",i=>{if(Fe.mode==="walk"&&!yr&&Fe.tool==="walk"){if(!document.pointerLockElement)try{it.domElement.requestPointerLock()?.catch?.(()=>{})}catch{}return}if(po={x:i.clientX,y:i.clientY,t:performance.now()},Fe.tool==="select"&&Et&&El(i.clientX,i.clientY,[Et])){vo={offset:null,id:i.pointerId},Pd.constant=-Et.position.y;let t=new R;ps.ray.intersectPlane(Pd,t),vo.offset=Et.position.clone().sub(t),Pg(!1),i.preventDefault()}});var po=null;it.domElement.addEventListener("pointermove",i=>{if(vo&&Et){yo.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),ps.setFromCamera(yo,cn);let e=new R;ps.ray.intersectPlane(Pd,e)&&(e.add(vo.offset),Et.position.x=Math.round(e.x*20)/20,Et.position.z=Math.round(e.z*20)/20,_o.setFromObject(Et),St=!0)}});window.addEventListener("pointerup",i=>{if(vo){vo=null,Pg(!0),bo(),it.shadowMap.needsUpdate=!0,gs();return}if(!po)return;let e=Math.hypot(i.clientX-po.x,i.clientY-po.y),t=performance.now()-po.t;po=null,!(e>8||t>600||i.target!==it.domElement)&&yE(i.clientX,i.clientY)});function Pg(i){Fe.mode==="plan"?Ui.enabled=i:Fe.mode!=="walk"&&(un.enabled=i)}function yE(i,e){if(Fe.tool==="measure"||Fe.tool==="area"){let s=El(i,e,[Ys]);if(!s)return;(Fe.tool==="measure"?dE:mE)(s.point);return}let t=El(i,e,Ra),n=El(i,e,[Ys]);if(t&&n&&t.distance<=n.distance+.01&&t.distance<(Fe.mode==="walk"?4:999)&&Fe.tool!=="select"){Da(t.object.userData.door);return}if(Fe.tool==="select"&&n){let s=n.object.userData.itemRoot;if(s){qs(null),ni(s);return}if($s.includes(n.object)){ni(null),qs(n.object);return}if(t){Da(t.object.userData.door);return}ni(null),qs(null)}}addEventListener("keydown",i=>{if(!i.target?.closest?.("input,select,textarea")){if(Sn[i.code]=!0,i.code==="KeyE"&&Fe.mode==="walk"){let e=Cg();e&&Da(e)}i.code==="Escape"&&(ni(null),qs(null)),(i.code==="Delete"||i.code==="Backspace")&&Et&&Ng(),i.code==="KeyR"&&Et&&Aa(i.shiftKey?-15:15),Fe.mode==="walk"&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault()}});addEventListener("keyup",i=>{Sn[i.code]=!1});document.addEventListener("pointerlockchange",()=>{ye("#lockHint").hidden=!!document.pointerLockElement||Fe.mode!=="walk",ye("#crosshair").hidden=!document.pointerLockElement});document.addEventListener("mousemove",i=>{document.pointerLockElement===it.domElement&&Fe.mode==="walk"&&(q.yaw-=i.movementX*.0022,q.pitch-=i.movementY*.0022,q.pitch=Math.max(-1.45,Math.min(1.45,q.pitch)))});var an={id:null,ox:0,oy:0,x:0,y:0},vi={id:null,lx:0,ly:0},Tl=ye("#joy"),Ig=ye("#knob");it.domElement.addEventListener("touchstart",i=>{if(Fe.mode==="walk")for(let e of i.changedTouches)e.clientX<innerWidth*.45&&an.id===null&&Fe.tool==="walk"?(an.id=e.identifier,an.ox=e.clientX,an.oy=e.clientY,an.x=an.y=0,Tl.style.left=e.clientX-60+"px",Tl.style.top=e.clientY-60+"px",Tl.hidden=!1):vi.id===null&&(vi.id=e.identifier,vi.lx=e.clientX,vi.ly=e.clientY)},{passive:!0});it.domElement.addEventListener("touchmove",i=>{if(Fe.mode==="walk"){for(let e of i.changedTouches){if(e.identifier===an.id){let t=e.clientX-an.ox,n=e.clientY-an.oy,s=Math.hypot(t,n);s>50&&(t*=50/s,n*=50/s),an.x=t/50,an.y=n/50,Ig.style.transform=`translate(${t}px,${n}px)`}e.identifier===vi.id&&(q.yaw-=(e.clientX-vi.lx)*.005,q.pitch-=(e.clientY-vi.ly)*.005,q.pitch=Math.max(-1.4,Math.min(1.4,q.pitch)),vi.lx=e.clientX,vi.ly=e.clientY)}Fe.tool==="walk"&&i.preventDefault()}},{passive:!1});it.domElement.addEventListener("touchend",i=>{for(let e of i.changedTouches)e.identifier===an.id&&(an.id=null,an.x=an.y=0,Tl.hidden=!0,Ig.style.transform=""),e.identifier===vi.id&&(vi.id=null)});var _E=new io;function zd(i){let e=0,t=0;(Sn.KeyW||Sn.ArrowUp)&&(e+=1),(Sn.KeyS||Sn.ArrowDown)&&(e-=1),Sn.KeyD&&(t+=1),Sn.KeyA&&(t-=1),Sn.ArrowLeft&&(q.yaw+=i*1.8),Sn.ArrowRight&&(q.yaw-=i*1.8),an.id!==null&&(e+=-an.y,t+=an.x);let n=(Sn.ShiftLeft||Sn.ShiftRight?3:1.5)*Fe.speed,s=Math.hypot(e,t);s>1&&(e/=s,t/=s);let r=-Math.sin(q.yaw),o=-Math.cos(q.yaw),a=Math.cos(q.yaw),c=-Math.sin(q.yaw),l=Math.max(1,Math.ceil(n*i/.05));for(let f=0;f<l;f++){let d=(r*e+a*t)*n*i/l,g=(o*e+c*t)*n*i/l,x={x:q.x+d,y:q.y+g};kl(x,q.feet);let p=Fa(x.x,x.y,q.feet+vd+.05);p!==null&&p<=q.feet+vd&&(q.x=x.x,q.y=x.y)}let h=Fa(q.x,q.y,q.feet+vd+.05);h!==null&&(h>q.feet-.02?(q.feet+=(h-q.feet)*Math.min(1,i*14),q.vz=0):(q.vz-=9.8*i,q.feet=Math.max(h,q.feet+q.vz*i),q.feet===h&&(q.vz=0))),It.position.set(q.x,q.feet+Lw,q.y),It.rotation.set(0,0,0),It.rotation.order="YXZ",It.rotation.y=q.yaw,It.rotation.x=q.pitch;let u=Cg();ye("#doorHint").hidden=!u||yr&&!1,u&&(ye("#doorHint").textContent=(yr?"Tap the door to ":"Press E or click to ")+(u.target>.5?"close":"open")),St=!0}function Hd(i){let e=!1;for(let t of Hi)if(Math.abs(t.t-t.target)>.001){t.t+=Math.sign(t.target-t.t)*Math.min(Math.abs(t.target-t.t),i*1.6);let n=t.t*t.t*(3-2*t.t);t.e=n,t.slide?t.pivot.position.set(t.base.x+t.u[0]*t.w*.94*n,t.base.y,t.base.z+t.u[1]*t.w*.94*n):t.pivot.rotation.y=t.closedA+(t.openA-t.closedA)*n,Ad(t),e=!0}e&&(it.shadowMap.needsUpdate=!0,St=!0)}var Fg=!1;function gs(){Fg=!0,ye("#saveBtn").dataset.dirty="true"}function vE(){let i={items:{},added:[],wall:oe.wallInt.color.getHexString(),facade:oe.facBeige.color.getHexString(),floors:{},tod:Fe.tod},e=new Set;for(let t of En){let n=t.userData.item;e.add(n.id);let s={type:n.type,x:+t.position.x.toFixed(3),y:+t.position.z.toFixed(3),rot:+(t.rotation.y*180/Math.PI).toFixed(1)};String(n.id).startsWith("a")?i.added.push({id:n.id,...s,opts:n.opts,level:n.level}):i.items[n.id]=s}for(let t of Dl)i.items[t]={deleted:!0};for(let t of $s)t.userData.floorKey!==t.userData.defaultKey&&(i.floors[t.name]=t.userData.floorKey);return i}var Dl=new Set;function ME(){try{localStorage.setItem(Fd,JSON.stringify(vE())),Gi("Design saved in this browser"),Fg=!1,ye("#saveBtn").dataset.dirty="false"}catch{Gi("Could not save here \u2014 browser storage is unavailable")}}function bE(){try{return JSON.parse(localStorage.getItem(Fd)||"null")}catch{return null}}function Lg(i){if(Dl.clear(),i)for(let[e,t]of Object.entries(i.items||{}))t.deleted&&Dl.add(e);Jw(i),Id("#"+(i?.wall||"eee8dd"),!1),Dg("#"+(i?.facade||"ffffff"),!1);for(let e of $s)Cd(e,i?.floors?.[e.name]||e.userData.defaultKey);it.shadowMap.needsUpdate=!0,St=!0}function SE(){try{localStorage.removeItem(Fd)}catch{}Lg(null),ni(null),qs(null),Gi("Design reset to the original layout")}function Id(i,e=!0){oe.wallInt.color.set(i);for(let t of document.querySelectorAll("#wallSw button"))t.setAttribute("aria-pressed",t.dataset.c===i);St=!0,e&&gs()}function Dg(i,e=!0){oe.facBeige.color.set(i),oe.facBeigeFF.color.set(i),St=!0,e&&gs()}function Aa(i){Et&&(Et.rotation.y+=i*Math.PI/180,_o.setFromObject(Et),bo(),it.shadowMap.needsUpdate=!0,St=!0,gs())}function Ng(){if(!Et)return;let i=Et.userData.item.id;String(i).startsWith("a")||Dl.add(i),Et.parent.remove(Et),En=En.filter(e=>e!==Et),ni(null),bo(),it.shadowMap.needsUpdate=!0,gs()}function wE(i){if(!Et)return;let e=Et,t=e.userData.item,n=[i,e.position.x,e.position.z,e.rotation.y*180/Math.PI,t.opts,t.level];n.id=t.id;let s=e.parent;s.remove(e),En=En.filter(o=>o!==e);let r=Bd(n,s);ni(r),bo(),it.shadowMap.needsUpdate=!0,gs()}function EE(){if(!Et)return;let i=Et.userData.item,e=[i.type,Et.position.x+.6,Et.position.z+.6,Et.rotation.y*180/Math.PI,i.opts,i.level];e.id="a"+Date.now().toString(36)+Yw++;let t=Bd(e,Et.parent);ni(t),bo(),it.shadowMap.needsUpdate=!0,gs()}var sg=null;async function Ug(){Gi("Preparing GLB\u2026");let i=new pr,e=[];Ys.traverse(n=>{n.userData.noExport&&n.visible&&(n.visible=!1,e.push(n))});let t=[];Ys.traverse(n=>{t.push([n,n.userData]),n.userData={name:n.name}});try{let n=await i.parseAsync(Ys,{binary:!0,onlyVisible:!0,maxTextureSize:512}),s=new Blob([n],{type:"model/gltf-binary"}),r="villa-76-al-shamkha.glb";if(sg){await sg.save({filename:r,data:s}),Gi("GLB export ready");return}let o=document.createElement("a");o.href=URL.createObjectURL(s),o.download=r,document.body.appendChild(o),o.click(),o.remove(),Gi(`GLB exported (${(s.size/1048576).toFixed(1)} MB)`)}catch(n){console.error(n),Gi("Export was blocked by this viewer")}finally{for(let[n,s]of t)n.userData=s;for(let n of e)n.visible=!0}}function Gi(i){let e=ye("#toast");e.textContent=i,e.hidden=!1,clearTimeout(Gi.h),Gi.h=setTimeout(()=>e.hidden=!0,2600)}function TE(){for(let c of document.querySelectorAll("[data-view]"))c.onclick=()=>xo(c.dataset.view);for(let c of document.querySelectorAll("[data-floor]"))c.onclick=()=>Fl(c.dataset.floor);for(let c of document.querySelectorAll("[data-toggle]"))c.onclick=()=>{let l=c.dataset.toggle;Fe[l]=!Fe[l],(l==="intLights"||l==="extLights")&&Ll(),zl()};for(let c of document.querySelectorAll("[data-tool]"))c.onclick=()=>kd(Fe.tool===c.dataset.tool&&c.dataset.tool!=="walk"?"walk":c.dataset.tool);for(let c of document.querySelectorAll("[data-tod]"))c.onclick=()=>{Fe.tod=c.dataset.tod,Ll()};let i=ye("#qualSel");i.value=Nl,i.onchange=()=>{try{localStorage.setItem("villa76-quality",i.value);localStorage.removeItem("villa76-boot")}catch{}location.reload()},ye("#speed").oninput=c=>{Fe.speed=+c.target.value};let e=ye("#fsBtn"),t=document.documentElement,n=t.requestFullscreen||t.webkitRequestFullscreen;n?e.onclick=()=>{try{if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{let c=n.call(t);c&&c.catch&&c.catch(()=>{})}}catch{}}:e.hidden=!0;let s=ye("#roomSel"),r=[["Street view",()=>Xs(10.9,33.2,.15,0)],["Entrance",()=>Xs(10.6,28.4,.15,0)],["Courtyard terrace",()=>Xs(13.4,12.2,.6,-2.2)],["Garden court",()=>Xs(23.5,9,.15,1.2)],["Roof terrace",()=>Xs(13,4,9.41,Math.PI)]];r.forEach(([c],l)=>{let h=document.createElement("option");h.value="p"+l,h.textContent=c,s.appendChild(h)});for(let c of["GF","FF"]){let l=document.createElement("optgroup");l.label=c==="GF"?"Ground floor":"First floor",[...ke.zones[c].entries()].sort((h,u)=>h[1].name.localeCompare(u[1].name,void 0,{numeric:!0})).forEach(([h,u])=>{let f=document.createElement("option");f.value=c+":"+h,f.textContent=u.name,l.appendChild(f)}),s.appendChild(l)}s.onchange=()=>{let c=s.value;if(c){if(c[0]==="p")r[+c.slice(1)][1]();else{let[l,h]=c.split(":");ag(l,ke.zones[l][+h])}s.value=""}},ye("#minimap").onclick=c=>{let l=ye("#mmWrap");if(!l.classList.contains("big")){l.classList.add("big"),Ca=0,St=!0;return}let h=Og;if(!h)return;let u=c.currentTarget.getBoundingClientRect(),f=(c.clientX-u.left-h.ox)/h.k,d=(c.clientY-u.top-h.oy)/h.k,g=Mi(h.level,f,d);g&&(ag(h.level,g,[f,d]),l.classList.remove("big"),Ca=0)},ye("#mmClose").onclick=c=>{c.stopPropagation(),ye("#mmWrap").classList.remove("big"),Ca=0,St=!0},ye("#clearTools").onclick=xE,ye("#rotL").onclick=()=>Aa(-90),ye("#rotR").onclick=()=>Aa(90),ye("#rotl").onclick=()=>Aa(-15),ye("#rotr").onclick=()=>Aa(15),ye("#delBtn").onclick=Ng,ye("#dupBtn").onclick=EE,ye("#replaceSel").onchange=c=>wE(c.target.value),ye("#closeItem").onclick=()=>ni(null),ye("#closeRoom").onclick=()=>qs(null);let o=ye("#floorSel");for(let[c,l]of Object.entries(ld)){let h=document.createElement("option");h.value=c,h.textContent=l.name,o.appendChild(h)}o.onchange=()=>{Ta&&(Cd(Ta,o.value),gs())},ye("#floorAll").onclick=()=>{if(!Ta)return;let c=o.value,l=Ta.userData.level;for(let h of $s)h.userData.level===l&&!/bath|toilet|shower|wash|gym|sauna/i.test(h.userData.room.name)&&Cd(h,c);gs()};let a=ye("#wallSw");for(let[c,l]of _0){let h=document.createElement("button");h.style.background=l,h.title=c,h.setAttribute("aria-label",c),h.dataset.c=l,h.onclick=()=>Id(l),a.appendChild(h)}ye("#wallPick").oninput=c=>Id(c.target.value),ye("#facadePick").oninput=c=>Dg(c.target.value),ye("#saveBtn").onclick=ME,ye("#resetBtn").onclick=()=>{ye("#confirm").hidden=!1},ye("#confirmYes").onclick=()=>{ye("#confirm").hidden=!0,SE()},ye("#confirmNo").onclick=()=>{ye("#confirm").hidden=!0},ye("#exportBtn").onclick=Ug,ye("#menuBtn").onclick=()=>document.body.classList.toggle("panel-open"),ye("#helpBtn").onclick=()=>{ye("#help").hidden=!ye("#help").hidden},ye("#helpClose").onclick=()=>{ye("#help").hidden=!0},ye("#schedBtn").onclick=()=>{ye("#sched").hidden=!1},ye("#checkBtn").onclick=()=>{xg||Mg(Bl()),ye("#check").hidden=!1},ye("#checkClose").onclick=()=>{ye("#check").hidden=!0},ye("#schedClose").onclick=()=>{ye("#sched").hidden=!0},ye("#walkStart").onclick=()=>{xo("walk")},AE()}function AE(){let i=[];for(let e of["GF","FF"])for(let t of ke.zones[e])i.push(`<tr><td>${e==="GF"?"Ground":"First"}</td><td>${rg(t.name)}</td><td class="n">${(t.area||0).toFixed(1)}</td><td class="n">${t.dim?t.dim[0].toFixed(2)+" \xD7 "+t.dim[1].toFixed(2):""}</td><td class="n">+${(t.level??.6).toFixed(2)}</td></tr>`);for(let e of ke.register.filter(t=>t.level==="roof"||t.external))i.push(`<tr><td>${e.level==="roof"?"Roof":"Outside"}</td><td>${rg(e.name)}</td><td class="n"></td><td class="n"></td><td class="n"></td></tr>`);ye("#schedBody").innerHTML=i.join("")}function rg(i){return String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}var og=0,Ed=!1;function RE(){if(!(Fe.mode==="walk"&&Nl!=="ultra")){if(Ed){for(let s of En)s.visible=!0;Ed=!1,zl()}return}let e=performance.now();if(e-og<350)return;og=e,Ed=!0;let t=It.position,n=26*26;for(let s of En){if(s.userData.item.h>4)continue;let o=s.position.x-t.x,a=s.position.z-t.z;s.visible=o*o+a*a<n}}var Og=null,Ca=0;function Bg(){return q.feet>=9?"roof":q.feet>4.5?"FF":"GF"}function CE(){let i=Bg();if(i==="roof"){let n=ke.enclosure;return q.x<4.3&&q.y>9.5&&q.y<21?q.x<2.1||q.y<11?"Roof stair head":q.y<16?"Roof store 1":"Roof store 2":"Roof terrace"}if(q.x>.6&&q.x<2.05&&q.y>10.9&&q.y<18.8&&Math.abs(q.feet-(i==="GF"?.6:5.2))>.12)return i==="GF"?"Staircase":"Roof staircase";let e=Mi(i,q.x,q.y);if(e)return e.name;let t=_r(i,q.x,q.y);if(t)return t.name;if(i==="GF"){if(Ol([q.x,q.y],ke.terrace||[]))return"Courtyard terrace";let[n,s,r,o]=ke.site.plot;return q.x>n&&q.x<r&&q.y>s&&q.y<o?q.y>27.6?"Front garden":q.x>9&&q.x<26&&q.y>6&&q.y<19?"Garden court":"Garden":"Street"}return""}function PE(){let i=ye("#mmWrap"),e=ye("#minimap"),t=Fe.mode==="walk";if(i.hidden=!t,!t)return;let n=performance.now();if(n-Ca<90)return;Ca=n;let s=i.classList.contains("big"),r=Math.min(2,devicePixelRatio),o=e.clientWidth,a=e.clientHeight;(e.width!==Math.round(o*r)||e.height!==Math.round(a*r))&&(e.width=Math.round(o*r),e.height=Math.round(a*r));let c=e.getContext("2d");c.setTransform(r,0,0,r,0,0),c.clearRect(0,0,o,a);let l=Bg(),h=l==="roof"?"FF":l,u=.3,f=.5,d=25.8,g=27.3,x=s?14:6,p=Math.min((o-2*x)/d,(a-2*x)/g),m=(o-d*p)/2-u*p,v=(a-g*p)/2-f*p;Og={k:p,ox:m,oy:v,level:h};let _=L=>m+L*p,y=L=>v+L*p,T=L=>{c.beginPath(),L.forEach((O,B)=>B?c.lineTo(_(O[0]),y(O[1])):c.moveTo(_(O[0]),y(O[1]))),c.closePath()};c.fillStyle="rgba(250,247,241,.94)",c.fillRect(0,0,o,a);let S=l==="roof"?null:Mi(h,q.x,q.y);c.fillStyle="#ece4d6";for(let L of ke[h].rooms)T(L.poly),c.fill();for(let L of ke.slabs[h==="GF"?"GF_floor":"FF_floor"])c.globalAlpha=.5,T(L.outer),c.fill(),c.globalAlpha=1;if(h==="FF"){c.fillStyle="rgba(250,247,241,1)";for(let L of ke.voids)T(L.poly),c.fill()}S&&(c.fillStyle="rgba(194,65,12,.16)",c.fillRect(_(S.r[0]),y(S.r[1]),(S.r[2]-S.r[0])*p,(S.r[3]-S.r[1])*p)),h==="GF"&&(c.fillStyle="#9fd0d8",T(ke.fountain.inner),c.fill()),c.strokeStyle="#b9ad9a",c.lineWidth=.8;for(let L of ke.stairs)if(L.lvl===h)for(let O=0;O<=L.risers;O++){let B=L.yStart-O*L.going;c.beginPath(),c.moveTo(_(L.x0),y(B)),c.lineTo(_(L.x1),y(B)),c.stroke()}c.fillStyle="#3a3531";for(let L of ke[h].walls){c.beginPath();for(let O of[L.outer,...L.holes])O.forEach((B,W)=>W?c.lineTo(_(B[0]),y(B[1])):c.moveTo(_(B[0]),y(B[1]))),c.closePath();c.fill("evenodd")}c.strokeStyle="#5aa6c8",c.lineWidth=s?2.2:1.4;for(let L of ke[h].windows)L.screen||(c.beginPath(),c.moveTo(_(L.a[0]),y(L.a[1])),c.lineTo(_(L.b[0]),y(L.b[1])),c.stroke());c.strokeStyle="#c2410c",c.lineWidth=s?1.6:1;for(let L of ke[h].doors)c.beginPath(),c.moveTo(_(L.h[0]),y(L.h[1])),c.lineTo(_(L.c[0]),y(L.c[1])),c.stroke();if(s){c.textAlign="center",c.textBaseline="middle",c.fillStyle="#4d463e";for(let L of ke.zones[h]){let O=(L.r[2]-L.r[0])*p,B=(L.r[3]-L.r[1])*p,W=L.name.split(" "),z=Math.min(11,O/(Math.max(...W.map(X=>X.length))*.62));if(z<6.2||B<z*1.2)continue;c.font=`600 ${z.toFixed(1)}px Instrument Sans, sans-serif`;let J=O>L.name.length*z*.56?[L.name]:W;J.length*z*1.1>B||J.forEach((X,ie)=>c.fillText(X,_((L.r[0]+L.r[2])/2),y((L.r[1]+L.r[3])/2)+(ie-(J.length-1)/2)*z*1.1))}c.textAlign="left",c.textBaseline="alphabetic"}let A=_(q.x),C=y(q.y),b=-q.yaw-Math.PI/2,M=s?44:24;c.fillStyle="rgba(194,65,12,.25)",c.beginPath(),c.moveTo(A,C),c.arc(A,C,M,b-.55,b+.55),c.closePath(),c.fill(),c.fillStyle="#c2410c",c.beginPath(),c.arc(A,C,s?6:4.2,0,7),c.fill(),c.strokeStyle="#fff",c.lineWidth=1.5,c.stroke(),ye("#mmFloor").textContent=l==="roof"?"Roof":l==="GF"?"Ground floor":"First floor";let P=CE();ye("#mmRoom").textContent!==P&&(ye("#mmRoom").textContent=P)}function ag(i,e,t){let n=i==="GF"?Zs("GF",(e.r[0]+e.r[2])/2,(e.r[1]+e.r[3])/2):5.2,s=(e.r[0]+e.r[2])/2,r=(e.r[1]+e.r[3])/2,o=[];t&&o.push(t);for(let[l,h]of[[.5,.85],[.5,.15],[.15,.5],[.85,.5],[.2,.2],[.8,.8],[.2,.8],[.8,.2],[.5,.5]])o.push([e.r[0]+.45+(e.r[2]-e.r[0]-.9)*l,e.r[1]+.45+(e.r[3]-e.r[1]-.9)*h]);let a=null;for(let[l,h]of o.entries()){let u={x:h[0],y:h[1]};if(kl(u,n),Math.hypot(u.x-h[0],u.y-h[1])>.3||Mi(i,u.x,u.y)!==e)continue;let d=Fa(u.x,u.y,n+1);if(d===null||Math.abs(d-n)>.35)continue;let g=Math.hypot(u.x-s,u.y-r)+(l===0&&t?100:0);(!a||g>a.d)&&(a={x:u.x,y:u.y,d:g})}a||(a={x:s,y:r});let c=Math.hypot(s-a.x,r-a.y)>.3;Xs(a.x,a.y,n,c?Math.atan2(-(s-a.x),-(r-a.y)):q.yaw)}function IE(){fs?(Td.camera=cn,_i&&(_i.camera=cn,_i.enabled=cn===It&&!(Fe.cut&&Fe.mode!=="walk")),fs.render()):it.render(Ot,cn)}function kg(){let i=Math.min(.05,_E.getDelta());if(Fe.mode==="walk"?zd(i):Fe.mode==="plan"?Ui.update():(sE(i),un.update()),Hd(i),cE(i),RE(),Eg(!1),St){IE(),St=!1,Rg(!0),PE();for(let e of wn.tags)ti.copy(e.p).project(cn),e.el.style.display=ti.z>1?"none":"",e.el.style.transform=`translate(-50%,-140%) translate(${(ti.x*.5+.5)*innerWidth}px,${(-ti.y*.5+.5)*innerHeight}px)`}requestAnimationFrame(kg)}addEventListener("resize",()=>{it.setSize(innerWidth,innerHeight),fs&&fs.setSize(innerWidth,innerHeight),It.aspect=innerWidth/innerHeight,It.updateProjectionMatrix(),wg(),St=!0});var FE={sofaVelvet:"GlamVelvetSofa",chairSheen:"SheenChair",plantReal:"DiffuseTransmissionPlant",carConcept:"CarConcept",pouf:"SpecularSilkPouf"};async function LE(){let i=new cl,e={};for(let[s,r]of Object.entries(window.__AP||{}))e[s]=r.join("");let t=(s,r)=>o=>{o.scene.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0),a.isLight&&(a.visible=!1)}),B0(s,o.scene),r()},n=window.createImageBitmap;try{window.createImageBitmap=void 0}catch{}await Promise.all(Object.entries(FE).map(([s,r])=>new Promise(o=>{let a=()=>{console.warn("asset not loaded",r),o()};try{if(e[r]){let c=atob(e[r]),l=new Uint8Array(c.length);for(let h=0;h<c.length;h++)l[h]=c.charCodeAt(h);i.parse(l.buffer,"",t(s,o),a)}else i.load(`./assets/${r}.glb`,t(s,o),void 0,a)}catch{a()}})));try{window.createImageBitmap=n}catch{}window.__AP=null}async function DE(){ke=await(await fetch("./model.json")).json(),ye("#loadMsg").textContent="Building walls, openings and stairs\u2026",await new Promise(s=>setTimeout(s,0)),Q0("GF"),Q0("FF"),Hw(),Ww(),Xw(),ye("#loadMsg").textContent="Fa\xE7ade, terrace and site\u2026",await new Promise(s=>setTimeout(s,0));let e={M:oe,G:je,MODEL:ke,b3:Sa,orientedBox:en,mesh:Ht,extrude:us,flat:xr,addSeg:Ni,polyEdges:Oa,walkables:Ua,splitFaces:Od,facadeZone:go,facadeMats:Pa,isExteriorFn:mg,groundLevel:pg,extLights:cg};Z0(e),K0(e),Vw(),Qw(),lE(),uE(),hE();for(let s of["GF","FF","ROOF","site","siteExtra"])Gw(je[s]);ye("#loadMsg").textContent="Loading furniture and planting\u2026",await LE();let t=bE();Lg(t),bg(),Uw(),nE(),iE(),TE(),xo("aerial"),Fl("all"),Ll(),Ot.environmentIntensity=Pt.envNow=Pt.env,it.toneMappingExposure=Pt.expNow=Pt.exp,Nd.intensity=Pt.hemiNow=Pt.hemi,it.shadowMap.needsUpdate=!0,ye("#loading").hidden=!0,vg=!0;let n=()=>{let s=[],r=/art|mirror|panelWall|marbleWall|curtain|displayNiche|wallSconce|rug|vanity|kitchenRun|tallUnit|wardrobe|shelving|tvUnit|sideboard|console|towelShelf|fridge|shower|makeup|dumbbell|saunaBench|bed|nightstand|desk|washer/i;for(let o of En){let a=o.userData.item;if(a.hang||a.level!=="GF"&&a.level!=="FF")continue;let c=_g(o);if(!c.length)continue;let l=[o.position.x,o.position.z],h=0;for(let u of c){let f=[l[0]+(u.a[0]-l[0])*(r.test(a.type)?.7:.94),l[1]+(u.a[1]-l[1])*(r.test(a.type)?.7:.94)];Ol(f,ke[a.level].walls)&&h++}(h||!_r(a.level,l[0],l[1]))&&s.push(a.type+"@"+l[0].toFixed(1)+","+l[1].toFixed(1)+(h?" wall":" noroom"))}return s};window.__villa={qa:n,walkthroughTest:Kw,validate:Bl,CATALOG:Ii,sizeOf:(s,r)=>{let o=yd(s,r||{});o.userData.item={type:s},o.position.set(0,0,0),Ot.add(o);let a=Ia(o);return Ot.remove(o),[+(a.poly[1][0]-a.poly[0][0]).toFixed(2),+(a.poly[3][1]-a.poly[0][1]).toFixed(2),+a.z0.toFixed(2),+a.z1.toFixed(2),+a.poly[0][0].toFixed(2),+a.poly[0][1].toFixed(2)]},itemOBB:Ia,zoneAt:Mi,sim:(s,r)=>{Sn[r]=!0;for(let o=0;o<s;o+=1/30)zd(1/30),Hd(1/30);Sn[r]=!1},state:Fe,walker:q,setMode:xo,setFloor:Fl,setTool:kd,items:()=>En,doors:Hi,obstacles:ds,MODEL:ke,toggleDoor:Da,render:()=>{St=!0},scene:Ot,camera:()=>cn,persp:It,orbit:un,applyLighting:Ll,groundAt:Fa,exportGLB:Ug,renderer:it,selectItem:ni,selectRoom:qs,roomFloors:$s,goTo:Xs,goRoom:oE,collide:kl,roomAt:_r,info:()=>it.info},kg()}DE().catch(i=>{console.error(i),ye("#loadMsg").textContent="Could not load the model: "+i.message});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
